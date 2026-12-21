import Link from "next/link";
import { getFeaturedBlogs } from "@/lib/api";
import { getStrapiURL } from "@/lib/strapi";

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default async function FeaturedBlogs() {
  let blogs: any[] = [];
  try {
    const res = await getFeaturedBlogs();
    blogs = res.data || [];
  } catch (e) {
    console.log("Blogs loading...");
  }

  if (blogs.length === 0) return null;

  return (
    <section className="py-24 md:py-28" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] rounded-full px-3.5 py-1.5 mb-6"
              style={{ background: "var(--navy-50)", color: "var(--navy)", border: "1px solid var(--navy-100)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--navy)" }} />
              Insights & stories
            </span>
            <h2 className="leading-[1.08]" style={{ fontSize: "clamp(2.1rem, 4vw, 3.3rem)", color: "var(--navy)" }}>
              Notes from <span className="italic" style={{ color: "var(--green)" }}>the field.</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 self-start md:self-auto text-sm font-semibold rounded-full px-6 py-3 transition-colors hover:bg-[#05287c] hover:text-white"
            style={{ color: "var(--navy)", border: "1.5px solid var(--navy)" }}
          >
            All articles
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {blogs.map((blog: any, i: number) => {
            const imageUrl = blog.coverImage?.url || blog.images?.[0]?.url;
            const imageAlt = blog.coverImage?.alternativeText || blog.images?.[0]?.alternativeText || blog.title;
            const lead = i === 0;

            return (
              <Link
                key={blog.documentId}
                href={`/blog/${blog.slug}`}
                className={`group relative flex flex-col rounded-[26px] overflow-hidden bg-white transition-shadow duration-300 hover:shadow-[0_28px_50px_-24px_rgba(5,40,124,0.35)] ${lead ? "lg:col-span-3" : "lg:col-span-2"}`}
                style={{ border: "1px solid var(--line)" }}
              >
                <div className={`relative overflow-hidden ${lead ? "aspect-[16/9]" : "aspect-[4/3]"}`} style={{ background: "var(--navy-50)" }}>
                  {imageUrl && (
                    <img
                      src={getStrapiURL(imageUrl)}
                      alt={imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  )}
                  {blog.publishedDate && (
                    <span
                      className="absolute top-4 left-4 text-xs font-semibold rounded-full px-3.5 py-1.5 bg-white/95"
                      style={{ color: "var(--navy)" }}
                    >
                      {formatDate(blog.publishedDate)}
                    </span>
                  )}
                </div>

                <div className="flex flex-col flex-1 p-7">
                  {blog.category && (
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] mb-3" style={{ color: "var(--green)" }}>
                      {blog.category}
                    </span>
                  )}
                  <h3
                    className={`font-display leading-snug mb-3 transition-colors group-hover:text-[#0e6d2f] ${lead ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}
                    style={{ color: "var(--navy-900)" }}
                  >
                    {blog.title}
                  </h3>
                  <p className="text-sm leading-relaxed line-clamp-2 mb-6 flex-1" style={{ color: "var(--body)" }}>
                    {blog.excerpt || "Discover insights into sustainable agriculture and the journey of Kenyan produce."}
                  </p>
                  <div className="flex items-center justify-between pt-5" style={{ borderTop: "1px dashed var(--line)" }}>
                    <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>
                      {blog.author ? `By ${blog.author}` : "Agrodakk team"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--green)" }}>
                      Read
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
