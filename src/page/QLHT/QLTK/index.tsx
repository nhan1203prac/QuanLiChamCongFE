import "./style.css";
import React from "react";
import CustomSearchBox from "../../../components/searchBox";
import CustomComboBox from "../../../components/customComboBox";
import CustomButton from "../../../components/customButton";
import CustomTable from "../../../components/customTable";
import { UserInfo } from "../../../types/user.types";
import { ComboOption } from "../../../types";
import { EmployeeContentProps } from "../../../types";
import {
    EditOutlined,
    DeleteOutlined,
    PhoneOutlined,
    MailOutlined,
    UserAddOutlined,
    LinkOutlined,
    WifiOutlined,
    EnvironmentOutlined,
    LockOutlined,
    ReloadOutlined,
    SafetyOutlined,
} from "@ant-design/icons";

const positionOptions: ComboOption[] = [
    {
        value: "all",
        label: "Tất cả chức vụ",
    },
    {
        value: "manager",
        label: "Quản lý",
    },
    {
        value: "staff",
        label: "Nhân viên",
    },
];

const departmentOptions: ComboOption[] = [
    {
        value: "all",
        label: "Tất cả phòng ban",
    },
    {
        value: "hr",
        label: "HR",
    },
    {
        value: "sales",
        label: "Sales",
    },
];

const statusOptions: ComboOption[] = [
    {
        value: "all",
        label: "Tất cả trạng thái",
    },
    {
        value: "active",
        label: "Đang hoạt động",
    },
    {
        value: "inactive",
        label: "Không hoạt động",
    },
];

export const mockEmployees: UserInfo[] = [
    {
        id: 1,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        username: "john.smith",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "1990-05-15",
        status: "Active",
        access: { wifi: true, location: true, vpn: true },
        ipCount: 2,
        lastLogin: "2025-11-18T10:30:00",
    },
    {
        id: 2,
        initials: "SJ",
        name: "Sarah Johnson",
        email: "sarah.j@company.com",
        username: "sarah.johnson",
        role: "Staff",
        department: "Marketing",
        status: "Active",
        access: { wifi: true, location: false, vpn: false },
        ipCount: 1,
        lastLogin: "2025-11-18T09:15:00",
    },
    {
        id: 3,
        initials: "MW",
        name: "Mike Wilson",
        email: "mike.w@company.com",
        username: "mike.wilson",
        role: "Manager",
        department: "Sales",
        status: "Active",
        access: { wifi: true, location: true, vpn: true },
        ipCount: 2,
        lastLogin: "2025-11-17T16:45:00",
    },
    {
        id: 4,
        initials: "ED",
        name: "Emma Davis",
        email: "emma.d@company.com",
        username: "emma.davis",
        role: "Staff",
        department: "HR",
        status: "Inactive",
        access: { wifi: false, location: true, vpn: false },
        ipCount: 1,
        lastLogin: "2025-11-16T14:20:00",
    },
    // ... thêm mock data khác tương tự nếu cần
];

