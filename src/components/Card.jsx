import React, { useState, useEffect, useContext } from "react";
import { PokemonContext } from "../App";

const Card = ({ pokemon, noPokemon }) => {
    const { setPokemonSeleccionado } = useContext(PokemonContext);
    const URL = pokemon.url;
    const [imagen, setImagen] = useState("");
    const [types, setTypes] = useState([]);
    
    const pokemonTypesColors = {
        normal: "bg-gray-400", fire: "bg-red-500", water: "bg-blue-500", 
        electric: "bg-yellow-500", grass: "bg-green-500", ice: "bg-cyan-500",
        fighting: "bg-orange-500", poison: "bg-purple-500", ground: "bg-yellow-700",
        flying: "bg-indigo-500", psychic: "bg-pink-500", bug: "bg-green-700",
        rock: "bg-gray-700", ghost: "bg-purple-700", dragon: "bg-blue-700",
        dark: "bg-gray-900", steel: "bg-gray-600", fairy: "bg-pink-300"
    };

    const obtenerImagen = async (url) => {
        try {
            const resultados = await fetch(url);
            const datosPKM = await resultados.json();
            setImagen(datosPKM.sprites.other.dream_world.front_default || datosPKM.sprites.front_default);
            setTypes(datosPKM.types);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => { obtenerImagen(URL); }, [URL]);

    return (
        <li 
            onClick={() => setPokemonSeleccionado(pokemon)} 
            className="w-full transition duration-100 hover:scale-105 cursor-pointer mb-2 flex flex-col h-full"
        >
            {/* Altura h-40 para dar buen espacio, p-2 para que la imagen casi toque los bordes */}
            <div className="w-full h-40 flex items-center justify-center bg-gray-50 rounded-t-xl ">
                {imagen ? (
                    // w-full h-full obliga a la imagen a estirarse lo más posible sin deformarse
                    <img src={imagen} alt={pokemon.name} className="w-full h-full object-contain drop-shadow-md hover:scale-110 transition-transform"/>
                ) : (
                    <div className="w-24 h-24 bg-gray-200 animate-pulse rounded-full" />
                )}
            </div>
            
            <div className="rounded-b-xl p-3 shadow-lg bg-white flex-grow flex flex-col justify-between">
                <div>
                    <p className="text-emerald-600 text-sm font-bold">#{noPokemon}</p>
                    <h2 className="capitalize text-center font-black text-lg tracking-tight">{pokemon.name}</h2>
                </div>
                
                <div className="flex w-full justify-center gap-1 mt-2 flex-wrap">
                    {types.map((type, index) => (
                        <span 
                            key={index} 
                            className={`px-2 py-1 rounded-md text-[11px] font-bold text-white uppercase tracking-wider ${pokemonTypesColors[type.type.name]}`}
                        >
                            {type.type.name}
                        </span>
                    ))}
                </div>
            </div>
        </li>
    );
};

export default Card;