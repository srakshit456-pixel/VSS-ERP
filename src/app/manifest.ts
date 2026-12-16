import type { MetadataRoute } from "next";

/** Lets staff add the app to their phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VSS ERP",
    short_name: "VSS ERP",
    description: "Vashundra Solar Solutions: jobs, approvals and expenses",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f6f3",
    theme_color: "#0f3d33",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
