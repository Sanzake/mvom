import type { SxProps, Theme } from "@mui/material";

export const authPage: SxProps<Theme> = {
    backgroundColor: "primary.main",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
};

export const contentWrapper:SxProps<Theme> = {
    borderRadius: "35px",
    width: "700px",
    height: "85vh",
    overflow: "hidden",
    boxShadow: 15
}

export const authBox: SxProps<Theme> = {
    backgroundColor: "white",
    width: "50%",
    textAlign: "center",
    overflow: "auto"
};

export const welcomeBox: SxProps<Theme> = {
    backgroundColor: "primary.main",
    width: "50%",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    padding: "10px"
};

export const descriptionBox: SxProps<Theme> = {
    textAlign: "left",
    marginTop: "20%",
}

export const mainLogo: SxProps<Theme> = {
    marginTop: "30px"
}

export const errorMessage: SxProps<Theme> = {
    color: "primary.error"
}