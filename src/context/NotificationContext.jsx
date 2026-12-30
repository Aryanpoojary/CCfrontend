import { createContext, useCallback, useContext, useMemo } from "react";
import toast from "react-hot-toast";
import { notificationService } from "../services/notificationService";
import { useAsync } from "../hooks/useAsync";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { data, loading, error, reload, setData } = useAsync(notificationService.getNotifications, []);
  const items = useMemo(() => data || [], [data]);
  const unreadCount = items.filter((n) => !n.read).length;

  const markRead = useCallback(
    (id) => {
      setData((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n)));
      notificationService.markRead(id);
    },
    [setData],
  );

  const markAllRead = useCallback(() => {
    setData((list) => list.map((n) => ({ ...n, read: true })));
    notificationService.markAllRead().then(() => toast.success("All notifications marked as read"));
  }, [setData]);

  const remove = useCallback(
    (id) => {
      setData((list) => list.filter((n) => n.id !== id));
      notificationService.remove(id).then(() => toast.success("Notification deleted"));
    },
    [setData],
  );

  const value = useMemo(
    () => ({ items, loading, error, reload, unreadCount, markRead, markAllRead, remove }),
    [items, loading, error, reload, unreadCount, markRead, markAllRead, remove],
  );
  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export const useNotifications = () => useContext(NotificationContext);
