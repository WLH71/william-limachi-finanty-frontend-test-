/**
 * Tipos relacionados con notificaciones del sistema
 */

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  duration?: number; // En milisegundos, 0 = indefinido
}
