/** /robots.txt — allow the public site, keep the admin area out of search. */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: "https://www.imvunwa.com/sitemap.xml",
  };
}
