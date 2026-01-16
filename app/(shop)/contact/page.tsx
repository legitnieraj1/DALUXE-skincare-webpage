import { CTASection } from "@/components/sections/cta";
import { ContactHeader } from "@/components/sections/contact-header";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactInfo } from "@/components/sections/contact-info";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background text-foreground pt-32 pb-12">
            <div className="container mx-auto px-4 md:px-6">
                <ContactHeader />
                <ContactForm />
                <ContactInfo />
            </div>
            <CTASection />
        </main>
    );
}
