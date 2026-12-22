import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2m-8 3h2"/></>,
  clipboard: <><rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 11h6m-6 4h6m-6 3h3"/></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8m-8 4h8"/></>,
  folder: <><path d="M3 7h7l2 2h9v11H3zM3 7V4h7l2 3"/></>,
  megaphone: <><path d="m4 10 15-6v16L4 14zm0 0H2v4h2m3 1 2 5h3l-2-4"/></>,
  message: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-3.4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11h8m-8 4h5"/></>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m1-15a3 3 0 0 1 0 6m5 9v-2a5 5 0 0 0-4-5"/></>,
};
const homeIcons: Record<string, string> = {
  "loan-file-coordination": "folder",
  "borrower-follow-up": "message",
  "crm-pipeline-support": "database",
  "closing-coordination": "clipboard",
  "real-estate-partner-support": "users",
  "mortgage-marketing-support": "megaphone",
  "mortgage-appointment-coordination": "calendar",
  "mortgage-post-closing-administration": "file"
};
const capabilityIcons: Record<string, string> = {};
export function ServiceCapabilityIcon({ item, area }: { item: string; area: "home" | "scope" }) {
  const shape = shapes[(area === "home" ? homeIcons : capabilityIcons)[item]];
  if (!shape) return null;
  return <svg data-home-service-icon={area === "home" ? "" : undefined} data-native-scope-icon={area === "scope" ? "" : undefined}
    aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    style={{width:24,height:24,flex:"0 0 24px",marginTop:1}}>{shape}</svg>;
}
