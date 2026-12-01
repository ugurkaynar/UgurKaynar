import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-local" : ".next-production",
  cacheComponents: true,
  partialPrefetching: true,
  agentRules: false,
  // Avoid parallel prerender directory creation races on Windows.
  ...(process.platform === "win32" ? { experimental: { cpus: 1 } } : {}),
});

export default nextConfig;
