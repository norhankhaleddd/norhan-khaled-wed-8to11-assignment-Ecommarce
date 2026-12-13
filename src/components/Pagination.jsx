function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <nav className="mt-4">
      <ul className="pagination justify-content-center flex-wrap">
        <li className={"page-item" + (page === 1 ? " disabled" : "")}>
          <button className="page-link" onClick={() => onChange(page - 1)}>Previous</button>
        </li>

        {pages.map(function (p) {
          return (
            <li key={p} className="page-item">
              <button
                className={"page-link" + (p === page ? " bg-main border-success text-white" : "")}
                onClick={() => onChange(p)}
              >
                {p}
              </button>
            </li>
          );
        })}

        <li className={"page-item" + (page === totalPages ? " disabled" : "")}>
          <button className="page-link" onClick={() => onChange(page + 1)}>Next</button>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;
