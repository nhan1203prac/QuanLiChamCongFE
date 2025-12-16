import React from "react";
import ModuleCard from "../moduleCard"
import { ModuleCardProps } from "../../types";
import { ModuleGridProps } from "../../types";
import HeaderGridIcon from "../../../../assets/images/module-icons/DashboardLanding-0.png"
import "./style.css";

export default function ModuleGrid({
    modules = [],
    className,
    onModuleClick,
    columns = 5,
}: ModuleGridProps) {
    const handleClick = (m: ModuleCardProps, idx: number) => {
        onModuleClick?.(m, idx);
    };

    return (
        <section className={["module-grid-wrap", className].filter(Boolean).join(" ")} aria-labelledby="module-grid-title">
            <div className="module-grid-top">
                <div className="module-grid-intro">
                    <div className="module-grid-intro__small">Chào mừng đến Hệ thống Quản lý Nội bộ</div>
                    <div className="module-grid-intro__sub">Chọn một module để bắt đầu công việc của bạn</div>
                </div>
            </div>

            <div className="module-grid-header">
                <div className="module-grid-header__left">
                    <div className="module-grid-header__icon" aria-hidden
                        style={{backgroundImage: `url(${HeaderGridIcon})`}}
                    >
                        {/* <svg width="44" height="44" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                            <rect width="48" height="48" rx="10" fill="url(#g1)" />
                            <g opacity="0.98" transform="translate(8,8)" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="2" width="10" height="10" rx="1.6" fill="none" />
                                <rect x="18" y="2" width="10" height="10" rx="1.6" fill="none" />
                                <rect x="2" y="18" width="10" height="10" rx="1.6" fill="none" />
                                <rect x="18" y="18" width="10" height="10" rx="1.6" fill="none" />
                            </g>
                            <defs>
                                <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0" stopColor="#6f86ff" />
                                    <stop offset="1" stopColor="#7b4bd6" />
                                </linearGradient>
                            </defs>
                        </svg> */}
                    </div>

                    <div className="module-grid-header__titles">
                        <h2 id="module-grid-title" className="module-grid-header__title">Các Module Chính</h2>
                        <div className="module-grid-header__desc">Truy cập tất cả tính năng hệ thống</div>
                    </div>
                </div>
            </div>

            <div
                className="module-grid"
                style={{ ["--cols" as any]: columns }}
                role="list"
                aria-label="Danh sách module"
            >
                {modules.map((m, i) => (
                    <div
                        key={i}
                        role="listitem"
                        tabIndex={0}
                        className="module-grid__item"
                        onClick={() => handleClick(m, i)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleClick(m, i);
                            }
                        }}
                    >
                        <ModuleCard
                            moduleName={m.moduleName}
                            moduleDescription={m.moduleDescription}
                            moduleIcon={m.moduleIcon}
                            navigateTo={m.navigateTo}
                        />
                    </div>
                ))}

                {/* If no modules provided, show placeholder */}
                {modules.length === 0 && (
                    <div className="module-grid__empty">Không có module nào để hiển thị</div>
                )}
            </div>
        </section>
    );
}