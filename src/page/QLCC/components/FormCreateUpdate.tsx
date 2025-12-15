import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, DatePicker, TimePicker } from 'antd';
import { AttendanceFormValues } from '../types';
import dayjs from 'dayjs';

interface FormCreateUpdateProps {
    open: boolean;
    initialValues?: AttendanceFormValues;
    onCancel: () => void;
    onSubmit: (values: AttendanceFormValues) => void;
    submitting: boolean;
}

export const FormCreateUpdate: React.FC<FormCreateUpdateProps> = ({
    open,
    initialValues,
    onCancel,
    onSubmit,
    submitting,
}) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (open) {
            if (initialValues) {
                // Transform data for AntD fields (e.g. dayjs)
                form.setFieldsValue({
                    ...initialValues,
                    // Simple mapping, in real app might need dayjs(initialValues.date) etc if they are not strings
                });
            } else {
                form.resetFields();
            }
        }
    }, [open, initialValues, form]);

    const handleOk = () => {
        form.validateFields().then((values) => {
            // Transform back to simple string if needed
            const submitData = {
                ...values,
                id: initialValues?.id, // Preserve ID
            };
            onSubmit(submitData);
        });
    };

    return (
        <Modal
            title={initialValues?.id ? "Update Attendance" : "Create Attendance"}
            open={open}
            onOk={handleOk}
            confirmLoading={submitting}
            onCancel={onCancel}
        >
            <Form form={form} layout="vertical">
                <Form.Item name="employeeId" label="Employee ID" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="employeeName" label="Name" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="date" label="Date" rules={[{ required: true }]}>
                    {/* Using Input for simplicity as per mock types which are strings */}
                    <Input type="date" />
                </Form.Item>
                <div style={{ display: 'flex', gap: 16 }}>
                    <Form.Item name="checkIn" label="Check In" style={{ flex: 1 }}>
                        <Input type="time" />
                    </Form.Item>
                    <Form.Item name="checkOut" label="Check Out" style={{ flex: 1 }}>
                        <Input type="time" />
                    </Form.Item>
                </div>
                <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                    <Select>
                        <Select.Option value="present">Present</Select.Option>
                        <Select.Option value="absent">Absent</Select.Option>
                        <Select.Option value="late">Late</Select.Option>
                        <Select.Option value="leave">Leave</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item name="note" label="Note">
                    <Input.TextArea />
                </Form.Item>
            </Form>
        </Modal>
    );
};
