import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Container, Card } from "react-bootstrap";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";

import { UserContext } from "../context/UserContext";

const API_URL = process.env.REACT_APP_API_URL;

export default function Register() {
  const { user } = useContext(UserContext); // access current user
  const navigate = useNavigate();
  const notyf = new Notyf();

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Enable submit button only if all fields are filled
  const isActive = name !== "" && email !== "" && password !== "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send registration data to backend
      const res = await fetch(`${API_URL}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Registration success
        notyf.success(data.message || "Registration successful!");
        setName("");
        setEmail("");
        setPassword("");
        navigate("/login"); // redirect to login page
      } else {
        // Registration failed
        notyf.error(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Register error:", error);
      notyf.error("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Optional: redirect if already logged in
  if (user?.id) {
    navigate("/");
  }

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center vh-100"
    >
      <Card style={{ width: "400px" }}>
        <Card.Body>
          <h2 className="text-center mb-4">Register</h2>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button
              type="submit"
              className="w-100"
              disabled={!isActive || loading}
            >
              {loading ? "Creating account..." : "Register"}
            </Button>
          </Form>

          <div className="text-center mt-3">
            <small>
              Already have an account? <Link to="/login">Login here</Link>
            </small>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
