
import {
  createUrl,
  createUrlSet,
  fetchListings,
  fetchColleges,
  fetchLocations,
  fetchInstitutions,
} from "../lib/sitemapData";

export default function ServiceSitemap() {
  return null;
}

export const getServerSideProps = async (ctx) => {
  ctx.res.setHeader("Content-Type", "application/xml; charset=utf-8");

  const [
    listings,
    colleges,
    locations,
    institutions,
  ] = await Promise.all([
    fetchListings(),
    fetchColleges(),
    fetchLocations(),
    fetchInstitutions(),
  ]);

  const urls = [
    ...listings.map((slug) => createUrl(`listing/${slug}`)),
    ...colleges.map((slug) =>
      createUrl(`hostels-near-college/${slug}`)
    ),
    ...locations.map((slug) =>
      createUrl(`hostels-near-location/${slug}`)
    ),
    ...institutions.map((slug) =>
      createUrl(`institution/${slug}`)
    ),
  ];

  const xml = createUrlSet(urls);

  ctx.res.end(xml);

  return {
    props: {},
  };
};
