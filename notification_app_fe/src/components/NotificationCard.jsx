import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import FiberNewIcon from "@mui/icons-material/FiberNew";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import EventIcon from "@mui/icons-material/Event";
import WorkIcon from "@mui/icons-material/Work";
import AssessmentIcon from "@mui/icons-material/Assessment";
import { markAsViewed, isViewed } from "../utils/localStorageUtils";
import logger from "../middleware/logger";

const typeConfig = {
  Placement: {
    color: "primary",
    bg: "#e3f2fd",
    border: "#1976d2",
    icon: <WorkIcon fontSize="small" sx={{ color: "#1976d2" }} />,
  },
  Result: {
    color: "success",
    bg: "#e8f5e9",
    border: "#2e7d32",
    icon: <AssessmentIcon fontSize="small" sx={{ color: "#2e7d32" }} />,
  },
  Event: {
    color: "warning",
    bg: "#fff8e1",
    border: "#f57c00",
    icon: <EventIcon fontSize="small" sx={{ color: "#f57c00" }} />,
  },
};

function NotificationCard({ notification, onView }) {
  const { ID, Type, Message, CreatedAt } = notification;
  const seen = isViewed(ID);
  const config = typeConfig[Type] || { color: "default", bg: "#f5f5f5", border: "#bbb" };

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
        borderLeftColor: seen ? "grey.300" : config.border,
        backgroundColor: seen ? "#fafafa" : config.bg,
        transition: "all 0.2s ease",
        "&:hover": {
          boxShadow: seen ? 0 : "0 4px 12px rgba(0,0,0,0.1)",
          transform: seen ? "none" : "translateY(-1px)",
        },
      }}
    >
      <CardContent sx={{ py: "12px !important", px: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box display="flex" alignItems="center" gap={1} mb={0.5}>
            {config.icon}
            <Chip
              label={Type}
              color={config.color}
              size="small"
              sx={{ fontWeight: 700, fontSize: "11px" }}
            />
            {!seen && (
              <Chip
                icon={<FiberNewIcon style={{ fontSize: 14 }} />}
                label="NEW"
                size="small"
                sx={{
                  backgroundColor: "#ff1744",
                  color: "white",
                  fontWeight: 700,
                  fontSize: "10px",
                  height: 20,
                  "& .MuiChip-icon": { color: "white" },
                }}
              />
            )}
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            {seen && <DoneAllIcon sx={{ fontSize: 16, color: "grey.400" }} />}
            <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
              {CreatedAt ? new Date(CreatedAt).toLocaleDateString("en-IN", {
                day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
              }) : ""}
            </Typography>
          </Box>
        </Box>
        <Typography
          variant="body2"
          sx={{
            color: seen ? "text.secondary" : "text.primary",
            fontWeight: seen ? 400 : 500,
            lineHeight: 1.5,
          }}
        >
          {Message}
        </Typography>
        {!seen && (
          <Typography variant="caption" color="text.disabled" sx={{ mt: 0.5, display: "block" }}>
            Click to mark as read
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default NotificationCard;