export const employeeColumns = [
    {
        title: "Người dùng",
        dataIndex: "name",
        render: (value: any, record: UserInfo) => (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                    className="table-avatar"
                    style={{ backgroundColor: record.avatarColor || "#2b6cb0" }}
                >
                    {record.initials}
                </div>

                <div style={{ lineHeight: 1.15 }}>
                    <div style={{ fontWeight: 600 }}>{record.name}</div>
                    <div style={{ fontSize: 13, color: "#6b7280" }}>
                        <MailOutlined style={{ marginRight: 6 }} />
                        {record.email}
                    </div>
                </div>
            </div>
        ),
        key: "user",
    },

    {
        title: "Tên đăng nhập",
        dataIndex: "username",
        render: (value: any, record: UserInfo) => (
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#6b7280" }}>
                <LinkOutlined style={{ color: "#9ca3af" }} />
                <span style={{ fontSize: 14 }}>{record.username}</span>
            </div>
        ),
        key: "username",
    },

    {
        title: "Vai trò",
        dataIndex: "role",
        render: (value: any) => (
            <span className={`badge ${String(value).toLowerCase()}`}>{value}</span>
        ),
        key: "role",
    },

    {
        title: "Phòng ban",
        dataIndex: "department",
        render: (value: any) => <span className={`dept ${String(value).toLowerCase()}`}>{value}</span>,
        key: "department",
    },

    {
        title: "Quyền truy cập",
        dataIndex: "access",
        render: (value: any, record: UserInfo) => (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", color: "#6b7280" }}>
                    {record.access?.wifi ? <WifiOutlined style={{ color: "#10b981" }} /> : null}
                    {record.access?.location ? <EnvironmentOutlined style={{ color: "#6366f1" }} /> : null}
                    {record.access?.vpn ? <LockOutlined style={{ color: "#ec4899" }} /> : null}
                </div>
                <div className="ip-pill">{record.ipCount ?? 0} IPs</div>
            </div>
        ),
        key: "access",
    },

    {
        title: "Đăng nhập gần nhất",
        dataIndex: "lastLogin",
        render: (value: any) =>
            value ? new Date(value).toLocaleString("en-US", { hour12: true }) : "-",
        key: "lastLogin",
    },

    {
        title: "Trạng thái",
        dataIndex: "status",
        render: (value: any) => <span className={`status ${String(value).toLowerCase()}`}>{value}</span>,
        key: "status",
    },

    {
        title: "Thao tác",
        dataIndex: "actions",
        render: (_: any, record: UserInfo) => (
            <div style={{ display: "flex", gap: 12 }}>
                <EditOutlined className="action-icon" />
                <DeleteOutlined className="action-icon" />
                <ReloadOutlined className="action-icon" />
            </div>
        ),
        key: "actions",
    },
];

export default function AccountContent({
    employees = mockEmployees,
    columns = employeeColumns,
    filters,
    onFilterChange = () => { },
    onSearch = () => { },
    onAdd = () => { },
}: EmployeeContentProps) {
    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="head-content">
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800">Quản lý tài khoản</h2>
                    <p className="text-gray-500 mt-1">
                        Quản lý tài khoản người dùng, thông tin xác thực và quyền truy cập
                    </p>
                </div>
                <div>
                    <CustomButton
                        icon={<UserAddOutlined />}
                        text="Thêm tài khoản"
                        onClick={onAdd}
                        className="whitespace-nowrap"
                    />
                </div>
            </div>

            <div className="filter-box flex items-center justify-between gap-4 flex-wrap">
                <CustomSearchBox
                    placeholder="Tìm kiếm tài khoản theo tên, username, email hoặc phòng ban..."
                    onSearch={onSearch}
                />

                <CustomComboBox
                    placeholder="Tất cả vai trò"
                    value={filters?.role}
                    options={positionOptions}
                    onChange={(value: string) => onFilterChange("role", value)}
                />

                <CustomComboBox
                    placeholder="Tất cả phòng ban"
                    value={filters?.department}
                    options={departmentOptions}
                    onChange={(value: string) => onFilterChange("department", value)}
                />

                <CustomComboBox
                    placeholder="Tất cả trạng thái"
                    value={filters?.status}
                    options={statusOptions}
                    onChange={(value: string) => onFilterChange("status", value)}
                />

                <div style={{ display: 'flex', gap: '8px', marginLeft: 'auto' }}>
                    <CustomButton
                        text="Tìm kiếm"
                        onClick={() => console.log('Search clicked')}
                        className="search-btn"
                    />
                    <CustomButton
                        text="Làm mới"
                        onClick={() => console.log('Reset clicked')}
                        className="reset-btn"
                    />
                </div>
            </div>

            <div className="text-gray-700 font-medium">Tất cả tài khoản</div>

            <CustomTable<UserInfo> columns={columns} data={employees} pagination={{ pageSize: 10 }} />
        </div>
    );
}