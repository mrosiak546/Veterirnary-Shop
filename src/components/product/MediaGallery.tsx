import React from "react";

export default function MediaGallery({ images }: { images: string[] }) {
    const [active, setActive] = React.useState(0);
    return (
        <div className="grid gap-3">
            <div className="overflow-hidden rounded-2xl border border-neutral/30 bg-white">
                <img
                    src={images[active]}
                    alt={`Zdjęcie ${active + 1}`}
                    className="w-full object-cover"
                />
            </div>
            {images.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                    {images.map((src, i) => (
                        <button
                            key={i}
                            onClick={() => setActive(i)}
                            className={`overflow-hidden rounded-xl border ${i === active ? "border-primary" : "border-neutral/30"} bg-white`}
                            aria-label={`Pokaż zdjęcie ${i + 1}`}
                        >
                            <img src={src} alt="" className="h-16 w-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
