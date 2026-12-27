import type { CSSProperties, SxProps, Theme } from "@mui/material";

export const cartPageHeader: SxProps<Theme> = {
	marginTop: "10px",
	marginLeft: "20px",
};

export const cartItemsHeader: SxProps<Theme> = {
	display: "flex",
	justifyContent: "space-between",
};

export const changeQuantityButton: CSSProperties = {
	minWidth: "32px",
};

export const itemsCounter: SxProps<Theme> = {
	border: "solid 1px",
	backgroundColor: "primary.main",
	color: "white",
	borderRadius: "20px",
	padding: "10px",
};

export const quantityContainer: CSSProperties = {
	display: "flex",
	alignItems: "center",
	gap: "10px",
};

export const mainContent: CSSProperties = {
	display: "flex",
	gap: "30px",
	justifyContent: "center",
	marginTop: "40px",
	alignItems: "flex-start",
};

export const cartItemsContainer: SxProps<Theme> = {
	boxShadow: 7,
	padding: "30px",
	borderRadius: "20px",
	width: "60vw",
};

export const orderSummary: SxProps<Theme> = {
	display: "flex",
	flexDirection: "column",
	padding: "30px",
	boxShadow: 7,
	borderRadius: "20px",
	width: "30vw",
	gap: "5px",
};

export const summaryRow: SxProps<Theme> = {
	display: "flex",
	justifyContent: "space-between",
	marginBottom: "15px",
};
