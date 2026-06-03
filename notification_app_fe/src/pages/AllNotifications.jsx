import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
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
  const [tick, setTick] = useState(0); // to force re-render on view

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
      .catch((err) => {
        setError(err.message);
      })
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
  }

  return (
    <Box>
      <Navbar />
      <Box maxWidth={700} mx="auto" px={2} py={3}>
        <Typography variant="h5" mb={2} fontWeight={600}>
          All Notifications
        </Typography>
        <Filter selectedType={type} onTypeChange={handleFilterChange} />
        <NotificationList
          notifications={notifications}
          loading={loading}
          error={error}
          onView={() => setTick(t => t + 1)}
        />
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
