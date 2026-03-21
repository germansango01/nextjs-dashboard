import { PokemonGrid, getPokemons } from "@/pokemons";

export default async function PokemonsPage() {

    const pokemons = await getPokemons(151);

    return (
        <div className="flex flex-col">
            <span className="text-5xl my-2">Listado de Pokémons <small>estático</small></span>
            <PokemonGrid pokemons={pokemons} />
        </div>
    );
}