

export interface PokemonCard {
    id: string;
    name: string;
    price: number;
    category: string;
    marked: boolean;
}

export interface Stats {
    totalCount: number;
    markedCount: number;
    markedTotalPrice: string;
}
