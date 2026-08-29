const COLORS = {
  main: "#ffffff",
  second: "#bf1e2d",
  secondDark: "#8f1620",
  third: "#231f20",
  fog: "#f1efec",
  line: "#e7e4df",
  inkSoft: "#8a8886",
};

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    backgroundColor: COLORS.fog,
    "& fieldset": { borderColor: COLORS.line },
    "&:hover fieldset": { borderColor: COLORS.inkSoft },
    "&.Mui-focused fieldset": {
      borderColor: COLORS.second,
      borderWidth: "1.5px",
    },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: COLORS.second },
};

// read-only style for fields the admin cannot edit
const readOnlySx = {
  ...fieldSx,
  "& .MuiOutlinedInput-root": {
    ...fieldSx["& .MuiOutlinedInput-root"],
    backgroundColor: "#f5f5f5",
  },
  "& .MuiInputBase-input": { color: COLORS.inkSoft },
};

export { COLORS, fieldSx, readOnlySx };
