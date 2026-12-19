import { PROFILE } from "../src/content/profile.ts";
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

// Create responsive, cacheable variants from the same portrait used by the README and OG metadata.
const source = "public" + PROFILE.avatar;
const out = "public/images/generated";
await mkdir(out, { recursive: true });
await Promise.all(
  [160, 320].map((size) =>
    sharp(source)
      .resize(size, size, { fit: "cover", kernel: "lanczos3" })
      .webp({ quality: 86, effort: 6 })
      .toFile(`${out}/avatar-${size}.webp`)
  )
);
