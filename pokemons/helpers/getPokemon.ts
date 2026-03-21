import { Pokemon } from "@/pokemons";
import { notFound } from "next/navigation";

export const getPokemon = async (id: string): Promise<Pokemon> => {
    try {
        const pokemon = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
            cache: 'force-cache',
        }).then(resp => resp.json());

        return pokemon;

    } catch (error) {
        notFound();
    }
};
