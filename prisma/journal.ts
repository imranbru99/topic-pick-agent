export const JOURNAL = [
  {
    slug: "stored-title-not-a-generator",
    title: "A topic word files one stored title",
    excerpt: "TOPIC_PICK copies the sentence already saved beside a topic word. It does not invent a project.",
    authorName: "Nadia Quill",
    content: `Topic Pick starts when a teacher types two things: a topic word and a project title. Bridges gets the sentence about a paper bridge. Magnets gets the sentence about two magnets and a paper clip. Those sentences stay on the shelf until a learner picks a word.

A pick is not a request for a new idea. Priya can choose bridges. The desk queues TOPIC_PICK. When the job runs, it looks for the single active row whose word is bridges and writes that title onto the pick. The magnet sentence stays on the magnet row.

If the word is missing, the job stops. If two rows share a word, the job stops. If pickEnabled is off, the job writes a skip and leaves the filed title as it was. There is no backup generator hiding behind those stops.

That is the whole product. The yellow cell on the page marks the filed sentence so a quick glance finds it, and the words beside the cell are the same words the teacher stored.`,
  },
  {
    slug: "paper-bridge-that-holds-a-book",
    title: "A paper bridge that holds a book",
    excerpt: "Fold paper into a span, set one hardcover book on it, and keep the build on the desk.",
    authorName: "Omar Voss",
    content: `The bridges title on this install is a classroom build: a paper bridge that holds a book. Two desks make the gap. Copy paper and a little tape make the span. One hardcover book is the load.

Learners try a flat sheet first. It sags. A folded channel or a rolled tube usually holds longer. The point of the hour is the shape, not a recipe from a model. The title on the shelf does not change when a team changes the fold.

Keep fingers clear when the book goes down. If the span fails, pick up the book and try another fold. Do not add glue from a chemistry set or anything that heats. The caution on the catalog row says the same thing in one line.

When a learner picks bridges, TOPIC_PICK files that paper-bridge title only. It does not attach the magnet title, and it does not write a new sentence about whatever fold they tried.`,
  },
  {
    slug: "two-magnets-and-a-paper-clip",
    title: "Two magnets and a paper clip",
    excerpt: "A tray, two ceramic magnets, and one paper clip. Predict, then test, then put the magnets back.",
    authorName: "Nadia Quill",
    content: `The magnets title is short on purpose: two magnets and a paper clip. The materials are two ceramic bar magnets and one paper clip. The tray stays on the table.

Learners write attract or repel before they move the magnets. Then they test the ends. The paper clip shows which end pulls. When the minute is over, both magnets go back on the tray.

This is not a chemistry demo. There is no solution to mix and no flame. Loose magnets are still a swallowing hazard for young children, so the catalog caution says the magnets stay on the tray and the build is supervised.

A magnets pick files that magnet title when TOPIC_PICK runs. A bridges pick never receives it. The two rows are neighbors on the shelf and strangers in the filing rule.`,
  },
  {
    slug: "what-pickenabled-changes",
    title: "What the pickEnabled flag changes",
    excerpt: "The flag pauses filing. It does not erase a title that was already copied onto a pick.",
    authorName: "Omar Voss",
    content: `pickEnabled lives in the install settings. While it is on, a due TOPIC_PICK job copies the stored title for the picked word. While it is off, the same job records a skip in the audit log and leaves the filed title blank or previously filed, exactly as it was.

Teachers use the off switch on a day when the catalog is being corrected. A waiting pick stays waiting. A bridges pick that already shows the paper-bridge title keeps that sentence. Turning the flag back on does not rewrite history until someone queues the job again.

The admin screen has a Run due jobs button. The same work is npm run jobs. Neither path generates a title. Both paths read the shelf.

Staff can add a project while the flag is off. They still cannot edit roles or delete users. Those limits do not depend on the flag.`,
  },
];
