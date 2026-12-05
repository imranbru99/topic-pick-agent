"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { processDueJobs } from "@/lib/jobs";
import { can, isAdmin } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { cleanEmail, cleanText, slugify, validEmail } from "@/lib/validators";
import { requireDesk, requirePermission } from "@/server/session";

function bounce(path: string): never {
  revalidatePath(path);
  revalidatePath("/admin");
  redirect(`${path}?saved=1`);
}

export async function saveUser(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requirePermission("users.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const email = cleanEmail(formData.get("email"));
  const phone = cleanText(formData.get("phone"), 40);
  const address = cleanText(formData.get("address"), 180);
  const roleId = String(formData.get("roleId") || "");
  const active = formData.get("active") === "on";
  const notifyOnFiling = formData.get("notifyOnFiling") === "on";
  const password = String(formData.get("password") || "");

  if (name.length < 2) return { error: "Enter a name." };
  if (!validEmail(email)) return { error: "Enter a valid email." };

  const existing = id ? await prisma.user.findUnique({ where: { id }, include: { role: true } }) : null;
  if (id && !existing) return { error: "Account not found." };
  if (existing && !isAdmin(actor) && existing.role.name === "ADMIN") {
    return { error: "Staff accounts cannot edit an admin." };
  }

  let roleIdToSave = "";
  if (!isAdmin(actor)) {
    if (existing) {
      roleIdToSave = existing.roleId;
    } else {
      const member = await prisma.role.findUnique({ where: { name: "USER" } });
      if (!member) return { error: "The learner role is missing." };
      roleIdToSave = member.id;
    }
    if (roleId && roleId !== roleIdToSave) {
      return { error: "Staff accounts cannot edit roles." };
    }
  } else {
    const role = await prisma.role.findUnique({ where: { id: roleId } });
    if (!role) return { error: "Choose a role." };
    roleIdToSave = role.id;
    if (existing && existing.role.name === "ADMIN" && role.name !== "ADMIN") {
      const admins = await prisma.user.count({ where: { role: { name: "ADMIN" }, active: true, NOT: { id } } });
      if (admins < 1) return { error: "Keep at least one active admin account." };
    }
  }

  if (id && existing) {
    const clash = await prisma.user.findFirst({ where: { email, NOT: { id } } });
    if (clash) return { error: "That email is already in use." };
    if (password && (password.length < 8 || password.length > 72)) {
      return { error: "A replacement password must be 8 to 72 characters." };
    }
    await prisma.user.update({
      where: { id },
      data: {
        name,
        email,
        phone,
        address,
        roleId: roleIdToSave,
        active,
        notifyOnFiling,
        ...(password ? { passwordHash: await bcrypt.hash(password, 10) } : {}),
      },
    });
    await writeAudit(actor.id, "user.update", "User", id, `Updated ${email}.`);
    bounce(`/admin/users/${id}`);
  }

  if (password.length < 8 || password.length > 72) return { error: "Set a password of 8 to 72 characters." };
  const clash = await prisma.user.findUnique({ where: { email } });
  if (clash) return { error: "That email is already in use." };
  const created = await prisma.user.create({
    data: {
      name,
      email,
      phone,
      address,
      roleId: roleIdToSave,
      active,
      notifyOnFiling,
      passwordHash: await bcrypt.hash(password, 10),
    },
  });
  await writeAudit(actor.id, "user.create", "User", created.id, `Created ${email}.`);
  bounce(`/admin/users/${created.id}`);
}

export async function deleteUser(formData: FormData) {
  const actor = await requireDesk();
  if (actor.role !== "ADMIN" || !isAdmin(actor) || !can(actor, "users.delete")) redirect("/forbidden");
  const id = String(formData.get("id") || "");
  if (formData.get("confirm") !== "on") redirect(`/admin/users/${id}?error=confirm`);
  if (actor.id === id) redirect(`/admin/users/${id}?error=self`);
  const target = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!target) redirect("/admin/users");
  if (target.role.name === "ADMIN") {
    const admins = await prisma.user.count({ where: { role: { name: "ADMIN" }, active: true } });
    if (admins <= 1) redirect(`/admin/users/${id}?error=last-admin`);
  }
  await prisma.user.delete({ where: { id } });
  await writeAudit(actor.id, "user.delete", "User", id, `Deleted ${target.email}.`);
  revalidatePath("/admin/users");
  redirect("/admin/users?saved=1");
}

