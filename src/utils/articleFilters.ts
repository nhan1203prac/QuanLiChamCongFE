import type { ComboOption } from "../types";

export const statusOptions: ComboOption[] = [
    {
        value: "all",
        label: "Tất cả trạng thái"
    },
    {
        value: "published",
        label: "Đã xuất bản"
    },
    {
        value: "pending",
        label: "Chờ duyệt"
    },
    {
        value: "draft",
        label: "Nháp"
    }
];

export const departmentOptions: ComboOption[] = [
    {
        value: "all",
        label: "Tất cả phòng ban"
    },
    {
        value: "product",
        label: "Thiết kế sản phẩm"
    },
    {
        value: "hr",
        label: "Nhân sự"
    },
    {
        value: "support",
        label: "Hỗ trợ kỹ thuật"
    }
];
