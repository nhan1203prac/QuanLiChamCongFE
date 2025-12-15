export interface Attendance {
    id: string;
    employeeId: string;
    employeeName: string;
    date: string;
    checkIn: string | null;
    checkOut: string | null;
    status: 'present' | 'absent' | 'late' | 'leave';
    note?: string;
}

export interface AttendanceFilter {
    dateRange?: [string, string];
    employeeName?: string;
    status?: string;
}

export type AttendanceFormValues = Omit<Attendance, 'id'> & { id?: string };
