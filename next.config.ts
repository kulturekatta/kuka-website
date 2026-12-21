import type { NextConfig } from "next";
import { kirigamiTermsHref, kirigamiWorkshop } from "./app/data/scheduledExperiences";

function safeReleaseValue(value: string | undefined) {
  const sanitized = value?.trim().replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 80);
  return sanitized || "local";
}

const commitReference = safeReleaseValue(
  process.env.COMMIT_REF || process.env.GITHUB_SHA || process.env.KUKA_COMMIT_REF,
);
const buildReference = safeReleaseValue(
  process.env.BUILD_ID || process.env.KUKA_BUILD_ID,
);

const isDevelopment = process.env.NODE_ENV === "development";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.facebook.com",
  "font-src 'self' data:",
  "connect-src 'self' https://connect.facebook.net https://www.facebook.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  ...(isDevelopment ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Origin-Agent-Cluster", value: "?1" },
  {
    key: "Permissions-Policy",
    value:
      "accelerometer=(), autoplay=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-KultureKatta-Commit", value: commitReference },
          { key: "X-KultureKatta-Build", value: buildReference },
          ...securityHeaders,
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/experiences/archived",
        destination: "/past-experiences",
        permanent: true,
      },
      {
        source: "/moods",
        destination: "/moods-and-moments#moods",
        permanent: true,
      },
      {
        source: "/moments",
        destination: "/moods-and-moments#moments",
        permanent: true,
      },
      {
        source: "/experiences/kirigami-paper-cutting",
        destination: kirigamiWorkshop.href,
        permanent: true,
      },
      {
        source: "/experiences/kirigami-paper-cutting/terms",
        destination: kirigamiTermsHref,
        permanent: true,
      },
      {
        source: "/universe",
        destination: "/experiences",
        permanent: true,
      },
      {
        source: "/explore",
        destination: "/experiences",
        permanent: true,
      },
      {
        source: "/explore/:slug",
        destination: "/experiences/:slug",
        permanent: true,
      },
      {
        source: "/explore-talks",
        destination: "/experiences/talks",
        permanent: true,
      },
      {
        source: "/explore-walks",
        destination: "/experiences/walks",
        permanent: true,
      },
      {
        source: "/explore-games",
        destination: "/experiences/games",
        permanent: true,
      },
      {
        source: "/explore-stage-and-screen",
        destination: "/experiences/stories",
        permanent: true,
      },
      {
        source: "/experiences/hands-on",
        destination: "/experiences/workshops",
        permanent: true,
      },
      {
        source: "/experiences/walks-getaways",
        destination: "/experiences/walks",
        permanent: true,
      },
      {
        source: "/experiences/talks-conversations",
        destination: "/experiences/talks",
        permanent: true,
      },
      {
        source: "/experiences/food-senses",
        destination: "/experiences/food",
        permanent: true,
      },
      {
        source: "/experiences/play-movement",
        destination: "/experiences",
        permanent: true,
      },
      {
        source: "/experiences/stage-screen-stories",
        destination: "/experiences/stories",
        permanent: true,
      },
      {
        source: "/for-organisations",
        destination: "/for-organizations",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
