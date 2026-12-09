import { useState } from 'react'
import Navbar from './Navbar.jsx';
import Contador from './Contador.jsx'
import ProdutCard from './ProdutCard.jsx';

const products = [
  {
    nombre: "Mouse Inalámbrico",
    descripcion: "Mouse ergonómico, conexión Bluetooth",
    precio: "$89.900",
    imagen: "https://gamerscolombia.com/cdn/shop/files/D_NQ_NP_713813-MLA93502391969_092025-O.webp?v=1776377358&width=1024"
  },
  {
    nombre: "Teclado Mecánico",
    descripcion: "Switches azules, retroiluminado RGB",
    precio: "$149.900",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSGSVZzl1cEZWUTqd8GAzJ_gD35LQFZkZ6lfbUuv_qvw&s=10"
  },
  {
    nombre: "Monitor 24\"",
    descripcion: "Full HD, 75Hz, panel IPS",
    precio: "$899.900",
    imagen: "https://http2.mlstatic.com/D_NQ_NP_943876-MLA99927123921_112025-O.webp"
  }
];

function App() {
  const [busqueda, setBusqueda] = useState("")
  const productosFiltrados = products.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (

    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <Navbar />
      <Contador />
      <div className="flex items-center gap-3">
      <input
        type="text"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="w-full max-w-md px-4 py-2 border-2 border-slate-200 rounded-lg"
      />
      <p className="text-sm text-texto-dim whitespace-nowrap">
    {productosFiltrados.length} producto(s) encontrado(s)
  </p>
</div>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productosFiltrados.map((product, index) => (
          <ProdutCard
            key={index}
            name={product.nombre}
            description={product.descripcion}
            price={product.precio}
            image={product.imagen}
          />
        ))}
      </section>
      {productosFiltrados.length === 0 && (
  <p className="text-center text-texto-dim py-10">
    No se encontraron productos con ese nombre.
  </p>
)}

      <footer className="flex justify-between items-center p-6 bg-texto text-white">
        <p>© 2026 TechStore Pro</p>
        <p className="text-sm">Hecho con Tailwind CSS</p>
      </footer>

    </main>
  )
}

export default App