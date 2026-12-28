import config from "@payload-config";
import { generatePageMetadata, RootPage } from "@payloadcms/next/views";
import type { Metadata } from "next";
import { connection } from "next/server";
import { cmsConfigured } from "@/lib/cms";
import { importMap } from "../importMap.js";

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

// Every dashboard page depends on who is signed in; nothing to show earlier.
export const instant = false;

export async function generateMetadata(args: Args): Promise<Metadata> {
  await connection();
  if (!cmsConfigured()) return { title: "Set up the dashboard" };
  return generatePageMetadata({ config, ...args });
}

export default async function AdminPage(args: Args) {
  await connection();
  if (!cmsConfigured()) return null;
  return RootPage({ config, importMap, ...args });
}
