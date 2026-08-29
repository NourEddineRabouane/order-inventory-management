import { Box, Container } from "@mui/material";

import { Outlet } from "react-router";

import ClientNavbar from "./common/ClientNavbar";

export default function ClientLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#faf9f7",
      }}
    >
      <ClientNavbar />

      <Container
        maxWidth="xl"
        className="max-sm:mb-10"
        sx={{
          py: {
            xs: 3,
            md: 5,
          },
        }}
      >
        <Outlet />
      </Container>
    </Box>
  );
}
