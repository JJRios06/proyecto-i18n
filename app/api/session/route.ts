import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authConfig } from "@/auth.config";

export async function GET() {
    const session = await getServerSession(authConfig);
    return NextResponse.json(session);
}