import NextAuth from "next-auth";
import { authOptions } from "@/utils/authOptions";

export const dynamic = "force-dynamic"; // 👈 Required for App Router

const handler = NextAuth(authOptions);

export const GET = handler;
export const POST = handler;
