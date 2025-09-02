export default function InfoCard({ title, children }: { title: string, children: React.ReactNode }) {
    return (
        <div className="rounded-xl border border-neutral/20 bg-white p-5">
            <h3 className="text-sm font-semibold text-neutral-dark">{title}</h3>
            <div className="mt-2 text-sm text-neutral">{children}</div>
        </div>
    )
}