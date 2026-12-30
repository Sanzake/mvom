import type { SxProps, Theme } from "@mui/material";

const dashboardCardsHolder: SxProps<Theme> = {
	display: "flex",
	gap: "50px",
	justifyContent: "center",
};

const dashboardCard: SxProps<Theme> = {
	width: "150px",
	padding: "20px",
	boxShadow: 10,
};

export default { dashboardCardsHolder, dashboardCard };
