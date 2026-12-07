import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, localeUrl } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "en" ? "Contact Future Sphere" : "Контакти Future Sphere",
    description: locale === "en" ? "Send corrections, source suggestions and feedback about Future Sphere." : "Повідомте про помилки, запропонуйте джерело або залиште відгук про Future Sphere.",
    alternates: { canonical: localeUrl(locale, "/contact"), languages: { "uk-UA": localeUrl("uk", "/contact"), "en-US": localeUrl("en", "/contact") } },
  };
}

export default async function ContactPage() {
  const locale = await getLocale();
  const en = locale === "en";
  return <section className="listing-page page-shell legal-page">
    <div className="article-breadcrumb"><Link href={`/${locale}`}>{en ? "Home" : "Головна"}</Link><span>/</span><span>{en ? "Contact" : "Контакти"}</span></div>
    <div className="listing-heading"><div className="section-kicker">FUTURE SPHERE</div><h1>{en ? "Get in touch" : "Зв’язатися з нами"}<span>.</span></h1><p>{en ? "Corrections, feedback and suggestions for original sources are welcome." : "Ми відкриті до повідомлень про помилки, відгуків і пропозицій першоджерел."}</p></div>
    <div className="article-source-note"><b>{en ? "Project feedback" : "Зворотний зв’язок"}</b><p>{en ? "The project does not currently publish a dedicated editorial email address or operate a contact form. For a correction or technical issue, you can open an issue in the public project repository." : "Наразі проєкт не публікує окрему редакційну email-адресу та не має форми зворотного зв’язку. Щоб повідомити про помилку або технічну проблему, можна створити звернення у відкритому репозиторії проєкту."}</p><a href="https://github.com/sportsite7-ctrl/Future-Sphere/issues" target="_blank" rel="noreferrer">{en ? "Open project issue tracker" : "Відкрити звернення до проєкту"} ↗</a></div>
  </section>;
}
