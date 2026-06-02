import React, { useContext, useEffect, useState } from 'react';
import { PokemonContext } from '../App';

const InfoPokemon = () => {
    const { pokemonSeleccionado, setPokemonSeleccionado } = useContext(PokemonContext);
    const [detalles, setDetalles] = useState(null);

    // 1. Diccionario de colores específicos para los BORDES
    const pokemonTypesBorders = {
        normal: "border-gray-400", fire: "border-red-500", water: "border-blue-500", 
        electric: "border-yellow-500", grass: "border-green-500", ice: "border-cyan-500",
        fighting: "border-orange-500", poison: "border-purple-500", ground: "border-yellow-700",
        flying: "border-indigo-500", psychic: "border-pink-500", bug: "border-green-700",
        rock: "border-gray-700", ghost: "border-purple-700", dragon: "border-blue-700",
        dark: "border-gray-900", steel: "border-gray-600", fairy: "border-pink-300"
    };

    useEffect(() => {
        const obtenerDetalles = async () => {
            if (pokemonSeleccionado) {
                const res = await fetch(pokemonSeleccionado.url);
                const data = await res.json();
                setDetalles(data);
            }
        };
        obtenerDetalles();
    }, [pokemonSeleccionado]);

    if (!detalles) return <div className="text-center mt-10 text-xl font-bold">Cargando datos del Pokémon...</div>;

    // 2. Extraemos el tipo principal (el primero del arreglo) y buscamos su color
    const tipoPrincipal = detalles.types[0].type.name;
    const colorBorde = pokemonTypesBorders[tipoPrincipal] || "border-gray-800";

    return (
        <div className="flex flex-col items-center p-4 min-h-screen bg-gray-100">
            {/* Botón Regresar */}
            <button 
                onClick={() => setPokemonSeleccionado(null)}
                className="self-start mb-4 bg-red-700 text-white px-6 py-2 rounded-full font-bold shadow-md hover:scale-105 transition-transform"
            >
                ← Regresar
            </button>

            {/* 3. Aplicamos la variable de color al borde del contenedor principal */}
            <div className={`bg-white rounded-3xl shadow-2xl p-8 w-full max-w-2xl border-4 ${colorBorde}`}>
                <div className="flex flex-col md:flex-row items-center gap-8">
                    
                    {/* Imagen y Nombre */}
                    <div className="flex-1 text-center">
                        <img 
                            src={detalles.sprites.other['official-artwork'].front_default} 
                            alt={detalles.name} 
                            className="w-64 h-64 object-contain mx-auto drop-shadow-xl hover:scale-105 transition-transform"
                        />
                        <h1 className="text-4xl font-black capitalize mt-4 text-gray-800">
                            {detalles.name} <span className="text-gray-400 text-2xl">#{detalles.id}</span>
                        </h1>
                        <div className="flex justify-center gap-2 mt-2">
                            {detalles.types.map(t => (
                                <span key={t.type.name} className="px-4 py-1 rounded-full bg-gray-800 text-white text-sm uppercase font-bold tracking-wider shadow-sm">
                                    {t.type.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Estadísticas */}
                    <div className="flex-1 w-full">
                        <h3 className="text-xl font-bold mb-4 border-b-2 border-gray-200 pb-2 text-gray-700">Estadísticas Base</h3>
                        <div className="space-y-4">
                            {detalles.stats.map(stat => (
                                <div key={stat.stat.name}>
                                    <div className="flex justify-between mb-1">
                                        <span className="uppercase text-xs font-bold text-gray-600">{stat.stat.name}</span>
                                        <span className="font-bold">{stat.base_stat}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                                        <div 
                                            // También puedes hacer que la barra de vida tome el color del tipo si reemplazas "bg-gray-800"
                                            className="bg-gray-800 h-2.5 rounded-full transition-all duration-1000" 
                                            style={{ width: `${Math.min(stat.base_stat, 100)}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mt-6 text-center">
                            <div className="bg-gray-50 p-2 rounded-xl border border-gray-100 shadow-sm">
                                <p className="text-gray-500 text-xs uppercase font-bold">Peso</p>
                                <p className="font-black text-lg">{detalles.weight / 10} kg</p>
                            </div>
                            <div className="bg-gray-50 p-2 rounded-xl border border-gray-100 shadow-sm">
                                <p className="text-gray-500 text-xs uppercase font-bold">Altura</p>
                                <p className="font-black text-lg">{detalles.height / 10} m</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InfoPokemon;