import { useState, useEffect } from 'react';
import { Snackbar, Alert } from '@mui/material';
import { useNotificationStore } from '../store/notificationStore';
import type { Notification } from '../types';

export const NotificationCenter = () => {
  const { notifications, removeNotification } = useNotificationStore();
  const [open, setOpen] = useState(false);
  const [currentNotification, setCurrentNotification] = useState<Notification | undefined>(notifications[0]);

  useEffect(() => {
    if (notifications.length > 0 && !currentNotification) {
      setCurrentNotification(notifications[0]);
      setOpen(true);
    }
  }, [notifications, currentNotification]);

  const handleClose = () => {
    setOpen(false);
    if (currentNotification) {
      removeNotification(currentNotification.id);
      // Mostrar siguiente notificación si existe
      const nextIndex = notifications.findIndex((n) => n.id !== currentNotification.id);
      if (nextIndex >= 0) {
        setCurrentNotification(notifications[nextIndex]);
        setOpen(true);
      } else {
        setCurrentNotification(undefined);
      }
    }
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={currentNotification?.duration || 3000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
    >
      <Alert
        onClose={handleClose}
        severity={currentNotification?.type || 'info'}
        sx={{ width: '100%' }}
      >
        {currentNotification?.message}
      </Alert>
    </Snackbar>
  );
};

export default NotificationCenter;
