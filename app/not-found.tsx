import Link from "next/link";

import "@/styles/NotFound.css";

export default function NotFound() {
  return (
    <div className="not-found-container">
      <h1>404 - Page Not Found</h1>
      <p>Sorry! It seems the page you are looking for is not available.</p>
      <p>
        Return to <Link href="/dashboard/home">Homepage</Link>.
      </p>
    </div>
  );
}
