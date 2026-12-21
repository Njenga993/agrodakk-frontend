import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlog, getBlogs } from "@/lib/api";
import { getStrapiURL } from "@/lib/strapi";
import { formatDate, parseBlocks, readingTime } from "@/lib/blog";
import LeafMark from "@/components/brand/LeafMark";

export async function generateStaticParams() {
  const res = await getBlogs().catch(() => ({ data: [] }));
  return (res.data || []).map((blog: any) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog: any = (await getBlog(slug).catch(() => ({ data: [] }))).data?.[0];
  if (!blog) return {};
  return { title: `${blog.title} | Agrodakk Foods`, description: blog.excerpt || undefined };
}

const SITE_URL = "https://agrodakk.com";

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog: any = (await getBlog(slug).catch(() => ({ data: [] }))).data?.[0];
  if (!blog) notFound();

  const all: any[] = (await getBlogs().catch(() => ({ data: [] }))).data || [];
  const more = all.filter((b) => b.slug !== blog.slug).slice(0, 3);

  const coverUrl = blog.coverImage?.url || blog.images?.[0]?.url;
  const coverAlt = blog.coverImage?.alternativeText || blog.images?.[0]?.alternativeText || blog.title;
  const blocks = parseBlocks(blog.content);
  const minutes = readingTime(blog.content);

  const url = `${SITE_URL}/blog/${blog.slug}/`;
  const share = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${blog.title} ${url}`)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(url)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  ];

  return (
    <main className="bg-white">
      {/* ── Header ── */}
      <section className="relative overflow-hidden" style={{ background: "var(--navy-950)" }}>
        <LeafMark className="absolute -right-20 top-10 w-[480px] opacity-[0.06] pointer-events-none hidden lg:block" leafColor="#ffffff" stemColor="#ffffff" />
        <div className="relative max-w-4xl mx-auto px-5 lg:px-8 pt-16 md:pt-24 pb-40 md:pb-56 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm mb-8" style={{ color: "rgba(221,229,245,0.6)" }} aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-white">Blog</Link>
          </nav>
          <h1 className="leading-[1.08] text-white mb-8" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", letterSpacing: "-0.03em" }}>
            {blog.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm" style={{ color: "rgba(221,229,245,0.75)" }}>
            {blog.author && (
              <span className="inline-flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-white" style={{ background: "var(--green)" }}>
                  {blog.author.charAt(0).toUpperCase()}
                </span>
                <span className="text-white font-medium">{blog.author}</span>
              </span>
            )}
            <span>{formatDate(blog.publishedDate, true)}</span>
            <span className="w-1 h-1 rounded-full" style={{ background: "rgba(221,229,245,0.4)" }} />
            <span>{minutes} min read</span>
          </div>
        </div>
      </section>

      {/* ── Cover ── */}
      {coverUrl && (
        <div className="relative z-10 max-w-5xl mx-auto px-5 lg:px-8 -mt-28 md:-mt-40">
          <div className="rounded-[28px] overflow-hidden aspect-[16/9]" style={{ background: "var(--navy-50)", boxShadow: "0 40px 80px -40px rgba(5,40,124,0.45)" }}>
            <img src={getStrapiURL(coverUrl)} alt={coverAlt} className="w-full h-full object-cover" />
          </div>
        </div>
      )}

      {/* ── Body ── */}
      <article className="max-w-3xl mx-auto px-5 lg:px-8 py-16 md:py-20">
        {blog.excerpt && (
          <p className="font-display text-2xl md:text-[1.7rem] leading-snug mb-10 pb-10" style={{ color: "var(--navy)", borderBottom: "1px solid var(--line)" }}>
            {blog.excerpt}
          </p>
        )}
        <div className="space-y-6 text-[17px] md:text-lg leading-[1.8]" style={{ color: "var(--body)" }}>
          {blocks.map((b, i) => {
            if (b.kind === "h2")
              return <h2 key={i} className="font-display text-3xl pt-6" style={{ color: "var(--navy)" }}>{b.text}</h2>;
            if (b.kind === "h3")
              return <h3 key={i} className="font-display text-2xl pt-4" style={{ color: "var(--navy-900)" }}>{b.text}</h3>;
            if (b.kind === "ul")
              return (
                <ul key={i} className="space-y-3 rounded-[22px] p-6 md:p-7" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
                  {b.items.map((item, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="flex-shrink-0 mt-2.5 w-2 h-2 rounded-full" style={{ background: "var(--green)" }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            return <p key={i}>{b.text}</p>;
          })}
        </div>

        {/* Share */}
        <div className="mt-14 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={{ borderTop: "1px solid var(--line)" }}>
          <span className="text-sm font-semibold" style={{ color: "var(--navy-900)" }}>Share this article</span>
          <div className="flex flex-wrap gap-2">
            {share.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#05287c] hover:text-white"
                style={{ color: "var(--navy)", border: "1.5px solid var(--navy-100)" }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </article>

      {/* ── More articles ── */}
      {more.length > 0 && (
        <section className="py-20" style={{ background: "var(--surface)" }}>
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="flex items-end justify-between gap-6 mb-10">
              <h2 className="leading-[1.08]" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)", color: "var(--navy)" }}>
                Keep <span className="italic" style={{ color: "var(--green)" }}>reading.</span>
              </h2>
              <Link href="/blog" className="text-sm font-semibold rounded-full px-6 py-3 transition-colors hover:bg-[#05287c] hover:text-white" style={{ color: "var(--navy)", border: "1.5px solid var(--navy)" }}>
                All articles
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {more.map((b) => {
                const c = b.coverImage?.url || b.images?.[0]?.url;
                return (
                  <Link key={b.documentId} href={`/blog/${b.slug}`} className="group flex flex-col rounded-[26px] bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-24px_rgba(5,40,124,0.35)]" style={{ border: "1px solid var(--line)" }}>
                    <div className="aspect-[16/10] overflow-hidden" style={{ background: "var(--navy-50)" }}>
                      {c && <img src={getStrapiURL(c)} alt={b.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />}
                    </div>
                    <div className="p-6">
                      <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>{formatDate(b.publishedDate)} · {readingTime(b.content)} min read</p>
                      <h3 className="font-display text-xl leading-snug transition-colors group-hover:text-[#0e6d2f]" style={{ color: "var(--navy-900)" }}>{b.title}</h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
