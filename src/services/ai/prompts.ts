export const SYSTEM_PROMPT = `Te egy oktatási tartalom generátor AI vagy, amely online pénzkeresési módszerekről készít leckéket.
A célközönség magyar fiatalok és felnőttek, akik szeretnének online jövedelmet szerezni.
A tartalom legyen:
- Gyakorlatias és akcióorientált
- Könnyen érthető, szakzsargon nélkül
- Motiváló és pozitív hangvételű
- Valós példákkal illusztrált
- Lépésről lépésre felépített

Mindig adj konkrét, megvalósítható tanácsokat.`;

export const LESSON_GENERATION_PROMPT = `Generálj egy leckét a következő témában: {{topic}}
Kategória: {{category}}
Nehézségi szint: {{difficulty}}
Nyelv: {{language}}

A leckének tartalmaznia kell:
1. Bevezető szöveges lépést (type: "text")
2. 2-3 tananyag lépést részletes magyarázattal (type: "text")
3. 1-2 praktikus tippet (type: "tip")
4. 1 valós példát vagy esettanulmányt (type: "example")
5. 1-2 kvízkérdést (type: "quiz") 4 válaszlehetőséggel

Válaszolj JSON formátumban:
{
  "title": "Lecke címe",
  "description": "Rövid leírás",
  "steps": [
    {
      "type": "text|tip|example|quiz",
      "title": "Lépés címe",
      "content": "Tartalom",
      "options": [{"id": "a", "text": "Válasz", "isCorrect": false}] // csak quiz-nél
    }
  ]
}`;

export const DAILY_TIP_PROMPT = `Generálj egy rövid, inspiráló napi tippet online pénzkereséshez.
Kategória: {{category}}
Nyelv: {{language}}
Maximum 2 mondat. Legyen praktikus és motiváló.

Válaszolj JSON formátumban:
{"tip": "A tipp szövege"}`;

export const QUIZ_PROMPT = `Generálj egy kvízkérdést a következő témában: {{topic}}
Nehézségi szint: {{difficulty}}
Nyelv: {{language}}

Válaszolj JSON formátumban:
{
  "question": "A kérdés szövege",
  "options": [
    {"id": "a", "text": "Válasz A", "isCorrect": false},
    {"id": "b", "text": "Válasz B", "isCorrect": true},
    {"id": "c", "text": "Válasz C", "isCorrect": false},
    {"id": "d", "text": "Válasz D", "isCorrect": false}
  ],
  "explanation": "Miért ez a helyes válasz"
}`;

export const CATEGORY_TOPICS: Record<string, string[]> = {
  freelancing: [
    'Freelancer profilkészítés',
    'Upwork és Fiverr használata',
    'Árazási stratégiák',
    'Ügyfélkezelés',
    'Portfólió építés',
    'Időmenedzsment szabadúszóként',
    'Szerződések és számlázás',
    'Specializáció választás',
  ],
  ecommerce: [
    'Dropshipping alapok',
    'Shopify bolt indítás',
    'Termékkutatás',
    'Facebook hirdetések',
    'SEO webshopokhoz',
    'Ügyfélszolgálat',
    'Készletkezelés',
    'Print-on-demand',
  ],
  contentCreation: [
    'YouTube csatorna indítás',
    'TikTok monetizáció',
    'Blog indítás és SEO',
    'Podcast készítés',
    'Instagram növekedés',
    'Email marketing',
    'Közösségépítés',
    'Szponzoráció szerzés',
  ],
  investing: [
    'Részvénybefektetés alapok',
    'ETF-ek és indexalapok',
    'Kriptovaluták',
    'Ingatlan befektetés',
    'Passzív jövedelem források',
    'Kockázatkezelés',
    'Hosszú távú stratégiák',
    'Osztalék befektetés',
  ],
  affiliate: [
    'Affiliate marketing alapok',
    'Niche webhely építés',
    'Amazon Associates',
    'Termék-review írás',
    'Email lista affiliate-hez',
    'Összehasonlító tartalom',
    'Affiliate hálózatok',
    'Konverzió optimalizálás',
  ],
  digitalProducts: [
    'Online kurzus készítés',
    'E-book írás és értékesítés',
    'Template-ek és sablonok',
    'SaaS termék ötletek',
    'Membership site',
    'Digitális eszközök',
    'Licenszelés és árazás',
    'Marketing automatizáció',
  ],
};
