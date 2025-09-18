import { useState } from "react";
import {
  TextField,
  Input,
  InputAdornment,
  IconButton,
  FormControl,
  InputLabel,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

function TextInput({ label, type = "text", required = false, ...props }) {
  const [showPassword, setShowPassword] = useState(false);

  const handleShowPassword = () => setShowPassword(!showPassword);
  const handleMouseDownPassword = (event) => event.preventDefault();

  if (type === "password") {
    return (
      <FormControl fullWidth variant="standard" margin="normal">
        <InputLabel>{label}</InputLabel>
        <Input
          type={showPassword ? "text" : "password"}
          required={required}
          {...props}
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                onClick={handleShowPassword}
                onMouseDown={handleMouseDownPassword}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
        />
      </FormControl>
    );
  }

  return (
    <TextField
      label={label}
      type={type}
      required={required}
      fullWidth
      margin="normal"
      {...props}
    />
  );
}

export default TextInput;
