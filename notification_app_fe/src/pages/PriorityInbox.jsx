import { useEffect, useState } from "react";
import { Box, Typography, Chip } from "@mui/material";
import { getNotifications } from "../services/notificationService";
import NotificationList from "../components/NotificationList";
import Navbar from "../components/Navbar";
import { getTopN } from "../utils/priorityUtils";
import { filterUnread } from "../utils/localStorageUtils";

function PriorityInbox() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setLoading(true);
    getNotifications(1, 50)
      .then((res) => {
        const all = res.notifications || res.data || res || [];
        const unread = filterUnread(all);
        const top10 = getTopN(unread, 10);
        setNotifications(top10);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [tick]);

  return (
    <Box>
      <Navbar />
      <Box maxWidth={700} mx="auto" px={2} py={3}>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <Typography variant="h5" fontWeight={600}>
            Priority Inbox
          </Typography>
          {!loading && (
            <Chip label={`${notifications.length} unread`} color="error" size="small" />
          )}
        </Box>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Showing top 10 unread — sorted by priority (Placement &gt; Result &gt; Event)
        </Typography>
        <NotificationList
          notifications={notifications}
          loading={loading}
          error={error}
          onView={() => setTick(t => t + 1)}
        />
      </Box>
    </Box>
  );
}

export default PriorityInbox;
