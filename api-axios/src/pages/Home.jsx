import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
    return (
        <div className="home-container">
            <h1 className="home-title">
                Rick and Morty <span></span>
            </h1>
            <p className="home-description">
                Explora el multiverso de Rick and Morty. Descubre todos los personajes de esta increíble serie.
            </p>
            <nav className="home-nav">
                <Link to="/characters" className="nav-link">
                    <span className="nav-icon">👥</span>
                    Personajes
                    <span className="nav-arrow">→</span>
                </Link>

                <Link to="/episodes" className="nav-link">
                    <span className="nav-icon">📽️</span>
                    Episodios
                    <span className="nav-arrow">→</span>
                </Link>

                <Link to="/locations" className="nav-link">
                    <span className="nav-icon">📍</span>
                    Locaciones
                    <span className="nav-arrow">→</span>
                </Link>
            </nav>

        </div>
    );
}
