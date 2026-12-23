import type { Theme } from "@emotion/react";
import type { CSSProperties } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";

export const categoriesGrid: CSSProperties = {
	display: "flex",
	justifyContent: "center",
	flexDirection: "column",
	textAlign: "center",
	width: "100%",
	marginTop: "20px",
};

export const categoriesWrapper: CSSProperties = {
	display: "grid",
	gridTemplateColumns: "repeat(auto-fit, 250px)",
	gridAutoRows: "250px",
	justifyContent: "center",
	alignItems: "stretch",
	gap: "20px",
	textAlign: "center",
	width: "100%",
	marginTop: "20px",
};

export const cardHover: SystemStyleObject<Theme> = {
	"&:hover": { boxShadow: 20 },
};

export const currentCard: SystemStyleObject<Theme> = {
	border: "3px solid",
	borderColor: "secondary.main",
};
