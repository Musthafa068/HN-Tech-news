"use client";
import Link from "next/link";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useState } from "react";

export default function Header() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar
      expand="lg"
      expanded={expanded}
      onToggle={setExpanded}
      className="shadow-lg py-3"
      style={{
        background: "linear-gradient(135deg, #48A125 0%, #5CBD2F 50%, #7DDA58 100%)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Container>
        <Navbar.Brand>
          <Link 
            href="/" 
            className="text-decoration-none d-flex align-items-center"
            style={{
              fontSize: "1.75rem",
              fontWeight: "800",
              letterSpacing: "-0.5px",
            }}
          >
            <span 
              className="text-white"
              style={{
                textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
            >
              Tech
            </span>
            <span 
              style={{ 
                color: "#1a1a1a",
                textShadow: "1px 1px 2px rgba(255,255,255,0.3)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => e.target.style.color = "#000"}
              onMouseLeave={(e) => e.target.style.color = "#1a1a1a"}
            >
              News
            </span>
            <span 
              className="ms-2 badge"
              style={{
                backgroundColor: "rgba(255,255,255,0.25)",
                color: "white",
                fontSize: "0.5rem",
                padding: "0.25rem 0.5rem",
                borderRadius: "12px",
                fontWeight: "600",
                verticalAlign: "super",
              }}
            >
              HN
            </span>
          </Link>
        </Navbar.Brand>

        <Navbar.Toggle 
          aria-controls="navbar-nav"
          className="border-0"
          style={{
            backgroundColor: "rgba(255,255,255,0.2)",
            borderRadius: "8px",
          }}
        >
          <span style={{ 
            color: "white",
            fontSize: "1.5rem"
          }}>☰</span>
        </Navbar.Toggle>

        <Navbar.Collapse id="navbar-nav" className="justify-content-end">
          <Nav className="gap-2">
            <Link 
              href="/" 
              className="nav-link px-4 py-2 rounded-pill text-white fw-semibold position-relative"
              onClick={() => setExpanded(false)}
              style={{
                transition: "all 0.3s ease",
                backgroundColor: "transparent",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.25)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.transform = "translateY(0)";
              }}
            >
               Home
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}