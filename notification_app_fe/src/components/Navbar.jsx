import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <AppBar position="static">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight={700}>
          Notifications App
        </Typography>
        <Box display="flex" gap={1}>
          <Button
            color="inherit"
            variant={pathname === "/" ? "contained" : "text"}
            onClick={() => navigate("/")}
            sx={{ color: "white" }}
          >
            All Notifications
          </Button>
          <Button
            color="inherit"
            variant={pathname === "/priority" ? "contained" : "text"}
            onClick={() => navigate("/priority")}
            sx={{ color: "white" }}
          >
            Priority Inbox
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
