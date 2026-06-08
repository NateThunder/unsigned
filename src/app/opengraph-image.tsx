import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px",
          color: "#071936",
          background: "#f3eddf",
          fontFamily: "Georgia",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: "62%" }}>
          <span
            style={{
              marginBottom: 28,
              color: "#064bd8",
              fontSize: 24,
              fontFamily: "Arial",
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Unsigned Pathway
          </span>
          <span style={{ fontSize: 88, lineHeight: 0.88 }}>
            Creating Pathways.
          </span>
          <span
            style={{
              color: "#064bd8",
              fontSize: 78,
              fontStyle: "italic",
              lineHeight: 1,
            }}
          >
            Changing Outcomes.
          </span>
        </div>
        <div
          style={{
            display: "flex",
            width: 330,
            height: 430,
            background: "linear-gradient(145deg, #071936, #064bd8)",
          }}
        />
      </div>
    ),
    size,
  );
}
