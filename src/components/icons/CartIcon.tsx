
type CartIconProps = {
    className?: string;
};

export default function CartIcon({ className = 'h-6 w-6' }: CartIconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6h15l-1.5 9h-12z" stroke="currentColor" strokeWidth="2" />
            <path d="M6 6l-2-2" stroke="currentColor" strokeWidth="2" />
            <circle cx="9" cy="20" r="1.5" fill="currentColor" />
            <circle cx="18" cy="20" r="1.5" fill="currentColor" />
        </svg>
    )
}