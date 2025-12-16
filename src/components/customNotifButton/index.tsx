import React from "react";
import "./style.css";
import bellIcon from "../../assets/images/notif-icon.png"

export interface CustomNotifButtonProps {
    notificationCount?: number;
    onClick?: () => void;
    className?: string;
}

export default function CustomNotifButton({
    notificationCount = 0,
    onClick,
    className,
}: CustomNotifButtonProps) {
    const hasUnread = Boolean(notificationCount && notificationCount > 0);
    const ariaLabel = hasUnread
        ? `Thông báo, ${notificationCount} thông báo chưa đọc`
        : "Thông báo";

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.();
        }
    };

    return (
        <button
            type="button"
            className={["cnb-btn", className].filter(Boolean).join(" ")}
            onClick={onClick}
            onKeyDown={handleKeyDown}
            aria-label={ariaLabel}
            title={ariaLabel}
        >
            <img
                src={bellIcon}
                alt="Thông báo"
                className="cnb-bell-img"
                onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
            />

            {hasUnread && <span className="cnb-dot" aria-hidden="true" />}
        </button>
    );
}