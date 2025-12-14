import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Button, Container } from "react-bootstrap";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";
import { FaPiggyBank } from "react-icons/fa";

import { UserContext } from "../context/UserContext";
import "../App.css";

export default function AppNavbar() {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();
  const notyf = new Notyf();

  const handleLogout = () => {
    logout();
    notyf.success("Logged out successfully!");
    navigate("/");
  };

  return (
    <Navbar
      expand="lg"
      className="app-navbar shadow-sm"
      variant="light"
      sticky="top"
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          className="d-flex align-items-center brand-text"
        >
          <FaPiggyBank className="me-2" />
          ExPensé
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" className="nav-link-custom">
              Home
            </Nav.Link>

            {!user ? (
              <>
                <Nav.Link as={Link} to="/register" className="nav-link-custom">
                  Register
                </Nav.Link>
                <Nav.Link as={Link} to="/login" className="nav-link-custom">
                  Login
                </Nav.Link>
              </>
            ) : (
              <Button className="btn-right" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
