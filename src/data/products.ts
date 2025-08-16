export type Product = {
    id: string;
    name: string;
    price: number;
    image: string;
    species?: string; // Opcjonalne pole dla gatunku zwierzęcia
    category?: string; // Opcjonalne pole dla kategorii produktu    
    promotion?: boolean; // Opcjonalne pole dla promocji
}


export const HOME_NEW_PRODUCTS: Product[] = [
    { id: "1", name: "Karma dla psa Premium", price: 129.99, image: "https://placehold.co/400x400?text=Karma+Psa" },
    { id: "2", name: "Zabawka dla kota – myszka", price: 19.99, image: "https://placehold.co/400x400?text=Zabawka+Kota" },
    { id: "3", name: "Legowisko ortopedyczne", price: 249.99, image: "https://placehold.co/400x400?text=Legowisko" },
    { id: "4", name: "Suplement na stawy", price: 79.99, image: "https://placehold.co/400x400?text=Suplement" },
]


export const ALL_PRODUCTS: Product[] = [
    { id: "1", name: "Karma dla psa Premium", price: 129.99, image: "https://placehold.co/600x600?text=Karma+Psa", species: "pies", category: "karmy", promotion: true },
    { id: "2", name: "Zabawka dla kota – myszka", price: 19.99, image: "https://placehold.co/600x600?text=Zabawka+Kota", species: "kot", category: "akcesoria" },
    { id: "3", name: "Legowisko ortopedyczne", price: 249.99, image: "https://placehold.co/600x600?text=Legowisko", species: "pies", category: "akcesoria" },
    { id: "4", name: "Suplement na stawy", price: 79.99, image: "https://placehold.co/600x600?text=Suplement", species: "pies", category: "suplementy", promotion: true },
]