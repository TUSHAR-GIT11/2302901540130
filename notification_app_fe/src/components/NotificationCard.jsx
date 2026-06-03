import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import FiberNewIcon from "@mui/icons-material/FiberNew";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { markAsViewed, isViewed } from "../utils/localStorageUtils";
import logger from "../middleware/logger";

const chipColors = {
  Placement: "primary",
  Result: "success",
  Event: "warning",
};

function NotificationCard({ notification, onView }) {
  const { ID, Type, Message, CreatedAt } = notification;
  const seen = isViewed(ID);

  function handleClick() {
    if (seen) return;
    markAsViewed(ID);
    logger.notificationOpen(ID, Type);
    onView && onView();
  }

  return (
    <Card
      onClick={handleClick}
      variant="outlined"
      sx={{
        mb: 1.5,
        cursor: seen ? "default" : "pointer",
        borderLeft: "4px solid",
        borderLeftColor: seen ? "grey.300" : "primary.main",
        bgcolor: seen ? "grey.50" : "white",
        "&:hover": { boxShadow: seen ? 0 : 3 },
      }}
    >
      <CardContent sx={{ pb: "12px !important" }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
          <Chip
            label={Type}
            color={chipColors[Type] || "default"}
            size="small"
          />
          <Box display="flex" alignItems="center" gap={0.5}>
            {seen
              ? <DoneAllIcon fontSize="small" sx={{ color: "grey.400" }} />
              : <FiberNewIcon fontSize="small" color="primary" />
            }
            <Typography variant="caption" color="text.secondary">
              {CreatedAt ? new Date(CreatedAt).toLocaleString() : ""}
            </Typography>
          </Box>
        </Box>
        <Typography variant="body2">{Message}</Typography>
      </CardContent>
    </Card>
  );
}

export default NotificationCard;
