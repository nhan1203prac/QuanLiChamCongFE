import {
    Switch,
    Space,
    Button,
    Modal,
    message,
} from "antd";
import { ColumnType } from "antd/lib/table";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import React, { useState, useMemo } from "react";
import CustomTable from "../../../../../components/customTable";
import { TitleItem } from "../types";

interface Props {
    data: TitleItem[];
    loading: boolean;
    onEdit: (item: TitleItem) => void;
    onDataChange: (updatedItem: TitleItem) => void;
}

export default function TitleTable({ data, loading, onEdit, onDataChange }: Props) {
    const [openDelete, setOpenDelete] = useState(false);
    const [selectedItem, setSelectedItem] = useState<TitleItem | null>(null);


    const handleDelete = () => {
        if (!selectedItem) return;
        message.success(`Xóa chức danh ${selectedItem.nameVi} thành công`);

        setOpenDelete(false);
        setSelectedItem(null);
    };


    const handleToggleActive = (checked: boolean, record: TitleItem) => {
        const updatedItem = { ...record, active: checked };
        onDataChange(updatedItem);
        message.success(`Cập nhật trạng thái thành công`);
    };

    const columns: ColumnType<TitleItem>[] = useMemo(() => [
        {
            title: "STT",
            render: (_, __, index) => index + 1,
            width: 60,
            align: 'center'
        },
        { title: "Tên tiếng Việt", dataIndex: "nameVi", align: 'center' },
        { title: "Tên tiếng Anh", dataIndex: "nameEn", align: 'center' },
        { title: "Mã", dataIndex: "code", width: 120, align: 'center' },
        { title: "Thứ tự hiển thị", dataIndex: "order", width: 140, align: 'center' },
        {
            title: "Sử dụng",
            dataIndex: "active",
            
            width: 180,
            render: (active: boolean, record: TitleItem) => (
                <Switch
                    checked={active}
                    checkedChildren="Hoạt động"
                    unCheckedChildren="Không hoạt động"
                    onChange={(checked) => handleToggleActive(checked, record)}
                />
            ),
            align: 'center'
        },
        {
            title: "Thao tác",
            width: 120,
            render: (_, record) => (
                <Space>
                    <Button
                        icon={<EditOutlined />}
                        onClick={() => onEdit(record)}
                    />
                    <Button
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => {
                            setSelectedItem(record);
                            setOpenDelete(true);
                        }}
                    />
                </Space>
            ),
        },
    ], [handleToggleActive, onEdit]);

    return (
        <>
            <CustomTable<TitleItem>
                rowKey="id"
                loading={loading}
                data={data}
                columns={columns} 
                pagination={{ 
                    pageSize: 10,
                
                }}
            />


            <Modal
                open={openDelete}
                title="Xác nhận xóa"
                okText="Xóa"
                cancelText="Hủy"
                okButtonProps={{ danger: true }}
                onOk={handleDelete}
                onCancel={() => setOpenDelete(false)}
            >
                Bạn có chắc chắn muốn xóa chức danh{" "}
                <b>{selectedItem?.nameVi}</b> không?
            </Modal>
        </>
    );
}