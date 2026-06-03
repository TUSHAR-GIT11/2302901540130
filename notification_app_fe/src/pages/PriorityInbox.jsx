import { useEffect, useState } from "react";
import { Box, Typography, Chip, Divider, Skeleton, Alert } from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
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
    setError(null);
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
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      <Navbar />

      <Box maxWidth={760} mx="auto" px={2} py={3}>
        {/* Header */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
            borderRadius: 3,
            p: 3,
            mb: 2.5,
            color: "white",
            boxShadow: "0 4px 12px rgba(21,101,192,0.3)",
          }}
        >
          <Box display="flex" alignItems="center" gap={1} mb={0.5}>
            <StarRoundedIcon sx={{ fontSize: 28, color: "#ffd54f" }} />
            <Typography variant="h5" fontWeight={700}>
              Priority Inbox
            </Typography>
            {!loading && (
              <Chip
                label={`${notifications.length} unread`}
                size="small"
                sx={{ backgroundColor: "#ff1744", color: "white", fontWeight: 700, ml: 1 }}
              />
            )}
          </Box>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Top 10 unread notifications — sorted by priority
          </Typography>

          {/* Priority legend */}
          <Box display="flex" gap={1} mt={2} flexWrap="wrap">
            {[
              { label: "Placement", color: "#42a5f5", rank: "1st" },
              { label: "Result", color: "#66bb6a", rank: "2nd" },
              { label: "Event", color: "#ffa726", rank: "3rd" },
            ].map(({ label, color, rank }) => (
              <Chip
                key={label}
                label={`${rank} · ${label}`}
                size="small"
                sx={{ backgroundColor: color, color: "white", fontWeight: 600, fontSize: "11px" }}
              />
            ))}
          </Box>
        </Box>

        {/* List */}
        <Box
          sx={{
            backgroundColor: "white",
            borderRadius: 3,
            p: 2.5,
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            minHeight: 200,
          }}
        >
          {!loading && !error && notifications.length === 0 && (
            <Alert severity="success" sx={{ borderRadius: 2 }}>
              🎉 All caught up! No unread notifications.
            </Alert>
          )}

          {loading ? (
            [...Array(5)].map((_, i) => (
              <Skeleton key={i} variant="rounded" height={80} sx={{ mb: 1.5, borderRadius: 2 }} />
            ))
          ) : (
            <NotificationList
              notifications={notifications}
              loading={false}
              error={error}
              onView={() => setTick(t => t + 1)}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default PriorityInbox;
