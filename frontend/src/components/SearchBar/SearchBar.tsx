import SearchIcon from "@mui/icons-material/Search";
import { Box, Button, TextField } from "@mui/material";
import { searchBar, searchField } from "./searchBar.style";

const handleSearch = () => {};

export default function SearchBar() {
	return (
		<Box sx={searchBar}>
			<TextField
				className="searchBar"
				placeholder="Search for products, vendors or categories"
				color="secondary"
				sx={searchField}
			/>
			<Button
				type="submit"
				variant="contained"
				startIcon={<SearchIcon />}
				onClick={handleSearch}
				color="secondary"
                size="large"
                >
				Search
			</Button>
		</Box>
	);
}
