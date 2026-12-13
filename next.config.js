const withMDX = require("@next/mdx")();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `pageExtensions` to include MDX files
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  // The v6 preview serves stored images as-is, so long-running wireframe work
  // doesn't spend Vercel image transformations. No effect once merged to main.
  images: { unoptimized: process.env.VERCEL_GIT_COMMIT_REF === "v6" },
};

module.exports = withMDX(nextConfig);
