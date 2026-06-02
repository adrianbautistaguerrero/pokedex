import React, { useEffect } from 'react' // Ya no necesitamos importar useState aquí
import toast from 'react-hot-toast';
import Card from "../components/Card";

// Recibimos la lista y nextUrl desde App.jsx
const Main = ({ busqueda = "", lista, setLista, nextUrl, setNextUrl }) => { 

    const obtenerPokemons = async (url) => {
        try {
            const resultado = await fetch(url);
            const datos = await resultado.json();
            
            setLista((prevLista) => {
                const nuevosPokemons = datos.results.filter(
                    (nuevo) => !prevLista.some((pkm) => pkm.name === nuevo.name)
                );
                return [...prevLista, ...nuevosPokemons];
            });
            
            setNextUrl(datos.next);
        } catch (error) {
            toast.error("Intenta recargar la pagina de nuevo");
        }
    }

    useEffect(() => {
        // Solo hacemos la petición si la lista está completamente vacía.
        // Cuando regreses de InfoPokemon, la lista ya tendrá datos, así que NO volverá a pedir los primeros 20.
        if (lista.length === 0) {
            obtenerPokemons(nextUrl);
        }
    }, []);

    // Mantenemos tu configuración de que busque solo con las letras iniciales (startsWith)
    const listaFiltrada = lista.filter((pkm) => 
        pkm.name.toLowerCase().startsWith(busqueda.toLowerCase())
    );

    return (
        <div className="flex flex-col items-center w-full min-h-screen bg-white">
            
            <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4 w-full px-4 pt-6">
                {listaFiltrada.map((pkm) => {
                    const numeroReal = pkm.url.split('/').filter(Boolean).pop();
                    return (
                        <Card 
                            pokemon={pkm} 
                            key={pkm.name} 
                            noPokemon={numeroReal} 
                        />
                    );
                })}
            </ul>

            {nextUrl && (
                <button 
                    onClick={() => obtenerPokemons(nextUrl)}
                    className="my-10 bg-red-700 text-white px-10 py-3 text-lg rounded-full font-bold shadow-lg hover:scale-105 transition-transform"
                >
                    Mostrar más
                </button>
            )}
        </div>
    );
}

export default Main;