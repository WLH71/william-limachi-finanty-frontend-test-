import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NotificationCenter } from '../src/components/NotificationCenter';
import { useNotificationStore } from '../src/store/notificationStore';
import { createMockStore, updateMockStore } from './mocks/createMockStore';

vi.mock('../src/store/notificationStore');

describe('NotificationCenter Component', () => {
  const mockRemoveNotification = vi.fn();
  let mockStore: ReturnType<typeof createMockStore>;

  beforeEach(() => {
    mockRemoveNotification.mockClear();
    mockStore = createMockStore({
      notifications: [],
      removeNotification: mockRemoveNotification,
    });
    (useNotificationStore as any).mockImplementation(mockStore);
  });

  it('renders successfully with empty notifications', () => {
    const { container } = render(<NotificationCenter />);
    expect(container).toBeInTheDocument();
  });

  it('displays success notification message', () => {
    updateMockStore(mockStore, {
      notifications: [
        { id: '1', message: 'Success message', type: 'success', duration: 3000 }
      ],
      removeNotification: mockRemoveNotification,
    });
    (useNotificationStore as any).mockImplementation(mockStore);

    render(<NotificationCenter />);
    expect(screen.getByText('Success message')).toBeInTheDocument();
  });

  it('displays error notification message', () => {
    updateMockStore(mockStore, {
      notifications: [
        { id: '1', message: 'Error occurred', type: 'error', duration: 3000 }
      ],
      removeNotification: mockRemoveNotification,
    });
    (useNotificationStore as any).mockImplementation(mockStore);

    render(<NotificationCenter />);
    expect(screen.getByText('Error occurred')).toBeInTheDocument();
  });

  it('displays info notification message', () => {
    updateMockStore(mockStore, {
      notifications: [
        { id: '1', message: 'Info message', type: 'info', duration: 3000 }
      ],
      removeNotification: mockRemoveNotification,
    });
    (useNotificationStore as any).mockImplementation(mockStore);

    render(<NotificationCenter />);
    expect(screen.getByText('Info message')).toBeInTheDocument();
  });
});
