import { aboutCopy } from "./about";
import { aiCopy } from "./ai";
import { automationCopy } from "./automation";
import { contactCopy } from "./contact";
import { contentCopy } from "./content";
import { homeCopy } from "./home";
import { saasCopy } from "./saas";
import { seoCopy } from "./seo";
import { listsCopy, menuCopy, sharedCopy } from "./shared";
import { strategyCopy } from "./strategy";
import { webCopy } from "./web";

/**
 * The wording of every page. The dashboard builds its forms from these
 * objects, and a text nobody has changed there shows as it is written here.
 */
export const copies = {
  home: homeCopy,
  about: aboutCopy,
  contact: contactCopy,
  strategy: strategyCopy,
  saas: saasCopy,
  content: contentCopy,
  seo: seoCopy,
  web: webCopy,
  automation: automationCopy,
  ai: aiCopy,
  menu: menuCopy,
  shared: sharedCopy,
  lists: listsCopy,
};

export type Copies = typeof copies;
export type CopyName = keyof Copies;

const ownGlobals = ["home", "about", "contact"] as const;

/** Where the dashboard keeps the wording of a page. */
export const copySlug = (name: CopyName) =>
  ownGlobals.find((own) => own === name) ??
  (`text-${name as Exclude<CopyName, (typeof ownGlobals)[number]>}` as const);
