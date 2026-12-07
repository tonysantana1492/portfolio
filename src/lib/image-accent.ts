import "server-only";

import path from "node:path";
import sharp from "sharp";

const HUE_BINS = 24;
/**
 * The vivid color that dominates an image under `public/`, as `#rrggbb` at full brightness, or
 * null when the image is missing or has no vivid color. Covers are dark with one accent drawn in
 * thin lines, so it picks the hue with the most vivid pixels rather than averaging the image.
 */
export async function getImageAccent(publicPath: string) {
  "use cache";

  let accent: string | null = null;
  try {
    const relative = path.normalize(publicPath).replace(/^([/\\]|\.\.[/\\])+/, "");
    const { data, info } = await sharp(path.join(process.cwd(), "public", relative))
      .resize(240, 126, { fit: "fill", kernel: "nearest" })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const bins = Array.from({ length: HUE_BINS }, () => ({ weight: 0, pixels: [] as number[][] }));
    for (let i = 0; i < data.length; i += info.channels) {
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      const max = Math.max(r, g, b);
      const delta = max - Math.min(r, g, b);
      const saturation = max ? delta / max : 0;
      const value = max / 255;
      if (saturation < 0.45 || value < 0.45) continue;

      const sector =
        max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
      const hue = (sector * 60 + 360) % 360;
      const bin = bins[Math.floor(hue / (360 / HUE_BINS))];
      bin.weight += saturation ** 2 * value ** 2;
      bin.pixels.push([r, g, b, value]);
    }

    const dominant = bins.reduce((best, bin) => (bin.weight > best.weight ? bin : best));
    if (dominant.weight > 0) {
      const brightest = dominant.pixels
        .sort((a, b) => b[3] - a[3])
        .slice(0, Math.ceil(dominant.pixels.length * 0.3));
      const mean = [0, 1, 2].map(
        (channel) => brightest.reduce((sum, pixel) => sum + pixel[channel], 0) / brightest.length
      );
      // Lift dim picks to full brightness so every post's accent reads on the dark page.
      const lift = 245 / Math.max(...mean, 1);
      accent = `#${mean
        .map((channel) =>
          Math.min(255, Math.round(channel * Math.max(1, lift)))
            .toString(16)
            .padStart(2, "0")
        )
        .join("")}`;
    }
  } catch {
    accent = null;
  }

  return accent;
}
