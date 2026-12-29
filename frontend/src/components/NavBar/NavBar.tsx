import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material"
import { Link, useLocation, useNavigate } from "react-router"
import { authButton, buttonContainer, navBarButton } from "./navBar.style"

export const NavBar = () => {
  const isLogined = !!localStorage.getItem("token")
  const navigate = useNavigate()
  const { pathname } = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/auth")
  }
  return (
    <AppBar position="sticky">
      <Toolbar variant="dense">
        <Typography variant="h5" component={Link} to={"/"} sx={navBarButton}>MVOM</Typography>
        <Box sx={buttonContainer}>
          <Button component={Link} to={"/"} sx={navBarButton}>Home</Button>
          <Button component={Link} to={"/cart"} sx={navBarButton}>Cart</Button>

          {isLogined ? (
            pathname === "/account" ? (<Button sx={authButton} onClick={handleLogout}>Logout</Button>
          ) : (
            <Button sx={authButton} component={Link} to={"/account"}>My Account</Button >
          )
          ) : ( 
            <Button component={Link} to={"/auth"} sx={authButton}>Login</Button>)}
          
        </Box>
      </Toolbar>
  </AppBar>
  )
}
