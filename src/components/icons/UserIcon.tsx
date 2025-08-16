type UserIconProps = {
    className?: string;
}

export default function UserIcon({ className = "h-6 w-6" }: UserIconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Z" stroke="currentColor" strokeWidth="2" />
            <path d="M4 20a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="2" />
        </svg>
    )
}