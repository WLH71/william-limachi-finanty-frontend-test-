/**
 * Store de Notificaciones - Zustand
 * Responsabilidad única: Gestionar notificaciones del usuario
 */

import { create } from 'zustand';
import type { Notification } from '../types';

interface NotificationStoreState {
  // Estado
  notifications: Notification[];

  // Acciones
  addNotification: (message: string, type: Notification['type'], duration?: number) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

export const useNotificationStore = create<NotificationStoreState>((set, get) => ({
  // ==================== ESTADO INICIAL ====================
  notifications: [],

  // ==================== ACCIONES ====================
  addNotification: (message, type, duration = 3000) => {
    const id = `notif-${Date.now()}-${Math.random()}`;
    const notification: Notification = { id, message, type, duration };

    set((state) => ({
      notifications: [...state.notifications, notification],
    }));

    // Auto-remove después del duration (si está definido)
    if (duration > 0) {
      setTimeout(() => {
        get().removeNotification(id);
      }, duration);
    }
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },

  clearNotifications: () => set({ notifications: [] }),
}));
