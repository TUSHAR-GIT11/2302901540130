import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "linear-gradient(90deg, #1565c0 0%, #1976d2 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: 3 }}>
        <Box display="flex" alignItems="center" gap={1}>
          <NotificationsActiveIcon sx={{ fontSize: 28 }} />
          <Typography variant="h6" fontWeight={700} letterSpacing={0.5}>
            NotifyApp
          </Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button
            onClick={() => navigate("/")}
            startIcon={<NotificationsActiveIcon />}
            sx={{
              color: "white",
              fontWeight: 600,
              borderRadius: 2,
              px: 2,
              backgroundColor: pathname === "/" ? "rgba(255,255,255,0.2)" : "transparent",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
            }}
          >
            All Notifications
          </Button>
          <Button
            onClick={() => navigate("/priority")}
            startIcon={<StarRoundedIcon />}
            sx={{
              color: "white",
              fontWeight: 600,
              borderRadius: 2,
              px: 2,
              backgroundColor: pathname === "/priority" ? "rgba(255,255,255,0.2)" : "transparent",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
            }}
          >
            Priority Inbox
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
