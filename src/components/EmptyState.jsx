import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";

export default function EmptyState() {
  return (
    <Box
      sx={{
        mt: 8,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 5,
          textAlign: "center",
          borderRadius: 4,
          maxWidth: 400,
          backgroundColor: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(6px)",
        }}
      >
        <CloudIcon sx={{ fontSize: 60, mb: 2, color: "white" }} />
        <Typography variant="h4" sx={{ mb: 1 }}>
          Weather App
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.7 }}>
          Search for any city to view the forecast
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, opacity: 0.5 }}>
          Example: Athens, London, Tokyo
        </Typography>
      </Paper>
    </Box>
  );
}
