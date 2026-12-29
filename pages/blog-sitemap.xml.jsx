
import {
  createUrl,
  createUrlSet,
  fetchBlogs,
} from "../lib/sitemapData";

export default function BlogSitemap() {
  return null;
}

export const getServerSideProps = async (ctx) => {
  ctx.res.setHeader("Content-Type", "application/xml; charset=utf-8");

  const blogs = await fetchBlogs();

  const urls = blogs.map((slug) =>
    createUrl(`blogs/${slug}`)
  );

  const xml = createUrlSet(urls);

  ctx.res.end(xml);

  return {
    props: {},
  };
};
