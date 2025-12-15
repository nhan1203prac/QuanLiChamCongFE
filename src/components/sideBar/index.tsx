import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { SidebarMenuItem, SidebarProps } from "../../types";
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';

export default function Sidebar({
    items,
    activeId: controlledActiveId,
    onActiveChange,
    className,
    allowMultiOpen = false,
}: SidebarProps) {
    const [internalActive, setInternalActive] = useState<string | undefined>(
        controlledActiveId
    );
    const activeId = controlledActiveId ?? internalActive;

    const [openMap, setOpenMap] = useState<Record<string, boolean>>({});

    // Collapsed state with localStorage persistence
    const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
        const saved = localStorage.getItem('sidebar-collapsed');
        return saved === 'true';
    });

    const rootRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (controlledActiveId !== undefined) {
            setInternalActive(controlledActiveId);
        }
    }, [controlledActiveId]);

    // Save collapsed state to localStorage
    useEffect(() => {
        localStorage.setItem('sidebar-collapsed', String(isCollapsed));
    }, [isCollapsed]);

    const setActive = (id?: string) => {
        if (controlledActiveId === undefined) setInternalActive(id);
        onActiveChange?.(id);
    };

    const toggleOpen = (id: string) => {
        setOpenMap((prev) => {
            if (allowMultiOpen) {
                return { ...prev, [id]: !prev[id] };
            } else {
                const next: Record<string, boolean> = {};
                const currently = Boolean(prev[id]);
                if (!currently) next[id] = true;
                return next;
            }
        });
    };

    const toggleCollapse = () => {
        setIsCollapsed(prev => !prev);
    };

    const renderIcon = (icon?: string | React.ReactNode) => {
        if (!icon) {
            return (
                <svg className="sb-icon-svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                    <path d="M4 7h4v4H4zM10 7h4v4h-4zM16 7h4v4h-4zM4 13h4v4H4zM10 13h4v4h-4zM16 13h4v4h-4z" fill="currentColor" />
                </svg>
            );
        }
        if (typeof icon === "string") {
            return <img src={icon} alt="" className="sb-icon-img" aria-hidden />;
        }
        return icon;
    };

    const renderItems = (list: SidebarMenuItem[], level = 0) => {
        return (
            <ul className={`sb-list sb-list--level-${level}`} role={level === 0 ? "menu" : "group"}>
                {list.map((it) => {
                    const hasChildren = Array.isArray(it.children) && it.children.length > 0;
                    const isOpen = Boolean(openMap[it.id]);
                    const isActive = activeId === it.id;
                    return (
                        <li key={it.id} className="sb-item" role="none">
                            <div
                                role="menuitem"
                                tabIndex={0}
                                aria-haspopup={hasChildren ? true : undefined}
                                aria-expanded={hasChildren ? isOpen : undefined}
                                data-id={it.id}
                                className={[
                                    "sb-button",
                                    isActive ? "is-active" : "",
                                    hasChildren ? "has-children" : "",
                                ]
                                    .filter(Boolean)
                                    .join(" ")}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (hasChildren) {
                                        toggleOpen(it.id);
                                    } else {
                                        it.onClick?.(it);
                                        setActive(it.id);
                                    }
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        if (hasChildren) toggleOpen(it.id);
                                        else {
                                            it.onClick?.(it);
                                            setActive(it.id);
                                        }
                                    } else if (e.key === "ArrowRight") {
                                        if (hasChildren && !isOpen) toggleOpen(it.id);
                                    } else if (e.key === "ArrowLeft") {
                                        if (hasChildren && isOpen) toggleOpen(it.id);
                                    }
                                }}
                            >
                                <span className="sb-left">
                                    <span className="sb-icon" aria-hidden>
                                        {renderIcon(it.icon)}
                                    </span>
                                    <span className="sb-label">{it.label}</span>
                                </span>

                                <span className="sb-right" aria-hidden>
                                    {hasChildren ? (
                                        <svg
                                            className={"sb-caret " + (isOpen ? "is-open" : "")}
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M8 5l8 7-8 7V5z" fill="currentColor" />
                                        </svg>
                                    ) : null}
                                </span>
                            </div>

                            {hasChildren && isOpen && !isCollapsed && (
                                <div className="sb-subwrap" role="group" aria-label={`${it.label} submenu`}>
                                    {renderItems(it.children!, level + 1)}
                                </div>
                            )}
                        </li>
                    );
                })}
            </ul>
        );
    };

    return (
        <nav
            className={[
                "sidebar",
                isCollapsed ? "sidebar--collapsed" : "",
                className
            ].filter(Boolean).join(" ")}
            ref={rootRef}
            aria-label="Primary"
        >
            <button
                className="sidebar-toggle"
                onClick={toggleCollapse}
                aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={isCollapsed ? "Mở rộng" : "Thu gọn"}
            >
                {isCollapsed ? <MenuIcon /> : <MenuOpenIcon />}
            </button>
            {renderItems(items)}
        </nav>
    );
}