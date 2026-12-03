import { useNavigate } from "react-router";
import styled from "styled-components";
import { Bell, CheckCheck, Trash2, Check, ExternalLink } from "lucide-react";
import { formatRelativeTime } from "../../utils/formatTime.js";

import TablePlaceholder from "../ui/TablePlaceholder.jsx";
import {
  useDeleteAllNotifications,
  useDeleteNotification,
  useMarkAllNotificationsAsRead,
  useNotificationList,
  useUpdateReadNotification,
} from "../../hooks/useNotification.js";

function NotificationsPage() {
  const navigate = useNavigate();

  const { data, isLoading } = useNotificationList();
  const { mutate: markAsRead } = useUpdateReadNotification();
  const { mutate: markAllAsRead, isPending: isMarkingAll } = useMarkAllNotificationsAsRead();
  const { mutate: deleteNotification, isPending: isDeleting } = useDeleteNotification();
  const { mutate: deleteAll, isPending: isDeletingAll } = useDeleteAllNotifications();

  const notifications = data?.notifications ?? [];
  const unreadCount = data?.unreadCount ?? 0;

  const handleNotificationClick = (notification) => {
    if (!notification.isRead) {
      markAsRead({
        id: notification.id,
        data: true,
      });
    }

    if (notification.link) {
      navigate(notification.link);
    }
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();

    if (window.confirm("Delete this notification?")) {
      deleteNotification(id);
    }
  };

  const handleDeleteAll = () => {
    if (!notifications.length) return;

    if (window.confirm(`Are you sure you want to delete all ${notifications.length} notifications?`)) {
      deleteAll();
    }
  };

  if (isLoading) return <TablePlaceholder count={5} />;

  return (
    <Container>
      <Toolbar>
        <div>
          <h3>All notifications</h3>
          <span>{notifications.length} notifications</span>
        </div>

        <Actions>
          {unreadCount > 0 && (
            <ActionButton onClick={() => markAllAsRead()} disabled={isMarkingAll}>
              <CheckCheck size={16} />
              {isMarkingAll ? "Updating..." : "Mark all as read"}
            </ActionButton>
          )}

          {notifications.length > 0 && (
            <DeleteAllButton onClick={handleDeleteAll} disabled={isDeletingAll}>
              <Trash2 size={16} />
              {isDeletingAll ? "Deleting..." : "Delete all"}
            </DeleteAllButton>
          )}
        </Actions>
      </Toolbar>

      {notifications.length === 0 ? (
        <EmptyState>
          <Bell size={42} />
          <h3>No notifications</h3>
          <p>You're all caught up!</p>
        </EmptyState>
      ) : (
        <NotificationList>
          {notifications.map((notification) => (
            <NotificationCard key={notification.id} $isRead={notification.isRead}>
              <NotificationMain type='button' onClick={() => handleNotificationClick(notification)}>
                <NotificationIconWrapper $isRead={notification.isRead}>
                  <Bell size={19} />
                </NotificationIconWrapper>

                <NotificationContent>
                  <NotificationTop>
                    <NotificationTitle>
                      {notification.title}
                      {!notification.isRead && <UnreadDot />}
                    </NotificationTitle>

                    <NotificationDate>{formatRelativeTime(notification.createdAt)}</NotificationDate>
                  </NotificationTop>

                  <NotificationMessage>{notification.message}</NotificationMessage>

                  {notification.link && (
                    <ViewLink>
                      View details <ExternalLink size={13} />
                    </ViewLink>
                  )}
                </NotificationContent>
              </NotificationMain>

              <NotificationActions>
                {!notification.isRead && (
                  <SmallAction
                    title='Mark as read'
                    onClick={() =>
                      markAsRead({
                        id: notification.id,
                        data: true,
                      })
                    }
                  >
                    <Check size={16} />
                  </SmallAction>
                )}

                <SmallAction title='Delete notification' disabled={isDeleting} onClick={(e) => handleDelete(e, notification.id)}>
                  <Trash2 size={16} />
                </SmallAction>
              </NotificationActions>
            </NotificationCard>
          ))}
        </NotificationList>
      )}
    </Container>
  );
}

export default NotificationsPage;

const Container = styled.div`
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;

  h3 {
    margin: 0;
    font-size: 16px;
    color: var(--color-text);
  }

  span {
    display: block;
    margin-top: 5px;
    font-size: 12px;
    color: var(--color-text-muted);
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border: 1px solid var(--color-border);
  border-radius: 7px;
  background: white;
  color: var(--color-text);
  font-size: 13px;
  cursor: pointer;

  &:hover {
    background: var(--color-bg);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const DeleteAllButton = styled(ActionButton)`
  color: var(--color-danger-600);
  border-color: var(--color-danger);

  &:hover {
    background: var(--color-danger);
  }
`;

const NotificationList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const NotificationCard = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 17px;
  background: ${({ $isRead }) => ($isRead ? "var(--color-white)" : "#f0f7fc")};
  border: 1px solid var(--color-border);
  border-left: 3px solid ${({ $isRead }) => ($isRead ? "transparent" : "var(--color-accent)")};
  border-radius: 9px;
  transition: background 0.15s ease;

  &:hover {
    background: var(--color-bg);
  }
`;

const NotificationMain = styled.button`
  display: flex;
  align-items: flex-start;
  flex: 1;
  gap: 14px;
  min-width: 0;
  padding: 0;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
`;

const NotificationIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 9px;
  background: ${({ $isRead }) => ($isRead ? "var(--color-bg)" : "#dceefa")};
  color: var(--color-accent);
`;

const NotificationContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const NotificationTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const NotificationTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
`;

const UnreadDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-danger-600);
`;

const NotificationDate = styled.span`
  flex-shrink: 0;
  color: var(--color-text-muted);
  font-size: 11px;
`;

const NotificationMessage = styled.p`
  margin: 7px 0;
  color: var(--color-text-muted);
  font-size: 13px;
  line-height: 1.5;
`;

const ViewLink = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--color-accent);
  font-size: 12px;
  font-weight: 600;
`;

const NotificationActions = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const SmallAction = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;

  &:hover {
    background: var(--color-danger);
    color: var(--color-danger-600);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  border: 1px dashed var(--color-border);
  border-radius: 12px;
  background: var(--color-white);
  color: var(--color-text-muted);

  h3 {
    margin: 16px 0 5px;
    color: var(--color-text);
    font-size: 17px;
  }

  p {
    margin: 0;
    font-size: 13px;
  }
`;
