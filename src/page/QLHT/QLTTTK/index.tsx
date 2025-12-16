// components/Employee/EmployeeContent.tsx
import "./style.css"
import React from "react";
import CustomSearchBox from "../../../components/searchBox";
import CustomComboBox from "../../../components/customComboBox";
import CustomButton from "../../../components/customButton";
import CustomTable from "../../../components/customTable";
import { UserInfo } from "../../../types/user.types";
import { ComboOption } from "../../../types";
import { EmployeeContentProps } from "../../../types";
import { EditOutlined, DeleteOutlined, PhoneOutlined, MailOutlined } from "@ant-design/icons";
import { UserAddOutlined, TeamOutlined } from "@ant-design/icons";
import { Switch } from "antd";

const positionOptions: ComboOption[] = [
    {
        value: "all",
        label: "Tất cả chức vự",
    },
    {
        value: "manager",
        label: "Quản lý",
    },
    {
        value: "staff",
        label: "Nhân viên"
    }
];

const departmentOptions: ComboOption[] = [
    {
        value: "all",
        label: "Tất cả phòng ban"
    },
    {
        value: "hr",
        label: "HR"
    },
    {
        value: "sales",
        label: "Sales"
    },
]

const statusOptions: ComboOption[] = [
    {
        value: "all",
        label: "Tất cả trạng thái"
    },
    {
        value: "active",
        label: "Đang hoạt động"
    },
    {
        value: "inactive",
        label: "Không hoạt động"
    }
]

export const mockEmployees: UserInfo[] = [
    {
        id: 1,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 2,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 3,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 4,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 5,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 6,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 7,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 8,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 9,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 10,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 11,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
    {
        id: 12,
        initials: "JS",
        name: "John Smith",
        email: "john.smith@company.com",
        role: "Manager",
        department: "Engineering",
        phone: "+84 123 456 789",
        dob: "5/15/1990",
        status: "Active",
    },
];

export const employeeColumns = [
    {
        title: "Nhân viên",
        dataIndex: "name",
        render: (value: any, record: any) => (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div className="table-avatar">{record.initials}</div>

                <div>
                    <div style={{ fontWeight: 600 }}>{record.name}</div>
                    <div style={{ fontSize: 13, color: "#6b7280" }}>
                        <MailOutlined /> {record.email}
                    </div>
                </div>
            </div>
        ),
    },

    {
        title: "Chức vụ",
        dataIndex: "role",
        render: (value: any) => <span className={`badge ${value.toLowerCase()}`}>{value}</span>,
    },

    {
        title: "Phòng ban",
        dataIndex: "department",
        render: (value: any) => <span className={`dept ${value.toLowerCase()}`}>{value}</span>,
    },

    {
        title: "Liên hệ",
        dataIndex: "phone",
        render: (value: any) => (
            <span>
                <PhoneOutlined /> {value}
            </span>
        ),
    },

    {
        title: "Ngày sinh",
        dataIndex: "dob",
    },

    {
        title: "Trạng thái",
        dataIndex: "status",
        render: (status: string, record: any) => {
            const active = status === "Active";
            return (
                <Switch
                    checked={active}
                    checkedChildren="Hoạt động"
                    unCheckedChildren="Không hoạt động"
                    
                />
            )
            // <span className={`status ${value.toLowerCase()}`}>{value}</span>
        },
    },

    {
        title: "Thao tác",
        render: () => (
            <>
                <EditOutlined className="action-icon" />
                <DeleteOutlined className="action-icon" />
            </>
        ),
    },
];

export default function EmployeeContent({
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
                    <h2 className="text-2xl font-semibold text-gray-800">
                        Thông tin nhân viên
                    </h2>
                    <p className="text-gray-500 mt-1">
                        Quản lý thông tin cá nhân và chi tiết nhân viên
                    </p>
                </div>
                <div>
                    <CustomButton
                        icon={<UserAddOutlined />}
                        text="Thêm nhân viên"
                        onClick={onAdd}
                        className="whitespace-nowrap"
                    />
                </div>
            </div>

            <div className="filter-box flex items-center justify-between gap-4 flex-wrap">

                <CustomSearchBox
                    placeholder="Tìm kiếm nhân viên theo tên, email, phòng ban hoặc chức vụ…"
                    onSearch={onSearch}
                />

                <CustomComboBox
                    placeholder="Tất cả chức vụ"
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

            <div className="text-gray-700 font-medium">Tất cả nhân viên</div>

            <CustomTable<UserInfo>
                columns={columns}
                data={employees}
                pagination={{ pageSize: 10 }}
            />
        </div>
    );
}
