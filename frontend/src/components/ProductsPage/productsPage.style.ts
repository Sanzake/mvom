import type { Theme } from "@emotion/react";
import type { SxProps } from "@mui/material";
import type { CSSProperties } from "react";

export const productCardWrapper: CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, 250px)",
    gridAutoRows: "420px",
    justifyContent: "center",
    alignItems: "stretch",
    gap: "20px",
    margin: "50px"
}

export const productCard: SxProps<Theme> = {

}