import type { CSSProperties } from "react";

export const productCardWrapper: CSSProperties = {
	display: "grid",
	gridTemplateColumns: "repeat(auto-fit, 250px)",
	gridAutoRows: "450px",
	justifyContent: "center",
	gap: "20px",
	width: "100%",
	marginTop: "20px"
};

export const card: CSSProperties = {
	display: "flex",
	flexDirection: "column",
	height: "100%",
};

export const cardContent: CSSProperties = {
	display: "flex",
	flexDirection: "column",
	flexGrow: 1,
};

export const tags: CSSProperties = {
	display: "flex",
	gap: "10px",
	justifyContent: "center"
}

export const addItemButton: CSSProperties = {
	marginTop: "auto"
}