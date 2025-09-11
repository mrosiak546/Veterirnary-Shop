// export const NavItems = [
//     { label: "Sklep", to: "/sklep" },
//     { label: "Promocje", to: "/promocje" },
//     { label: "Dla psa", to: "/pies/karma" },
//     { label: "Dla kota", to: "/kot/karma" },
//     { label: "Kontakt", to: "/kontakt" },
// ] as const;


export type LinkItem = { label: string; to: string };

export type SpeciesMenu = {
    species: "pies" | "kot" | "ryby" | "gryzonie";
    label: string;
    image?: string; // opcjonalnie miniatura w przyszłości
    categories: LinkItem[]; // kategorie produktowe
    guides: LinkItem[];     // linki „pomocne”
};

export type NavItem =
    | { type: "link"; label: string; to: string }
    | { type: "mega"; label: string; species: SpeciesMenu[] };

export const NavItems: NavItem[] = [
    { type: "link", label: "Sklep", to: "/sklep" },
    { type: "link", label: "Promocje", to: "/promocje" },

    {
        type: "mega",
        label: "Zwierzęta",
        species: [
            {
                species: "pies",
                label: "Pies",
                categories: [
                    { label: "Karmy", to: "/pies/karmy" },
                    { label: "Suplementy", to: "/pies/suplementy" },
                    { label: "Higiena", to: "/pies/higiena" },
                    { label: "Akcesoria", to: "/pies/akcesoria" },
                ],
                guides: [
                    { label: "Dobór karmy dla psa", to: "/faq#dobra-karmy-pies" },
                    { label: "Alergie skórne", to: "/faq#alergie-pies" },
                    { label: "Opieka senior", to: "/faq#senior-pies" },
                ],
            },
            {
                species: "kot",
                label: "Kot",
                categories: [
                    { label: "Karmy", to: "/kot/karmy" },
                    { label: "Suplementy", to: "/kot/suplementy" },
                    { label: "Higiena", to: "/kot/higiena" },
                    { label: "Akcesoria", to: "/kot/akcesoria" },
                ],
                guides: [
                    { label: "Żywienie kota", to: "/faq#zywienie-kot" },
                    { label: "Kulka włosowa (hairball)", to: "/faq#hairball" },
                    { label: "Kuweta i higiena", to: "/faq#kuweta" },
                ],
            },
            {
                species: "ryby",
                label: "Ryby",
                categories: [
                    { label: "Pokarmy", to: "/ryby/pokarmy" },
                    { label: "Preparaty", to: "/ryby/preparaty" },
                    { label: "Akwarystyka", to: "/ryby/akcesoria" },
                ],
                guides: [
                    { label: "Start akwarium", to: "/faq#start-akwarium" },
                    { label: "Parametry wody", to: "/faq#parametry-wody" },
                ],
            },
            {
                species: "gryzonie",
                label: "Gryzonie",
                categories: [
                    { label: "Karmy", to: "/gryzonie/karmy" },
                    { label: "Przysmaki", to: "/gryzonie/przysmaki" },
                    { label: "Wyposażenie klatki", to: "/gryzonie/akcesoria" },
                ],
                guides: [
                    { label: "Podstawy opieki", to: "/faq#opieka-gryzonie" },
                    { label: "Zęby i żywienie", to: "/faq#zeby-gryzonie" },
                ],
            },
        ],
    },

    { type: "link", label: "Kontakt", to: "/kontakt" },
];
