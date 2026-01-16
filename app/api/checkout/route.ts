import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const { items, customerName, customerEmail, address } = await req.json();

        if (!items || items.length === 0) {
            return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
        }

        // Validate Stock
        for (const item of items) {
            const product = await prisma.product.findUnique({ where: { id: item.id } });
            if (!product) {
                return NextResponse.json({ error: `Product ${item.title} not found` }, { status: 400 });
            }
            if (product.stock < item.quantity) {
                return NextResponse.json({ error: `Insufficient stock for ${item.title}` }, { status: 400 });
            }
        }

        // Calculate Total
        let total = 0;
        for (const item of items) {
            // Fetch fresh price to prevent tampering
            const product = await prisma.product.findUnique({ where: { id: item.id } });
            if (product) {
                total += product.price * item.quantity;
            }
        }

        // Transaction: Create Order & Reduce Stock
        const order = await prisma.$transaction(async (tx) => {
            // Create Order
            const newOrder = await tx.order.create({
                data: {
                    customerName,
                    customerEmail,
                    address,
                    total,
                    status: "Pending",
                    items: {
                        create: items.map((item: any) => ({
                            productId: item.id,
                            quantity: item.quantity,
                            price: item.price // Store snapshot price
                        }))
                    }
                }
            });

            // Reduce Stock
            for (const item of items) {
                await tx.product.update({
                    where: { id: item.id },
                    data: { stock: { decrement: item.quantity } }
                });
            }

            return newOrder;
        });

        return NextResponse.json({ success: true, orderId: order.id });
    } catch (error) {
        console.error("Checkout Error", error);
        return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
    }
}
