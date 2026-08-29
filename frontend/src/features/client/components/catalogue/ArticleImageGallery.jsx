import { useState } from "react";

import {
  Box,
  IconButton,
  Stack,
} from "@mui/material";

import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";

export default function ArticleImageGallery({
  images = [],
  alt = "",
}) {
  const [selectedIndex, setSelectedIndex] =
    useState(0);

  if (!images.length) {
    return (
      <Box
        sx={{
          height: 400,
          borderRadius: 3,
          backgroundColor:
            "var(--color-fog)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          component="span"
          sx={{
            color:
              "var(--color-ink-soft)",
          }}
        >
          Aucune image
        </Box>
      </Box>
    );
  }

  const currentImage =
    images[selectedIndex];

  const previous = () => {
    setSelectedIndex((index) =>
      index === 0
        ? images.length - 1
        : index - 1
    );
  };

  const next = () => {
    setSelectedIndex((index) =>
      index === images.length - 1
        ? 0
        : index + 1
    );
  };

  return (
    <Stack spacing={2}>
      <Box
        sx={{
          position: "relative",
          height: 400,
          borderRadius: 4,
          overflow: "hidden",
          backgroundColor:
            "var(--color-fog)",
        }}
      >
        <Box
          component="img"
          src={currentImage.secureUrl}
          alt={alt}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            p: 3,
          }}
        />

        {images.length > 1 && (
          <>
            <IconButton
              onClick={previous}
              sx={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform:
                  "translateY(-50%)",
                backgroundColor: "#fff",

                "&:hover": {
                  backgroundColor: "#fff",
                },
              }}
            >
              <ChevronLeftRoundedIcon />
            </IconButton>

            <IconButton
              onClick={next}
              sx={{
                position: "absolute",
                right: 12,
                top: "50%",
                transform:
                  "translateY(-50%)",
                backgroundColor: "#fff",

                "&:hover": {
                  backgroundColor: "#fff",
                },
              }}
            >
              <ChevronRightRoundedIcon />
            </IconButton>
          </>
        )}
      </Box>

      {images.length > 1 && (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            overflowX: "auto",
          }}
        >
          {images.map(
            (image, index) => (
              <Box
                key={image.id}
                onClick={() =>
                  setSelectedIndex(index)
                }
                sx={{
                  width: 72,
                  height: 72,
                  flexShrink: 0,
                  borderRadius: 2,
                  overflow: "hidden",
                  cursor: "pointer",
                  border: "2px solid",
                  borderColor:
                    index === selectedIndex
                      ? "var(--color-second)"
                      : "transparent",
                  backgroundColor:
                    "var(--color-fog)",
                }}
              >
                <Box
                  component="img"
                  src={image.secureUrl}
                  alt={`${alt} ${index + 1}`}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    p: 0.5,
                  }}
                />
              </Box>
            )
          )}
        </Stack>
      )}
    </Stack>
  );
}