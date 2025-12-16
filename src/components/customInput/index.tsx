import './style.css'
import React from "react";
import { Input } from "antd";
import type { CustomInputProps } from "../../types";

export default function CustomInput({
    size = "large",
    prefix,
    placeholder,
    type = "text",
    autoComplete,
    autoCapitalize,
    spellCheck = false,
    inputMode,
    value,
    onChange,
    className = "custom-input",
}: CustomInputProps) {
    return (
        <Input
            size={size}
            prefix={prefix}
            placeholder={placeholder}
            type={type}
            autoComplete={autoComplete}
            autoCapitalize={autoCapitalize}
            spellCheck={spellCheck}
            inputMode={inputMode}
            value={value}
            onChange={onChange}
            className={className}
        />
    );
}
