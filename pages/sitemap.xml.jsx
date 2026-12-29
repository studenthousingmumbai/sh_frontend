
import { BASE_URL } from "../lib/sitemapData";

export default function Sitemap() {
  return null;
}

export const getServerSideProps = async (ctx) => {
  ctx.res.setHeader("Content-Type", "application/xml; charset=utf-8");

  const sitemapFiles = [
    "page-sitemap.xml",
    "service-sitemap.xml",
    "blog-sitemap.xml",
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${sitemapFiles
    .map(
      (file) => `
      <sitemap>
        <loc>${BASE_URL}/${file}</loc>
      </sitemap>
    `
    )
    .join("")}
</sitemapindex>`;

  ctx.res.end(xml);

  return {
    props: {},
  };
};
