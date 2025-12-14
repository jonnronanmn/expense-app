import React from "react";

function Footer() {
  return (
    <footer
      style={{
        background: "#1a1a1a",
        color: "#ccc",
        padding: "40px 20px",
        marginTop: "50px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {/* Left Section */}
        <div>
          <h3 style={{ color: "#fff", marginBottom: "10px" }}>
            Expense Tracker
          </h3>
          <p style={{ maxWidth: "300px", lineHeight: "1.6" }}>
            Track your expenses easily. Stay in control of your budget.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: "#fff", marginBottom: "10px" }}>Quick Links</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{ marginBottom: "6px" }}>
              <a href="/" style={{ color: "#ccc", textDecoration: "none" }}>
                Home
              </a>
            </li>
            <li style={{ marginBottom: "6px" }}>
              <a
                href="/login"
                style={{ color: "#ccc", textDecoration: "none" }}
              >
                Login
              </a>
            </li>
            <li style={{ marginBottom: "6px" }}>
              <a
                href="/register"
                style={{ color: "#ccc", textDecoration: "none" }}
              >
                Register
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div
        style={{
          borderTop: "1px solid #333",
          marginTop: "30px",
          paddingTop: "15px",
          textAlign: "center",
          fontSize: "14px",
          color: "#888",
        }}
      >
        © {new Date().getFullYear()} Expense Tracker. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
