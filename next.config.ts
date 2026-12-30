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
      {
        source: "/en/journal/first-night-in-cusco-altitude-heating-where-to-sleep",
        destination: "/en/journal/a-first-afternoon-in-cusco",
        permanent: true,
      },
      {
        source: "/es/revista/primera-noche-en-cusco-altura-calefaccion-donde-dormir",
        destination: "/es/revista/la-primera-tarde-en-cusco",
        permanent: true,
      },
      {
        source: "/es/journal/first-night-in-cusco-altitude-heating-where-to-sleep",
        destination: "/es/revista/la-primera-tarde-en-cusco",
        permanent: true,
      },
      {
        source: "/en/revista/primera-noche-en-cusco-altura-calefaccion-donde-dormir",
        destination: "/en/journal/a-first-afternoon-in-cusco",
        permanent: true,
      },
      {
        source: "/en/journal/sacred-valley-or-cusco-gentler-first-stop",
        destination: "/en/journal/the-river-and-cornfields-of-the-sacred-valley",
        permanent: true,
      },
      {
        source: "/es/revista/valle-sagrado-o-cusco-primera-parada",
        destination: "/es/revista/el-rio-y-los-maizales-del-valle-sagrado",
        permanent: true,
      },
      {
        source: "/es/journal/sacred-valley-or-cusco-gentler-first-stop",
        destination: "/es/revista/el-rio-y-los-maizales-del-valle-sagrado",
        permanent: true,
      },
      {
        source: "/en/revista/valle-sagrado-o-cusco-primera-parada",
        destination: "/en/journal/the-river-and-cornfields-of-the-sacred-valley",
        permanent: true,
      },
      {
        source: "/en/journal/where-to-sleep-before-machu-picchu-ollantaytambo",
        destination: "/en/journal/ollantaytambo-an-inca-town-where-people-still-live",
        permanent: true,
      },
      {
        source: "/es/revista/donde-dormir-antes-de-machu-picchu-ollantaytambo",
        destination: "/es/revista/ollantaytambo-un-pueblo-inca-que-sigue-habitado",
        permanent: true,
      },
      {
        source: "/es/journal/where-to-sleep-before-machu-picchu-ollantaytambo",
        destination: "/es/revista/ollantaytambo-un-pueblo-inca-que-sigue-habitado",
        permanent: true,
      },
      {
        source: "/en/revista/donde-dormir-antes-de-machu-picchu-ollantaytambo",
        destination: "/en/journal/ollantaytambo-an-inca-town-where-people-still-live",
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
