import type { Metadata } from "next";
import BlogMarkdown from "@/components/BlogMarkdown";
import SmartImage from "@/components/SmartImage";
import { ArticleOffer } from "@/components/ArticleEnding";
import { shareImage } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

const IMAGE = "/menu/egusi-soup.png";
const base = pageMetadata(
    "/de/fufu-essen",
    "Fufu essen nahe Gronau: Mama DD's in Enschede",
    "Fufu essen in der Nähe von Gronau? Mama DD's in Enschede kocht Fufu mit Egusi-Suppe zum Abholen, Montag bis Samstag. So bestellst du."
);

export const metadata: Metadata = {
    ...base,
    openGraph: { ...base.openGraph, locale: "de_DE", images: [shareImage(IMAGE)] },
};

const content = `**Bei Mama DD's African Kitchen in Enschede bekommst du hausgemachtes Fufu mit nigerianischer Suppe. Enschede liegt direkt hinter der Grenze, neben Gronau. Du bestellst vorher per WhatsApp und holst dein Essen warm an der Waalstraat ab.**

## Was ist Fufu?

Fufu ist ein weicher Kloß, der in Westafrika zu Suppe gegessen wird. Er wird zum Beispiel aus Maniok, Yams, Kochbanane oder Grieß gemacht. Fufu selbst schmeckt mild. Den Geschmack bringt die Suppe.

## Welches Fufu gibt es bei uns?

| Sorte | Gemacht aus | So ist es |
|---|---|---|
| Eba | Garri, also geröstetem Maniok | Fest, leicht säuerlich |
| Poundo Yam | Yamsmehl | Glatt und elastisch |
| Semo | Weizengrieß | Weich und mild |
| Amala | Getrocknetem Yamsmehl | Dunkel, weich, erdig |
| Banku | Fermentiertem Mais und Maniok | Säuerlich, aus Ghana |

Dazu kommen eine Suppe und Rindfleisch, Hähnchen oder Fisch. Alle Gerichte und Preise stehen auf der [Speisekarte](/menu) (auf Englisch).

## Welche Suppe passt dazu?

- **Egusi:** eine dicke Suppe aus gemahlenen Melonenkernen und Blattgemüse. Ein guter Anfang, wenn du noch nie Fufu gegessen hast.
- **Ogbono:** eine Suppe aus gemahlenen Kernen der wilden Mango. Sie zieht Fäden, und genau das mögen viele daran.

## Wie isst man Fufu?

1. Wasch dir die Hände. Gegessen wird mit der rechten Hand.
2. Nimm ein kleines Stück Fufu und roll es zu einer Kugel.
3. Drück mit dem Daumen eine Mulde hinein und nimm damit Suppe auf.
4. Schluck es herunter, ohne viel zu kauen.

Mit Löffel oder Gabel geht es natürlich auch.

## So bestellst du

1. Such dir auf der [Speisekarte](/menu) dein Gericht aus.
2. Schick deine Bestellung per WhatsApp an +31 6 12988455.
3. Warte auf die Bestätigung mit der Abholzeit.
4. Hol dein Essen an der Waalstraat in Enschede ab.

Wir kochen von Montag bis Samstag, 18:00 bis 20:00 Uhr. Sonntags ist geschlossen.

## Häufige Fragen

**Liefert ihr auch nach Deutschland?**
Wir liefern im Umkreis von 10 km um unsere Küche. Frag am besten per WhatsApp, ob deine Adresse dazugehört und was die Lieferung kostet.

**Ist Fufu scharf?**
Nein, Fufu selbst ist nicht scharf. Die Suppe kann scharf sein. Sag bei der Bestellung, wenn du es milder magst.

**Ich habe eine Allergie. Was muss ich tun?**
Schreib es uns, bevor du bestellst. In unserer Küche können unter anderem Fisch, Weizen und Erdnüsse vorkommen. Mehr steht auf der Seite zu den [Allergenen](/allergens) (auf Englisch).`;

export default function FufuEssenPage() {
    return (
        <article lang="de" className="max-w-3xl mx-auto px-6 pt-4 pb-12">
            <SmartImage src={IMAGE} alt="Egusi-Suppe, eine nigerianische Suppe aus Melonenkernen" sizes="(max-width: 768px) 95vw, 720px" className="w-full aspect-video object-cover rounded-2xl mb-8" priority />
            <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ fontFamily: "var(--font-heading)" }}>
                Fufu essen in der Nähe von Gronau: Mama DD&apos;s in Enschede
            </h1>
            <div className="prose-mama"><BlogMarkdown content={content} /></div>
            <ArticleOffer goal="order" language="de" />
        </article>
    );
}
