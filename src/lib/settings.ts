import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function pickEnabled() {
  return (await getSetting("pickEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, logName] = await Promise.all([
    getSetting("companyName", "Topic Pick"),
    getSetting("supportEmail", "hello@topicpick.test"),
    getSetting("logName", "Stored project titles"),
  ]);
  return { companyName, supportEmail, logName };
}