export async function saveRole(formData: FormData) {
  const actor = await requireDesk();
  if (actor.role !== "ADMIN" || !isAdmin(actor) || !can(actor, "roles.write")) redirect("/forbidden");
  const id = String(formData.get("id") || "");
  const description = cleanText(formData.get("description"), 400);
  const permissionIds = formData.getAll("permissionId").map((value) => String(value));
  const role = await prisma.role.findUnique({ where: { id } });
  if (!role) redirect("/admin/roles");
  if (description.length < 8) redirect(`/admin/roles/${id}?error=description`);
  if (role.name === "ADMIN" && permissionIds.length === 0) {
    redirect(`/admin/roles/${id}?error=admin-empty`);
  }

  const permissions = await prisma.permission.findMany({ where: { id: { in: permissionIds } } });
  await prisma.rolePermission.deleteMany({ where: { roleId: id } });
  if (permissions.length) {
    await prisma.rolePermission.createMany({
      data: permissions.map((permission) => ({ roleId: id, permissionId: permission.id })),
    });
  }
  await prisma.role.update({ where: { id }, data: { description } });
  await writeAudit(actor.id, "role.update", "Role", id, `Updated ${role.name} permissions (${permissions.length}).`);
  revalidatePath(`/admin/roles/${id}`);
  revalidatePath("/admin/roles");
  redirect(`/admin/roles/${id}?saved=1`);
}

