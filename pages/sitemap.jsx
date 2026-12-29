
import Head from "next/head";
import Link from "next/link";
import Layout from "../components/Layout";
import client from "../apolloClient";
import { gql } from "@apollo/client";

// --------------------------------------------------
// STATIC WEBSITE PAGES
// Only public-facing pages are included.
// --------------------------------------------------

const staticPages = [
  { title: "Home", url: "/" },
  { title: "About Us", url: "/about-us" },
  { title: "Contact Us", url: "/contact-us" },
  { title: "FAQs", url: "/faqs" },
  { title: "Locations", url: "/locations" },
  { title: "Events", url: "/events" },
  { title: "Listings", url: "/listings" },
  { title: "Boys Hostel", url: "/boys-hostel" },
  { title: "Girls Hostel", url: "/girls-hostel" },
  { title: "Life at Student Housing", url: "/life-at-student-housing" },
  { title: "Refer and Earn", url: "/refer-and-earn" },
  { title: "Privacy Policy", url: "/privacy-policy" },
  { title: "Terms and Conditions", url: "/terms-and-conditions" },
];

// --------------------------------------------------
// FORMAT SLUG INTO READABLE TITLE
// Example:
// ganga-niwas-by-student-housing
// Ganga Niwas By Student Housing
// --------------------------------------------------

const formatTitle = (slug) => {
  if (!slug) return "";

  return slug
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

// --------------------------------------------------
// FETCH DATA FROM HYGGRAPH
// Using the same GraphQL structures as XML sitemap.
// --------------------------------------------------

async function fetchSitemapData() {
  const queries = await Promise.allSettled([
    // Individual hostel listings
    client.query({
      query: gql`
        query HostelsOrder {
          hostelsOrders(first: 1) {
            hostel(first: 1000) {
              slug
            }
          }
        }
      `,
      fetchPolicy: "no-cache",
    }),

    // Hostels near colleges
    client.query({
      query: gql`
        query HostelsNearCollege {
          hostelsNearColleges(first: 1000) {
            slug
          }
        }
      `,
      fetchPolicy: "no-cache",
    }),

    // Hostels near locations
    client.query({
      query: gql`
        query HostelsNearLocation {
          hostelsNearLocations(first: 1000) {
            slug
          }
        }
      `,
      fetchPolicy: "no-cache",
    }),

    // Institutions
    client.query({
      query: gql`
        query Institution {
          institutions(first: 1000) {
            slug
          }
        }
      `,
      fetchPolicy: "no-cache",
    }),

    // Blogs
    client.query({
      query: gql`
        query Blogs {
          blogs(first: 1000) {
            slug
          }
        }
      `,
      fetchPolicy: "no-cache",
    }),
  ]);

  const getResult = (result, name) => {
    if (result.status === "fulfilled") {
      return result.value.data;
    }

    console.error(`HTML sitemap: ${name} fetch failed`, result.reason);
    return {};
  };

  const listingData = getResult(queries[0], "Listings");
  const collegeData = getResult(queries[1], "Colleges");
  const locationData = getResult(queries[2], "Locations");
  const institutionData = getResult(queries[3], "Institutions");
  const blogData = getResult(queries[4], "Blogs");

  return {
    listings:
      listingData.hostelsOrders?.[0]?.hostel || [],

    colleges:
      collegeData.hostelsNearColleges || [],

    locations:
      locationData.hostelsNearLocations || [],

    institutions:
      institutionData.institutions || [],

    blogs:
      blogData.blogs || [],
  };
}

// --------------------------------------------------
// REUSABLE SITEMAP SECTION
// --------------------------------------------------

function SitemapSection({ title, description, items }) {
  return (
    <section className="mb-12">
      <div className="mb-5 border-b border-gray-200 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-xl md:text-2xl font-bold text-black">
  {title}
</h2>

<span className="rounded-full bg-[#F8C14C] px-3 py-1 text-sm font-semibold text-black">
  {items.length} {items.length === 1 ? "Page" : "Pages"}
</span>
        </div>

        {description && (
          <p className="mt-2 text-sm text-gray-500">
            {description}
          </p>
        )}
      </div>

      {items.length > 0 ? (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
          {items.map((item, index) => (
            <li key={`${item.url}-${index}`}>
<Link
  href={item.url}
  className="group flex items-start gap-2 text-black hover:text-[#B98513] transition-colors duration-200"
>
  <span className="mt-1 text-black">
    →
  </span>

  <span className="text-sm leading-6 group-hover:underline">
    {item.title}
  </span>
</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">
          No pages available at the moment.
        </p>
      )}
    </section>
  );
}

// --------------------------------------------------
// MAIN HTML SITEMAP PAGE
// --------------------------------------------------

export default function Sitemap({
  listings,
  colleges,
  locations,
  institutions,
  blogs,
}) {
  const servicePages = [
    ...listings.map((item) => ({
      title: formatTitle(item.slug),
      url: `/listing/${item.slug}`,
    })),

    ...colleges.map((item) => ({
      title: formatTitle(item.slug),
      url: `/hostels-near-college/${item.slug}`,
    })),

    ...locations.map((item) => ({
      title: formatTitle(item.slug),
      url: `/hostels-near-location/${item.slug}`,
    })),

    ...institutions.map((item) => ({
      title: formatTitle(item.slug),
      url: `/institution/${item.slug}`,
    })),
  ];

  const blogPages = blogs.map((item) => ({
    title: formatTitle(item.slug),
    url: `/blogs/${item.slug}`,
  }));

  return (
    <Layout>
      <Head>
        <title>HTML Sitemap | Student Housing</title>

        <meta
          name="description"
          content="Explore all pages, student accommodation listings, college and location pages, institutions and blogs on Student Housing."
        />

        <meta name="robots" content="index, follow" />
      </Head>

      <main className="bg-white min-h-screen">
        {/* PAGE HEADER */}

        <div className="bg-[#FFF9E9] py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#F8C14C] mb-3">
                Explore Student Housing
              </p>

           <h1 className="text-3xl md:text-5xl font-bold text-black leading-tight">
  Website Sitemap
</h1>

              <p className="mt-4 text-base md:text-lg text-gray-600 leading-7">
                Find everything you need in one place.
                Explore our website pages, student accommodation
                listings, locations, institutions and latest blogs.
              </p>
            </div>
          </div>
        </div>

        {/* SITEMAP CONTENT */}

        <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16">

          <SitemapSection
            title="Website Pages"
            description="Explore the main pages of Student Housing."
            items={staticPages}
          />

          <SitemapSection
            title="Student Accommodation & Services"
            description="Explore hostel listings and accommodation pages across colleges, locations and institutions."
            items={servicePages}
          />

          <SitemapSection
            title="Blogs & Articles"
            description="Read our latest articles, guides and information about student hostel living."
            items={blogPages}
          />

          {/* BOTTOM NOTE */}

          <div className="mt-8 border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-500 leading-6">
              Looking for student accommodation?
              Explore our{" "}
              <Link
                href="/listings"
                className="font-semibold text-[#F8C14C] hover:underline"
              >
                hostel listings
              </Link>{" "}
              to find your perfect student home.
            </p>
          </div>

        </div>
      </main>
    </Layout>
  );
}

// --------------------------------------------------
// SERVER-SIDE DATA FETCHING
// --------------------------------------------------

export async function getServerSideProps() {
  const data = await fetchSitemapData();

  return {
    props: {
      listings: data.listings,
      colleges: data.colleges,
      locations: data.locations,
      institutions: data.institutions,
      blogs: data.blogs,
    },
  };
}
