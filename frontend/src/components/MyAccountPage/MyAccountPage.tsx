import { TabContext, TabList, TabPanel } from "@mui/lab";
import { Box, Stack, Tab, Typography } from "@mui/material";
import { type SyntheticEvent, useState } from "react";
import { AddressesTab } from "./components/AddressesTab/AddressesTab";
import { OrdersTab } from "./components/OrdersTab/OrdersTab";
import { ProfileTab } from "./components/ProfileTab/ProfileTab";
import { useGetUserQuery } from "./hooks/useGetUser.query";
import styles from "./myAccount.style"

export const MyAccountPage = () => {
	const [value, setValue] = useState("1");

	const { data: user, isLoading, error } = useGetUserQuery();

	const handleChange = (_event: SyntheticEvent, newValue: string) => {
		setValue(newValue);
	};

	if (isLoading) return <p>Loading</p>;
	if (error) return <p>ERROR!</p>;

	return (
		<Box>
			<Box sx={styles.pageHeader}>
				<Typography variant="h3">My Account</Typography>
				<Typography variant="h6">
					Manage your profile {user?.role === "customer" && ", addresses and orders"}
				</Typography>
			</Box>
			<Box sx={styles.tabsHolder}>
				<Stack direction={"row"}>
					<Box>
						<TabContext value={value}>
							<Box sx={{ borderBottom: 1, borderColor: "divider" }}>
								<TabList
									aria-label="myAccountTabs"
									onChange={handleChange}
									centered
								>
									<Tab label="Profile" value="1" />
									{user?.role === "customer" && <Tab label="Addresses" value="2" />}
									{user?.role === "customer" && <Tab label="Orders" value="3" />}
								</TabList>
							</Box>

							<TabPanel value="1">
								<ProfileTab user={user} />
							</TabPanel>
							<TabPanel value="2">
								<AddressesTab />
							</TabPanel>
							<TabPanel value="3">
								<OrdersTab orders={user?.customer?.orders}/>
							</TabPanel>
						</TabContext>
					</Box>
				</Stack>
			</Box>
		</Box>
	);
};
