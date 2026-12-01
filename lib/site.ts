export const SITE_URL = "https://dq-rebranding.netlify.app";

export function buildBlogPostUrl(slug: string): string {
  return `${SITE_URL}/blog/${slug}`;
}

export function buildBlogShareHref(title: string, slug: string): string {
  const url = buildBlogPostUrl(slug);
  return `https://wa.me/?text=${encodeURIComponent(`${title} - ${url}`)}`;
}
