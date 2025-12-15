export interface UserInforDTO {
    name: string;
    role?: string;
    avatarUrl?: string;
}

export interface AccessRights {
    wifi?: boolean;
    location?: boolean;
    vpn?: boolean;
}

export interface UserInfo {
    id: number;
    initials?: string;
    name?: string;
    email?: string;
    username?: string;
    role: string;
    avatarUrl?: string;
    department?: string;
    phone?: string;
    dob?: string;
    status?: "Active" | "Inactive" | string;
    access?: AccessRights;
    ipCount?: number;
    lastLogin?: string;
    avatarColor?: string;
}