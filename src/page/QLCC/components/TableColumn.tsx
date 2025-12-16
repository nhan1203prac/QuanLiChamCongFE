import { Button, Space, Tag } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Attendance } from '../types';

interface TableColumnProps {
    onEdit: (record: Attendance) => void;
    onDelete: (id: string) => void;
}

export const useTableColumns = ({ onEdit, onDelete }: TableColumnProps): ColumnsType<Attendance> => {
    return [
        {
            title: 'Employee ID',
            dataIndex: 'employeeId',
            key: 'employeeId',
        },
        {
            title: 'Name',
            dataIndex: 'employeeName',
            key: 'employeeName',
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Check In',
            dataIndex: 'checkIn',
            key: 'checkIn',
        },
        {
            title: 'Check Out',
            dataIndex: 'checkOut',
            key: 'checkOut',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => {
                let color = 'default';
                if (status === 'present') color = 'green';
                if (status === 'absent') color = 'red';
                if (status === 'late') color = 'orange';
                return <Tag color={color}>{status.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Button icon={<EditOutlined />} onClick={() => onEdit(record)} />
                    <Button danger icon={<DeleteOutlined />} onClick={() => onDelete(record.id)} />
                </Space>
            ),
        },
    ];
};
