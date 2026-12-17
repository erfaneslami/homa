// Unique iPhone portrait pixel sizes and scale factors from
// pwa-asset-generator v8.1.7's src/config/apple-fallback-data.json.
const iphoneProfiles = [
  [640, 1136, 2],
  [750, 1334, 2],
  [828, 1792, 2],
  [1080, 2340, 3],
  [1125, 2436, 3],
  [1170, 2532, 3],
  [1179, 2556, 3],
  [1206, 2622, 3],
  [1242, 2208, 3],
  [1242, 2688, 3],
  [1260, 2736, 3],
  [1284, 2778, 3],
  [1290, 2796, 3],
  [1320, 2868, 3],
] as const

export const appleStartupImages = iphoneProfiles.flatMap(
  ([width, height, scale]) => {
    // Safari matches the portrait device dimensions in either orientation.
    const device = `(device-width: ${width / scale}px) and (device-height: ${height / scale}px) and (-webkit-device-pixel-ratio: ${scale})`

    return [
      {
        url: `/launch/iphone-${width}x${height}.png`,
        media: `${device} and (orientation: portrait)`,
      },
      {
        url: `/launch/iphone-${height}x${width}.png`,
        media: `${device} and (orientation: landscape)`,
      },
    ]
  }
)
