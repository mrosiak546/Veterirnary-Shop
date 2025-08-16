type MenuIconProps = {
    className?: string;
}

export default function MenuIcon({ className = 'h-6 w-6' }: MenuIconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" />
        </svg>
    )
}