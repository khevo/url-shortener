import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["bcryptjs", "jsonwebtoken", "@prisma/client"],
};

export default nextConfig;