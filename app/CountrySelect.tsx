"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { flushSync } from "react-dom";
import { COUNTRIES, Country } from "../lib/countries";

interface Props {
  value: Country;
  onChange: (country: Country) => void;
}

export function CountrySelect({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = COUNTRIES.filter((c) => {
    if (!query) return true;
    const q = query.toLowerCase();
    const digits = q.replace(/\D/g, "");
    return (
      c.name.toLowerCase().includes(q) ||
      (digits.length > 0 && c.dial.includes(digits))
    );
  });

  const handleSelect = useCallback((country: Country) => {
    onChange(country);
    setOpen(false);
    setQuery("");
  }, [onChange]);

  const closeIfOutside = useCallback((e: MouseEvent) => {
    if (!containerRef.current?.contains(e.target as Node)) {
      setOpen(false);
      setQuery("");
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", closeIfOutside);
    return () => document.removeEventListener("mousedown", closeIfOutside);
  }, [closeIfOutside]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          if (open) {
            setOpen(false);
            setQuery("");
          } else {
            flushSync(() => setOpen(true));
            inputRef.current?.focus();
          }
        }}
        className="flex items-center gap-1 border-r border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2.5 text-sm text-zinc-900 dark:text-zinc-50 outline-none rounded-l-lg whitespace-nowrap select-none"
      >
        +{value.dial}
        <svg
          className={`w-3 h-3 text-zinc-400 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 z-20 mt-1 w-64 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 shadow-lg overflow-hidden">
          <div className="p-2 border-b border-zinc-200 dark:border-zinc-700">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar país..."
              className="w-full px-2 py-1.5 text-sm bg-zinc-50 dark:bg-zinc-900 rounded-md border border-zinc-200 dark:border-zinc-700 outline-none text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:ring-2 focus:ring-[#25D366] focus:border-transparent"
            />
          </div>
          {/* onMouseDown preventDefault keeps focus on the search input while clicking options */}
          <ul className="max-h-52 overflow-y-auto" onMouseDown={(e) => e.preventDefault()}>
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-sm text-zinc-400 dark:text-zinc-500">
                Nenhum país encontrado
              </li>
            ) : (
              filtered.map((c) => (
                <li key={c.dial + c.name}>
                  <button
                    type="button"
                    onClick={() => handleSelect(c)}
                    className={`w-full text-left px-3 py-2 text-sm transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-700 ${
                      value.name === c.name && value.dial === c.dial
                        ? "bg-zinc-100 dark:bg-zinc-700 font-medium text-zinc-900 dark:text-zinc-50"
                        : "text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    +{c.dial} {c.name}
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
