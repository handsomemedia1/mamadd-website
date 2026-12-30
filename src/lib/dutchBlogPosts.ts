import type { BlogCardData } from "@/lib/blogPosts";

export interface DutchBlogPost {
    slug: string;
    /** Leave out when the article exists in Dutch only. */
    englishSlug?: string;
    title: string;
    metaTitle: string;
    metaDescription: string;
    excerpt: string;
    coverImage: string;
    publishedAt: string;
    updatedAt: string;
    content: string;
}

export const dutchBlogPosts: Record<string, DutchBlogPost> = {
    "nigeriaans-eten-enschede": {
        slug: "nigeriaans-eten-enschede",
        coverImage: "/images/blog/nigerian_food_feast_1789155947282.jpg",
        englishSlug: "nigerian-food-in-enschede-where-to-start",
        title: "Nigeriaans Eten in Enschede: Waar te Beginnen",
        metaTitle: "Nigeriaans eten in Enschede: waar begin je?",
        metaDescription: "Eerste keer Nigeriaans eten in Enschede? Begin met jollof rijst en bakbanaan, probeer daarna fufu met egusi. Zo kies en bestel je.",
        excerpt: "Nieuw met de Nigeriaanse keuken in Twente? Ontdek authentieke West-Afrikaanse smaken, van rokerige jollof rijst tot rijke soepen bij Mama DD's.",
        publishedAt: "2026-02-15T10:00:00.000Z",
        updatedAt: "2026-11-20T12:00:00.000Z",
        content: `Nieuwsgierig naar de West-Afrikaanse keuken in Enschede? Bij Mama DD's African Kitchen koken we huisgemaakte Nigeriaanse gerechten, zoals fufu met egusi en jollof rijst. Of je nu voor het eerst Afrikaans eet of al jaren liefhebber bent: je bent van harte welkom.

## De Rijke Smaken van Nigeria

De Nigeriaanse keuken staat bekend om haar hartverwarmende kruiden, diepe bouillon en langzaam gegaarde stoofschotels. In plaats van overweldigende scherpte draait onze kookstijl om harmonie: zoete rijpe bakbananen, aromatische nootmuskaat, verse gember, knoflook en milde pepers die elk gerecht karakter geven.

Elke maaltijd wordt met zorg bereid volgens traditionele familierecepten. Wij geloven in verse ingrediënten en geduld, precies zoals het thuis in Nigeria hoort.

## Populaire Gerechten om Mee te Beginnen

Weet je niet wat je eerst moet proberen? Begin hiermee:

- **Jollof Rijst**: Het koningsgerecht van West-Afrika. Geurige rijst langzaam gekookt in een rijke saus van tomaten, paprika's en kruiden, geserveerd met malse kip of rundvlees.
- **Gebakken Bakbanaan (Dodo)**: Goudbruin gebakken rijpe bakbanaan. Heerlijk zoet en de perfecte aanvulling bij elk rijst- of soepgerecht.
- **Egusi Soep**: Een traditionele soep bereid met gemalen meloenzaden, bladgroenten en specerijen. Rijk van textuur en vol van smaak.
- **Asun**: Pittig gekruid en geroosterd vlees, een favoriet op Nigeriaanse feesten.

## Afhalen en Bezorging in Enschede

Mama DD's kookt vanuit Waalstraat, Enschede. Je geeft je bestelling vooraf door via WhatsApp. Wij zorgen dat je maaltijd vers en warm klaarstaat om af te halen, of bezorgen hem in de buurt.

Neem een kijkje op onze menukaart en ervaar vandaag nog een warm stukje West-Afrika in Twente!`
    },
    "afrikaans-eten-bestellen-enschede": {
        slug: "afrikaans-eten-bestellen-enschede",
        coverImage: "/menu/plantain-asun-combo.png",
        englishSlug: "nigerian-food-delivery-in-enschede-what-can-you-order",
        title: "Afrikaans Eten Bestellen in Enschede: Mama DD",
        metaTitle: "Afrikaans eten bestellen in Enschede: zo werkt het",
        metaDescription: "Afrikaans eten bestellen in Enschede in 4 stappen via WhatsApp. Afhalen aan de Waalstraat of bezorgen binnen 10 km, maandag tot en met zaterdag.",
        excerpt: "Vers bereid Afrikaans eten bestellen in Enschede? Ontdek ons menu, afhaalopties aan de Waalstraat en lokale bezorging bij Mama DD's African Kitchen.",
        publishedAt: "2026-02-18T10:00:00.000Z",
        updatedAt: "2026-11-20T12:00:00.000Z",
        content: `Zin in een huisgemaakte Afrikaanse maaltijd zonder zelf uren in de keuken te staan? Bij Mama DD's African Kitchen in Enschede bestel je vers bereide Nigeriaanse gerechten om af te halen of te laten bezorgen.

## Hoe Werkt Bestellen bij Mama DD?

Omdat wij al onze maaltijden vers en kleinschalig bereiden, verloopt ons bestelproces persoonlijk en snel:

1. **Kies je gerechten**: Bekijk onze actuele gerechten op de menukaart.
2. **Plaats je bestelling via WhatsApp**: Klik op de bestelknop of stuur direct een bericht via WhatsApp naar +31 6 12988455.
3. **Ontvang bevestiging**: Wij bevestigen de tijd en spreken afhalen of bezorgen met je af.
4. **Geniet van vers eten**: Haal je maaltijd warm op aan de Waalstraat in Enschede, of laat hem thuis bezorgen.

## Wat kun je bestellen?

Op het menu staan onder andere:

- **Rijstgerechten**: Authentieke Jollof Rice en smaakvolle Fried Rice met kip, rundvlees of vis.
- **Traditionele Soepen**: Egusi soep van gemalen meloenzaden, ogbono soep en pittige vis-pepersoep.
- **Bijgerechten & Snacks**: Gebakken bakbanaan (dodo), geroosterde bakbanaan (boli) en gegrilde kip.
- **Catering op Maat**: Geef je een feest, borrel of bijeenkomst in de regio Enschede? Vraag ons naar de mogelijkheden.

## Openingstijden en Locatie

Wij koken van maandag tot en met zaterdag, van 18:00 tot 20:00 uur. Bestel op tijd, dan kunnen we je portie vers bereiden.

Bezoek ons menu en stuur ons vandaag nog een bericht via WhatsApp!`
    },
    "jollof-rijst-bestellen-enschede": {
        slug: "jollof-rijst-bestellen-enschede",
        coverImage: "/images/blog/jollof_rice_chicken_1789154745566.jpg",
        englishSlug: "where-to-get-jollof-rice-in-enschede",
        title: "Jollof Rijst Bestellen in Enschede: Authentiek",
        metaTitle: "Jollof rijst bestellen in Enschede: met kip of vis",
        metaDescription: "Jollof rijst in Enschede met kip, vis of rundvlees, en gebakken bakbanaan erbij. Lees hoe het smaakt en bestel via WhatsApp bij Mama DD's.",
        excerpt: "Zin in jollof rijst in Enschede? Proef de rokerige smaak, langzaam gegaard met malse kip en zoete bakbanaan bij Mama DD's.",
        publishedAt: "2026-02-20T10:00:00.000Z",
        updatedAt: "2026-11-20T12:00:00.000Z",
        content: `Jollof rijst is zonder twijfel het meest iconische gerecht van West-Afrika. Wie het eenmaal geproefd heeft, vergeet de rijke, licht rokerige smaak en geurige kruidenmelange nooit meer. Bij Mama DD's African Kitchen in Enschede koken we onze jollof rijst precies zoals het hoort: met geduld, passie en eerlijke ingrediënten.

## Wat Maakt Onze Jollof Rijst Zo Bijzonder?

Echte Nigeriaanse jollof rijst ontleent zijn karakter aan de basis: een langzaam ingekookte saus van rijpe tomaten, rode paprika's, uien en verse pepers. De rijstkorrels absorberen deze saus volledig tijdens het sudderen, waardoor elke hap doordrenkt is van diepe smaak.

De kenmerkende rokerige toets – een traditie van feestelijke houtvuurbereidingen – zorgt voor die onweerstaanbare geur die direct de eetlust opwekt.

## Keuzes en Combinaties

Je kunt onze jollof rijst combineren met deze bijgerechten:

- **Met Gekruide Kip of Rundvlees**: Mals gemarineerd vlees dat perfect aansluit bij de gekruide rijst.
- **Met Gebakken Bakbanaan (Dodo)**: De zoete, zachte smaak van warme bakbanaan vormt het perfecte contrast met de hartige rijst.
- **Vegetarische Opties**: Wil je vegetarisch eten? Vraag bij je bestelling hoe de rijst die dag is bereid, of kies een van de vegetarische gerechten op het menu.

## Jollof rijst bestellen

Wij koken aan de Waalstraat in Enschede van maandag tot en met zaterdag. Stuur ons een bericht via WhatsApp om je portie te reserveren.

Bekijk ons menu en geef je bestelling door.`
    },
    "fufu-egusi-bestellen-enschede": {
        slug: "fufu-egusi-bestellen-enschede",
        coverImage: "/menu/egusi-soup.png",
        title: "Fufu en Egusi Bestellen in Enschede",
        metaTitle: "Fufu en egusi bestellen in Enschede | Mama DD's",
        metaDescription: "Fufu met egusi bestellen in Enschede? Kies je fufu, soep en vlees of vis, en bestel via WhatsApp. Afhalen, of bezorgen binnen 10 km.",
        excerpt: "Eba, poundo yam, semo of amala? Zo kies je je fufu, en zo bestel je hem met egusi soep bij Mama DD's.",
        publishedAt: "2026-12-30T10:00:00.000Z",
        updatedAt: "2026-12-30T10:00:00.000Z",
        content: `**Bij Mama DD's African Kitchen in Enschede bestel je fufu met egusi soep via WhatsApp. Je kiest een soort fufu, een soep en rundvlees, kip of vis. Afhalen doe je aan de Waalstraat. Bezorgen kan binnen 10 km.**

## Welke fufu kies je?

Fufu is een zachte bal deeg die je in soep doopt. Op ons menu staan verschillende soorten:

| Soort | Gemaakt van | Zo is het |
|---|---|---|
| Eba | Garri (geroosterde cassave) | Stevig, licht zuur |
| Poundo yam | Yammeel | Glad en elastisch |
| Semo | Tarwegriesmeel | Zacht en mild |
| Amala | Gedroogd yammeel | Donker, zacht, aards |
| Banku | Gefermenteerde mais en cassave | Zurig, uit Ghana |

Nog nooit fufu gegeten? Semo en poundo yam zijn mild en daarom een makkelijk begin.

## Wat is egusi soep?

Egusi is een dikke Nigeriaanse soep van gemalen meloenzaden, met bladgroente, peper en palmolie. De smaak is hartig en een beetje nootachtig. Je eet hem niet met een lepel, maar met stukjes fufu.

Liever een andere soep? Ogbono is gemaakt van gemalen pitten van de wilde mango. Die soep trekt draden, en juist dat vinden veel mensen lekker.

## Zo bestel je

1. Bekijk het [menu met prijzen](/nl/menu).
2. Zet je fufu in de winkelwagen, of stuur een bericht via WhatsApp naar +31 6 12988455.
3. Schrijf erbij welke soep je wilt, en of je rundvlees, kip of vis kiest.
4. Wacht op de bevestiging met de tijd.
5. Haal je eten warm op, of laat het bezorgen.

We koken van maandag tot en met zaterdag, van 18:00 tot 20:00 uur. Op zondag zijn we dicht.

## Zo eet je fufu

Was je handen en eet met je rechterhand. Pak een klein stukje fufu, rol er een balletje van en druk er met je duim een kuiltje in. Schep daarmee wat soep op en slik het door zonder veel te kauwen. Met een lepel of vork mag ook.

## Veelgestelde vragen

**Is fufu met egusi pittig?**
Fufu zelf is niet pittig. De soep kan wel pittig zijn. Laat het bij je bestelling weten als je het liever mild hebt.

**Wat kost bezorgen?**
Dat hangt af van je adres. Mama DD laat het je via WhatsApp weten voordat je bestelling vaststaat.

**Ik heb een allergie. Kan ik fufu met egusi eten?**
Meld je allergie altijd voordat je bestelt. Semo is gemaakt van tarwe, en in Nigeriaanse soepen zit vaak vis of gedroogde garnaal. Lees ook onze [pagina over allergenen](/allergens).`
    }
};

/** The Dutch articles as cards, for the overview and the "Lees verder" list. */
export const dutchBlogCards: BlogCardData[] = Object.values(dutchBlogPosts).map((post) => ({
    href: `/nl/blog/${post.slug}`,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    image: post.coverImage,
    topic: "enschede",
    date: post.publishedAt,
    minutes: Math.max(1, Math.ceil(post.content.split(/\s+/).length / 200)),
}));
