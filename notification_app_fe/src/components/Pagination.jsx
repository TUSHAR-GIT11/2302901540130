import { Box, Button, Typography, Chip } from "@mui/material";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

function Pagination({ page, hasMore, loading, onPageChange }) {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" gap={2} mt={3} mb={1}>
      <Button
        variant="outlined"
        startIcon={<NavigateBeforeIcon />}
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1 || loading}
        sx={{ borderRadius: 2, fontWeight: 600 }}
      >
        Prev
      </Button>
      <Chip
        label={`Page ${page}`}
        sx={{ fontWeight: 700, px: 1, backgroundColor: "#e3f2fd", color: "#1565c0" }}
      />
      <Button
        variant="outlined"
        endIcon={<NavigateNextIcon />}
        onClick={() => onPageChange(page + 1)}
        disabled={!hasMore || loading}
        sx={{ borderRadius: 2, fontWeight: 600 }}
      >
        Next
      </Button>
    </Box>
  );
}

export default Pagination;
