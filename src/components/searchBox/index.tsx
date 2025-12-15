import React, { useEffect, useRef, useState } from "react";
import "./style.css";

export interface CustomSearchBoxProps {
    placeholder?: string;
    onSearch: (value: string) => void;
    className?: string;
}

export default function CustomSearchBox({
    placeholder = "Tìm kiếm chức năng...",
    onSearch,
    className,
}: CustomSearchBoxProps) {
    const [value, setValue] = useState("");
    const inputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            // Ctrl+K or Cmd+K to focus
            if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
                e.preventDefault();
                inputRef.current?.focus();
            }
        };

        if (typeof window !== "undefined") {
            window.addEventListener("keydown", handler);
        }
        return () => {
            if (typeof window !== "undefined") {
                window.removeEventListener("keydown", handler);
            }
        };
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            onSearch(value);
        }
    };

    const clear = () => {
        setValue("");
        inputRef.current?.focus();
    };

    return (
        <div className={["custom-search-box", className].filter(Boolean).join(" ")}>
            <div className="csb-left">
                <svg
                    className="csb-icon"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                    focusable="false"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M21 21l-4.35-4.35"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle
                        cx="11"
                        cy="11"
                        r="6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                    />
                </svg>

                <input
                    ref={inputRef}
                    className="csb-input"
                    type="text"
                    aria-label="Tìm kiếm"
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />

                {value && (
                    <button
                        type="button"
                        className="csb-clear"
                        onClick={clear}
                        aria-label="Clear search"
                    >
                        ×
                    </button>
                )}
            </div>
        </div>
    );
}