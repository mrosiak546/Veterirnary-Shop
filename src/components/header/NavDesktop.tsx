import React from "react";
import Container from "../Container";
// import { NavItems } from "../../data/navItems";
import { NavItems } from "../../data/navItems";
import type { NavItem } from "../../data/navItems";
import { Link } from "react-router-dom";
// export default function NavDesktop() {
//     return (
//         <nav className="hidden border-t border-neutral/20 bg-white sm:block ">
//             <Container className="flex h-12 items-center gap-6">
//                 {NavItems.map((item) => (
//                     <Link
//                         key={item.label}
//                         to={item.to}
//                         className="text-sm font-medium text-neutral-dark/90 hover:text-primary-dark"
//                     >
//                         {item.label}
//                     </Link>
//                 ))}
//             </Container>
//         </nav>
//     )
// }

// export default function NavDesktop() {
//     return (
//         <nav className="hidden border-t border-neutral/20 bg-white sm:block">
//             <Container className="relative flex h-12 items-stretch gap-6">
//                 {NavItems.map((item, idx) =>
//                     item.type === "link" ? (
//                         <Link
//                             key={idx}
//                             to={item.to}
//                             className="flex items-center text-sm font-medium text-neutral-dark/90 hover:text-primary-dark"
//                         >
//                             {item.label}
//                         </Link>
//                     ) : (
//                         <MegaTrigger key={idx} item={item} />
//                     )
//                 )}
//             </Container>
//         </nav>
//     );
// }

// function MegaTrigger({ item }: { item: Extract<NavItem, { type: "mega" }> }) {
//     // Pokazujemy panel na hover/focus – bez JS też działa, ale dodamy mały state,
//     // aby nie znikało przy szybkim przejeździe kursorem.
//     const [open, setOpen] = React.useState(false);

//     return (
//         <div
//             className="group relative flex items-stretch"
//             onMouseEnter={() => setOpen(true)}
//             onMouseLeave={() => setOpen(false)}
//             onFocus={() => setOpen(true)}
//             onBlur={() => setOpen(false)}
//         >
//             <button
//                 className="flex items-center text-sm font-medium text-neutral-dark/90 hover:text-primary-dark focus:outline-none"
//                 aria-haspopup="true"
//                 aria-expanded={open}
//             >
//                 {item.label}
//             </button>

//             {/* Mega panel */}
//             <div
//                 className={`absolute left-1/2 top-full z-40 -translate-x-1/2
//               w-[min(100vw-2rem,80rem)]  /* <= nigdy szerzej niż ekran - 32px */
//               border border-neutral/20 bg-white shadow-sm rounded-2xl
//               transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
//             >
//                 {/* wewnętrzny container */}
//                 <div className="px-4 py-6 max-h-[min(70vh,560px)] overflow-y-auto">
//                     {/* elastyczna siatka kolumn */}
//                     <div
//                         className="grid gap-6
//                  [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
//                         {item.species.map((s) => (
//                             <div
//                                 key={s.species}
//                                 className="rounded-2xl border border-neutral/20 bg-white p-4 hover:border-primary/40"
//                             >
//                                 <div className="mb-2 flex items-center justify-between">
//                                     <h3 className="text-sm font-semibold text-neutral-dark">{s.label}</h3>
//                                 </div>

//                                 <div className="grid gap-3">
//                                     <div>
//                                         <p className="text-xs font-medium text-neutral-dark/80">Kategorie</p>
//                                         <ul className="mt-1 space-y-1">
//                                             {s.categories.map((c) => (
//                                                 <li key={c.to}>
//                                                     <Link to={c.to} className="text-sm text-neutral hover:text-primary-dark">
//                                                         {c.label}
//                                                     </Link>
//                                                 </li>
//                                             ))}
//                                         </ul>
//                                     </div>

//                                     <div>
//                                         <p className="text-xs font-medium text-neutral-dark/80">Poradnik</p>
//                                         <ul className="mt-1 space-y-1">
//                                             {s.guides.map((g) => (
//                                                 <li key={g.to}>
//                                                     <Link to={g.to} className="text-sm text-neutral hover:text-primary-dark">
//                                                         {g.label}
//                                                     </Link>
//                                                 </li>
//                                             ))}
//                                         </ul>
//                                     </div>

//                                     <Link
//                                         to={`/${s.species}/karmy`}
//                                         className="mt-1 inline-flex w-full items-center justify-center
//                          rounded-xl border border-neutral/30 px-3 py-2 text-xs font-semibold
//                          text-neutral hover:border-primary"
//                                     >
//                                         Zobacz wszystko →
//                                     </Link>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }


export default function NavDesktop() {
    return (
        <nav className="hidden border-t border-neutral/20 bg-white sm:block">
            {/* Uwaga: Container ma relative – to jest nasz kontekst dla absolute panelu */}
            <Container className="relative flex h-12 items-stretch gap-6">
                {NavItems.map((item, idx) =>
                    item.type === "link" ? (
                        <Link
                            key={idx}
                            to={item.to}
                            className="flex items-center text-sm font-medium text-neutral-dark/90 hover:text-primary-dark"
                        >
                            {item.label}
                        </Link>
                    ) : (
                        <MegaTrigger key={idx} item={item} />
                    )
                )}
            </Container>
        </nav>
    );
}

function MegaTrigger({ item }: { item: Extract<NavItem, { type: "mega" }> }) {
    const [open, setOpen] = React.useState(false);

    return (
        <div
            className="group flex items-stretch"            // ⟵ usuwamy 'relative'!
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
        >
            <button
                className="flex items-center text-sm font-medium text-neutral-dark/90 hover:text-primary-dark focus:outline-none"
                aria-haspopup="true"
                aria-expanded={open}
            >
                {item.label}
            </button>

            {/* PANEL: pozycjonowany do Container (ma relative) */}
            <div
                className={`absolute left-0 right-0 top-full z-40 pt-2
                    transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
                <div className="mx-auto w-[calc(100%-2rem)] max-w-6xl"> {/* 16px margines z boków */}
                    <div className="rounded-2xl border border-neutral/20 bg-white shadow-md max-h-[min(70vh,560px)] overflow-y-auto">
                        <div className="p-6 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
                            {item.species.map((s) => (
                                <div
                                    key={s.species}
                                    className="rounded-2xl border border-neutral/20 bg-white p-4 hover:border-primary/40"
                                >
                                    <div className="mb-2 flex items-center justify-between">
                                        <h3 className="text-sm font-semibold text-neutral-dark">{s.label}</h3>
                                    </div>

                                    <div className="grid gap-3">
                                        <div>
                                            <p className="text-xs font-medium text-neutral-dark/80">Kategorie</p>
                                            <ul className="mt-1 space-y-1">
                                                {s.categories.map((c) => (
                                                    <li key={c.to}>
                                                        <Link to={c.to} className="text-sm text-neutral hover:text-primary-dark">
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
                                                        <Link to={g.to} className="text-sm text-neutral hover:text-primary-dark">
                                                            {g.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <Link
                                            to={`/${s.species}/karmy`}
                                            className="mt-1 inline-flex w-full items-center justify-center rounded-xl border border-neutral/30 px-3 py-2 text-xs font-semibold text-neutral hover:border-primary"
                                        >
                                            Zobacz wszystko →
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}