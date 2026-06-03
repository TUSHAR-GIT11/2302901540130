import { Box, Button, Typography } from "@mui/material";

function Pagination({ page, hasMore, loading, onPageChange }) {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" gap={2} mt={3}>
      <Button
        variant="outlined"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1 || loading}
      >
        Prev
      </Button>
      <Typography>Page {page}</Typography>
      <Button
        variant="outlined"
        onClick={() => onPageChange(page + 1)}
        disabled={!hasMore || loading}
      >
        Next
      </Button>
    </Box>
  );
}

export default Pagination;
