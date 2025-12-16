import { Event, User, EventMember } from "../types/event";

export const canViewEvent = (event: Event, user: User): boolean => {
    if (user.role === 'admin') return true;

    if (user.role === 'manager') {
        return event.departmentId === user.departmentId;
    }

    if (user.role === 'staff') {
        return event.members.some(m => m.id === user.id);
    }

    return false;
};

export const canEditEvent = (event: Event, user: User): boolean => {
    if (user.role === 'admin') return true;
    return event.owner.id === user.id;
};

export const canDeleteEvent = (event: Event, user: User): boolean => {
    if (user.role === 'admin') return true;
    return event.owner.id === user.id;
};

export const getAvailableMembers = (user: User, allMembers: EventMember[]): EventMember[] => {
    if (user.role === 'admin') return allMembers;

    if (user.role === 'manager') {
        return allMembers.filter(m => m.departmentId === user.departmentId);
    }

    return []; // Staff cannot see member list
};

export const calculateEventStatus = (event: Event): Event['status'] => {
    const now = new Date();
    const eventDate = new Date(event.date);
    const [startHour, startMin] = event.startTime.split(':').map(Number);
    const [endHour, endMin] = event.endTime.split(':').map(Number);

    const start = new Date(eventDate);
    start.setHours(startHour, startMin, 0);

    const end = new Date(eventDate);
    end.setHours(endHour, endMin, 0);

    if (now < start) return 'upcoming';
    if (now >= start && now <= end) return 'ongoing';
    if (now > end) return 'completed';

    return 'upcoming';
};
