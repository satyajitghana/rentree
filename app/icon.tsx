import { ImageResponse } from "next/og"

export const size = {
  width: 32,
  height: 32,
}
export const contentType = "image/png"

// PiTreeDuotone SVG paths from Phosphor Icons (viewBox 0 0 256 256)
const TREE_FILL =
  "M232,127.82c.09,33.94-28.41,63.3-62.34,64.16a63.72,63.72,0,0,1-41.66-14,63.71,63.71,0,0,1-41.65,14c-33.93-.86-62.44-30.22-62.35-64.16a64,64,0,0,1,40.13-59.2,68,68,0,0,1,127.74,0A64,64,0,0,1,232,127.82Z"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #2d6a4f, #40916c)",
          borderRadius: "7px",
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 256 256"
          fill="white"
        >
          <path d={TREE_FILL} />
        </svg>
      </div>
    ),
    { ...size }
  )
}
