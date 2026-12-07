import type { Metadata } from "next";
import Link from "next/link";
import { NewsCard } from "@/components/news-card";
import { getStories } from "@/lib/content";
import { getLocale } from "@/lib/locale";
import { t, localizeStory } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "en" ? "Search Future Sphere" : "Пошук Future Sphere",
    description: locale === "en" ? "Search AI news, models, tools and research on Future Sphere." : "Пошук новин про ШІ, моделі, інструменти та дослідження на Future Sphere.",
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const { q = "", category = "" } = await searchParams;
  const locale = await getLocale();
  const copy = t(locale);
  const pathFor = (path: string) => `/${locale}${path === "/" ? "" : path}`;
  const query = q.trim().toLocaleLowerCase(locale === "uk" ? "uk" : "en");
  const localized = (await getStories(locale)).map((story) => localizeStory(story, locale));
  const searched = query ? localized.filter((story) => [story.title, story.excerpt, story.category, ...story.body].join(" ").toLocaleLowerCase(locale === "uk" ? "uk" : "en").includes(query)) : [];
  const validCategories = ["ai-models", "tools", "research", "technology", "industry"];
  const activeCategory = validCategories.includes(category) ? category : "";
  const results = activeCategory ? searched.filter((story) => story.categorySlug === activeCategory) : searched;
  const topics = [{slug:"ai-models",uk:"Моделі ШІ",en:"AI models"},{slug:"tools",uk:"Інструменти",en:"Tools"},{slug:"research",uk:"Дослідження",en:"Research"},{slug:"technology",uk:"Технології",en:"Technology"},{slug:"industry",uk:"Індустрія",en:"Industry"}];
  return <section className="listing-page page-shell search-page">
    <div className="article-breadcrumb"><Link href={pathFor("/")}>{copy.home}</Link><span>/</span><span>{copy.search}</span></div>
    <div className="listing-heading"><div className="section-kicker">{locale === "en" ? "FIND WHAT MATTERS" : "ЗНАЙТИ СВОЄ"}</div><h1>{copy.search}<span>.</span></h1><p>{copy.searchIntro}</p></div>
    <form className="search-form" action={`/${locale}/search`}><input type="search" name="q" defaultValue={q} placeholder={copy.searchPlaceholder} aria-label={copy.search} /><button type="submit">{copy.searchButton} <span>↗</span></button></form>
    <nav className="search-shortcuts" aria-label={locale === "en" ? "Filter by topic" : "Фільтр за темою"}>
      {topics.map((topic) => <Link key={topic.slug} href={"/" + locale + "/search?q=" + encodeURIComponent(q) + "&category=" + topic.slug} aria-current={activeCategory === topic.slug ? "true" : undefined} className={activeCategory === topic.slug ? "is-active" : ""}>{locale === "en" ? topic.en : topic.uk}</Link>)}
      {activeCategory && <Link href={"/" + locale + "/search?q=" + encodeURIComponent(q)} className="search-filter-clear">{locale === "en" ? "Clear filter ×" : "Скинути фільтр ×"}</Link>}
    </nav>
    {query && <div className="search-results-label">{copy.searchResults} «{q}» · {results.length}</div>}
    {results.length > 0 ? <div className="listing-grid">{results.map((story) => <NewsCard key={story.slug} story={story} locale={locale} />)}</div> : query ? <div className="empty-state">{copy.noResults} <Link href={pathFor("/news")}>{copy.allNews}</Link>.</div> : <div className="search-hint">{copy.searchHint}</div>}
  </section>;
}
