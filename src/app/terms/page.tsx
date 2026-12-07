import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, localeUrl } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "en" ? "Terms of Use" : "Умови використання",
    description: locale === "en" ? "Terms for using Future Sphere articles, rankings and website features." : "Умови користування матеріалами, рейтингами та функціями Future Sphere.",
    alternates: { canonical: localeUrl(locale, "/terms"), languages: { "uk-UA": localeUrl("uk", "/terms"), "en-US": localeUrl("en", "/terms") } },
  };
}

export default async function TermsPage() {
  const locale = await getLocale();
  const en = locale === "en";
  return <section className="listing-page page-shell legal-page">
    <div className="article-breadcrumb"><Link href={`/${locale}`}>{en ? "Home" : "Головна"}</Link><span>/</span><span>{en ? "Terms of use" : "Умови використання"}</span></div>
    <div className="listing-heading"><div className="section-kicker">FUTURE SPHERE</div><h1>{en ? "Terms of use" : "Умови використання"}<span>.</span></h1><p>{en ? "Last updated: 7 December 2026" : "Останнє оновлення: 7 грудня 2026 року"}</p></div>
    {en ? <>
      <h2>Using the website</h2><p>Future Sphere provides informational articles, summaries, links to original publications and AI-related rankings. You may browse the site for personal, lawful purposes. Do not attempt to disrupt the service, bypass security measures or misuse its features.</p>
      <h2>Accuracy and updates</h2><p>Technology news and model rankings can change quickly. We aim to identify sources and dates, but information may be incomplete, delayed or later corrected. Rankings are snapshots of the cited sources, not guarantees or endorsements. Check the original source before relying on a result.</p>
      <h2>Third-party material</h2><p>External websites and linked publications are operated by their respective owners. Their content and terms are their responsibility. Trademarks and third-party materials belong to their respective owners.</p>
      <h2>Content and attribution</h2><p>Please retain attribution and links to Future Sphere when referencing our original summaries. Do not republish substantial portions of site content without permission from the relevant rights holder.</p>
      <h2>Changes</h2><p>These terms may be updated as the website develops. Questions can be sent through the <Link href={`/${locale}/contact`}>contact page</Link>.</p>
    </> : <>
      <h2>Користування сайтом</h2><p>Future Sphere публікує інформаційні матеріали, огляди, посилання на першоджерела та рейтинги у сфері штучного інтелекту. Ви можете користуватися сайтом для особистих законних цілей. Не намагайтеся порушувати роботу сервісу, обходити засоби безпеки або зловживати його функціями.</p>
      <h2>Точність та оновлення</h2><p>Новини технологій і рейтинги моделей швидко змінюються. Ми прагнемо зазначати джерела й дати, однак інформація може бути неповною, з’являтися із затримкою або згодом виправлятися. Рейтинги відображають стан зазначених джерел на певний момент і не є гарантією чи рекомендацією. Перед використанням результатів перевіряйте першоджерело.</p>
      <h2>Матеріали третіх сторін</h2><p>Зовнішні сайти та публікації належать їхнім власникам. Вони відповідають за власний вміст і правила. Торговельні марки та матеріали третіх сторін залишаються власністю відповідних правовласників.</p>
      <h2>Вміст та зазначення джерела</h2><p>Посилаючись на оригінальні огляди Future Sphere, зберігайте зазначення авторства й посилання на сайт. Не передруковуйте значні частини матеріалів без дозволу відповідного правовласника.</p>
      <h2>Зміни</h2><p>Умови можуть оновлюватися в міру розвитку сайту. Запитання можна надіслати через <Link href={`/${locale}/contact`}>сторінку контактів</Link>.</p>
    </>}
  </section>;
}
