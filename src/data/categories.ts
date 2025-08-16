import AnimalFoodIcon from "../components/icons/AnimalFoodIcon"
import HygieneAndCareIcon from "../components/icons/HygieneAndCareIcon"
import SuplementsIcon from "../components/icons/SuplementsIcon"
import AccessoriesIcon from "../components/icons/AccessoriesIcon"

type Tile = {
    to: string;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
}

export const tiles: Tile[] = [
    { to: "/dog/food", title: "Karmy specjalistyczne", description: "Wsparcie dietetyczne", icon: AnimalFoodIcon },
    { to: "/dog/suplements", title: "Suplementy", description: "Od odporności po stawy", icon: SuplementsIcon },
    { to: "/dog/hygiene", title: "Higiena i pielęgnacja", description: "Szampony, żele, akcesoria", icon: HygieneAndCareIcon },
    { to: "/dog/accessories", title: "Akcesoria", description: "Miski, legowiska, zabawki", icon: AccessoriesIcon },
]