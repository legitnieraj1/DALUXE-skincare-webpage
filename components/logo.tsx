import Link from "next/link";
import Image from "next/image";

export const Logo = () => {
    return (
        <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-24 h-12">
                <Image
                    src="/logo.png"
                    alt="DALUXE Logo"
                    fill
                    className="object-contain"
                    unoptimized
                />
            </div>
        </Link>
    );
};
