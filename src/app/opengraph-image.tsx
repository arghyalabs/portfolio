import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#F9FAFB",
          color: "#111827",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          border: "1px solid #E5E7EB",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #E5E7EB",
            paddingBottom: "20px",
            fontSize: "20px",
            color: "#1F3A5F",
            letterSpacing: "0.12em",
          }}
        >
          <span>COMPUTATIONAL MONOGRAPH • ARGHYALABS</span>
          <span style={{ color: "#0F766E" }}>B.PHARM • 8.19 CGPA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "76px", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.05 }}>
            ARGHYA GHOSH
          </div>
          <div style={{ fontSize: "32px", color: "#4B5563" }}>
            Bridging Pharmaceutical Sciences and Computational Biology Through Code.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E5E7EB",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#4B5563",
          }}
        >
          <span>BIOINFORMATICS • CHEMINFORMATICS • DRUG DISCOVERY • RUST &amp; PYTHON</span>
          <span style={{ color: "#1F3A5F" }}>github.com/arghyalabs</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
