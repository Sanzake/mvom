import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Link, useLocation, useNavigate } from "react-router";
import { useGetUserQuery } from "../MyAccountPage/hooks/useGetUser.query";
import styles from "./navBar.style";

export const NavBar = () => {
	const isLogined = !!localStorage.getItem("token");
	const navigate = useNavigate();
	const { pathname } = useLocation();
	const { data: user, isLoading, error } = useGetUserQuery(isLogined);

  if (isLoading) return <p>Loading</p>
  if (error) return <p>{error.message}</p>

	const handleLogout = () => {
		localStorage.removeItem("token");
		navigate("/auth");
	};

	return (
		<AppBar position="sticky">
			<Toolbar variant="dense" sx={styles.navBarContainer}>
				<Typography
					variant="h5"
					component={Link}
					to={"/"}
					sx={styles.navBarButton}
				>
					MVOM
				</Typography>
				<Box sx={styles.buttonContainer}>
					<Button component={Link} to={"/"} sx={styles.navBarButton}>
						Home
					</Button>
					{user?.role === "customer" && <Button component={Link} to={"/cart"} sx={styles.navBarButton}>
						Cart
					</Button>}
					{user?.role === "vendor" && <Button component={Link} to={"/vendor"} sx={styles.navBarButton}>
						Vendor center
					</Button>}
				</Box>

				<Box sx={styles.authButtonsContainer}>
					{isLogined ? (
						pathname === "/account" ? (
							<Button sx={styles.authButton} onClick={handleLogout}>
								Logout
							</Button>
						) : (
							<Button sx={styles.authButton} component={Link} to={"/account"}>
								My Account
							</Button>
						)
					) : (
						<Button component={Link} to={"/auth"} sx={styles.authButton}>
							Login
						</Button>
					)}
				</Box>
			</Toolbar>
		</AppBar>
	);
};
