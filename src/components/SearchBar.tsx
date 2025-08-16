import React, { useState } from 'react';
import LoopIcon from './icons/LoopIcon';
type SearchBarProps = {
    placeholder?: string;
    onSearch: (query: string) => void;
};

export default function SearchBar({ placeholder = "Szukaj...", onSearch }: SearchBarProps) {
    const [query, setQuery] = useState("");

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        onSearch(query.trim());
    }

    return (
        <form
            onSubmit={handleSearch}
            className='flex w-full items-center gap-2 rounded-2xl border border-neutral/30 bg-white/70 px-3 py-2 shadow-sm backdrop-blur md:max-w-md'
            role='search'
        >
            {/* Ikona */}
            <LoopIcon />

            {/* Pole wyszukiwania */}
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className='w-full bg-transparent text-sm outline-none placeholder:text-neutral'
                placeholder={placeholder}
                aira-label="Wpisz nazwę produktu do wyszukania"
            />
            <button
                type='submit'
                className='rounded-xl bg-primary px-3 py-1.5 text-sm font-medium text-white transition hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary'
            >
                Szukaj
            </button>
        </form>
    )
}