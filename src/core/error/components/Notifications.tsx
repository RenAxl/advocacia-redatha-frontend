import { useEffect, useRef } from "react";
import { Toast } from "primereact/toast";
import { notificationService } from "../services/notification.service";

export function Notifications() {
  const toast = useRef<Toast>(null);

  useEffect(
    () =>
      notificationService.subscribe((message) => toast.current?.show(message)),
    [],
  );

  return <Toast ref={toast} position="top-right" style={{ width: "24rem" }} />;
}
