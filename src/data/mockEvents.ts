import { Event, EventMember } from "../types/event";

export const mockMembers: EventMember[] = [
    {
        id: 1,
        name: "Nguyễn Văn A",
        email: "nguyenvana@company.com",
        avatar: "https://i.pravatar.cc/150?img=1",
        department: "Thiết kế sản phẩm",
        departmentId: "product",
        role: "manager"
    },
    {
        id: 2,
        name: "Trần Thị B",
        email: "tranthib@company.com",
        avatar: "https://i.pravatar.cc/150?img=2",
        department: "Nhân sự",
        departmentId: "hr",
        role: "staff"
    },
    {
        id: 3,
        name: "Lê Văn C",
        email: "levanc@company.com",
        avatar: "https://i.pravatar.cc/150?img=3",
        department: "Hỗ trợ kỹ thuật",
        departmentId: "support",
        role: "staff"
    },
    {
        id: 4,
        name: "Phạm Văn D",
        email: "phamvand@company.com",
        avatar: "https://i.pravatar.cc/150?img=4",
        department: "Thiết kế sản phẩm",
        departmentId: "product",
        role: "staff"
    },
    {
        id: 5,
        name: "Hoàng Thị E",
        email: "hoangthie@company.com",
        avatar: "https://i.pravatar.cc/150?img=5",
        department: "Nhân sự",
        departmentId: "hr",
        role: "manager"
    }
];

export const mockEvents: Event[] = [
    {
        id: 1,
        title: "Họp review sản phẩm Q4",
        description: "Review tiến độ và kế hoạch phát triển sản phẩm quý 4",
        startTime: "09:00",
        endTime: "11:00",
        date: "2025-12-07",
        owner: mockMembers[0],
        members: [mockMembers[0], mockMembers[3]],
        department: "Thiết kế sản phẩm",
        departmentId: "product",
        status: "upcoming",
        visibility: "department",
        createdAt: "2025-12-01T08:00:00",
        updatedAt: "2025-12-01T08:00:00"
    },
    {
        id: 2,
        title: "Training nhân viên mới",
        description: "Đào tạo quy trình làm việc cho nhân viên mới",
        startTime: "14:00",
        endTime: "16:00",
        date: "2025-12-07",
        owner: mockMembers[4],
        members: [mockMembers[4], mockMembers[1]],
        department: "Nhân sự",
        departmentId: "hr",
        status: "upcoming",
        visibility: "all",
        createdAt: "2025-12-02T10:00:00",
        updatedAt: "2025-12-02T10:00:00"
    },
    {
        id: 3,
        title: "Kiểm tra hệ thống",
        description: "Kiểm tra và bảo trì hệ thống server",
        startTime: "08:00",
        endTime: "10:00",
        date: "2025-12-08",
        owner: mockMembers[2],
        members: [mockMembers[2]],
        department: "Hỗ trợ kỹ thuật",
        departmentId: "support",
        status: "upcoming",
        visibility: "department",
        createdAt: "2025-12-03T09:00:00",
        updatedAt: "2025-12-03T09:00:00"
    },
    {
        id: 4,
        title: "Họp toàn công ty",
        description: "Họp tổng kết tháng 11 và kế hoạch tháng 12",
        startTime: "10:00",
        endTime: "12:00",
        date: "2025-12-09",
        owner: mockMembers[0],
        members: mockMembers,
        department: "Thiết kế sản phẩm",
        departmentId: "product",
        status: "upcoming",
        visibility: "all",
        createdAt: "2025-12-04T11:00:00",
        updatedAt: "2025-12-04T11:00:00"
    },
    {
        id: 5,
        title: "Design Sprint",
        description: "Sprint thiết kế tính năng mới",
        startTime: "13:00",
        endTime: "17:00",
        date: "2025-12-10",
        owner: mockMembers[0],
        members: [mockMembers[0], mockMembers[3]],
        department: "Thiết kế sản phẩm",
        departmentId: "product",
        status: "upcoming",
        visibility: "department",
        createdAt: "2025-12-05T14:00:00",
        updatedAt: "2025-12-05T14:00:00"
    }
];
