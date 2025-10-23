import Link from "next/link";

export default function Pagination({ currentPage, totalPages }) {
  const pages = [];
  const maxPagesToShow = 5;

  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="d-flex justify-content-center align-items-center my-4 gap-2">
    
      <Link
        href={`/${currentPage - 1}`}
        className={`btn btn-sm btn-outline-success ${currentPage === 1 ? "disabled" : ""}`}
      >
        Previous
      </Link>

      {pages.map((p) => (
        <Link
          key={p}
          href={`/${p}`}
          className={`btn btn-sm ${p === currentPage ? "btn-success" : "btn-outline-success"}`}
        >
          {p}
        </Link>
      ))}

      
      <Link
        href={`/${currentPage + 1}`}
        className={`btn btn-sm btn-outline-success ${currentPage === totalPages ? "disabled" : ""}`}
      >
        Next
      </Link>
    </div>
  );
}
