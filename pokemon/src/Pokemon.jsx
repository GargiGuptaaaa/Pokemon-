import {useEffect , useState} from "react";
import "./index.css";
import { PokemonCards } from "./PokemonCards";


export const Pokemon =()=>{
    const [pokemon , setPokemon] = useState([]);
    const [loading , setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search , setSearch] = useState("");
    const API = "https://pokeapi.co/api/v2/pokemon?limit=124";
    const fetchPokemon=async()=>{
        try{
            const res = await fetch(API)    // fetch API always return promise so we use async and await operation functions to make the life very easy 
            const data = await res.json();
            console.log(data);
            const detailPokemonData = data.results.map(async(curPokemon)=>{
                // console.log(curPokemon.url)
                const res = await fetch(curPokemon.url);
                const data = await res.json();
                // console.log(data);
                return data;
            });
            console.log(detailPokemonData);
            const detailedResponse = await Promise.all(detailPokemonData);
            
            setPokemon(detailedResponse);
            setLoading(false);



        }
        catch(error){
            console.log(error);
            setLoading(false);
            setError(error);

        }

    }
    useEffect(()=>{
        fetchPokemon();
    },[]);

    // search functionallity 
    const searchData = pokemon.filter((currPokemon)=> currPokemon.name.toLowerCase().includes(search.toLowerCase()));

    if(loading){
        return <div>
        <h1>Loading...</h1>
        </div>
    }
    if(error){
        return (
            <div>
                <h1>{error.message}</h1>
            </div>
        )
    }

    return<>
        <section>
            <header>
                <h1>Lets Catch Pokemon</h1>
            </header>
            <div className="pokemon-search">
                <input type="text" placeholder="search Pokemon" value={search} onChange={(e)=>setSearch(e.target.value)}></input>
            </div>
            <div>
                <ul className="cards">
                    {searchData.map((curPokemon)=>{
                         return <PokemonCards key = {curPokemon.id} pokemonData = {curPokemon} />
                    })}
                </ul>
            </div>
        </section>
    </>
}