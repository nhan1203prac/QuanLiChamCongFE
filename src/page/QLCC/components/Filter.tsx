import React from 'react';
import { Input, Select, Space } from 'antd';
import { AttendanceFilter } from '../types';

interface FilterProps {
    filter: AttendanceFilter;
    onFilterChange: (filter: Partial<AttendanceFilter>) => void;
}

export const Filter: React.FC<FilterProps> = ({ filter, onFilterChange }) => {
    return (
        <Space style={{ marginBottom: 16 }}>
            <Input
                placeholder="Search by name"
                allowClear
                onChange={(e) => onFilterChange({ employeeName: e.target.value })}
                style={{ width: 200 }}
            />
            <Select
                placeholder="Status"
                allowClear
                style={{ width: 120 }}
                onChange={(value) => onFilterChange({ status: value })}
                options={[
                    { value: 'present', label: 'Present' },
                    { value: 'absent', label: 'Absent' },
                    { value: 'late', label: 'Late' },
                ]}
            />
        </Space>
    );
};
