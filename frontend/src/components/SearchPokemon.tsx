import { TextField, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface SearchPokemonProps {
  searchTerm: string;
  onSearch: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

const SearchPokemon = ({
  searchTerm,
  onSearch,
  placeholder = 'Buscar Pokémon...',
}: SearchPokemonProps) => {
  return (
    <Box
      sx={{
        maxWidth: 500,
        width: '100%',
      }}
    >
      <TextField
        fullWidth
        placeholder={placeholder}
        variant="outlined"
        size="medium"
        value={searchTerm}
        onChange={onSearch}
        slotProps={{
          input: {
            startAdornment: (
              <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />
            ),
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 3,
          },
        }}
      />
    </Box>
  );
};

export default SearchPokemon;
