export function StorySection() {
    return (
        <section className="py-24 container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white relative inline-block">
                    Our Story
                    <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-gold"></span>
                </h2>
                <p className="text-lg text-white/80 leading-relaxed font-light">
                    DALUXE was born from a simple belief: luxury skincare should blend the ancient wisdom of Ayurveda with cutting-edge scientific innovation.
                    Every product we create is a testament to this philosophy.
                </p>
            </div>
        </section>
    );
}
