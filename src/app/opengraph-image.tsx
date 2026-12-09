import { ImageResponse } from "next/og";
import { staticAsciiStack } from "@/lib/ascii-stack";

export const alt = "Ilya Pyatikhatko — Creative developer and product builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#101012", color: "#f0eff4", padding: "56px", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", flexDirection: "column", width: "58%" }}>
        <div style={{ fontSize: 28, marginBottom: 60 }}>ilya.p</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 65, letterSpacing: "-2px", lineHeight: 1.08 }}>
          <span>Creative code.</span><span style={{ color: "#a5a5b1" }}>Real products.</span>
        </div>
        <div style={{ fontSize: 20, color: "#a5a5b1", marginTop: 36 }}>Ilya Pyatikhatko / Creative developer & product builder</div>
      </div>
      <div style={{ display: "flex", whiteSpace: "pre", fontFamily: "monospace", fontSize: 7, lineHeight: 1.5, color: "#b9a2ff" }}>{staticAsciiStack()}</div>
    </div>, size,
  );
}
