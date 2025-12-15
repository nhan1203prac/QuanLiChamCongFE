export interface AttendanceRecord {
    id: number;
    userId: number;
    userName: string;
    userAvatar: string;
    userEmail: string;
    department: string;
    departmentId: string;
    role: string;

    type: 'check-in' | 'check-out';
    timestamp: string;
    date: string;
    time: string;

    status: 'on-time' | 'late' | 'early-leave' | 'invalid' | 'incomplete';

    validation: {
        faceId: {
            passed: boolean;
            score: number;
            capturedPhoto: string;
            referencePhoto: string;
        };
        gps: {
            passed: boolean;
            latitude: number;
            longitude: number;
            distance: number;
            allowedRange: number;
        };
        ip: {
            passed: boolean;
            currentIp: string;
            wifiName?: string;
            isWhitelisted: boolean;
        };
        time: {
            passed: boolean;
            isDuplicate: boolean;
        };
    };

    note?: string;
    isManual: boolean;
    approvedBy?: number;
}

export interface AttendanceStats {
    totalRecords: number;
    onTime: number;
    late: number;
    invalid: number;
    incomplete: number;
}

export interface AttendanceFilters {
    dateRange: 'today' | 'week' | 'month' | 'custom';
    startDate?: string;
    endDate?: string;
    search: string;
    department: string;
    type: 'all' | 'check-in' | 'check-out';
    status: 'all' | 'on-time' | 'late' | 'invalid';
}
