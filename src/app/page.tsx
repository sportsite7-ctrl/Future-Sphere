import type { Metadata } from "next";
import Link from "next/link";
import { NewsCard } from "@/components/news-card";
import { NewsImage } from "@/components/news-image";
import { BrandSymbol } from "@/components/brand-symbol";
import { getCategories, getStories } from "@/lib/content";
import { getLocale, localeUrl } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { localizeStory } from "@/lib/i18n";
import { Pagination } from "@/components/pagination";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const locale = await getLocale();
  const [{ page: pageParam }, stories] = await Promise.all([searchParams, getStories(locale)]);
  const totalPages = Math.max(1, Math.ceil(stories.length / 5));
  const requestedPage = Math.max(1, Number.parseInt(pageParam || "1", 10) || 1);
  const page = Math.min(requestedPage, totalPages);
  const canonicalUrl = new URL(localeUrl(locale, "/"));
  if (page > 1) canonicalUrl.searchParams.set("page", String(page));
  const canonical = canonicalUrl.toString();
  const title = locale === "en" ? "AI News, Research & Tools" : "Новини ШІ, дослідження та інструменти";
  const description = locale === "en"
    ? "Follow the latest AI news, model releases, research and tools with context and links to original sources."
    : "Останні новини штучного інтелекту, нові моделі, дослідження та інструменти з поясненнями й посиланнями на першоджерела.";
  return {
    title: `${title} | Future Sphere`,
    description,
    alternates: {
      canonical,
      ...(page === 1 ? { languages: { "uk-UA": localeUrl("uk", "/"), "en-US": localeUrl("en", "/") } } : {}),
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "Future Sphere",
      title: `${title} | Future Sphere`,
      description,
      locale: locale === "uk" ? "uk_UA" : "en_US",
    },
    twitter: {
      card: "summary",
      title: `${title} | Future Sphere`,
      description,
    },
    robots: stories.some((story) => !story.isDemo) ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function HomePage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const locale = await getLocale();
  const copy = t(locale);
  const pathFor = (path: string) => `/${locale}${path === "/" ? "" : path}`;
  const [{ page: pageParam }, stories, categories] = await Promise.all([searchParams, getStories(locale), getCategories(locale)]);
  const orderedStories = [...stories].sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(orderedStories.length / pageSize));
  const requestedPage = Math.max(1, Number.parseInt(pageParam || "1", 10) || 1);
  const page = Math.min(requestedPage, totalPages);
  const pageStories = orderedStories.slice((page - 1) * pageSize, page * pageSize);
  // Avoid showing the same stock/RSS image more than once on the homepage.
  const seenImages = new Set<string>();
  const distinctPageStories = pageStories.filter((story) => {
    const imageKey = (story.image || "").split("?")[0];
    if (!imageKey) return true;
    if (seenImages.has(imageKey)) return false;
    seenImages.add(imageKey);
    return true;
  });
  const lead = localizeStory(distinctPageStories[0] || orderedStories[0], locale);
  const secondary = distinctPageStories.slice(1, 3).map((story) => localizeStory(story, locale));
  const latest = distinctPageStories.slice(3, 5).map((story) => localizeStory(story, locale));
  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Future Sphere",
    alternateName: "FutureSphere",
    url: "https://future-sphere-henna.vercel.app/"
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData).replace(/</g, "\\u003c") }} />

      <section className="hero-section page-shell">
        <div className="hero-intro">
          <div className="eyebrow"><span className="eyebrow-dot" /> {copy.heroEyebrow} <span className="eyebrow-line" /> {lead.date}</div>
          <h1>{copy.heroTitleA} <span>{copy.heroTitleB}</span></h1>
          <p>{copy.heroText}</p>
          <div className="hero-actions"><Link href={pathFor("/category/ai-models")} className="button-primary">{copy.explore} <span>↗</span></Link><Link href={pathFor("/about")} className="button-quiet">{copy.howItWorks} <span>→</span></Link></div>
        </div>
        <Link href={pathFor(`/article/${lead.slug}`)} className="lead-story">
          <NewsImage src={lead.image} alt={lead.imageAlt} className="lead-image" priority /><div className="lead-overlay" />
          <div className="lead-content">
            <div className="lead-topline"><span className="lead-label">{copy.editorPick}</span><span>{lead.readTime}</span></div>
            <div><span className="lead-category">{lead.category}</span><h2>{lead.title}</h2><p>{lead.excerpt}</p><span className="lead-read">{copy.read} <b>↗</b></span></div>
          </div>
        </Link>
      </section>
      <section className="category-strip page-shell"><div className="section-kicker">{copy.navigation}</div><div className="category-pills">
        {categories.map((category) => <Link key={category.slug} href={pathFor(`/category/${category.slug}`)} className="category-pill">{category.name}<span>↗</span></Link>)}
      </div><form className="strip-search" action={pathFor("/search")}><label className="sr-only" htmlFor="quick-search">{copy.search}</label><input id="quick-search" name="q" type="search" placeholder={locale === "en" ? "Search AI news…" : "Пошук новин про ШІ…"} /><button type="submit" aria-label={copy.search}>↗</button></form></section>
      <section className="content-section page-shell">
        <div className="section-heading"><div><div className="section-kicker">{copy.worthKnowing}</div><h2>{copy.ideas}<span>.</span></h2></div><Link href={pathFor("/news")} className="view-all">{copy.allMaterials} <span>↗</span></Link></div>
        <div className="feature-grid">{secondary.map((story) => <NewsCard key={story.slug} story={story} locale={locale} />)}</div>
      </section>
      <section className="latest-section"><div className="page-shell latest-layout">
        <div className="latest-main"><div className="section-heading"><div><div className="section-kicker">{copy.freshView}</div><h2>{copy.latest}<span>.</span></h2></div>{latest.some((story) => story.isDemo) || lead.isDemo ? <span className="demo-status"><i /> {copy.demoFeed}</span> : <span className="demo-status"><i /> {locale === "en" ? "Published stories" : "Опубліковані матеріали"}</span>}</div>
          <div className="latest-grid">{latest.map((story) => <NewsCard key={story.slug} story={story} locale={locale} />)}</div>
          <Link href={pathFor("/news")} className="text-link all-news-link">{copy.allMaterials} <span>↗</span></Link>
          <Pagination page={page} totalPages={totalPages} basePath="/" locale={locale} />
        </div>
        <aside className="editorial-aside">
          <div className="aside-card aside-note"><span className="aside-number">01 / {locale === "en" ? "PRINCIPLE" : "ПРИНЦИП"}</span><div className="aside-orbit"><span /><i /><b /></div><h3>{copy.lessNoise}<br />{copy.moreUnderstanding}</h3><p>{copy.editorialText}</p><Link href={pathFor("/about")} className="text-link">{copy.editorialApproach} <span>↗</span></Link></div>
          <div className="aside-card aside-topics"><span className="aside-number">{copy.focus}</span><h3>{copy.focusTitle}</h3><ul><li><Link href={pathFor("/category/ai-models")}>{copy.newModels} <span>↗</span></Link></li><li><Link href={pathFor("/category/tools")}>{copy.aiTools} <span>↗</span></Link></li><li><Link href={pathFor("/category/research")}>{copy.openResearch} <span>↗</span></Link></li><li><Link href={pathFor("/category/technology")}>{copy.newTech} <span>↗</span></Link></li></ul></div>
          <div className="aside-card aside-rankings"><div className="aside-rankings-head"><span className="aside-number">{locale === "en" ? "MODEL SNAPSHOT" : "ЗРІЗ РЕЙТИНГУ"}</span><Link href={pathFor("/rankings")}>{locale === "en" ? "Full rankings ↗" : "Усі рейтинги ↗"}</Link></div><h3>{locale === "en" ? "Leading AI models" : "Моделі серед лідерів"}</h3><ol><li><span>Claude Fable 5.2</span><b>65</b></li><li><span>Claude Fable 5.2</span><b>62</b></li><li><span>GPT-6.2 Astra</span><b>62</b></li></ol><p>{locale === "en" ? "Overall capability index · source snapshot, 28 Nov 2026" : "Індекс загальних можливостей · зріз джерела, 28 лист. 2026"}</p></div>
          <div className="aside-card aside-dark"><span className="aside-number">{locale === "en" ? "THE EDITORIAL IDEA" : "РЕДАКЦІЙНИЙ ПІДХІД"}</span><h3>{locale === "en" ? "Less noise. More understanding." : "Менше шуму. Більше розуміння."}</h3><p>{locale === "en" ? "A clear view of what is changing in artificial intelligence — with context and original sources." : "Зрозумілий погляд на зміни у світі штучного інтелекту — з контекстом і першоджерелами."}</p><Link href={pathFor("/about")} className="aside-dark-link">{locale === "en" ? "Our approach" : "Наш підхід"} <span>↗</span></Link></div>
        </aside>
      </div></section>
      <section className="manifesto page-shell"><div className="manifesto-mark"><BrandSymbol large /></div><div><div className="section-kicker">FUTURE SPHERE</div><h2>{copy.manifestoTitle}<br /><span>{copy.manifestoSub}</span></h2></div><p>{copy.manifestoText}</p></section>
    </>
  );
}
