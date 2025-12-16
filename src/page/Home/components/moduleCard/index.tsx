import React from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";
import { ModuleCardProps } from "../../types";

export default function ModuleCard({
    moduleName = "Module",
    moduleDescription = "Module description goes here.",
    moduleIcon,
    navigateTo,
    className,
}: ModuleCardProps) {
    const navigate = useNavigate();

    const handleClick = (e: React.MouseEvent) => {
        if (navigateTo) {
            navigate(navigateTo);
        }
    };

    const iconStyle = moduleIcon
        ? {
            backgroundImage: `url(${moduleIcon})`,
        }
        : undefined;

    return (
        <div
            role={navigateTo ? "button" : "group"}
            aria-label={moduleName}
            tabIndex={0}
            className={["module-card", className].filter(Boolean).join(" ")}
            onClick={handleClick}
        >
            <div
                className={[
                    "module-card__icon",
                    moduleIcon ? "module-card__icon--bg" : "",
                ].join(" ")}
                aria-hidden
                style={iconStyle}
            >
                {/* only render inline svg when there is no background image */}
                {!moduleIcon && (
                    <svg
                        className="module-card__icon-svg"
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden
                        focusable="false"
                    >
                        <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="white" strokeWidth="1.6" />
                        <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="white" strokeWidth="1.6" />
                        <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="white" strokeWidth="1.6" />
                        <rect x="13" y="13" width="8" height="8" rx="1.5" stroke="white" strokeWidth="1.6" />
                    </svg>
                )}
            </div>

            <div className="module-card__body">
                <div className="module-card__title">{moduleName}</div>
                {moduleDescription && (
                    <div className="module-card__desc">{moduleDescription}</div>
                )}
            </div>
        </div>
    );
}