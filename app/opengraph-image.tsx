import { ImageResponse } from "next/og"

export const alt = "rentree — From soil to your doorstep"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

const TREE_DUOTONE_FILL =
  "M232,127.82c.09,33.94-28.41,63.3-62.34,64.16a63.72,63.72,0,0,1-41.66-14,63.71,63.71,0,0,1-41.65,14c-33.93-.86-62.44-30.22-62.35-64.16a64,64,0,0,1,40.13-59.2,68,68,0,0,1,127.74,0A64,64,0,0,1,232,127.82Z"
const TREE_OUTLINE =
  "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.22,72.22,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.79,55.79,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z"

async function loadGoogleFont(font: string, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${font}&text=${encodeURIComponent(text)}`
  const css = await (await fetch(url)).text()
  const resource = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/)

  if (resource) {
    const response = await fetch(resource[1])
    if (response.status === 200) {
      return await response.arrayBuffer()
    }
  }

  throw new Error("failed to load font data")
}

export default async function OGImage() {
  const headlineText = "From soil to your doorstep."
  const logoText = "rentree"
  const bodyText = "Rent a farm plot or a tree. Watch it grow. Get organic produce delivered fresh."
  const badgeTexts = "100% Organic QR Verified Farm Direct"
  const allFrauncesText = `${headlineText} ${logoText}`
  const allGeistText = `${bodyText} ${badgeTexts} rentree-now.vercel.app`

  const [fraunces, geist] = await Promise.all([
    loadGoogleFont("Fraunces:wght@600", allFrauncesText),
    loadGoogleFont("Geist:wght@400;500", allGeistText),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fafaf5",
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% 110%, rgba(45, 106, 79, 0.06) 0%, transparent 70%)",
          fontFamily: "Geist",
        }}
      >
        {/* Top accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, #2d6a4f, #40916c, #52b788)",
            display: "flex",
          }}
        />

        {/* Logo: tree icon + "rentree" in Fraunces */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #2d6a4f, #40916c)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="30" height="30" viewBox="0 0 256 256" fill="white">
              <path d={TREE_DUOTONE_FILL} opacity="0.3" />
              <path d={TREE_OUTLINE} />
            </svg>
          </div>
          <span
            style={{
              fontSize: "38px",
              fontWeight: 600,
              color: "#1a2e1a",
              fontFamily: "Fraunces",
              letterSpacing: "-0.01em",
            }}
          >
            {logoText}
          </span>
        </div>

        {/* Headline in Fraunces */}
        <div
          style={{
            fontSize: "60px",
            fontWeight: 600,
            color: "#1a2e1a",
            textAlign: "center",
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            maxWidth: "750px",
            fontFamily: "Fraunces",
            display: "flex",
          }}
        >
          {headlineText}
        </div>

        {/* Description in Geist */}
        <div
          style={{
            fontSize: "22px",
            color: "#5a7a52",
            textAlign: "center",
            marginTop: "20px",
            maxWidth: "600px",
            lineHeight: 1.6,
            fontWeight: 400,
            fontFamily: "Geist",
            display: "flex",
          }}
        >
          {bodyText}
        </div>

        {/* Trust badges */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "40px",
          }}
        >
          {["100% Organic", "QR Verified", "Farm Direct"].map((badge) => (
            <div
              key={badge}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 18px",
                borderRadius: "100px",
                border: "1.5px solid rgba(45, 106, 79, 0.15)",
                backgroundColor: "rgba(45, 106, 79, 0.04)",
                fontSize: "14px",
                fontWeight: 500,
                color: "#2d6a4f",
                fontFamily: "Geist",
              }}
            >
              <div
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: "#40916c",
                  display: "flex",
                }}
              />
              {badge}
            </div>
          ))}
        </div>

        {/* Bottom URL */}
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            fontSize: "14px",
            color: "#8a9a85",
            fontFamily: "Geist",
            display: "flex",
          }}
        >
          rentree-now.vercel.app
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Fraunces",
          data: fraunces,
          style: "normal" as const,
          weight: 600 as const,
        },
        {
          name: "Geist",
          data: geist,
          style: "normal" as const,
          weight: 400 as const,
        },
      ],
    }
  )
}
