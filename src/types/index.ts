// types/customTable.types.ts
import type { TableProps } from "antd";
import type { ColumnsType } from "antd/es/table";
import { UserInfo } from "../types/user.types";

import React from "react";

export interface CustomTableProps<T> {
    columns: ColumnsType<T>;
    data: T[];
    loading?: boolean;
    rowKey?: string;
    pagination?: TableProps<T>["pagination"];
    scroll?: TableProps<T>["scroll"];
    className? : string;
    onRow?: TableProps<T>["onRow"];
}

export interface CustomInputProps {
    size?: "large" | "middle" | "small";
    prefix?: React.ReactNode;
    placeholder?: string;
    type?: string;
    autoComplete?: string;
    autoCapitalize?: "none" | "sentences" | "words" | "characters";
    spellCheck?: boolean;
    inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
}

export interface CustomButtonProps {
    loading?: boolean;
    text: string;
    htmlType?: "button" | "submit" | "reset";
    type?: "primary" | "default" | "dashed" | "text" | "link";
    disabled?: boolean;
    className?: string;
    children?: React.ReactNode;
    icon?: React.ReactNode;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export interface CustomSearchBoxProps {
    placeholder?: string;
    onSearch: (value: string) => void;
    className?: string;
}

export interface HeaderProps {
    user?: UserInfo | null;
    onSearch?: (value: string) => void;
    onNotificationClick?: () => void;
    onProfileClick?: () => void;
    notificationCount?: number;
    className?: string;
}

export interface CustomNotifButtonProps {
    notificationCount?: number;
    onClick?: () => void;
    className?: string;
}

export interface BannerSliderProps {
    images?: string[];
    intervalMs?: number;
    height?: number | string;
    className?: string;
    showArrows?: boolean;
    showDots?: boolean;
}

export interface ComboOption {
    value: string;
    label: string;
}
export interface CustomComboBoxProps {
    options: ComboOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    searchable?: boolean;
    maxOptionsHeight?: number;
}

export interface SidebarMenuItem {
    id: string;
    label: string;
    icon?: string | React.ReactNode;
    children?: SidebarMenuItem[];
    onClick?: (item: SidebarMenuItem) => void;
    to?: string;
}

export interface SidebarProps {
    items: SidebarMenuItem[];
    activeId?: string;
    onActiveChange?: (id?: string) => void;
    className?: string;
    allowMultiOpen?: boolean;
}

export interface EmployeeContentProps {
    employees?: UserInfo[];
    columns?: any[];
    filters?: {
        role: string;
        department: string;
        status: string;
    };
    onFilterChange?: (type: string, value: string) => void;
    onSearch?: (value: string) => void;
    onAdd?: () => void;
}