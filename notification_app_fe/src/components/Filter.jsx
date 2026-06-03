import { ToggleButton, ToggleButtonGroup, Typography, Box } from "@mui/material";
import AllInboxIcon from "@mui/icons-material/AllInbox";
import EventIcon from "@mui/icons-material/Event";
import WorkIcon from "@mui/icons-material/Work";
import AssessmentIcon from "@mui/icons-material/Assessment";

const types = [
  { value: "", label: "All", icon: <AllInboxIcon fontSize="small" /> },
  { value: "Placement", label: "Placement", icon: <WorkIcon fontSize="small" /> },
  { value: "Result", label: "Result", icon: <AssessmentIcon fontSize="small" /> },
  { value: "Event", label: "Event", icon: <EventIcon fontSize="small" /> },
];

function Filter({ selectedType, onTypeChange }) {
  return (
    <Box mb={2.5}>
      <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ mb: 1, display: "block", textTransform: "uppercase", letterSpacing: 1 }}>
        Filter by Type
      </Typography>
      <ToggleButtonGroup
        value={selectedType}
        exclusive
        onChange={(e, val) => { if (val !== null) onTypeChange(val); }}
        size="small"
        sx={{ flexWrap: "wrap", gap: 0.5 }}
      >
        {types.map(({ value, label, icon }) => (
          <ToggleButton
            key={value}
            value={value}
            sx={{
              borderRadius: "20px !important",
              border: "1px solid #e0e0e0 !important",
              px: 2,
              gap: 0.5,
              fontWeight: 600,
              fontSize: "12px",
              "&.Mui-selected": {
                backgroundColor: "#1976d2",
                color: "white",
                "&:hover": { backgroundColor: "#1565c0" },
              },
            }}
          >
            {icon} {label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}

export default Filter;
