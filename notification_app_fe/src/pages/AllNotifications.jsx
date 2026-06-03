import { useEffect, useState } from "react";
import { Box, Typography, Divider, Skeleton } from "@mui/material";
import { getNotifications } from "../services/notificationService";
import NotificationList from "../components/NotificationList";
import Filter from "../components/Filter";
import Navbar from "../components/Navbar";
import Pagination from "../components/Pagination";
import logger from "../middleware/logger";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [tick, setTick] = useState(0);

  const limit = 10;

  useEffect(() => {
    setLoading(true);
    setError(null);
    getNotifications(page, limit, type)
      .then((res) => {
        const data = res.notifications || res.data || res || [];
        setNotifications(data);
        setHasMore(data.length === limit);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [page, type, tick]);

  function handleFilterChange(val) {
    logger.filterApply(val || "All");
    setType(val);
    setPage(1);
  }

  function handlePageChange(newPage) {
    logger.pageChange(newPage);
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      <Navbar />

      <Box maxWidth={760} mx="auto" px={2} py={3}>
        {/* Header */}
        <Box
          sx={{
            backgroundColor: "white",
            borderRadius: 3,
            p: 3,
            mb: 2.5,
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
          }}
        >
          <Typography variant="h5" fontWeight={700} color="#1565c0" gutterBottom>
            All Notifications
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Stay updated with latest placement drives, results and events.
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Filter selectedType={type} onTypeChange={handleFilterChange} />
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

        <Pagination
          page={page}
          hasMore={hasMore}
          loading={loading}
          onPageChange={handlePageChange}
        />
      </Box>
    </Box>
  );
}

export default AllNotifications;
