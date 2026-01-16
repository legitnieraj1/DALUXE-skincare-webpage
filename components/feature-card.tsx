import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
    return (
        <div className="flex flex-col items-center justify-center p-6 text-center transition-all duration-300 border rounded-lg bg-white/5 border-white/10 hover:border-gold/50 hover:bg-white/10 group">
            <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-gold/10 group-hover:bg-gold/20 text-gold transition-colors duration-300">
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="mb-2 text-lg font-bold font-serif text-white">{title}</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{description}</p>
        </div>
    );
}
