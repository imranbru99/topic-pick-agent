import bcrypt from "bcryptjs";
import { addDays, todayStamp } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { applyTopicPick, JOB_TYPE } from "../src/lib/filing";
import { enqueueTopicPick } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";
import { fileStoredTitle, MAGNET_CLIP_TITLE, PAPER_BRIDGE_TITLE } from "../src/lib/rule";
import { JOURNAL } from "./journal";

const PAPER = PAPER_BRIDGE_TITLE;
const MAGNET = MAGNET_CLIP_TITLE;

function assertBridgesTitle(title: string) {
  const isPaper = title === PAPER;
  const isMagnet = title === MAGNET;
  const mentionsMagnet = title.toLowerCase().includes("magnet");
  if (!isPaper || isMagnet || mentionsMagnet) {
    throw new Error("The bridges pick did not file the paper-bridge title only.");
  }
}

async function main() {
  const sample = fileStoredTitle("bridges", [
    { word: "bridges", title: PAPER },
    { word: "magnets", title: MAGNET },
  ]);
  assertBridgesTitle(sample);
  const magnetSample = fileStoredTitle("magnets", [
    { word: "bridges", title: PAPER },
    { word: "magnets", title: MAGNET },
  ]);
  const magnetIsOwn = magnetSample === MAGNET;
  const magnetStolePaper = magnetSample === PAPER;
  if (!magnetIsOwn || magnetStolePaper) {
    throw new Error("The magnets lookup did not stay on its own title.");
  }

  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.pick.deleteMany();
  await prisma.topicProject.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Topic Pick install, including roles, account deletion, pickEnabled, and every stored title.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "May add projects, edit stored titles, and run TOPIC_PICK. Cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Pick a topic word and read the stored title TOPIC_PICK files.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  const staffKeys = new Set(staffPerms.map((row) => row.permission.key));
  if (staffKeys.has("users.delete") || staffKeys.has("roles.write")) {
    throw new Error("Staff must not receive users.delete or roles.write.");
  }
  if (!staffKeys.has("projects.write")) {
    throw new Error("Staff must be able to add projects.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@topicpick.test",
      passwordHash: adminHash,
      name: "Nadia Quill",
      phone: "02 4100 220",
      address: "Room 4, Greenfield School, Dhaka",
      roleId: adminRole.id,
    },
  });
  const staff = await prisma.user.create({
    data: {
      email: "staff@topicpick.test",
      passwordHash: staffHash,
      name: "Omar Voss",
      phone: "02 4100 221",
      address: "Room 4, Greenfield School, Dhaka",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@topicpick.test",
      passwordHash: userHash,
      name: "Priya Sen",
      phone: "01611 220 418",
      address: "9 Lake Lane, Dhanmondi, Dhaka",
      roleId: userRole.id,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Topic Pick" },
      { key: "supportEmail", value: "hello@topicpick.test" },
      { key: "logName", value: "Stored project titles" },
      { key: "pickEnabled", value: "true" },
    ],
  });

  const catalog = [
    {
      word: "bridges",
      title: PAPER,
      materials: "Copy paper, tape, two desks, one hardcover book",
      caution: "Keep fingers clear when the book is set on the span.",
    },
    {
      word: "magnets",
      title: MAGNET,
      materials: "Two ceramic bar magnets and one paper clip",
      caution: "Magnets stay on the tray so nobody swallows a loose magnet.",
    },
    {
      word: "ramps",
      title: "A cardboard ramp that rolls a marble into a cup.",
      materials: "Cardboard, tape, a marble, a paper cup",
      caution: "The marble stays on the table and goes back in the cup.",
    },
    {
      word: "boats",
      title: "A foil boat that floats ten paper clips.",
      materials: "Aluminum foil, a bowl of water, ten paper clips",
      caution: "Water stays in the bowl. Dry the table when you finish.",
    },
    {
      word: "shadows",
      title: "A cardboard sundial that marks morning and afternoon.",
      materials: "Cardboard, a pencil, tape, a sunny windowsill",
      caution: "Mark the shadow. Do not look at the sun.",
    },
    {
      word: "levers",
      title: "A ruler lever that lifts a pencil case.",
      materials: "A ruler, a rubber eraser, a closed pencil case",
      caution: "Keep the pencil case closed while it lifts.",
    },
    {
      word: "mirrors",
      title: "Two mirrors that bounce a flashlight onto a card.",
      materials: "Two small mirrors, a flashlight, a paper target",
      caution: "Point the flashlight at the card, never at eyes.",
    },
    {
      word: "kites",
      title: "A paper kite on a two-metre string.",
      materials: "Paper, two straws, tape, a short length of string",
      caution: "Fly the kite in a clear hallway, away from the road.",
    },
    {
      word: "beans",
      title: "A bean in a clear cup so the roots stay visible.",
      materials: "A dry bean, a clear cup, a paper towel, water",
      caution: "Water stays in the cup. This bean is for watching, not for a lab mix.",
    },
  ];

  const projects = new Map<string, { id: string }>();
  for (const item of catalog) {
    const row = await prisma.topicProject.create({ data: item });
    projects.set(item.word, row);
  }

  const liveCatalog = catalog.map((item) => ({ word: item.word, title: item.title }));
  assertBridgesTitle(fileStoredTitle("bridges", liveCatalog));

  const today = todayStamp();

  async function filedPick(input: { userId: string; word: string; note: string; pickedOn: Date }) {
    const project = projects.get(input.word);
    if (!project) throw new Error(`Missing project ${input.word}.`);
    const pick = await prisma.pick.create({
      data: {
        userId: input.userId,
        projectId: project.id,
        word: input.word,
        note: input.note,
        pickedOn: input.pickedOn,
      },
    });
    const result = await applyTopicPick(pick.id, admin.id);
    await prisma.job.create({
      data: {
        type: JOB_TYPE,
        payload: JSON.stringify({ pickId: pick.id }),
        status: "completed",
        attempts: 1,
        result,
        createdById: admin.id,
      },
    });
    return pick.id;
  }

  async function queuedPick(input: { userId: string; word: string; note: string; pickedOn: Date }) {
    const project = projects.get(input.word);
    if (!project) throw new Error(`Missing project ${input.word}.`);
    const pick = await prisma.pick.create({
      data: {
        userId: input.userId,
        projectId: project.id,
        word: input.word,
        note: input.note,
        pickedOn: input.pickedOn,
      },
    });
    await enqueueTopicPick(pick.id, admin.id);
    return pick.id;
  }

  await filedPick({
    userId: member.id,
    word: "bridges",
    note: "Priya wants the span between two desks.",
    pickedOn: addDays(today, -1),
  });

  const bridgesRow = await prisma.pick.findFirst({ where: { word: "bridges", userId: member.id } });
  if (!bridgesRow) throw new Error("The bridges pick did not file the paper-bridge title only.");
  assertBridgesTitle(bridgesRow.filedTitle);
  if (!bridgesRow.filingLine.includes(PAPER) || bridgesRow.filingLine.includes(MAGNET)) {
    throw new Error("The bridges pick did not file the paper-bridge title only.");
  }

  await queuedPick({
    userId: member.id,
    word: "magnets",
    note: "Waiting for TOPIC_PICK. The magnet title must stay off the bridges pick.",
    pickedOn: today,
  });

  await filedPick({
    userId: staff.id,
    word: "ramps",
    note: "Omar set the cup at the end of the ramp.",
    pickedOn: addDays(today, -2),
  });

  await filedPick({
    userId: admin.id,
    word: "mirrors",
    note: "Nadia marked the target card with a pencil cross.",
    pickedOn: addDays(today, -3),
  });

  await queuedPick({
    userId: admin.id,
    word: "boats",
    note: "Queued so the jobs button still has work.",
    pickedOn: today,
  });

  const magnetPick = await prisma.pick.findFirst({ where: { word: "magnets", userId: member.id } });
  if (!magnetPick || magnetPick.filedTitle !== "") {
    throw new Error("The magnets pick should still be waiting.");
  }
  const magnetProject = await prisma.topicProject.findUnique({ where: { word: "magnets" } });
  if (!magnetProject || magnetProject.title !== MAGNET) {
    throw new Error("The magnets title was changed.");
  }
  const bridgesAgain = await prisma.pick.findFirst({ where: { id: bridgesRow.id } });
  if (!bridgesAgain) throw new Error("The bridges pick did not file the paper-bridge title only.");
  assertBridgesTitle(bridgesAgain.filedTitle);

  for (const [index, post] of JOURNAL.entries()) {
    await prisma.blogPost.create({
      data: {
        ...post,
        published: true,
        publishedAt: addDays(today, -7 + index),
      },
    });
  }

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Farah Rahman",
        role: "Year 4 teacher",
        quote: "I type the title once. When a child picks bridges, the desk files the paper bridge and leaves the magnet title alone.",
        sortOrder: 1,
      },
      {
        name: "Helen Cho",
        role: "Science lead",
        quote: "The queue is honest. A pick waits until TOPIC_PICK runs, and the sentence that appears is the one we stored.",
        sortOrder: 2,
      },
      {
        name: "Imtiaz Karim",
        role: "After-school club",
        quote: "Paper, magnets, foil, and string are enough. We do not need a chemistry set to fill an afternoon.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Classroom",
        price: "Included",
        period: "this install",
        description: "One class catalog, learner picks, and the TOPIC_PICK job.",
        features: "Stored topic titles\nLearner picks\nOwn CSV export",
        sortOrder: 1,
      },
      {
        name: "Staff desk",
        price: "Included",
        period: "this install",
        description: "Add projects, correct a stored title, and run the queue. No role edits and no user deletion.",
        features: "Add projects\nRun due jobs\nJournal and quotes",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "School copy",
        price: "Ask the admin",
        period: "when you host it",
        description: "The same rule on a machine the school keeps. There is no checkout on this desk.",
        features: "SQLite file you control\nAdmin, staff, and learner roles\nNo payment form",
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Yellow cell",
        path: "/marks/yellow-cell.svg",
        mime: "image/svg+xml",
        note: "The stem grid mark. One cell is yellow.",
      },
      {
        name: "Stem grid",
        path: "/marks/stem-grid.svg",
        mime: "image/svg+xml",
        note: "A larger grid used on the classroom notes.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Farah Rahman",
      email: "farah.rahman@greenfield.test",
      subject: "Bridges title for Monday",
      message: "Please keep the bridges title as the paper bridge that holds a book. The class already folded the spans.",
      userId: null,
    },
  });

  console.log(`Seeded Topic Pick. Bridges filed: ${bridgesAgain.filedTitle}`);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
