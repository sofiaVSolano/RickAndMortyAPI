import { createContext, useContext } from "react";
import { useFetch } from "../hooks/useFetch";

const LocationContext = createContext();

export function LocationsProvider({ children }) {
    const { data: locations, loading, fetchData } = useFetch("https://rickandmortyapi.com/api/location");

    return (
        <LocationContext.Provider value={{ locations, loading, fetchData }}>
            {children}
        </LocationContext.Provider>
    );
}

export function useLocations() {
    return useContext(LocationContext);
}
