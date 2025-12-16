import React from "react";
import "./style.css";

interface ButtonProps {
  Icon: React.ReactNode;
  onClick?: () => void;
  isRound?: boolean;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
}

export default function IconButton({
  Icon,
  onClick,
  isRound = false,
  variant = "secondary",
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`icon-button action-button-${variant} ${
        isRound ? "round-button" : ""
      }`}
      onClick={onClick}>
      {Icon}
    </button>
  );
}
