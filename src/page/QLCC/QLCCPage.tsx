import React, { useState } from 'react';
import { Button, Card } from 'antd';
import { PlusOutlined, ScheduleOutlined } from '@ant-design/icons';
import CustomTable from '../../components/customTable';
import { useTableAction, useFilterAction, useFormAction } from './hooks';
import { Filter, FormCreateUpdate, useTableColumns } from './components';
import { Attendance } from './types';

const QLCCPage: React.FC = () => {
    const { filter, onFilterChange } = useFilterAction();
    const { loading, data, onRefresh, onDelete } = useTableAction(filter);
    const [openForm, setOpenForm] = useState(false);
    const [editingItem, setEditingItem] = useState<any>(null);

    const closeModal = () => {
        setOpenForm(false);
        setEditingItem(null);
    };

    const { submitting, onSubmit } = useFormAction(() => {
        closeModal();
        onRefresh();
        setOpenForm(false);
    });

    const handleEdit = (record: any) => {
        setEditingItem(record);
        setOpenForm(true);
    };

    const columns = useTableColumns({
        onEdit: handleEdit,
        onDelete: onDelete,
    });

    return (
        <div style={{ padding: 0 }}>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'flex-end', padding: '0 24px' }}>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => setOpenForm(true)}
                    size="large"
                    style={{ borderRadius: '8px' }}
                >
                    Thêm chấm công
                </Button>
            </div>

            <div style={{ padding: '0 24px' }}>

                <Card>
                    <Filter filter={filter} onFilterChange={onFilterChange} />
                    <CustomTable<Attendance>
                        loading={loading}
                        columns={columns}
                        data={data}
                        rowKey="id"
                    />
                </Card>

                <FormCreateUpdate
                    open={openForm}
                    initialValues={editingItem}
                    onCancel={closeModal}
                    onSubmit={onSubmit}
                    submitting={submitting}
                />
            </div>
        </div>
    );
};

export default QLCCPage;
