import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="container-shell grid min-h-[65vh] place-items-center py-20 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="text-5xl">Page not found</h1>
        <Link to="/" className="btn-primary mt-8">
          Back to home
        </Link>
      </div>
    </div>
  );
}
