import { useState } from 'react';
import { AttendanceFilter } from '../types';

export const useFilterAction = () => {
    const [filter, setFilter] = useState<AttendanceFilter>({});

    const onFilterChange = (newFilter: Partial<AttendanceFilter>) => {
        setFilter((prev) => ({ ...prev, ...newFilter }));
    };

    return {
        filter,
        onFilterChange,
    };
};
