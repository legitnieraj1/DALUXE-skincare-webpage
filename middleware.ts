import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // Protect /admin routes
    if (pathname.startsWith("/admin")) {
        // Allow public access to login page
        if (pathname === "/admin/login") {
            return NextResponse.next();
        }

        const token = req.cookies.get("admin_token")?.value;

        if (!token) {
            return NextResponse.redirect(new URL("/admin/login", req.url));
        }

        try {
            const secret = new TextEncoder().encode(process.env.JWT_SECRET || "default_secret");
            await jwtVerify(token, secret);
            return NextResponse.next();
        } catch (error) {
            console.error("Token verification failed", error);
            return NextResponse.redirect(new URL("/admin/login", req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};
