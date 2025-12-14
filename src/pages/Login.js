import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Container, Card } from "react-bootstrap";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";

import { UserContext } from "../context/UserContext"; // modern context

const API_URL = process.env.REACT_APP_API_URL;

export default function Login() {
  const { login } = useContext(UserContext); // get login function from context
  const navigate = useNavigate();
  const notyf = new Notyf();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // enable submit button only if both email and password are filled
  const isActive = email !== "" && password !== "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true); // start loading

    try {
      const res = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok && data.token) {
        login({ email }, data.token);
        localStorage.setItem("token", data.token);
        notyf.success("Login successful!");
        navigate("/");
      } else {
        notyf.error(data.error || "Invalid email or password");
      }
    } catch (err) {
      console.error("Login error:", err);
      notyf.error("Server error. Please try again.");
    } finally {
      setIsLoading(false); // stop loading
    }
  };

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center vh-100"
    >
      <Card style={{ width: "400px" }}>
        <Card.Body>
          <h2 className="text-center mb-4">Login</h2>
          <Form onSubmit={handleSubmit}>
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

            <Form.Group className="mb-3">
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
              disabled={!isActive || isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </Form>

          <div className="text-center mt-3">
            <small>
              Don’t have an account? <Link to="/register">Register here</Link>
            </small>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
