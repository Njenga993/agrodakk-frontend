import type { Metadata } from "next";
import Link from "next/link";
import { getBlogs } from "@/lib/api";
import { getStrapiURL } from "@/lib/strapi";
import { formatDate, readingTime } from "@/lib/blog";
import PageHero, { Accent } from "@/components/layout/PageHero";
import NewsletterForm from "@/components/blog/NewsletterForm";
import LeafMark from "@/components/brand/LeafMark";

export const metadata: Metadata = {
  title: "Blog | Agrodakk Foods Ltd",
  description:
    "Market insights, sustainable agriculture updates and stories from Kenya's farming communities, from the Agrodakk Foods team in Kitale.",
};

const cover = (b: any) => b.coverImage?.url || b.images?.[0]?.url;
const coverAlt = (b: any) => b.coverImage?.alternativeText || b.images?.[0]?.alternativeText || b.title;

export default async function BlogPage() {
  let blogs: any[] = [];
  try {
    blogs = (await getBlogs()).data || [];
  } catch (e) {}

  const [lead, ...rest] = blogs;

  return (
    <main style={{ background: "var(--surface)" }}>
      <PageHero
        eyebrow="Insights & stories"
        title={
          <>
            Notes from <Accent>the field.</Accent>
          </>
        }
        description="Market insights, sustainable agriculture updates and stories from the heart of Kenya's farming communities."
        image="/images/gallery/leaves-drying.webp"
        imagePosition="center 50%"
        curveColor="#f6f8fc"
        compact
      />

      <section className="relative z-10 -mt-14 md:-mt-20 pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          {!lead ? (
            <div className="text-center rounded-[28px] bg-white py-24 px-6" style={{ border: "1px solid var(--line)" }}>
              <p className="font-display text-2xl mb-2" style={{ color: "var(--navy)" }}>Articles coming soon</p>
              <p style={{ color: "var(--body)" }}>We're writing stories about agriculture and our journey. Check back soon.</p>
            </div>
          ) : (
            <>
              {/* ── Lead story ── */}
              <Link
                href={`/blog/${lead.slug}`}
                className="group grid lg:grid-cols-2 rounded-[28px] bg-white overflow-hidden mb-8 transition-shadow hover:shadow-[0_40px_70px_-35px_rgba(5,40,124,0.4)]"
                style={{ border: "1px solid var(--line)", boxShadow: "0 30px 60px -30px rgba(5,40,124,0.3)" }}
              >
                <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden" style={{ background: "var(--navy-50)" }}>
                  {cover(lead) && (
                    <img src={getStrapiURL(cover(lead))} alt={coverAlt(lead)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  )}
                  <span className="absolute top-5 left-5 text-xs font-bold uppercase tracking-[0.14em] rounded-full px-3.5 py-1.5 text-white" style={{ background: "var(--green)" }}>
                    Latest
                  </span>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-sm mb-5" style={{ color: "var(--muted)" }}>
                    <span>{formatDate(lead.publishedDate)}</span>
                    <span className="w-1 h-1 rounded-full" style={{ background: "var(--line)" }} />
                    <span>{readingTime(lead.content)} min read</span>
                  </div>
                  <h2 className="leading-[1.1] mb-5 transition-colors group-hover:text-[#0e6d2f]" style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)", color: "var(--navy)" }}>
                    {lead.title}
                  </h2>
                  <p className="text-lg leading-relaxed mb-8 line-clamp-3" style={{ color: "var(--body)" }}>
                    {lead.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-6" style={{ borderTop: "1px dashed var(--line)" }}>
                    <span className="text-sm font-medium" style={{ color: "var(--navy-900)" }}>{lead.author ? `By ${lead.author}` : "Agrodakk team"}</span>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--green)" }}>
                      Read article
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>

              {/* ── Grid ── */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((blog) => (
                  <Link
                    key={blog.documentId}
                    href={`/blog/${blog.slug}`}
                    className="group flex flex-col rounded-[26px] bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-24px_rgba(5,40,124,0.35)]"
                    style={{ border: "1px solid var(--line)" }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden" style={{ background: "var(--navy-50)" }}>
                      {cover(blog) && (
                        <img src={getStrapiURL(cover(blog))} alt={coverAlt(blog)} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                      )}
                      <span className="absolute top-4 left-4 text-xs font-semibold rounded-full px-3 py-1.5 bg-white/95" style={{ color: "var(--navy)" }}>
                        {formatDate(blog.publishedDate)}
                      </span>
                    </div>
                    <div className="flex flex-col flex-1 p-7">
                      <h3 className="font-display text-xl md:text-2xl leading-snug mb-3 transition-colors group-hover:text-[#0e6d2f]" style={{ color: "var(--navy-900)" }}>
                        {blog.title}
                      </h3>
                      <p className="text-sm leading-relaxed line-clamp-3 mb-6 flex-1" style={{ color: "var(--body)" }}>
                        {blog.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-5 text-xs" style={{ borderTop: "1px dashed var(--line)", color: "var(--muted)" }}>
                        <span>{blog.author ? `By ${blog.author}` : "Agrodakk team"}</span>
                        <span>{readingTime(blog.content)} min read</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="relative rounded-[32px] overflow-hidden px-8 py-14 md:px-14 md:py-16 grid lg:grid-cols-2 gap-10 items-center text-white" style={{ background: "linear-gradient(150deg, var(--navy) 0%, var(--navy-950) 100%)" }}>
            <LeafMark className="absolute -left-12 -top-10 w-[340px] opacity-[0.06] pointer-events-none" leafColor="#ffffff" stemColor="#ffffff" />
            <div className="relative">
              <span className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "#9fd4b0" }}>Stay updated</span>
              <h2 className="mt-4 mb-3 leading-tight" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)" }}>
                Farm-fresh insights, <span className="italic" style={{ color: "var(--green-400)" }}>in your inbox.</span>
              </h2>
              <p style={{ color: "rgba(221,229,245,0.78)" }}>Updates on new products, agricultural insights and partnerships. No spam.</p>
            </div>
            <div className="relative">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
