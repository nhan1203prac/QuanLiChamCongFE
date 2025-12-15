import { useState, useEffect, useCallback } from 'react';
import { Attendance, AttendanceFilter } from '../types';
import { getAttendances, deleteAttendance } from '../services';

export const useTableAction = (filter: AttendanceFilter) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<Attendance[]>([]);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const result = await getAttendances(filter);
            setData(result);
        } catch (error) {
            console.error('Failed to fetch data', error);
        } finally {
            setLoading(false);
        }
    }, [filter]);

    useEffect(() => {
        fetchData();
    }, [fetchData, refreshTrigger]);

    const onRefresh = () => {
        setRefreshTrigger((prev) => prev + 1);
    };

    const onDelete = async (id: string) => {
        try {
            await deleteAttendance(id);
            onRefresh();
        } catch (error) {
            console.error('Failed to delete', error);
        }
    };

    return {
        loading,
        data,
        onRefresh,
        onDelete,
    };
};