export async function saveSettings(formData: FormData) {
  const actor = await requirePermission("settings.write");
  const companyName = cleanText(formData.get("companyName"), 80) || "Topic Pick";
  const supportEmail = cleanEmail(formData.get("supportEmail")) || "hello@topicpick.test";
  const logName = cleanText(formData.get("logName"), 80) || "Stored project titles";
  const enabled = formData.get("pickEnabled") === "on" ? "true" : "false";
  if (!validEmail(supportEmail)) redirect("/admin/settings?error=email");
  const entries: Array<[string, string]> = [
    ["companyName", companyName],
    ["supportEmail", supportEmail],
    ["logName", logName],
    ["pickEnabled", enabled],
  ];
  for (const [key, value] of entries) {
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  await writeAudit(actor.id, "settings.update", "Setting", null, `pickEnabled=${enabled}.`);
  revalidatePath("/");
  revalidatePath("/admin/settings");
  revalidatePath("/dashboard");
  revalidatePath("/guide");
  redirect("/admin/settings?saved=1");
}

export async function runDueJobs() {
  const actor = await requirePermission("jobs.process");
  const summary = await processDueJobs();
  await writeAudit(
    actor.id,
    "jobs.run",
    "Job",
    null,
    `Processed ${summary.processed}. Completed ${summary.completed}. Failed ${summary.failed}.`,
  );
  revalidatePath("/admin/jobs");
  revalidatePath("/admin");
  revalidatePath("/picks");
  revalidatePath("/filed");
  revalidatePath("/waiting");
  revalidatePath("/dashboard");
  redirect(`/admin/jobs?ran=${summary.processed}&ok=${summary.completed}&bad=${summary.failed}`);
}

export async function savePost(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requirePermission("blog.write");
  const id = String(formData.get("id") || "");
  const title = cleanText(formData.get("title"), 140);
  const excerpt = cleanText(formData.get("excerpt"), 240);
  const content = String(formData.get("content") || "").trim().slice(0, 12000);
  const published = formData.get("published") === "on";
  let slug = slugify(String(formData.get("slug") || title));
  if (title.length < 8) return { error: "Give the post a title." };
  if (excerpt.length < 20) return { error: "Write an excerpt of at least 20 characters." };
  if (content.length < 80) return { error: "Write the post before saving it." };

  const existing = id ? await prisma.blogPost.findUnique({ where: { id } }) : null;
  if (id && !existing) return { error: "That post is no longer on file." };
  const clash = await prisma.blogPost.findFirst({ where: { slug, ...(id ? { NOT: { id } } : {}) } });
  if (clash) slug = `${slug}-${Date.now().toString().slice(-4)}`;

  if (existing) {
    await prisma.blogPost.update({
      where: { id },
      data: { title, slug, excerpt, content, published, authorName: actor.name },
    });
    await writeAudit(actor.id, "blog.update", "BlogPost", id, title);
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    bounce(`/admin/blog/${id}`);
  }

  const created = await prisma.blogPost.create({
    data: { title, slug, excerpt, content, published, authorName: actor.name },
  });
  await writeAudit(actor.id, "blog.create", "BlogPost", created.id, title);
  revalidatePath("/blog");
  bounce(`/admin/blog/${created.id}`);
}

export async function saveTestimonial(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const role = cleanText(formData.get("role"), 80);
  const quote = cleanText(formData.get("quote"), 400);
  const published = formData.get("published") === "on";
  const sortOrder = Number(formData.get("sortOrder") || 0);
  if (name.length < 2 || role.length < 2 || quote.length < 12) redirect("/admin/testimonials?error=missing");
  if (id) {
    await prisma.testimonial.update({
      where: { id },
      data: { name, role, quote, published, sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0 },
    });
  } else {
    await prisma.testimonial.create({
      data: { name, role, quote, published, sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0 },
    });
  }
  await writeAudit(actor.id, "testimonial.save", "Testimonial", id || null, name);
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=1");
}

export async function deleteTestimonial(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  await prisma.testimonial.delete({ where: { id } });
  await writeAudit(actor.id, "testimonial.delete", "Testimonial", id, "Removed a quote.");
  revalidatePath("/");
  redirect("/admin/testimonials?saved=1");
}

export async function savePlan(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const price = cleanText(formData.get("price"), 40);
  const period = cleanText(formData.get("period"), 40);
  const description = cleanText(formData.get("description"), 240);
  const features = String(formData.get("features") || "").trim().slice(0, 1000);
  const highlighted = formData.get("highlighted") === "on";
  const sortOrder = Number(formData.get("sortOrder") || 0);
  if (name.length < 2 || price.length < 1 || description.length < 8) redirect("/admin/pricing?error=missing");
  const data = {
    name,
    price,
    period: period || "this install",
    description,
    features,
    highlighted,
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
  };
  if (id) await prisma.pricingPlan.update({ where: { id }, data });
  else await prisma.pricingPlan.create({ data });
  await writeAudit(actor.id, "pricing.save", "PricingPlan", id || null, name);
  revalidatePath("/pricing");
  redirect("/admin/pricing?saved=1");
}

export async function deletePlan(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  await prisma.pricingPlan.delete({ where: { id } });
  await writeAudit(actor.id, "pricing.delete", "PricingPlan", id, "Removed a plan.");
  revalidatePath("/pricing");
  redirect("/admin/pricing?saved=1");
}

export async function saveMedia(formData: FormData) {
  const actor = await requirePermission("content.write");
  const name = cleanText(formData.get("name"), 80);
  const path = cleanText(formData.get("path"), 160);
  const mime = cleanText(formData.get("mime"), 80) || "image/svg+xml";
  const note = cleanText(formData.get("note"), 200);
  if (name.length < 2 || !path.startsWith("/")) redirect("/admin/media?error=missing");
  const row = await prisma.mediaAsset.create({ data: { name, path, mime, note } });
  await writeAudit(actor.id, "media.create", "MediaAsset", row.id, name);
  redirect("/admin/media?saved=1");
}

export async function deleteMedia(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  await prisma.mediaAsset.delete({ where: { id } });
  await writeAudit(actor.id, "media.delete", "MediaAsset", id, "Removed a media row.");
  redirect("/admin/media?saved=1");
}
