import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
    try {
        const products = await prisma.product.findMany({
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const product = await prisma.product.create({
            data: {
                name: body.name,
                description: body.description,
                price: parseFloat(body.price),
                discount: parseFloat(body.discount || 0),
                stock: parseInt(body.stock),
                category: body.category,
                images: JSON.stringify(body.images), // Array of strings
                isFeatured: body.isFeatured || false,
            },
        });
        return NextResponse.json(product);
    } catch (error) {
        console.error("Create Product Error", error);
        return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
    }
}
