// import Container from "../Container";
// import { NavItems } from "../../data/navItems";
// import SearchBar from "../SearchBar";
// import { Link } from "react-router-dom";

// type MobileMenuProps = {
//     isOpen: boolean;
//     onClose: () => void;
// }

// export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
//     if (!isOpen) return null;

//     return (
//         <div className=" sm:hidden border-t border-neutral/20 bg-white">
//             <Container className="py-3">
//                 <div className="pb-3">
//                     <SearchBar onSearch={(q) => console.log("SEARCH:", q)} />
//                 </div>

//                 <nav className="flex flex-col">
//                     {NavItems.map((item) => (
//                         <Link
//                             key={item.label}
//                             to={item.to}
//                             className="rounded-xl px-3 py-2 text-sm font-medium text-neutral-dark/90 hover:bg-neutral-light"
//                             onClick={onClose}
//                         >
//                             {item.label}
//                         </Link>
//                     ))}
//                 </nav>
//             </Container>
//         </div>
//     )
// }


import Container from "../Container";
import SearchBar from "../SearchBar";
import { Link } from "react-router-dom";
import { NavItems } from "../../data/navItems";

type MobileMenuProps = {
    isOpen: boolean;
    onClose: () => void;
};

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    if (!isOpen) return null;

    return (
        <div className="sm:hidden border-t border-neutral/20 bg-white">
            <Container className="py-3">
                <div className="pb-3">
                    <SearchBar onSearch={(q) => console.log("SEARCH:", q)} />
                </div>

                <nav className="flex flex-col">
                    {NavItems.map((item, idx) =>
                        item.type === "link" ? (
                            <Link
                                key={idx}
                                to={item.to}
                                className="rounded-xl px-3 py-2 text-sm font-medium text-neutral-dark/90 hover:bg-neutral-light"
                                onClick={onClose}
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <details key={idx} className="rounded-xl">
                                <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-neutral-dark/90 hover:bg-neutral-light">
                                    {item.label}
                                    <span className="text-neutral">▾</span>
                                </summary>

                                {/* lista gatunków */}
                                <div className="mt-2 space-y-3 rounded-xl border border-neutral/20 bg-white p-3">
                                    {item.species.map((s) => (
                                        <details key={s.species} className="rounded-lg">
                                            <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-2 py-2 text-sm font-semibold text-neutral-dark hover:bg-neutral-light">
                                                {s.label}
                                                <span className="text-neutral">▾</span>
                                            </summary>

                                            <div className="mt-2 grid gap-3 rounded-lg border border-neutral/20 bg-white p-2">
                                                <div>
                                                    <p className="text-xs font-medium text-neutral-dark/80">Kategorie</p>
                                                    <ul className="mt-1 space-y-1">
                                                        {s.categories.map((c) => (
                                                            <li key={c.to}>
                                                                <Link
                                                                    to={c.to}
                                                                    onClick={onClose}
                                                                    className="block rounded-md px-2 py-1 text-sm text-neutral hover:bg-neutral-light"
                                                                >
                                                                    {c.label}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <div>
                                                    <p className="text-xs font-medium text-neutral-dark/80">Poradnik</p>
                                                    <ul className="mt-1 space-y-1">
                                                        {s.guides.map((g) => (
                                                            <li key={g.to}>
                                                                <Link
                                                                    to={g.to}
                                                                    onClick={onClose}
                                                                    className="block rounded-md px-2 py-1 text-sm text-neutral hover:bg-neutral-light"
                                                                >
                                                                    {g.label}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <Link
                                                    to={`/${s.species}/karmy`}
                                                    onClick={onClose}
                                                    className="mt-1 inline-flex w-full items-center justify-center rounded-lg border border-neutral/30 px-3 py-2 text-xs font-semibold text-neutral hover:border-primary"
                                                >
                                                    Zobacz wszystko →
                                                </Link>
                                            </div>
                                        </details>
                                    ))}
                                </div>
                            </details>
                        )
                    )}
                </nav>
            </Container>
        </div>
    );
}
