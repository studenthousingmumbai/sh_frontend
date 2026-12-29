
import client from "../apolloClient";
import { gql } from "@apollo/client";

export const BASE_URL = "https://www.studenthousing.co.in";

export const STATIC_PAGES = [
  "contact-us",
  "about-us",
  "faqs",
  "locations",
  "signin",
  "signup",
  "terms-and-conditions",
  "listings",
  "forgot-password",
  "profile",
  "order-history",
  "refer-and-earn",
  "boys-hostel",
  "girls-hostel",
  "privacy-policy",
];

export const escapeXml = (value) =>
  String(value).replace(/[<>&'"]/g, (char) => {
    const entities = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    };

    return entities[char];
  });

export const createUrl = (path = "") => {
  const cleanPath = path.replace(/^\/+/, "");

  return `${BASE_URL}${cleanPath ? `/${cleanPath}` : "/"}`;
};

export const createUrlEntry = (url) => `
  <url>
    <loc>${escapeXml(url)}</loc>
  </url>
`;

export const createUrlSet = (urls) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.map(createUrlEntry).join("")}
</urlset>`;

const queries = {
  listings: gql`
    query HostelsOrder {
      hostelsOrders(first: 1) {
        hostel(first: 1000) {
          slug
        }
      }
    }
  `,

  colleges: gql`
    query HostelsNearCollege {
      hostelsNearColleges(first: 1000) {
        slug
      }
    }
  `,

  locations: gql`
    query HostelsNearLocation {
      hostelsNearLocations(first: 1000) {
        slug
      }
    }
  `,

  institutions: gql`
    query Institution {
      institutions(first: 1000) {
        slug
      }
    }
  `,

  blogs: gql`
    query Blogs {
      blogs(first: 1000) {
        slug
      }
    }
  `,
};

const fetchSlugs = async (query, field, nestedField) => {
  try {
    const { data } = await client.query({
      query,
      fetchPolicy: "no-cache",
    });

    let items = data?.[field] || [];

    if (nestedField) {
      items = items[0]?.[nestedField] || [];
    }

    return items
      .map((item) => item.slug)
      .filter((slug) => typeof slug === "string" && slug.trim());
  } catch (error) {
    console.error(`Sitemap fetch error (${field}):`, error);
    throw error;
  }
};

export const fetchListings = () =>
  fetchSlugs(queries.listings, "hostelsOrders", "hostel");

export const fetchColleges = () =>
  fetchSlugs(queries.colleges, "hostelsNearColleges");

export const fetchLocations = () =>
  fetchSlugs(queries.locations, "hostelsNearLocations");

export const fetchInstitutions = () =>
  fetchSlugs(queries.institutions, "institutions");

export const fetchBlogs = () =>
  fetchSlugs(queries.blogs, "blogs");
