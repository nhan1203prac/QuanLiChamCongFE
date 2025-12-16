import { notification } from "antd";
import { uti } from "./uti";

// Define supported actions
export enum ActionType {
    ADD = 'add',
    UPDATE = 'update',
    DELETE = 'delete',
}

// Define notification statuses
export enum NotificationStatus {
    SUCCESS = 'success',
    ERROR = 'error',
    INFO = 'info',
    WARNING = 'warning',
}

/**
 * Strategy mapping actions to their default message keys.
 * This follows the Open/Closed Principle as you can extend this object
 * or override it in the service without modifying the core logic.
 */
const ActionMessages: Record<ActionType, Record<NotificationStatus, string>> = {
    [ActionType.ADD]: {
        [NotificationStatus.SUCCESS]: 'notification.add.success',
        [NotificationStatus.ERROR]: 'notification.add.error',
        [NotificationStatus.INFO]: 'notification.add.info',
        [NotificationStatus.WARNING]: 'notification.add.warning',
    },
    [ActionType.UPDATE]: {
        [NotificationStatus.SUCCESS]: 'notification.update.success',
        [NotificationStatus.ERROR]: 'notification.update.error',
        [NotificationStatus.INFO]: 'notification.update.info',
        [NotificationStatus.WARNING]: 'notification.update.warning',
    },
    [ActionType.DELETE]: {
        [NotificationStatus.SUCCESS]: 'notification.delete.success',
        [NotificationStatus.ERROR]: 'notification.delete.error',
        [NotificationStatus.INFO]: 'notification.delete.info',
        [NotificationStatus.WARNING]: 'notification.delete.warning',
    },
};

/**
 * Notification Service
 * Designed with SOLID principles:
 * - SRP: Only handles displaying notifications.
 * - OCP: Extendable via custom messages or new action types.
 */
export class NotificationService {
    /**
     * Base method to show a notification.
     * Uses the 'uti' helper for localization.
     */
    static show(
        status: NotificationStatus,
        messageId: string,
        descriptionId?: string
    ) {
        notification[status]({
            message: uti.mess({ id: messageId }) || messageId,
            description: descriptionId ? (uti.mess({ id: descriptionId }) || descriptionId) : undefined,
            placement: 'topRight',
            duration: 3,
        });
    }

    /**
     * Notify based on a specific action (Add, Update, Delete).
     * Automatically resolves the message key based on the action and status.
     * 
     * @param action The action being performed (e.g., ActionType.ADD)
     * @param status The outcome of the action (e.g., NotificationStatus.SUCCESS)
     * @param customMessageId Optional custom message key to override the default
     */
    static notifyAction(
        action: ActionType,
        status: NotificationStatus,
        customMessageId?: string
    ) {
        const defaultMessageId = ActionMessages[action]?.[status];
        const messageId = customMessageId || defaultMessageId || `notification.${action}.${status}`;

        this.show(status, messageId);
    }

    // Convenience methods for common scenarios
    static success(action: ActionType, customMessageId?: string) {
        this.notifyAction(action, NotificationStatus.SUCCESS, customMessageId);
    }

    static error(action: ActionType, customMessageId?: string) {
        this.notifyAction(action, NotificationStatus.ERROR, customMessageId);
    }
}
