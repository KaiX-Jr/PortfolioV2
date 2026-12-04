import type { NextConfig } from "next";
import { resumePath } from "./src/lib/portfolio";

const nextConfig: NextConfig = {
  headers() {
    return [
      {
        source: resumePath,
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
