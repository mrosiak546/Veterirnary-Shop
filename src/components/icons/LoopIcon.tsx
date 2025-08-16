type LoopIconProps = {
    className?: string;
}

export default function LoopIcon({ className = 'h-5 w-5 text-neutral-dark/70' }: LoopIconProps) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" stroke="currentColor" strokeWidth="2" />
            <path d="m21 21-4.3-4.3" stroke="currentColor" strokeWidth="2" />
        </svg>
    )
}