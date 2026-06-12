import { useState } from "react";

import Boton from "../components/Boton";
import Categorias from "../components/Categorias";

import cafe1 from "../../../assets/cafe2.png";
import cafe2 from "../../../assets/cafe11.jpeg";

import "./MenuPage.css";

const CATEGORIAS = ["Bebidas", "Comida", "Postres"];

const PRODUCTOS = [
    {
        id: 1,
        nombre: "Café con Leche",
        descripcion:
            "Delicioso café con leche, hecho con granos de alta calidad y preparado para brindarte una experiencia única en cada sorbo.",
        precio: 65,
        categoria: "Bebidas",
        img: cafe1,
    },
    {
        id: 2,
        nombre: "Café Americano",
        descripcion:
            "Café negro suave y aromático, ideal para arrancar el día sin complicaciones.",
        precio: 45,
        categoria: "Bebidas",
        img: cafe2,
    },
    {
        id: 3,
        nombre: "Capuchino",
        descripcion:
            "Espresso con espuma cremosa de leche y un toque de canela, perfecto para los amantes del café fuerte.",
        precio: 70,
        categoria: "Bebidas",
        img: cafe1,
    },
    {
        id: 4,
        nombre: "Pan de Elote",
        descripcion:
            "Postre casero esponjoso con sabor a elote fresco, ideal para acompañar tu bebida.",
        precio: 40,
        categoria: "Postres",
        img: cafe2,
    },
];

export default function MenuPage() {
    const [categoriaActiva, setCategoriaActiva] = useState(null);

    const productosFiltrados = categoriaActiva
        ? PRODUCTOS.filter((p) => p.categoria === categoriaActiva)
        : PRODUCTOS;

    const handleAgregar = (producto) => {
        alert(`"${producto.nombre}" agregado al carrito (próximamente)`);
    };

    return (
        <div className="menu-page">

            <div className="menu-header">
                <h1>Nuestro Menú</h1>
                <p>Explora nuestras categorías y encuentra tu favorito.</p>
            </div>

            <Categorias
                categorias={CATEGORIAS}
                categoriaActiva={categoriaActiva}
                onSelect={setCategoriaActiva}
            />

            {productosFiltrados.map((producto) => (
                <section className="producto-card" key={producto.id}>
                    <img src={producto.img} alt={producto.nombre} />

                    <div className="producto-info">
                        <h2>{producto.nombre}</h2>

                        <p>{producto.descripcion}</p>

                        <span className="precio">${producto.precio} MXN</span>

                        <Boton
                            texto="Agregar al carrito"
                            onClick={() => handleAgregar(producto)}
                        />
                    </div>
                </section>
            ))}

            {productosFiltrados.length === 0 && (
                <p className="sin-resultados">
                    Próximamente más productos en esta categoría.
                </p>
            )}
        </div>
    );
}