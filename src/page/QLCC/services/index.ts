import { Attendance, AttendanceFilter, AttendanceFormValues } from '../types';

const MOCK_DATA: Attendance[] = [
    {
        id: '1',
        employeeId: 'NV001',
        employeeName: 'Nguyen Van A',
        date: '2023-10-26',
        checkIn: '08:00',
        checkOut: '17:00',
        status: 'present',
    },
    {
        id: '2',
        employeeId: 'NV002',
        employeeName: 'Tran Thi B',
        date: '2023-10-26',
        checkIn: '08:15',
        checkOut: '17:15',
        status: 'late',
        note: 'Traffic',
    },
];

export const getAttendances = async (filter: AttendanceFilter): Promise<Attendance[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let data = [...MOCK_DATA];
            if (filter.status) {
                data = data.filter(item => item.status === filter.status);
            }
            resolve(data);
        }, 500);
    });
};

export const createAttendance = async (data: AttendanceFormValues): Promise<Attendance> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newItem: Attendance = {
                ...data,
                id: Math.random().toString(36).substr(2, 9),
            } as Attendance;
            MOCK_DATA.push(newItem);
            resolve(newItem);
        }, 500);
    });
};

export const updateAttendance = async (id: string, data: AttendanceFormValues): Promise<Attendance> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const index = MOCK_DATA.findIndex(item => item.id === id);
            if (index > -1) {
                MOCK_DATA[index] = { ...MOCK_DATA[index], ...data } as Attendance;
                resolve(MOCK_DATA[index]);
            } else {
                reject(new Error('Item not found'));
            }
        }, 500);
    });
};

export const deleteAttendance = async (id: string): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const index = MOCK_DATA.findIndex(item => item.id === id);
            if (index > -1) {
                MOCK_DATA.splice(index, 1);
            }
            resolve();
        }, 500);
    });
};
