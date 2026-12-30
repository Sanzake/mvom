import type { Theme } from "@emotion/react";
import type { SxProps } from "@mui/material";

const pageHeader: SxProps<Theme> = {
	margin: "20px",
};

const tabsHolder: SxProps<Theme> = {
	display: "flex",
	justifyContent: "center",
};

export default { pageHeader, tabsHolder };
