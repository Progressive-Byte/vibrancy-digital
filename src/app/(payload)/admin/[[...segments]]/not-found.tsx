import config from "@payload-config";
import { NotFoundPage } from "@payloadcms/next/views";
import { connection } from "next/server";
import { cmsConfigured } from "@/lib/cms";
import { importMap } from "../importMap.js";

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

export default async function NotFound(args: Args) {
  await connection();
  if (!cmsConfigured()) return null;
  return NotFoundPage({ config, importMap, ...args });
}
