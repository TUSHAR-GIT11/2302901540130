import { FormControl, InputLabel, Select, MenuItem, Box } from "@mui/material";

const types = ["", "Event", "Result", "Placement"];

function Filter({ selectedType, onTypeChange }) {
  return (
    <Box mb={2}>
      <FormControl size="small" sx={{ minWidth: 180 }}>
        <InputLabel>Filter by Type</InputLabel>
        <Select
          value={selectedType}
          label="Filter by Type"
          onChange={(e) => onTypeChange(e.target.value)}
        >
          {types.map((t) => (
            <MenuItem key={t} value={t}>
              {t === "" ? "All" : t}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}

export default Filter;
