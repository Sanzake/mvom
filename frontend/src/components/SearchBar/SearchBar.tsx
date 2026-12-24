import SearchIcon from "@mui/icons-material/Search";
import { Box, Button, TextField } from "@mui/material";
import { type FC, useState } from "react";
import { searchBar, searchField } from "./searchBar.style";

type Props = {
	setSearchResult: (searchResult: string) => void;
};

export const SearchBar: FC<Props> = ({ setSearchResult }) => {
	const [userInput, setUserInput] = useState("");

	const handleSearch = () => {
		setSearchResult(userInput);
	};

	return (
		<Box sx={searchBar}>
			<TextField
				className="searchBar"
				placeholder="Search for products, vendors or categories"
				color="secondary"
				sx={searchField}
				onChange={(event) => setUserInput(event.target.value)}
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
};
