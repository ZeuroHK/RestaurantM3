import { createContext, useContext, useState } from "react";

// On définit le type du contexte
type SearchContextType = {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

// On type le createContext avec une valeur par défaut
const SearchContext = createContext<SearchContextType>({
    searchQuery: "",
    setSearchQuery: () => { },
});

// On type les children
export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
    const [searchQuery, setSearchQuery] = useState<string>("");

    return (
        <SearchContext.Provider value={{ searchQuery, setSearchQuery }}>
            {children}
        </SearchContext.Provider>
    );
};

export const useSearch = () => useContext(SearchContext);