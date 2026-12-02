import { ToastMessage } from "primereact/toast";

type NotificationListener = (message: ToastMessage) => void;
const listeners = new Set<NotificationListener>();

export const notificationService = {
  add(message: ToastMessage): void {
    listeners.forEach((listener) => listener({ life: 6000, ...message }));
  },

  subscribe(listener: NotificationListener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
