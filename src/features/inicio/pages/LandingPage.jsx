import "./LandingPage.css";

import { Link } from "react-router-dom";


import "./LandingPage.css";

export default function LandingPage() {

    return (
        <>
            <div className="landing-page">
                <div className="texto-landing">
                    <h1>☕ Miktlan cafeteria</h1>
                    <p>
                    Descubre nuestras bebidas y postres preparados con
                        ingredientes de la mejor calidad.
                    </p>

                    <Link to="/menu" className="btn-ver-menu">
                        Ver menú
                    </Link>
                </div>

                <div className="hero-imagen">
                </div>
            </div>
        </>
    )
}
