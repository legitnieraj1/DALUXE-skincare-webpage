import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full bg-[#0a0a0a] border-t border-white/5 pt-16 pb-8">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h4 className="text-white font-serif text-lg font-bold">DALUXE</h4>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Premium Ayurvedic cosmetics blending ancient wisdom with modern science.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-white font-bold text-sm uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/shop" className="hover:text-gold transition-colors">Shop All</Link></li>
                            <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="space-y-4">
                        <h4 className="text-white font-bold text-sm uppercase tracking-wider">Support</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/faq" className="hover:text-gold transition-colors">FAQ</Link></li>
                            <li><Link href="/shipping" className="hover:text-gold transition-colors">Shipping Policy</Link></li>
                            <li><Link href="/returns" className="hover:text-gold transition-colors">Returns</Link></li>
                        </ul>
                    </div>

                    {/* Follow Us */}
                    <div className="space-y-4">
                        <h4 className="text-white font-bold text-sm uppercase tracking-wider">Follow Us</h4>
                        <div className="flex gap-4 text-gray-400">
                            <Link href="#" className="hover:text-gold transition-colors"><Instagram className="w-5 h-5" /></Link>
                            <Link href="#" className="hover:text-gold transition-colors"><Facebook className="w-5 h-5" /></Link>
                            <Link href="#" className="hover:text-gold transition-colors"><Twitter className="w-5 h-5" /></Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
                    <p>Website developed by <span className="text-white">Glacier Studios</span></p>
                    <p>&copy; {new Date().getFullYear()} DALUXE. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
