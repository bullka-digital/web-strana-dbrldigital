import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // samo za lokalni razvoj: pregled sa telefona u istoj Wi-Fi mreži
  allowedDevOrigins: ["192.168.0.37", "192.168.*.*"],
};

export default nextConfig;
