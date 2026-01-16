import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const filename = Date.now() + "_" + file.name.replaceAll(" ", "_");
        const relativePath = "/uploads/" + filename;
        const uploadDir = path.join(process.cwd(), "public", "uploads");

        // Ensure directory exists (basic check, though 'public' usually exists, 'uploads' might not)
        // We can use fs.mkdir to be safe but usually creating the folder via terminal is safer for permission context.
        // I'll assume public/exists. I will proactively create 'public/uploads' separately via run_command to be safe.

        const filePath = path.join(uploadDir, filename);

        await writeFile(filePath, buffer);

        return NextResponse.json({ url: relativePath });
    } catch (error) {
        console.error("Upload failed", error);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
