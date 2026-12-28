import type { Adapter } from "@payloadcms/plugin-cloud-storage/types";
import type { Payload } from "payload";

type StoredFile = { _id: string; type: string; data: { buffer: Uint8Array } };

/** Uploads are at most 4 MB, well under MongoDB's 16 MB per document. */
function files(payload: Payload) {
  const { db } = payload.db.connection;
  if (!db) throw new Error("The database is not connected.");
  return db.collection<StoredFile>("mediaFiles");
}

/**
 * Keeps uploaded images in MongoDB next to their records. That way the site
 * needs no storage account and runs on hosts without a permanent disk.
 */
export const mongoStorage: Adapter = () => ({
  name: "mongo",
  async handleUpload({ file, req }) {
    await files(req.payload).updateOne(
      { _id: file.filename },
      {
        $set: {
          type: file.mimeType,
          data: file.buffer as unknown as StoredFile["data"],
        },
      },
      { upsert: true },
    );
  },
  async handleDelete({ filename, req }) {
    await files(req.payload).deleteOne({ _id: filename });
  },
  async staticHandler(req, { params }) {
    const file = await files(req.payload).findOne({ _id: params.filename });
    if (!file) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(file.data.buffer), {
      headers: {
        "Content-Type": file.type,
        "Cache-Control": "public, max-age=3600",
        // An SVG can hold scripts; opened on its own it must not run them.
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; sandbox",
        "X-Content-Type-Options": "nosniff",
      },
    });
  },
});
