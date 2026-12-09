import { ImageResponse } from "next/og";

export const alt = "Optic: read your footprint before others do. Join the waitlist.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DESK = "#a5a5d3";
const BLUE = "#3465a4";
const YELLOW = "#ffff55";
const CYAN = "#55ffff";

/** Social card in the site's Turbo Vision look: a blue double-ruled window on the periwinkle desk. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: DESK, padding: 48 }}>
        <div
          style={{
            display: "flex",
            flex: 1,
            background: BLUE,
            padding: 6,
            boxShadow: "26px 26px 0 rgba(0,0,0,0.45)",
          }}
        >
        <div style={{ display: "flex", flex: 1, border: "3px solid #ffffff", padding: 5 }}>
        <div
          style={{
            position: "relative",
            display: "flex",
            flex: 1,
            border: "3px solid #ffffff",
            padding: "52px 60px",
            flexDirection: "column",
            justifyContent: "space-between",
            color: "#ffffff",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -22,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <span style={{ background: BLUE, padding: "0 14px", fontSize: 24, fontFamily: "monospace" }}>
              Optic · Early access
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", fontFamily: "serif", fontSize: 92, lineHeight: 1.02 }}>
            <span>Read your footprint</span>
            <span style={{ display: "flex", alignItems: "flex-end" }}>
              before others do.
              <span style={{ display: "flex", width: 40, height: 70, background: YELLOW, marginLeft: 14, marginBottom: 10 }} />
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "2px dashed #ffffff",
              paddingTop: 24,
              fontFamily: "monospace",
              fontSize: 26,
            }}
          >
            <span style={{ color: CYAN }}>[x] Private · For yourself only · 18+</span>
            <span
              style={{
                display: "flex",
                background: "#008000",
                padding: "10px 22px",
                fontWeight: 700,
                boxShadow: "8px 8px 0 rgba(0,0,0,0.45)",
              }}
            >
              Join the waitlist
            </span>
          </div>
        </div>
        </div>
        </div>
      </div>
    ),
    size,
  );
}
