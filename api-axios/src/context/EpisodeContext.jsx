import { createContext, useContext } from "react";
import { useFetch } from "../hooks/useFetch";

const EpisodeContext = createContext();

export function CharactersProvider({ children }) {
    const { data: episodes, loading, fetchData } = useFetch("https://rickandmortyapi.com/api/episode");

    return (
        <EpisodeContext.Provider value={{ episodes, loading, fetchData }}>
            {children}
        </EpisodeContext.Provider>
    );
}

export function useEpisode() {
    return useContext(EpisodeContext);
}
