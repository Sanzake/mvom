import type { Theme } from "@emotion/react";
import type { CSSProperties } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";

export const categoriesGrid: CSSProperties = {
	display: "flex",
	flexDirection: "column",
	justifyContent: "center",
	textAlign: "center",
	width: "100%",
	marginTop: "20px",
};

export const categoriesWrapper: CSSProperties = {
	display: "grid",
	gridTemplateColumns: "repeat(auto-fit, 100px)",
	gridAutoRows: "100px",
	justifyContent: "center",
	gap: "20px",
	textAlign: "center",
	width: "100%",
	marginTop: "20px",
};

export const cardHover: SystemStyleObject<Theme> = {
	"&:hover": { boxShadow: 20 },
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	textAlign: "center",
	border: "solid 2px transparent",
};

export const currentCard: SystemStyleObject<Theme> = {
	borderColor: "secondary.main",
	boxShadow: 20,
};

export const categoryText: CSSProperties = {
};
