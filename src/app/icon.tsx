import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  const cells = Array.from({ length: 16 }, (_, index) => index);
  return new ImageResponse(
    (
      <div style={{ width: 32, height: 32, display: "flex", flexWrap: "wrap", background: "#14241c" }}>
        {cells.map((index) => (
          <div
            key={index}
            style={{
              width: 8,
              height: 8,
              background: index === 6 ? "#f5c400" : "#1c3a2c",
            }}
          />
        ))}
      </div>
    ),
    { ...size },
  );
}
