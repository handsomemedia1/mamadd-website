import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import type { BlogCardData } from "@/lib/blogPosts";

type Goal = "order" | "catering";

const text = {
    en: {
        order: ["Taste it in Enschede", "Mama DD's cooks Monday to Saturday, 18:00 to 20:00. Pick it up on Waalstraat, or have it delivered within 10 km.", "See the menu and prices", "Hi Mama DD! I was reading your article and would like to order:"],
        catering: ["Planning a party or event?", "Tell Mama DD the date, the number of guests and the dishes you like. You'll get a price for your group.", "See the dishes", "Hi Mama DD! I'm planning an event and would like to ask about catering. Date and number of guests:"],
        ask: "Ask on WhatsApp",
        more: "Read next",
        all: "All articles",
    },
    nl: {
        order: ["Proef het in Enschede", "Mama DD's kookt van maandag tot en met zaterdag, van 18:00 tot 20:00. Afhalen aan de Waalstraat of bezorgen binnen 10 km.", "Bekijk menu en prijzen", "Hoi Mama DD! Ik las je artikel en wil graag bestellen:"],
        catering: ["Een feest of evenement?", "Laat Mama DD weten op welke datum, met hoeveel gasten en welke gerechten je wilt. Je krijgt een prijs voor je groep.", "Bekijk de gerechten", "Hoi Mama DD! Ik plan een feest en heb een vraag over catering. Datum en aantal gasten:"],
        ask: "Vraag het via WhatsApp",
        more: "Lees verder",
        all: "Alle artikelen",
    },
    de: {
        order: ["Probier es in Enschede", "Mama DD's kocht von Montag bis Samstag, 18:00 bis 20:00 Uhr. Abholung an der Waalstraat oder Lieferung im Umkreis von 10 km.", "Speisekarte und Preise", "Hallo Mama DD! Ich möchte gerne bestellen:"],
        catering: ["Eine Feier oder ein Event?", "Nenn Mama DD das Datum, die Zahl der Gäste und deine Wunschgerichte. Du bekommst einen Preis für deine Gruppe.", "Gerichte ansehen", "Hallo Mama DD! Ich plane eine Feier und habe eine Frage zum Catering. Datum und Gäste:"],
        ask: "Per WhatsApp fragen",
        more: "Weiterlesen",
        all: "Alle Artikel",
    },
};

/** The next step that belongs to the article: order a meal, or ask about catering. */
export function ArticleOffer({ goal, language = "en" }: { goal: Goal; language?: "en" | "nl" | "de" }) {
    const t = text[language];
    const [title, body, button, message] = t[goal];
    const menu = language === "nl" ? "/nl/menu" : "/menu";
    return (
        <aside className="clay-card-warm p-6 md:p-8 mt-10" aria-label={title}>
            <h2 className="text-xl md:text-2xl font-bold mb-2" style={{ fontFamily: "var(--font-heading)" }}>{title}</h2>
            <p className="text-sm md:text-base leading-relaxed mb-5" style={{ color: "var(--color-text-light)" }}>{body}</p>
            <div className="flex flex-wrap gap-3">
                <Link href={menu} className="clay-button clay-button-primary text-sm">{button}</Link>
                <a
                    href={`https://wa.me/31612988455?text=${encodeURIComponent(message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clay-button text-sm"
                    style={{ background: "#25D366", color: "#08260F" }}
                >
                    {t.ask}
                </a>
            </div>
        </aside>
    );
}

export function ReadNext({ posts, language = "en" }: { posts: BlogCardData[]; language?: "en" | "nl" }) {
    if (posts.length === 0) return null;
    const t = text[language];
    return (
        <section className="mt-14 pt-8 border-t" style={{ borderColor: "var(--color-border)" }}>
            <div className="flex items-baseline justify-between gap-4 mb-5">
                <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>{t.more}</h2>
                <Link href={language === "nl" ? "/nl/blog" : "/blog"} className="underline text-sm" style={{ color: "var(--color-primary-light)" }}>{t.all}</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {posts.map((post) => <BlogCard key={post.slug} post={post} language={language} heading="h3" />)}
            </div>
        </section>
    );
}
