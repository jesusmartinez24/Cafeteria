import "./Categorias.css";

export default function Categorias({ categorias, categoriaActiva, onSelect }) {
    return (
        <div className="categorias">
            {categorias.map((categoria) => (
                <button
                    key={categoria}
                    className={categoriaActiva === categoria ? "activa" : ""}
                    onClick={() =>
                        onSelect(categoriaActiva === categoria ? null : categoria)
                    }
                >
                    {categoria}
                </button>
            ))}
        </div>
    );
}