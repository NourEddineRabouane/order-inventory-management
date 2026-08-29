import { Box, Button, IconButton } from "@mui/material"
import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ page, totalPages, setPage }) => {

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 0.5,
        mt: 2,
      }}
    >
      <IconButton
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        sx={{
          color: "#9ca3af",
          "&:hover": { bgcolor: "#f3f4f6", color: "#4b5563" },
          "&.Mui-disabled": { opacity: 0.3 },
        }}
      >
        <ChevronLeft size={18} />
      </IconButton>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <Button
          key={n}
          onClick={() => setPage(n)}
          sx={{
            minWidth: 36,
            height: 36,
            borderRadius: 1.5,
            fontSize: "0.875rem",
            fontWeight: 500,
            textTransform: "none",
            p: 0,
            ...(page === n
              ? {
                  bgcolor: "#171717",
                  color: "white",
                  "&:hover": { bgcolor: "#262626" },
                }
              : { color: "#4b5563", "&:hover": { bgcolor: "#f3f4f6" } }),
          }}
        >
          {n}
        </Button>
      ))}

      <Box
        sx={{
          width: 36,
          height: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#9ca3af",
          fontSize: "0.875rem",
        }}
      >
        ...
      </Box>

      <Button
        onClick={() => setPage(totalPages)}
        sx={{
          minWidth: 36,
          height: 36,
          borderRadius: 1.5,
          fontSize: "0.875rem",
          fontWeight: 500,
          textTransform: "none",
          p: 0,
          ...(page === totalPages
            ? {
                bgcolor: "#171717",
                color: "white",
                "&:hover": { bgcolor: "#262626" },
              }
            : { color: "#4b5563", "&:hover": { bgcolor: "#f3f4f6" } }),
        }}
      >
        {totalPages}
      </Button>

      <IconButton
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        sx={{
          color: "#9ca3af",
          "&:hover": { bgcolor: "#f3f4f6", color: "#4b5563" },
          "&.Mui-disabled": { opacity: 0.3 },
        }}
      >
        <ChevronRight size={18} />
      </IconButton>
    </Box>
  )
};

export default Pagination;