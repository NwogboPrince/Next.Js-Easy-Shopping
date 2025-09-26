"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function TopNav() {
  const { data, status, loading } = useSession();

  return (
    <nav className="nav shadow p-2 justify-content-between mb-3 align-items-center">
      <Link
        href="/"
        className="nav-link text-decoration-none fw-bold fs-4 d-flex align-items-center"
      >
        {/* Shopping trolley SVG icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          fill="currentColor"
          className="me-2"
          viewBox="0 0 16 16"
        >
          <path d="M0 1a1 1 0 0 1 1-1h1.5a.5.5 0 0 1 .485.379L3.89 4H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 13H4a.5.5 0 0 1-.491-.408L1.01 2H1a1 1 0 0 1-1-1zm3.14 4l1.25 6.5h7.22l1.25-6.5H3.14zM5.5 14a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm7 1a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
        </svg>
        Easy Shopping
      </Link>



      <div className="d-flex align-items-center">
        {status === "loading" && (
          <span className="nav-link">Loading...</span>
        )}

        {status === "unauthenticated" && (
          <>
            <Link href="/login" className="nav-link text-decoration-none">
              Login
            </Link>
            <Link href="/register" className="nav-link text-decoration-none">
              Register
            </Link>
          </>
        )}

        {status === "authenticated" && (
          <>
            <span className="nav-link fw-bold">
              Hi, {session.user?.name || session.user?.email}
            </span>
            <button
              className="btn btn-link nav-link text-decoration-none pointer"
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
