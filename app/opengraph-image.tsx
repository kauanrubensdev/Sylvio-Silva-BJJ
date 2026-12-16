import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Projeto Social Sylvio Silva — Santa Luzia, MG";
export default function Og() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#000", color: "#fff", borderBottom: "40px solid #f2b807" }}>
      <div style={{ fontSize: 84 }}>Projeto Social Sylvio Silva</div>
      <div style={{ fontSize: 40, color: "#f2b807" }}>Brazilian Jiu-Jitsu • Santa Luzia — MG</div>
    </div>, size);
}
