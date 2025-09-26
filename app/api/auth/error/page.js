// app/auth/error/page.js
"use client";

import { useSearchParams } from "next/navigation";

const AuthErrorPage = () => {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  return (
    <div className="container mt-5">
      <h1>Authentication Error</h1>
      <p>{error ? `Error: ${error}` : "An unknown error occurred"}</p>
      <a href="/login" className="btn btn-primary">Return to Login</a>
    </div>
  );
};

export default AuthErrorPage;