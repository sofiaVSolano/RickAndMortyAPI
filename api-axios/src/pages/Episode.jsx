import { useState, useEffect } from "react";
import axios from "axios";
import EpisodeCard from "../components/EpisodeCard";
import './Characters.css';

const BASE_URL = "https://rickandmortyapi.com/api";

export default function Episode() {
    const [episodes, setEpisodes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [q, setQ] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchEpisodes = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(`${BASE_URL}/episode?page=${page}`, {
                    signal: controller.signal
                });

                setEpisodes(response.data.results);
            } catch (e) {
                if (controller.signal.aborted) return;
                const message = e?.message || "No se pudieron cargar los episodios";
                const status = e?.status != null ? `(status ${e.status})` : "";
                setError(message + status);

                if (process.env.NODE_ENV === "development") {
                    console.error("[HTTP Error]", e);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchEpisodes();

        return () => {
            controller.abort();
        };
    }, [page]);

    const filtered = episodes.filter(episode =>
        episode.name.toLowerCase().includes(q.toLowerCase().trim())
    );

    return (
        <div className="characters-page">
            <h2 className="characters-title">Episodios</h2>

            <div className="search-controls">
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
                    onClick={() => setPage(prev => Math.max(1, prev - 1))}
                >
                    ←
                </button>
                <span className="page-number">Página {page}</span>
                <button
                    className="page-button"
                    onClick={() => setPage(prev => prev + 1)}
                >
                    →
                </button>
            </div>

            {error && <p className="error-text">{error}</p>}
            {loading && <p className="loading-text">Cargando...</p>}

            <div className="characters-grid">
                {filtered.map((episode) => (
                    <EpisodeCard key={episode.id} episode={episode} />
                ))}
            </div>
        </div>
    );
}