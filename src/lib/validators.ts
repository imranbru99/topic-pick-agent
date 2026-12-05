import { parseDay } from "@/lib/dates";
import { classroomConcern } from "@/lib/safety";
import type { PickFilters } from "@/lib/types";

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 120;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
}

export function cleanWord(value: FormDataEntryValue | null) {
  return cleanText(value, 40).toLocaleLowerCase("en");
}

export function validWord(word: string) {
  return /^[a-z][a-z0-9]*(?:[ -][a-z0-9]+)*$/.test(word) && word.length >= 2 && word.length <= 40;
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | string | null) {
  const next = String(value || "");
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\") || next.includes("://")) return "/dashboard";
  return next;
}

export function oneParam(params: Record<string, string | string[] | undefined>, key: string) {
  const value = params[key];
  return (Array.isArray(value) ? value[0] : value || "").trim();
}

export function readPickFilters(params: Record<string, string | string[] | undefined>): PickFilters {
  return {
    q: oneParam(params, "q").slice(0, 80),
    filed: oneParam(params, "filed"),
    from: oneParam(params, "from"),
    to: oneParam(params, "to"),
    ownerId: oneParam(params, "ownerId"),
  };
}

export function classroomBlock(parts: string[]) {
  return classroomConcern(parts.join(" \n "));
}

export function parsePickedOn(value: FormDataEntryValue | null) {
  return parseDay(String(value || ""));
}
