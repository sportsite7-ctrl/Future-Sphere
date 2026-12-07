import Link from "next/link";
import type { Story } from "@/lib/stories";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { NewsImage } from "@/components/news-image";

export function NewsCard({ story, locale = "uk" }: { story: Story; locale?: Locale }) {
  const copy = t(locale);
  const articleHref = `/${locale}/article/${story.slug}`;
  return (
    <article className="news-card">
      <Link href={articleHref} className="card-image-link" aria-label={story.title}>
        <div className="card-image-wrap"><NewsImage src={story.image} alt={story.imageAlt} className="card-image" /><span className="image-category">{story.category}</span></div>
      </Link>
      <div className="card-copy card-copy-flex">
        <div className="card-meta"><span>{story.date}</span><i /> <span>{story.readTime}</span></div>
        <h3><Link href={articleHref}>{story.title}</Link></h3>
        <p>{story.excerpt}</p>
        <Link className="text-link" href={articleHref}>{copy.readArticle} <span>↗</span></Link>
      </div>
    </article>
  );
}
