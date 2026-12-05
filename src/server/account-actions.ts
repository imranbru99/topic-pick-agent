"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanText, validEmail, cleanEmail } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const name = cleanText(formData.get("name"), 80);
  const phone = cleanText(formData.get("phone"), 40);
  const address = cleanText(formData.get("address"), 180);
  const email = cleanEmail(formData.get("email"));
  if (name.length < 2) return { error: "Enter your name." };
  if (!validEmail(email)) return { error: "Enter a valid email." };
  const clash = await prisma.user.findFirst({ where: { email, NOT: { id: user.id } } });
  if (clash) return { error: "That email is already in use." };

  await prisma.user.update({ where: { id: user.id }, data: { name, phone, address, email } });
  await writeAudit(user.id, "profile.update", "User", user.id, `Updated profile for ${email}.`);
  revalidatePath("/profile");
  redirect("/profile?saved=1");
}

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const current = String(formData.get("current") || "");
  const next = String(formData.get("next") || "");
  if (next.length < 8 || next.length > 72) return { error: "Use a new password of 8 to 72 characters." };
  const row = await prisma.user.findUnique({ where: { id: user.id } });
  if (!row) return { error: "Account not found." };
  const match = await bcrypt.compare(current, row.passwordHash);
  if (!match) return { error: "The current password does not match." };
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(next, 10) } });
  await writeAudit(user.id, "profile.password", "User", user.id, "Changed password.");
  redirect("/profile?saved=1");
}

export async function savePreferences(formData: FormData) {
  const user = await requireUser();
  const notifyOnFiling = formData.get("notifyOnFiling") === "on";
  await prisma.user.update({ where: { id: user.id }, data: { notifyOnFiling } });
  await writeAudit(user.id, "profile.notify", "User", user.id, `notifyOnFiling=${notifyOnFiling}.`);
  revalidatePath("/settings");
  redirect("/settings?saved=1");
}

export async function markNotification(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") || "");
  await prisma.notification.updateMany({ where: { id, userId: user.id }, data: { read: true } });
  revalidatePath("/notifications");
  redirect("/notifications");
}

export async function markAllRead() {
  const user = await requireUser();
  await prisma.notification.updateMany({ where: { userId: user.id, read: false }, data: { read: true } });
  revalidatePath("/notifications");
  redirect("/notifications");
}
