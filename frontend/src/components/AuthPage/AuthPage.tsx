import { TabContext, TabList, TabPanel } from "@mui/lab";
import { Box, Tab } from "@mui/material";
import { type SyntheticEvent, useState } from "react";
import { LoginPage } from "./components/LoginPage/LoginPage";
import { SignUpPage } from "./components/SignUpPage/SignUpPage";

export const AuthPage = () => {
	const [value, setValue] = useState("1");

	const handleChange = (event: SyntheticEvent, newValue: string) => {
		setValue(newValue);
	};

	return (
		<Box>
            <TabContext value={value}>
                <Box sx={{borderBottom: 1, borderColor: "divider"}}>
                    <TabList aria-label="TabsExample" onChange={handleChange}>
                        <Tab label="Login" value="1"/>
                        <Tab label="Sign Up" value="2"/>
                    </TabList>
                </Box>
                <TabPanel value="1"><LoginPage/></TabPanel>
                <TabPanel value="2"><SignUpPage/></TabPanel>
            </TabContext>
        </Box>
	);
};
