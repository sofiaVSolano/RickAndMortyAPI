import './CharacterCard.css';

export default function LocationCard({ location }) {
    return (
        <div className="location-card">
            <h3>{location.name}</h3>
            <p>Tipo: {location.type}</p>
            <p>Dimension: {location.dimension}</p>
            {location.residents && (
                <p>Numero de Residentes: {location.residents.length}</p>
            )}
        </div>
    );
}