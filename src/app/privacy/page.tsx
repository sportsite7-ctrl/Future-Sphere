import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, localeUrl } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "en" ? "Privacy Policy" : "Політика конфіденційності",
    description: locale === "en" ? "How Future Sphere handles information when you use the website." : "Як Future Sphere працює з інформацією під час користування сайтом.",
    alternates: { canonical: localeUrl(locale, "/privacy"), languages: { "uk-UA": localeUrl("uk", "/privacy"), "en-US": localeUrl("en", "/privacy") } },
  };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const en = locale === "en";
  return <section className="listing-page page-shell legal-page">
    <div className="article-breadcrumb"><Link href={`/${locale}`}>{en ? "Home" : "Головна"}</Link><span>/</span><span>{en ? "Privacy policy" : "Політика конфіденційності"}</span></div>
    <div className="listing-heading"><div className="section-kicker">FUTURE SPHERE</div><h1>{en ? "Privacy policy" : "Політика конфіденційності"}<span>.</span></h1><p>{en ? "Last updated: 7 December 2026" : "Останнє оновлення: 7 грудня 2026 року"}</p></div>
    {en ? <>
      <h2>What this policy covers</h2><p>This notice describes the current Future Sphere website. The site currently provides public articles, rankings and search. It does not currently offer account registration, user profiles, comments or a newsletter subscription.</p>
      <h2>Information you provide</h2><p>You can browse public pages without creating an account. Search terms are included in the page URL as a query parameter so the results can be displayed and shared. Please do not include sensitive or private information in search queries.</p>
      <h2>Technical information and hosting</h2><p>Like other websites, the hosting and infrastructure providers may process technical information needed to deliver, protect and maintain the service, such as request data and security logs. Their own privacy terms govern their processing. Future Sphere does not control the policies of those providers.</p>
      <h2>External sources</h2><p>Articles may link to original publishers and other external websites. When you follow those links, the destination site's privacy policy applies.</p>
      <h2>Changes and contact</h2><p>This notice may be updated as features change. For questions or corrections, use the <Link href={`/${locale}/contact`}>contact page</Link>.</p>
    </> : <>
      <h2>Про цю політику</h2><p>Цей документ описує поточну роботу сайту Future Sphere. Наразі сайт містить відкриті матеріали, рейтинги та пошук. Реєстрація облікових записів, профілі користувачів, коментарі та підписка на розсилку поки що не доступні.</p>
      <h2>Інформація, яку ви надаєте</h2><p>Перегляд відкритих сторінок не потребує створення облікового запису. Пошуковий запит передається в адресі сторінки як параметр URL, щоб показати й за потреби поширити результати. Не вводьте в пошук конфіденційну або чутливу інформацію.</p>
      <h2>Технічна інформація та хостинг</h2><p>Як і інші сайти, провайдери хостингу та інфраструктури можуть обробляти технічні дані, необхідні для роботи, захисту й підтримки сервісу, зокрема дані запитів і журнали безпеки. До такої обробки застосовуються політики відповідних провайдерів; Future Sphere не контролює їхні правила.</p>
      <h2>Зовнішні джерела</h2><p>Матеріали можуть містити посилання на першоджерела та інші зовнішні сайти. Після переходу на них діє політика конфіденційності відповідного ресурсу.</p>
      <h2>Оновлення та зв’язок</h2><p>Цей документ може змінюватися разом із функціями сайту. Для запитань або повідомлень про помилки скористайтеся <Link href={`/${locale}/contact`}>сторінкою контактів</Link>.</p>
    </>}
  </section>;
}
