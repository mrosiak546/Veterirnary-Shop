type CartCountProps = {
    count: number;
};

export default function CartCount({ count }: CartCountProps) {
    if (count <= 0) return null;

    return (
        <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-white">
            {count}
        </span>
    )
}