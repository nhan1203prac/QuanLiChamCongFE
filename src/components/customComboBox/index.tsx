import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { ComboOption, CustomComboBoxProps } from "../../types";

const CustomComboBox: React.FC<CustomComboBoxProps> = ({
    options,
    value,
    defaultValue,
    onChange,
    placeholder = "Tất cả",
    className,
    disabled = false,
    searchable = false,
    maxOptionsHeight = 220,
}) => {
    const isControlled = value !== undefined;
    const [open, setOpen] = useState(false);
    const [internalValue, setInternalValue] = useState<string | undefined>(
        defaultValue
    );
    const [highlight, setHighlight] = useState<number>(-1);
    const [filter, setFilter] = useState("");
    const rootRef = useRef<HTMLDivElement | null>(null);
    const listRef = useRef<HTMLDivElement | null>(null);

    const selectedValue = isControlled ? value : internalValue;
    const selectedOption = options.find((o) => o.value === selectedValue);

    const filtered = filter
        ? options.filter((o) =>
            o.label.toLowerCase().includes(filter.toLowerCase())
        )
        : options;

    useEffect(() => {
        if (open) {
            // highlight selected index when opening
            const idx = filtered.findIndex((o) => o.value === selectedValue);
            setHighlight(idx >= 0 ? idx : 0);
        } else {
            setFilter("");
            setHighlight(-1);
        }
    }, [open, selectedValue, filtered]);

    useEffect(() => {
        const onDocClick = (e: MouseEvent) => {
            if (!rootRef.current) return;
            if (!rootRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", onDocClick);
        return () => document.removeEventListener("mousedown", onDocClick);
    }, []);

    useEffect(() => {
        // keep highlighted item visible
        if (highlight >= 0 && listRef.current) {
            const container = listRef.current;
            const item = container.querySelectorAll("[data-cnb-index]")[highlight] as
                | HTMLElement
                | undefined;
            if (item) {
                const itemTop = item.offsetTop;
                const itemBottom = itemTop + item.offsetHeight;
                if (itemTop < container.scrollTop) container.scrollTop = itemTop;
                else if (itemBottom > container.scrollTop + container.clientHeight)
                    container.scrollTop = itemBottom - container.clientHeight;
            }
        }
    }, [highlight]);

    const doSelect = (opt: ComboOption) => {
        if (!isControlled) setInternalValue(opt.value);
        onChange?.(opt.value);
        setOpen(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (disabled) return;
        if (e.key === "Enter") {
            e.preventDefault();
            if (!open) {
                setOpen(true);
            } else if (highlight >= 0 && filtered[highlight]) {
                doSelect(filtered[highlight]);
            }
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            setHighlight((h) => {
                const next = h + 1;
                return next >= filtered.length ? 0 : next;
            });
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setOpen(true);
            setHighlight((h) => {
                const next = h - 1;
                return next < 0 ? filtered.length - 1 : next;
            });
        } else if (e.key === "Escape") {
            setOpen(false);
        }
    };

    return (
        <div
            className={["custom-combobox", className, disabled ? "is-disabled" : ""]
                .filter(Boolean)
                .join(" ")}
            ref={rootRef}
        >
            <div
                className="cnb-control"
                role="combobox"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-disabled={disabled}
                tabIndex={disabled ? -1 : 0}
                onClick={() => !disabled && setOpen((v) => !v)}
                onKeyDown={handleKeyDown}
            >
                <div className="cnb-value">
                    {selectedOption ? selectedOption.label : <span className="cnb-placeholder">{placeholder}</span>}
                </div>
                <div className={"cnb-arrow" + (open ? " is-open" : "")} aria-hidden>
                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1l6 5 6-5" stroke="#6b7280" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>

            {open && (
                <div
                    className="cnb-popup"
                    role="listbox"
                    aria-label="Options"
                    style={{ maxHeight: `${maxOptionsHeight}px` }}
                >
                    {searchable && (
                        <div className="cnb-search">
                            <input
                                className="cnb-search-input"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                placeholder="Tìm kiếm..."
                                autoFocus
                                onKeyDown={(e) => {
                                    if (e.key === "ArrowDown") {
                                        e.preventDefault();
                                        setHighlight(0);
                                    }
                                }}
                            />
                        </div>
                    )}

                    <div className="cnb-list" ref={listRef}>
                        {filtered.length === 0 && <div className="cnb-empty">Không có kết quả</div>}
                        {filtered.map((opt, idx) => {
                            const isSelected = opt.value === selectedValue;
                            const isHighlighted = idx === highlight;
                            return (
                                <div
                                    key={opt.value}
                                    role="option"
                                    aria-selected={isSelected}
                                    data-cnb-index={idx}
                                    className={[
                                        "cnb-option",
                                        isHighlighted ? "is-highlight" : "",
                                        isSelected ? "is-selected" : "",
                                    ]
                                        .filter(Boolean)
                                        .join(" ")}
                                    onMouseEnter={() => setHighlight(idx)}
                                    onClick={() => doSelect(opt)}
                                >
                                    <div className="cnb-option-label">{opt.label}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomComboBox;