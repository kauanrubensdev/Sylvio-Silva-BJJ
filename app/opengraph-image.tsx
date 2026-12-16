import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Projeto Social Sylvio Silva — Jiu-Jitsu em Santa Luzia, MG";

export default async function Og() {
  const root = process.cwd();
  const [fotoBuf, logoBuf, fontBuf] = await Promise.all([
    readFile(join(root, "public/fotos/turma-infantil.jpg")),
    readFile(join(root, "public/marca/logo.png")),
    readFile(
      join(
        root,
        "node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff",
      ),
    ),
  ]);

  const fotoData = `data:image/jpeg;base64,${fotoBuf.toString("base64")}`;
  const logoData = `data:image/png;base64,${logoBuf.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: 1200,
        height: 630,
        display: "flex",
        backgroundColor: "#000000",
        color: "#ffffff",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fotoData}
        alt=""
        width={1200}
        height={630}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          objectFit: "cover",
          objectPosition: "50% 42%",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 58%, rgba(0,0,0,0.42) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 1200,
          height: 14,
          backgroundColor: "#f2b807",
        }}
      />

      <div
        style={{
          position: "relative",
          width: 1200,
          height: 616,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoData} alt="" width={132} height={132} />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Bebas",
              fontSize: 78,
              lineHeight: 0.94,
            }}
          >
            <span style={{ color: "#ffffff" }}>PARA MUITOS, O CHÃO É O FIM.</span>
            <span style={{ color: "#f2b807" }}>PARA NÓS, É SÓ O COMEÇO.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: "0.08em",
              color: "#e5e5e5",
              fontWeight: 600,
            }}
          >
            Projeto Social Sylvio Silva • São Benedito, Santa Luzia — MG
          </div>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Bebas", data: fontBuf, weight: 400, style: "normal" }],
    },
  );
}
