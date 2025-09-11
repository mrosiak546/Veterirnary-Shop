export type Product = {
    id: string;
    name: string;
    price: number;
    image: string;
    species?: "pies" | "kot" | "ryby" | "gryzonie";
    category?: string;          // np. "karmy" | "suplementy" | "higiena" | "akcesoria" | "pokarmy" | "preparaty" | "przysmaki"
    promotion?: boolean;
    oldPrice?: number;          // opcjonalnie do przekreślonej ceny
    rating?: number;            // 0..5
    stock?: number;             // sztuki na stanie
};

// Kilka nowości na homepage
export const HOME_NEW_PRODUCTS: Product[] = [
    { id: "p-001", name: "Karma dla psa Premium", price: 129.99, image: "https://placehold.co/600x600?text=Karma+Psa", species: "pies", category: "karmy", promotion: true, oldPrice: 149.99 },
    { id: "k-021", name: "Zabawka dla kota – myszka", price: 19.99, image: "https://placehold.co/600x600?text=Zabawka+Kota", species: "kot", category: "akcesoria" },
    { id: "p-041", name: "Legowisko ortopedyczne", price: 249.99, image: "https://placehold.co/600x600?text=Legowisko", species: "pies", category: "akcesoria" },
    { id: "p-061", name: "Suplement na stawy", price: 79.99, image: "https://placehold.co/600x600?text=Suplement", species: "pies", category: "suplementy", promotion: true, oldPrice: 99.99 },
];

