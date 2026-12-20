import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Professor Sylvio Silva e alunos do Projeto Social Sylvio Silva reunidos no tatame em Santa Luzia, MG";

export default async function Og() {
  const root = process.cwd();
  const [fotoBuf, logoBuf, fontBuf] = await Promise.all([
    readFile(join(root, "public/fotos/turma-juvenil.jpg")),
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
        width={780}
        height={616}
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 780,
          height: 616,
          objectFit: "cover",
          objectPosition: "50% 56%",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 616,
          background:
            "linear-gradient(90deg, #000000 0%, #000000 36%, rgba(0,0,0,0.88) 46%, rgba(0,0,0,0.38) 62%, rgba(0,0,0,0.12) 100%)",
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
          width: 620,
          height: 616,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 56px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoData} alt="" width={128} height={128} />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Bebas",
              fontSize: 66,
              lineHeight: 0.96,
            }}
          >
            <span style={{ color: "#ffffff" }}>PARA MUITOS,</span>
            <span style={{ color: "#ffffff" }}>O CHÃO É O FIM.</span>
            <span style={{ color: "#f2b807", marginTop: 6 }}>PARA NÓS,</span>
            <span style={{ color: "#f2b807" }}>É SÓ O COMEÇO.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 21,
              letterSpacing: "0.06em",
              color: "#e5e5e5",
              fontWeight: 600,
            }}
          >
            Projeto Social Sylvio Silva • Santa Luzia — MG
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
