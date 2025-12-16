export interface EventMember {
    id: number;
    name: string;
    email: string;
    avatar: string;
    department: string;
    departmentId: string;
    role: 'admin' | 'manager' | 'staff';
}

export interface Event {
    id: number;
    title: string;
    description?: string;
    startTime: string;
    endTime: string;
    date: string;
    owner: EventMember;
    members: EventMember[];
    department: string;
    departmentId: string;
    status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
    visibility: 'department' | 'all';
    createdAt: string;
    updatedAt: string;
}

export interface EventFilters {
    view: 'day' | 'week' | 'month';
    date: string;
    member?: number;
    department?: string;
    search: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'manager' | 'staff';
    department: string;
    departmentId: string;
}
