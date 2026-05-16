import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7f9fb]">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[#191c1e] mb-4">404</h1>
        <p className="text-xl text-[#515f78] mb-8">Page not found</p>
        <Link
          to="/"
          className="bg-[#0059bb] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#004a99] transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
