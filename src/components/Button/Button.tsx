import React from "react";
import "./Button.css";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
}

export default function Button({
  label,
  onClick,
  variant = "secondary",
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`action-button action-button-${variant}`}
      onClick={onClick}>
      {label}
    </button>
  );
}
