
import {
  STATIC_PAGES,
  createUrl,
  createUrlSet,
} from "../lib/sitemapData";

export default function PageSitemap() {
  return null;
}

export const getServerSideProps = async (ctx) => {
  ctx.res.setHeader("Content-Type", "application/xml; charset=utf-8");

  const urls = [
    createUrl(),
    ...STATIC_PAGES.map((page) => createUrl(page)),
  ];

  const xml = createUrlSet(urls);

  ctx.res.end(xml);

  return {
    props: {},
  };
};