// Pełny seed (po gatunkach/kategoriach)
export const ALL_PRODUCTS: Product[] = [
    // === PIES ===
    { id: "p-001", name: "Karma sucha Adult 12kg", price: 129.99, image: "https://placehold.co/600x600?text=Pies+Karma+Adult", species: "pies", category: "karmy", promotion: true, oldPrice: 149.99, rating: 4.6, stock: 50 },
    { id: "p-002", name: "Karma mokra Indyk 6x400g", price: 39.99, image: "https://placehold.co/600x600?text=Pies+Karma+Mokra", species: "pies", category: "karmy", rating: 4.4, stock: 120 },
    { id: "p-003", name: "Karma bezzbożowa 3kg", price: 79.99, image: "https://placehold.co/600x600?text=Pies+BezZboz", species: "pies", category: "karmy", rating: 4.8, stock: 30 },

    { id: "p-061", name: "Suplement na stawy", price: 79.99, image: "https://placehold.co/600x600?text=Pies+Stawy", species: "pies", category: "suplementy", promotion: true, oldPrice: 99.99, rating: 4.7 },
    { id: "p-062", name: "Witaminy multi 60 tab.", price: 49.99, image: "https://placehold.co/600x600?text=Pies+Witaminy", species: "pies", category: "suplementy", rating: 4.3 },
    { id: "p-063", name: "Omega-3 dla sierści", price: 45.90, image: "https://placehold.co/600x600?text=Pies+Omega-3", species: "pies", category: "suplementy", rating: 4.5 },

    { id: "p-081", name: "Szampon hipoalergiczny 250ml", price: 29.99, image: "https://placehold.co/600x600?text=Pies+Szampon", species: "pies", category: "higiena", rating: 4.2 },
    { id: "p-082", name: "Spray do łap 100ml", price: 24.99, image: "https://placehold.co/600x600?text=Pies+Lapy", species: "pies", category: "higiena" },
    { id: "p-083", name: "Szczoteczka + pasta", price: 34.99, image: "https://placehold.co/600x600?text=Pies+Higiena+Zebow", species: "pies", category: "higiena" },

    { id: "p-041", name: "Legowisko ortopedyczne M", price: 249.99, image: "https://placehold.co/600x600?text=Pies+Legowisko", species: "pies", category: "akcesoria", rating: 4.9 },
    { id: "p-042", name: "Smycz regulowana 2m", price: 59.99, image: "https://placehold.co/600x600?text=Pies+Smycz", species: "pies", category: "akcesoria" },
    { id: "p-043", name: "Miska antypoślizgowa", price: 22.99, image: "https://placehold.co/600x600?text=Pies+Miska", species: "pies", category: "akcesoria" },

    // === KOT ===
    { id: "k-001", name: "Karma sucha Sterilised 2kg", price: 69.99, image: "https://placehold.co/600x600?text=Kot+Karma+Sterilised", species: "kot", category: "karmy", promotion: true, oldPrice: 79.99 },
    { id: "k-002", name: "Karma mokra Tuńczyk 12x85g", price: 52.90, image: "https://placehold.co/600x600?text=Kot+Karma+Mokra", species: "kot", category: "karmy" },
    { id: "k-003", name: "Karma bezzbożowa 1.5kg", price: 59.90, image: "https://placehold.co/600x600?text=Kot+Bezzboz", species: "kot", category: "karmy" },

    { id: "k-021", name: "Pasta odkłaczająca 100g", price: 29.99, image: "https://placehold.co/600x600?text=Kot+Hairball", species: "kot", category: "suplementy" },
    { id: "k-022", name: "Tauryna 200g", price: 24.99, image: "https://placehold.co/600x600?text=Kot+Tauryna", species: "kot", category: "suplementy" },

    { id: "k-031", name: "Żwirek bentonitowy 10l", price: 39.99, image: "https://placehold.co/600x600?text=Kot+ZwIREK", species: "kot", category: "higiena" },
    { id: "k-032", name: "Szampon dla kota 200ml", price: 21.99, image: "https://placehold.co/600x600?text=Kot+Szampon", species: "kot", category: "higiena" },

    { id: "k-041", name: "Drapak narożny", price: 89.99, image: "https://placehold.co/600x600?text=Kot+Drapak", species: "kot", category: "akcesoria" },
    { id: "k-042", name: "Miska ceramiczna 400ml", price: 34.99, image: "https://placehold.co/600x600?text=Kot+Miska", species: "kot", category: "akcesoria" },
    { id: "k-043", name: "Zabawka – wędka z piórkiem", price: 19.99, image: "https://placehold.co/600x600?text=Kot+Wedka", species: "kot", category: "akcesoria" },

    // === RYBY ===
    { id: "r-001", name: "Pokarm płatkowy 250ml", price: 19.99, image: "https://placehold.co/600x600?text=Ryby+Pokarm+Platkowy", species: "ryby", category: "pokarmy" },
    { id: "r-002", name: "Pokarm dla glonojadów 200ml", price: 23.99, image: "https://placehold.co/600x600?text=Ryby+Pokarm+Tabletki", species: "ryby", category: "pokarmy" },

    { id: "r-011", name: "Bakterie startowe 100ml", price: 29.99, image: "https://placehold.co/600x600?text=Ryby+Bakterie", species: "ryby", category: "preparaty" },
    { id: "r-012", name: "Uzdatniacz wody 250ml", price: 24.99, image: "https://placehold.co/600x600?text=Ryby+Uzdatniacz", species: "ryby", category: "preparaty" },

    { id: "r-021", name: "Grzałka z termostatem 100W", price: 69.99, image: "https://placehold.co/600x600?text=Ryby+Grzalka", species: "ryby", category: "akcesoria" },
    { id: "r-022", name: "Filtr wewnętrzny 600l/h", price: 119.99, image: "https://placehold.co/600x600?text=Ryby+Filtr", species: "ryby", category: "akcesoria" },

    // === GRYZONIE ===
    { id: "g-001", name: "Karma dla świnki 1kg", price: 19.99, image: "https://placehold.co/600x600?text=Gryzonie+Karma", species: "gryzonie", category: "karmy" },
    { id: "g-002", name: "Sianko 1kg", price: 14.99, image: "https://placehold.co/600x600?text=Gryzonie+Sianko", species: "gryzonie", category: "karmy" },

    { id: "g-011", name: "Kolby miodowe 2 szt.", price: 9.99, image: "https://placehold.co/600x600?text=Gryzonie+Kolby", species: "gryzonie", category: "przysmaki" },
    { id: "g-012", name: "Suszone jabłko 100g", price: 7.99, image: "https://placehold.co/600x600?text=Gryzonie+Jablko", species: "gryzonie", category: "przysmaki" },

    { id: "g-021", name: "Kołowrotek metalowy M", price: 39.99, image: "https://placehold.co/600x600?text=Gryzonie+Kolowrotek", species: "gryzonie", category: "akcesoria" },
    { id: "g-022", name: "Poidełko kulkowe 250ml", price: 15.99, image: "https://placehold.co/600x600?text=Gryzonie+Poidelko", species: "gryzonie", category: "akcesoria" },
];

// Helpery
export const getProductsBy = (species?: Product["species"], category?: string) =>
    ALL_PRODUCTS.filter(p => (!species || p.species === species) && (!category || p.category === category));

export const getPromotions = () => ALL_PRODUCTS.filter(p => p.promotion);
