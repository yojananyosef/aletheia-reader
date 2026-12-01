import type { NextConfig } from "next";

// Immutable static assets: bible JSON, Piper/ONNX WASM, workers, fonts.
// Filenames are content-hashed or version-pinned by the copy script, and the
// service worker mirrors the same cache-first strategy (see public/sw.js).
const IMMUTABLE = "public, max-age=31536000, immutable";

// `STATIC_EXPORT=1` genera `out/` para GitHub Pages. En ese modo no hay
// servidor de Next: los headers y la optimización de imágenes no aplican.
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  turbopack: {},
  ...(isStatic
    ? {
        output: "export" as const,
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async headers() {
          return [
            {
              source: "/data/bibles/:path*",
              headers: [{ key: "Cache-Control", value: IMMUTABLE }],
            },
            {
              source: "/onnx/:path*",
              headers: [{ key: "Cache-Control", value: IMMUTABLE }],
            },
            {
              source: "/piper/:path*",
              headers: [{ key: "Cache-Control", value: IMMUTABLE }],
            },
            {
              source: "/worker/:path*",
              headers: [{ key: "Cache-Control", value: IMMUTABLE }],
            },
            {
              source: "/fonts/:path*",
              headers: [{ key: "Cache-Control", value: IMMUTABLE }],
            },
            // Legacy transitional JSON: cacheable but revalidatable.
            {
              source: "/json/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value:
                    "public, max-age=86400, stale-while-revalidate=604800",
                },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
