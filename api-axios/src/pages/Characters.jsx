import CharacterCard from "../components/CharacterCard";
import LocationCard from "../components/LocationCard";
import './Characters.css';
import { useState, useEffect, useMemo } from "react";
import axios from "axios";

const BASE_URL = "https://rickandmortyapi.com/api";

export default function Characters() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [busqueda, setBusqueda] = useState("personajes");
    const [q, setQ] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchData = async () => {
            try {
                setLoading(true);
                setError("");

                let endpoint = "";
                switch (busqueda) {
                    case 'personajes':
                        endpoint = `${BASE_URL}/character`;
                        break;
                    case 'locaciones':
                        endpoint = `${BASE_URL}/location`;
                        break;
                    case 'episodios':
                        endpoint = `${BASE_URL}/episode`;
                        break;
                    default:
                        setItems([]);
                        return;
                }

                const response = await axios.get(`${endpoint}?page=${page}`, {
                    signal: controller.signal
                });

                setItems(response.data.results);
            } catch (e) {
                if (controller.signal.aborted) return;
                const message = e?.message || "No se pudo cargar la lista";
                const status = e?.status != null ? `(status ${e.status})` : "";
                setError(message + status);

                if (process.env.NODE_ENV === "development") {
                    console.error("[HTTP Error]", e);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        return () => {
            controller.abort();
        };
    }, [page, busqueda]);

    const filtered = useMemo(() => {
        const k = q.trim().toLowerCase();
        return k ? items.filter(item => item.name?.toLowerCase().includes(k)) : items;
    }, [items, q]);

    return (
        <div className="characters-page">
            <h2 className="characters-title">{
                busqueda === 'personajes' ? 'Personajes' :
                    busqueda === 'locaciones' ? 'Locaciones' :
                        'Episodios'
            }</h2>

            <div className="search-controls">
                <div className="search-type">
                    <label>Escoge tu búsqueda: </label>
                    <select
                        value={busqueda}
                        onChange={(e) => {
                            setBusqueda(e.target.value);
                            setPage(1);
                        }}
                        className="search-select"
                    >
                        <option value="personajes">Personajes</option>
                        <option value="episodios">Episodios</option>
                        <option value="locaciones">Locaciones</option>
                    </select>
                </div>
                <input
                    type="text"
                    placeholder="Buscar por nombre..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="pagination-controls">
                <button
                    className="page-button"
                    disabled={page <= 1}
                    onClick={() => {
                        if (page > 1) {
                            setPage(page - 1);
                        }
                    }}
                >
                    ←
                </button>
                <span className="page-number">Página {page}</span>
                <button
                    className="page-button"
                    onClick={() => setPage(page + 1)}
                >
                    →
                </button>
            </div>

            {error && <p className="error-text">{error}</p>}
            {loading && <p className="loading-text">Cargando...</p>}

            <div className="characters-grid">
                {filtered.map((item) => {
                    switch (busqueda) {
                        case 'personajes':
                            return <CharacterCard key={item.id} character={item} />;
                        case 'locaciones':
                            return <LocationCard key={item.id} location={item} />;
                        case 'episodios':
                            return (
                                <div key={item.id} className="episode-card">
                                    <h3>{item.name}</h3>
                                    <p>Episodio: {item.episode}</p>
                                    <p>Fecha: {item.air_date}</p>
                                </div>
                            );
                        default:
                            return null;
                    }
                })}
            </div>
        </div>
    );
}
