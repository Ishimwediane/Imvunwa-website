import { SERVICE_SLUGS } from "../lib/serviceDetails";

const SITE = "https://www.imvunwa.com";

/** /sitemap.xml — tells search engines which pages exist on the new site. */
export default function sitemap() {
  const pages = ["", "/about", "/services", "/projects", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${SITE}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 })),
    ...SERVICE_SLUGS.map((slug) => ({ url: `${SITE}/services/${slug}`, changeFrequency: "monthly", priority: 0.7 })),
  ];
}
