import { Button } from "@/components/ui/button";

export function ContactForm() {
    return (
        <div className="max-w-2xl mx-auto border border-white/10 rounded-xl p-8 md:p-12 mb-16 relative bg-white/5 backdrop-blur-sm">
            <div className="text-center mb-10">
                <h2 className="text-2xl font-serif text-white relative inline-block pb-2">
                    Send us a Message
                    <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-gold/50"></span>
                </h2>
            </div>

            <form className="space-y-6">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-white/80 ml-1">
                        Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Your Name"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-white/80 ml-1">
                        E-Mail
                    </label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Your.@gmail.com"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-white/80 ml-1">
                        Phone
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        placeholder="91+"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-white/80 ml-1">
                        Message
                    </label>
                    <textarea
                        id="message"
                        rows={5}
                        placeholder="Tell us how we can help...."
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all resize-none"
                    />
                </div>

                <div className="flex justify-center pt-4">
                    <Button
                        type="submit"
                        className="bg-gold hover:bg-gold-dark text-black font-semibold px-10 py-2 rounded-lg transition-colors duration-300"
                    >
                        Submit
                    </Button>
                </div>
            </form>
        </div>
    );
}
