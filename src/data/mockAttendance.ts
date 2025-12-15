import { AttendanceRecord } from "../types/attendance";

export const mockAttendanceRecords: AttendanceRecord[] = [
    {
        id: 1,
        userId: 1,
        userName: "Nguyễn Văn A",
        userAvatar: "https://i.pravatar.cc/150?img=1",
        userEmail: "nguyenvana@company.com",
        department: "Thiết kế sản phẩm",
        departmentId: "product",
        role: "Manager",
        type: "check-in",
        timestamp: "2025-12-07T08:05:00",
        date: "2025-12-07",
        time: "08:05 AM",
        status: "on-time",
        validation: {
            faceId: { passed: true, score: 95, capturedPhoto: "https://i.pravatar.cc/150?img=1", referencePhoto: "https://i.pravatar.cc/150?img=1" },
            gps: { passed: true, latitude: 10.762622, longitude: 106.660172, distance: 45, allowedRange: 100 },
            ip: { passed: true, currentIp: "192.168.0.15", wifiName: "Office-Wifi", isWhitelisted: true },
            time: { passed: true, isDuplicate: false }
        },
        isManual: false
    },
    {
        id: 2,
        userId: 2,
        userName: "Trần Thị B",
        userAvatar: "https://i.pravatar.cc/150?img=2",
        userEmail: "tranthib@company.com",
        department: "Nhân sự",
        departmentId: "hr",
        role: "Staff",
        type: "check-in",
        timestamp: "2025-12-07T08:25:00",
        date: "2025-12-07",
        time: "08:25 AM",
        status: "late",
        validation: {
            faceId: { passed: true, score: 92, capturedPhoto: "https://i.pravatar.cc/150?img=2", referencePhoto: "https://i.pravatar.cc/150?img=2" },
            gps: { passed: true, latitude: 10.762622, longitude: 106.660172, distance: 30, allowedRange: 100 },
            ip: { passed: true, currentIp: "192.168.0.22", wifiName: "Office-Wifi", isWhitelisted: true },
            time: { passed: true, isDuplicate: false }
        },
        isManual: false
    },
    {
        id: 3,
        userId: 3,
        userName: "Lê Văn C",
        userAvatar: "https://i.pravatar.cc/150?img=3",
        userEmail: "levanc@company.com",
        department: "Hỗ trợ kỹ thuật",
        departmentId: "support",
        role: "Staff",
        type: "check-in",
        timestamp: "2025-12-07T08:10:00",
        date: "2025-12-07",
        time: "08:10 AM",
        status: "invalid",
        validation: {
            faceId: { passed: false, score: 75, capturedPhoto: "https://i.pravatar.cc/150?img=3", referencePhoto: "https://i.pravatar.cc/150?img=3" },
            gps: { passed: false, latitude: 10.762622, longitude: 106.660172, distance: 250, allowedRange: 100 },
            ip: { passed: false, currentIp: "192.168.1.50", isWhitelisted: false },
            time: { passed: true, isDuplicate: false }
        },
        isManual: false
    },
    {
        id: 4,
        userId: 4,
        userName: "Phạm Văn D",
        userAvatar: "https://i.pravatar.cc/150?img=4",
        userEmail: "phamvand@company.com",
        department: "Thiết kế sản phẩm",
        departmentId: "product",
        role: "Staff",
        type: "check-in",
        timestamp: "2025-12-07T07:55:00",
        date: "2025-12-07",
        time: "07:55 AM",
        status: "on-time",
        validation: {
            faceId: { passed: true, score: 98, capturedPhoto: "https://i.pravatar.cc/150?img=4", referencePhoto: "https://i.pravatar.cc/150?img=4" },
            gps: { passed: true, latitude: 10.762622, longitude: 106.660172, distance: 20, allowedRange: 100 },
            ip: { passed: true, currentIp: "192.168.0.45", wifiName: "Office-Wifi", isWhitelisted: true },
            time: { passed: true, isDuplicate: false }
        },
        isManual: false
    },
    {
        id: 5,
        userId: 5,
        userName: "Hoàng Thị E",
        userAvatar: "https://i.pravatar.cc/150?img=5",
        userEmail: "hoangthie@company.com",
        department: "Nhân sự",
        departmentId: "hr",
        role: "Manager",
        type: "check-in",
        timestamp: "2025-12-07T08:20:00",
        date: "2025-12-07",
        time: "08:20 AM",
        status: "late",
        validation: {
            faceId: { passed: true, score: 94, capturedPhoto: "https://i.pravatar.cc/150?img=5", referencePhoto: "https://i.pravatar.cc/150?img=5" },
            gps: { passed: true, latitude: 10.762622, longitude: 106.660172, distance: 55, allowedRange: 100 },
            ip: { passed: true, currentIp: "192.168.0.33", wifiName: "Office-Wifi", isWhitelisted: true },
            time: { passed: true, isDuplicate: false }
        },
        isManual: false
    }
];
