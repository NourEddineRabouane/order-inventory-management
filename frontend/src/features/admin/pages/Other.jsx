import { Box, Typography } from "@mui/material";

import CategorySection from "../components/CategorySection";
import VolumeSection from "../components/VolumeSection";
import PackagingSection from "../components/PackagingSection";
// import VolumeSection from "../components/VolumeSection";
// import PackagingSection from "../components/PackagingSection";

export default function Other() {
  return (
    <Box>
      {/* Page header */}
      <Box
        className="
          mb-8
          flex
          flex-wrap
          items-start
          justify-between
          gap-4
        "
      >
        <Box>
          <Typography
            variant="h4"
            className="text-2xl font-bold text-[#111827]"
          >
            Outils
          </Typography>

          <Typography className="mt-1 text-sm text-gray-500">
            Gérer les catégories, les volumes et les packagings
          </Typography>
        </Box>
      </Box>

      {/* Sections */}
      <Box className="flex flex-col gap-8">
        <CategorySection />

        <VolumeSection />
        <PackagingSection />
      </Box>
    </Box>
  );
}
