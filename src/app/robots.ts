import type { MetadataRoute } from "next";

/** A demo shouldn't be in search engines. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
