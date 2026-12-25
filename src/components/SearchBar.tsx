"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import searchIndexData from "@/data/search-index.json";
import type { SearchItem } from "@/lib/data-loader";

const searchIndex = searchIndexData as SearchItem[];

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [show, setShow] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setShow(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);
    if (!value.trim()) {
      setResults([]);
      setShow(false);
      return;
    }
    const q = value.toLowerCase();
    const filtered = searchIndex
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.sub.toLowerCase().includes(q)
      )
      .slice(0, 10);
    setResults(filtered);
    setShow(true);
  };

  const handleSelect = (item: SearchItem) => {
    setShow(false);
    setQuery("");
    router.push(item.url);
  };

  return (
    <div ref={ref} className="relative w-full">
      <label htmlFor="site-search" className="sr-only">議員名・法案名で探す</label>
      <div className="flex items-stretch border border-ink bg-sheet focus-within:border-nay">
        <input
          id="site-search"
          type="search"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="議員名か法案名を入れてください（例：郵政、石破）"
          className="flex-1 min-w-0 px-4 py-3 text-[15px] outline-none bg-transparent placeholder:text-ink-mute"
          autoComplete="off"
        />
        <span className="hidden sm:flex items-center px-4 text-[12px] text-ink-mute border-l border-rule">検索</span>
      </div>

      {show && (
        <div className="absolute top-full left-0 right-0 -mt-px bg-sheet border border-ink z-50 max-h-[60vh] overflow-y-auto">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-[13px] text-ink-mute">見つかりませんでした。漢字の一部だけでも探せます。</p>
          ) : (
            results.map((item) => (
              <button
                key={item.url}
                onClick={() => handleSelect(item)}
                className="w-full text-left px-4 py-2.5 border-b border-rule last:border-0 hover:bg-paper grid grid-cols-[2.5rem_1fr] gap-2 items-baseline"
              >
                <span className="text-[11px] text-ink-mute">{item.type === "member" ? "議員" : "採決"}</span>
                <span className="min-w-0">
                  <span className="block text-[14px] truncate">{item.label}</span>
                  <span className="block text-[12px] text-ink-mute truncate">{item.sub}</span>
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
