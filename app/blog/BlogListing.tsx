"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import {
  blogCategories,
  type BlogFilterCategory,
  type BlogPostSummary,
} from "@/app/blog/blog-data";

const featuredSlug = "seleksi-nasional-opsi-2026";

export function BlogListing({ posts }: { posts: BlogPostSummary[] }) {
  const [activeCategory, setActiveCategory] =
    useState<BlogFilterCategory>("Semua");

  const featuredPost =
    posts.find((post) => post.slug === featuredSlug) ?? posts[0];
  const filteredPosts =
    activeCategory === "Semua"
      ? posts.filter((post) => post.slug !== featuredPost?.slug)
      : posts.filter((post) => post.category === activeCategory);

  return (
    <>
      <div className="dq-dark-card border-b border-dq-green/10 bg-white">
        <div
          className="dq-container flex gap-2 overflow-x-auto py-4"
          role="group"
          aria-label="Kategori berita"
        >
          {blogCategories.map((label) => {
            const isActive = activeCategory === label;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(label)}
                className={`news-filter-btn min-h-11 shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "active border-dq-green bg-dq-green text-white"
                    : "border-dq-green/15 bg-dq-green-light text-dq-green hover:border-dq-green/35"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {activeCategory === "Semua" && featuredPost && (
        <section className="bg-dq-ivory py-12">
          <div className="dq-container">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="reveal visible dq-dark-card group block overflow-hidden rounded-2xl border border-transparent bg-white shadow-card hover:shadow-card-lg"
            >
              <div className="grid lg:grid-cols-2">
                <div className="photo-interactive relative h-64 lg:h-auto lg:aspect-[720/706]">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 lg:p-10">
                  <div className="mb-4 flex items-center gap-2 text-xs text-dq-warm-gray">
                    <span className="rounded-full bg-dq-gold-light px-3 py-1 font-semibold uppercase text-dq-gold">
                      {featuredPost.category}
                    </span>
                    {featuredPost.date} <span>· Berita Utama</span>
                  </div>
                  <h2 className="mb-4 font-serif text-2xl font-semibold leading-tight text-dq-charcoal group-hover:text-dq-green lg:text-3xl">
                    {featuredPost.title}
                  </h2>
                  <p className="mb-6 leading-relaxed text-dq-warm-gray">
                    {featuredPost.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-dq-green">
                    Baca Selengkapnya <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section
        className={`bg-dq-ivory pb-20 lg:pb-28 ${activeCategory === "Semua" ? "" : "pt-12"}`}
      >
        <div className="dq-container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((item, index) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                style={{ transitionDelay: `${index * 0.08}s` }}
                className="reveal visible card-interactive dq-dark-card group block overflow-hidden rounded-2xl border border-dq-green/10 bg-white hover:shadow-card-lg"
              >
                <div className="photo-interactive relative h-48">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="mb-2 flex items-center gap-2 text-[10px]">
                    <span className="rounded-full bg-dq-green-light px-2 py-0.5 font-semibold text-dq-green">
                      {item.category}
                    </span>
                    <span className="text-dq-warm-gray">{item.date}</span>
                  </div>
                  <h3 className="mb-2 font-serif text-base font-semibold leading-snug text-dq-charcoal group-hover:text-dq-green">
                    {item.title}
                  </h3>
                  <p className="line-clamp-2 text-sm text-dq-warm-gray">
                    {item.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
