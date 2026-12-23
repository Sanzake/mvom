import type { CSSProperties } from "react";

export const productCardWrapper: CSSProperties = {
	display: "grid",
	gridTemplateColumns: "repeat(auto-fit, 250px)",
	gridAutoRows: "420px",
	justifyContent: "center",
	alignItems: "stretch",
	gap: "20px",
	width: "100%",
	marginTop: "20px"
};
