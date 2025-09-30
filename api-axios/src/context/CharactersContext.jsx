import { createContext, useContext } from "react";
import { useFetch } from "../hooks/useFetch";

const CharactersContext = createContext();

export function CharactersProvider({ children }) {
    const { data: characters, loading, fetchData } = useFetch("https://rickandmortyapi.com/api/character");

    return (
        <CharactersContext.Provider value={{ characters, loading, fetchData }}>
            {children}
        </CharactersContext.Provider>
    );
}

export function useCharacters() {
    return useContext(CharactersContext);
}
