"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export default function StudioPage() {
  const hasProjectId = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

  if (!hasProjectId) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#050505", color: "white", fontFamily: "Inter, sans-serif" }}>
        <div style={{ maxWidth: 640, border: "1px solid rgba(255,255,255,.12)", borderRadius: 18, padding: 28, background: "#111" }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Sanity is ready to connect</h1>
          <p style={{ color: "rgba(255,255,255,.65)", lineHeight: 1.7 }}>
            Add your Sanity environment variables in <code>.env.local</code>, restart the dev server, then reload this page.
          </p>
          <pre style={{ marginTop: 18, padding: 16, borderRadius: 12, background: "#050505", color: "#7aa7ff", overflowX: "auto" }}>{`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id\nNEXT_PUBLIC_SANITY_DATASET=production\nNEXT_PUBLIC_SANITY_API_VERSION=2026-06-26`}</pre>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
