import React from 'react'


const Header = ({ setBusqueda }) => {
  return (
    <header className='bg-red-700 text-white p-4 text-2xl shadow-lg font-bold mb-4 flex justify-between items-center'>
      
      
      <span>Pokedex</span>
      
     
      <input
        type="text"
        placeholder="Buscar..."
        onChange={(e) => setBusqueda(e.target.value)}

        className="px-4 py-2 rounded-full w-64 text-black text-base font-normal outline-none shadow-sm"
      />
      
    </header>
  )
}

export default Header