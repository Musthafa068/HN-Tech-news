
"use client";

import { Container } from "react-bootstrap";

export default function Footer() {
  return (
    <footer 
      className="py-4 mt-auto"
      style={{ 
        background: "linear-gradient(135deg, #48A125 0%, #5CBD2F 50%, #7DDA58 100%)",
        color: "white",
        boxShadow: "0 -4px 6px -1px rgba(0, 0, 0, 0.1)",
      }}
    >
      <Container>
        <div className="text-center">
          <div 
            className="fw-bold mb-3"
            style={{
              fontSize: "1.5rem",
              letterSpacing: "-0.5px",
              textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
            }}
          >
            Tech<span style={{ color: "#1a1a1a" }}>News</span>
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
          </div>
          
          <p 
            className="mb-3"
            style={{
              fontSize: "1rem",
              fontWeight: "500",
            }}
          >
            &copy; {new Date().getFullYear()} TechNews
          </p>
          
          <div 
            className="d-inline-flex align-items-center gap-2 px-4 py-2 mb-3"
            style={{
              backgroundColor: "rgba(255,255,255,0.25)",
              borderRadius: "25px",
              fontSize: "0.9rem",
              fontWeight: "500",
            }}
          >
            <span style={{ fontSize: "1.1rem" }}>⚡</span>
            <span>Powered by Hacker News API</span>
          </div>

          <div 
            className="pt-3"
            style={{
              borderTop: "1px solid rgba(255,255,255,0.3)",
              fontSize: "0.85rem",
              opacity: 0.9,
            }}
          >
            Made with <span style={{ color: "#ff6b6b", fontSize: "1rem" }}>❤️</span> for tech enthusiasts
          </div>
        </div>
      </Container>
    </footer>
  );
}