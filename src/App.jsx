import React, { useState, createContext } from 'react';
import Main from './pages/Main';
import Header from './components/Header';
import { Toaster } from 'react-hot-toast';
import InfoPokemon from './pages/InfoPokemon';

export const PokemonContext = createContext();

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null);

  // NUEVOS ESTADOS GLOBALES:
  // Al ponerlos aquí, evitamos que se borren cuando Main desaparece de la pantalla.
  const [listaGlobal, setListaGlobal] = useState([]);
  const [nextUrlGlobal, setNextUrlGlobal] = useState("https://pokeapi.co/api/v2/pokemon/");

  return (
    <PokemonContext.Provider value={{ pokemonSeleccionado, setPokemonSeleccionado }}>
      <Header setBusqueda={setBusqueda} />
      
      {pokemonSeleccionado ? (
        <InfoPokemon />
      ) : (
        <Main 
          busqueda={busqueda} 
          
          // Le pasamos los estados inmortales a Main para que trabaje con ellos
          lista={listaGlobal} 
          setLista={setListaGlobal} 
          nextUrl={nextUrlGlobal} 
          setNextUrl={setNextUrlGlobal} 
        />
      )}
      
      <Toaster />
    </PokemonContext.Provider>
  );
}

export default App;