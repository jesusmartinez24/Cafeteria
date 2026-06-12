import "./Boton.css";

export default function Boton({ texto, onClick }) {
    return (
        <button className="btn-cafe" onClick={onClick}>
            {texto}
        </button>
    );
}