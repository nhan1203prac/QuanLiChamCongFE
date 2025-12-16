import { useState } from 'react';
import { AttendanceFormValues } from '../types';
import { createAttendance, updateAttendance } from '../services';

export const useFormAction = (onSuccess: () => void) => {
    const [submitting, setSubmitting] = useState(false);

    const onSubmit = async (values: AttendanceFormValues) => {
        setSubmitting(true);
        try {
            if (values.id) {
                await updateAttendance(values.id, values);
            } else {
                await createAttendance(values);
            }
            onSuccess();
        } catch (error) {
            console.error('Failed to submit form', error);
        } finally {
            setSubmitting(false);
        }
    };

    return {
        submitting,
        onSubmit,
    };
};
