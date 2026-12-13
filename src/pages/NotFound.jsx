import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 text-main fw-bold">404</h1>
      <h4>Page not found</h4>
      <p className="text-muted">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-main">Back to home</Link>
    </div>
  );
}

export default NotFound;
