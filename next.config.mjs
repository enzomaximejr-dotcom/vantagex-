import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Lets `next dev` run with the same Cloudflare bindings API as production.
initOpenNextCloudflareForDev();

/** @type {import('next').NextConfig} */
const nextConfig = { reactStrictMode: true };

export default nextConfig;
