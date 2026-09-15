import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#08090d",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(139,124,246,0.35), transparent 55%), radial-gradient(circle at 85% 80%, rgba(34,211,238,0.28), transparent 55%)",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#22d3ee",
          }}
        >
          Data Science & AI Student · Full-Stack Developer
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 72,
            fontWeight: 700,
            color: "#edeef2",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 30,
            color: "#9a9ca8",
            maxWidth: 900,
          }}
        >
          Building real-world projects in web development, data science, AI, and automation.
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
