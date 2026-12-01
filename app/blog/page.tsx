import type { Metadata } from "next";
import { posts, type BlogPostSummary } from "@/app/blog/blog-data";
import { BlogListing } from "@/app/blog/BlogListing";

export const metadata: Metadata = {
  title: "Berita & Kegiatan Daar el-Qolam | Prestasi dan Liputan Resmi",
  description:
    "Kabar terbaru mengenai prestasi santri, kegiatan akademik, riset ilmiah, dan agenda resmi Pondok Pesantren Daar el-Qolam.",
};

const postSummaries: BlogPostSummary[] = posts.map(
  ({ slug, category, date, title, excerpt, image }) => ({
    slug,
    category,
    date,
    title,
    excerpt,
    image,
  }),
);

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-dq-ivory">
      <section className="arabesque-bg bg-dq-green pb-16 pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-dq-gold" />
            <span className="text-xs font-semibold uppercase tracking-wide text-dq-gold">
              Berita &amp; Kegiatan
            </span>
          </div>
          <h1 className="mb-4 font-serif text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            Kabar Terbaru dari
            <br />
            <span className="italic text-dq-gold">Daar el-Qolam</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base text-white/80 lg:text-lg">
            Prestasi santri, kegiatan akademik, dan berbagai liputan terkini
            dari lingkungan pesantren Daar el-Qolam.
          </p>
        </div>
      </section>
      <BlogListing posts={postSummaries} />
    </main>
  );
}
