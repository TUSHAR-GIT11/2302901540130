import { Box, Typography, CircularProgress } from "@mui/material";
import NotificationCard from "./NotificationCard";

function NotificationList({ notifications, loading, error, onView }) {
  if (loading) return (
    <Box display="flex" justifyContent="center" mt={4}>
      <CircularProgress />
    </Box>
  );

  if (error) return (
    <Typography color="error" align="center" mt={4}>
      Error: {error}
    </Typography>
  );

  if (!notifications?.length) return (
    <Typography color="text.secondary" align="center" mt={4}>
      No notifications found.
    </Typography>
  );

  return (
    <Box>
      {notifications.map((n) => (
        <NotificationCard key={n.ID} notification={n} onView={onView} />
      ))}
    </Box>
  );
}

export default NotificationList;
