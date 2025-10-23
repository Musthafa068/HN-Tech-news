import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

export default function NewsCard({ article }) {
  return (
    <Card
      className="mb-4 position-relative"
      style={{
        border: "none",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
      }}
    >
      <div
        style={{
          height: "4px",
          background: "linear-gradient(90deg, #48A125 0%, #7DDA58 100%)",
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "16px",
        }}
      />

      <div className="p-4 position-relative">
        <a
          href={article.url || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="text-decoration-none"
        >
          <Badge
            className="position-absolute"
            bg="success"
            style={{
              top: "1.5rem",
              right: "1rem",
              fontSize: "0.85rem",
              padding: "0.5rem 0.75rem",
              borderRadius: "12px",
            }}
          >
            ⭐ {(article.qualityScore ?? 0).toFixed(1)}
          </Badge>

          <h5
            className="mb-3 text-dark"
            style={{
              fontSize: "1.25rem",
              fontWeight: "600",
              paddingRight: "80px",
            }}
          >
            {article.title || "No title available"}
          </h5>

          <div className="mb-3">
            <span
              className="badge bg-light text-dark"
              style={{
                fontSize: "0.9rem",
                fontWeight: "500",
                padding: "0.5rem 1rem",
                borderRadius: "20px",
              }}
            >
              👤 {article.author || "Unknown"}
            </span>
          </div>

          <div className="d-flex flex-wrap gap-3">
            <span
              className="text-muted"
              style={{
                fontSize: "0.9rem",
                fontWeight: "500",
              }}
            >
              💬 {article.num_comments || 0} comments
            </span>
            <span
              className="text-muted"
              style={{
                fontSize: "0.9rem",
                fontWeight: "500",
              }}
            >
              ⬆️ {article.points || 0} points
            </span>
          </div>
        </a>
      </div>
    </Card>
  );
}
