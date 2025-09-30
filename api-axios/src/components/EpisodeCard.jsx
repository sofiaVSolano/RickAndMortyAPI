import './CharacterCard.css';

export default function EpisodeCard({ episode }) {
    return (
        <div className="location-card">
            <h3>{episode.name}</h3>
            <p>Fecha de lanzamiento: {episode.air_date}</p>
            <p>Episodio: {episode.episode}</p>
        </div>
    );
}