import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  async redirects() {
    return [
      {
        source: "/en/journal/sleeping-in-a-casona-lima-and-cusco",
        destination: "/en/journal/the-casonas-of-lima-and-cusco",
        permanent: true,
      },
      {
        source: "/es/revista/dormir-en-una-casona-lima-y-cusco",
        destination: "/es/revista/las-casonas-de-lima-y-cusco",
        permanent: true,
      },
      {
        source: "/es/journal/sleeping-in-a-casona-lima-and-cusco",
        destination: "/es/revista/las-casonas-de-lima-y-cusco",
        permanent: true,
      },
      {
        source: "/en/revista/dormir-en-una-casona-lima-y-cusco",
        destination: "/en/journal/the-casonas-of-lima-and-cusco",
        permanent: true,
      },
      {
        source: "/en/journal/miraflores-vs-barranco-where-to-stay-in-lima",
        destination: "/en/journal/miraflores-and-barranco",
        permanent: true,
      },
      {
        source: "/es/revista/miraflores-o-barranco-donde-alojarte-en-lima",
        destination: "/es/revista/miraflores-y-barranco",
        permanent: true,
      },
      {
        source: "/es/journal/miraflores-vs-barranco-where-to-stay-in-lima",
        destination: "/es/revista/miraflores-y-barranco",
        permanent: true,
      },
      {
        source: "/en/revista/miraflores-o-barranco-donde-alojarte-en-lima",
        destination: "/en/journal/miraflores-and-barranco",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
