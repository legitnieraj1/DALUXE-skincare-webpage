import { Mail, Phone, Building2 } from "lucide-react";

export function ContactInfo() {
    return (
        <div className="max-w-3xl mx-auto space-y-6 mb-24">
            {/* Email Card */}
            <div className="bg-white/5 border border-white/5 rounded-xl p-6 flex items-center gap-6 group hover:bg-white/10 transition-colors duration-300">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:border-gold/60 transition-colors">
                    <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                    <h3 className="text-white font-serif text-lg">Email</h3>
                    <p className="text-white/60 text-sm">company name Email.com</p>
                    <p className="text-white/60 text-sm">company support Email.com</p>
                </div>
            </div>

            {/* Phone Card */}
            <div className="bg-white/5 border border-white/5 rounded-xl p-6 flex items-center gap-6 group hover:bg-white/10 transition-colors duration-300">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:border-gold/60 transition-colors">
                    <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                    <h3 className="text-white font-serif text-lg">Phone</h3>
                    <p className="text-white/60 text-sm">company name Email.com</p>
                    <p className="text-white/60 text-sm">company support Email.com</p>
                </div>
            </div>

            {/* Office Card */}
            <div className="bg-white/5 border border-white/5 rounded-xl p-6 flex items-center gap-6 group hover:bg-white/10 transition-colors duration-300">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:border-gold/60 transition-colors">
                    <Building2 className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                    <h3 className="text-white font-serif text-lg">Office</h3>
                    <p className="text-white/60 text-sm italic">
                        &quot;Dubai main road, Dubai Kurukkusandhu, Vivekanadhav Street, No. 6., Dubai&quot;
                    </p>
                    <p className="text-white/60 text-sm italic">
                        un veetu address thaan ......
                    </p>
                </div>
            </div>
        </div>
    );
}
