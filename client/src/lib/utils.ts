import { CATEGORIES, PLATFORMS, type Platform } from "./data";

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function normalizeUrl(input: string): string {
  const value = input.trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

export function isWebUrl(input: string): boolean {
  try {
    const url = new URL(normalizeUrl(input));
    return (url.protocol === "http:" || url.protocol === "https:") && url.hostname.includes(".");
  } catch {
    return false;
  }
}

export function safeHost(input: string): string {
  try {
    return new URL(normalizeUrl(input)).hostname.replace(/^www\./i, "");
  } catch {
    return "";
  }
}

const PLATFORM_HOSTS: Array<[Platform, string[]]> = [
  ["Dribbble", ["dribbble.com"]],
  ["Behance", ["behance.net"]],
  ["Pinterest", ["pinterest.com", "pin.it"]],
  ["Instagram", ["instagram.com"]],
  ["LinkedIn", ["linkedin.com", "lnkd.in"]],
];

export function detectPlatform(input: string): Platform {
  const host = safeHost(input).toLowerCase();
  for (const [platform, hosts] of PLATFORM_HOSTS) {
    if (hosts.some((h) => host === h || host.endsWith(`.${h}`))) return platform;
  }
  return "Website";
}

export function isPlatform(value: string): value is Platform {
  return (PLATFORMS as readonly string[]).includes(value);
}

export function isCategory(value: string): boolean {
  return (CATEGORIES as readonly string[]).includes(value);
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function titleFromUrl(input: string): string {
  const host = safeHost(input);
  if (!host) return "";
  const name = host.split(".")[0] ?? host;
  return name.charAt(0).toUpperCase() + name.slice(1);
}
