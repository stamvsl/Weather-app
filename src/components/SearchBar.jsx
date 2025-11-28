import { TextField, InputAdornment, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar({ value, onChange, onKeyPress, onSearch }) {
  return (
    <TextField
      label="Search city"
      variant="outlined"
      fullWidth
      value={value}
      onChange={onChange}
      onKeyPress={onKeyPress}
      sx={{ mt: 3 }}
      InputProps={{
        sx: { borderRadius: 3 },
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={onSearch}>
              <SearchIcon />
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
}
