import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material"
import { Link, useNavigate } from "react-router"
import { authButton, buttonContainer, navBarButton } from "./navBar.style"

export const NavBar = () => {
  const isLogined = !!localStorage.getItem("token")
  const navigate = useNavigate()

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

          {isLogined ? <Button sx={authButton} onClick={handleLogout}>Logout</Button> : <Button component={Link} to={"/auth"} sx={authButton}>Login</Button>}
          
        </Box>
      </Toolbar>
  </AppBar>
  )
}
