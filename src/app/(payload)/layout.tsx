import config from "@payload-config";
import "@payloadcms/next/css";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import { DM_Sans } from "next/font/google";
import type { ServerFunctionClient } from "payload";
import { connection } from "next/server";
import { type ReactNode, Suspense } from "react";
import { importMap } from "./admin/importMap.js";
import { cmsConfigured } from "@/lib/cms";
import "@/cms/admin/admin.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

const serverFunction: ServerFunctionClient = async (args) => {
  "use server";
  return handleServerFunctions({ ...args, config, importMap });
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <Dashboard>{children}</Dashboard>
    </Suspense>
  );
}

async function Dashboard({ children }: { children: ReactNode }) {
  // Nothing here can be prepared before someone asks for it.
  await connection();
  if (!cmsConfigured()) {
    return (
      <html lang="en" className={dmSans.variable}>
        <body className="vd-setup">
          <h1>Connect the database first</h1>
          <p>
            The dashboard needs two values in the <code>.env.local</code> file:
          </p>
          <ul>
            <li>
              <code>MONGODB_URI</code> – the connection string from MongoDB
              Atlas
            </li>
            <li>
              <code>PAYLOAD_SECRET</code> – a long random text
            </li>
          </ul>
          <p>
            Then restart the server and open this page again. The README has the
            steps.
          </p>
        </body>
      </html>
    );
  }
  return (
    <RootLayout
      config={config}
      importMap={importMap}
      serverFunction={serverFunction}
      htmlProps={{ className: dmSans.variable }}
    >
      {children}
    </RootLayout>
  );
}
