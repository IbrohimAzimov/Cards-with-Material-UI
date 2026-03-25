import { Button } from "@mui/material";

export default function CustomButton({ children, size, color, ...props }) {
  return (
    <>
      <Button color={color} size={size} variant="contained" {...props}>
        {children}
      </Button>
    </>
  );
}
