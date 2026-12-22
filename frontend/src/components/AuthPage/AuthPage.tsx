import { TabContext, TabList, TabPanel } from "@mui/lab";
import { Box, Stack, Tab, Typography } from "@mui/material";
import { type SyntheticEvent, useState } from "react";
import { authBox, authPage, contentWrapper, descriptionBox, mainLogo, welcomeBox } from "./authPage.style";
import { LoginPage } from "./components/LoginPage/LoginPage";
import { SignUpPage } from "./components/SignUpPage/SignUpPage";

export const AuthPage = () => {
	const [value, setValue] = useState("1");

	const handleChange = (_event: SyntheticEvent, newValue: string) => {
		setValue(newValue);
	};

	return (
        <Box sx={authPage}>
            <Stack sx={contentWrapper} direction={"row"}>
                <Box sx={authBox}>
                    <TabContext value={value}>
                        <Typography variant="h3" sx={mainLogo}>MVOM</Typography>
                        <Typography variant="h6">Your trusted marketplace</Typography>

                        <Box sx={{ borderBottom: 1, borderColor: "divider"}}>
                            <TabList aria-label="TabsExample" onChange={handleChange} centered>
                                <Tab label="Login" value="1" />
                                <Tab label="Sign Up" value="2" />
                            </TabList>
                        </Box>

                        <TabPanel value="1">
                            <LoginPage />
                        </TabPanel>
                        <TabPanel value="2">
                            <SignUpPage navigateToLogin={setValue}/>
                        </TabPanel>
                    </TabContext>
                </Box>

                <Box sx={welcomeBox}>
                    <Typography variant="h3">Welcome to MVOM</Typography>
                    <br/>
                    <Typography variant="subtitle1">Join thousands of happy customers and vendors in our thriving marketplace community</Typography>

                    <Box sx={descriptionBox}>
                        <Typography variant="body1">✓ Browse thousands of products</Typography>
                        <Typography variant="body1">✓ Secure payment processing</Typography>
                        <Typography variant="body1">✓ Easy vendor registration</Typography>
                        <Typography variant="body1">✓ 24/7 customer support</Typography>
                    </Box>
                </Box>
            </Stack>
        </Box>
	);
};
