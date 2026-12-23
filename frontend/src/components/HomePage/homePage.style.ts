import type { Theme } from "@emotion/react";
import type { CSSProperties, SxProps } from "@mui/material";

export const homePage: CSSProperties = {
    width: "100%"
}

export const header: SxProps<Theme> = {
    display: "flex",
    flexDirection: "column",
    textAlign: "center",
    gap: "10px",
    height: "300px",
    justifyContent: "center",
    backgroundColor: "primary.main",
    color: "white",
    width:"100%"
}


export const productsGrid: CSSProperties = {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    textAlign: "center",
    width: "100%",
    marginTop: "50px"
}