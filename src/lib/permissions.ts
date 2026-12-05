export const PERMISSIONS = [
  {
    key: "picks.read.own",
    name: "Read own picks",
    description: "View the signed-in learner picks and the title TOPIC_PICK filed.",
  },
  {
    key: "picks.write.own",
    name: "Make own picks",
    description: "Pick a topic word from the stored catalog.",
  },
  {
    key: "picks.read.all",
    name: "Read every pick",
    description: "View picks for every learner on this install.",
  },
  {
    key: "picks.write.all",
    name: "Edit every pick",
    description: "Update notes and remove picks for any learner.",
  },
  {
    key: "projects.read",
    name: "Read stored projects",
    description: "View topic words and the project titles stored beside them.",
  },
  {
    key: "projects.write",
    name: "Store projects",
    description: "Add a topic word and its project title, and correct that stored title. Staff may add projects.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names and contact details. Staff cannot edit roles.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its picks. Admins only. Staff actions refuse this.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only. Staff actions refuse this.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the TOPIC_PICK queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due TOPIC_PICK jobs and enqueue a pick.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the pickEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.picks",
    name: "Export every pick",
    description: "Download a CSV of every learner pick and filed title.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["picks.read.own", "picks.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
