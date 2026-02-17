import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin workspace root so Vercel file tracing doesn't fail (fixes webpack errors)
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
