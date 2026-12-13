export default function Desk({ empty = false }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 118 51"
            className="w-full"
            fill="currentColor"
            shapeRendering="crispEdges"
        >
            <path
                fill="var(--line-2)"
                d="M2 44h113v1H2zm7 3h43v1H9zm65 0h32v1H74z"
            />
            <g transform="translate(10 7)">
                <g className="motion-safe:transition-transform group-hover:-translate-y-[2px] group-focus-visible:-translate-y-[2px]">
                    <path d="M11 3h24v15H11z" />
                    <path fill="var(--paper)" d="M12 4h22v12H12z" />
                    {!empty && (
                        <path
                            fill="var(--soft)"
                            d="M15 7h13v1H15zm0 3h16v1H15zm0 3h8v1h-8z"
                        />
                    )}
                    <path
                        fill="var(--red)"
                        d={empty ? "M15 7h2v3h-2z" : "M24 12h2v3h-2z"}
                    />
                </g>
                <path d="M2 11h2v5h3v-1h34v2h4v4h-4v2H7v-2H3v-3H1v-4h1zM9 22h30v3h2v3h2v7H5v-7h2v-3h2zM8 35h6v2H8zm26 0h6v2h-6z" />
                <path fill="var(--soft)" d="M8 17h32v2H8zM6 32h36v1H6z" />
                <path fill="var(--paper)" d="M11 20h26v1H11zm5 10h16v1H16z" />
                {[0, 1, 2].map((row) => (
                    <path
                        key={row}
                        d={`M${11 - row} ${24 + row * 2}h${26 + row * 2}`}
                        stroke="var(--paper)"
                        strokeDasharray="2 1"
                    />
                ))}
                <path fill="var(--red)" d="M35 28h4v2h-4zM21 18h6v3h-6z" />
            </g>
            {/* Two paperbacks, a ribbon, and a cat curled over the top edge. */}
            <path d="M61 38h43v2h-2v2h2v2H61zm3-6h39v6H64z" />
            <path fill="var(--paper)" d="M65 39h36v4H65zm0-6h34v3H65z" />
            <path fill="var(--soft)" d="M70 41h30v1H70zm-5-6h22v1H65z" />
            <path fill="var(--red)" d="M92 35h3v7h-1v-1h-1v1h-1z" />
            <path d="M61 31v-2h3V16h2v2h2v2h6v-2h2v-2h2v5h3v-2h4v-2h10v2h4v2h2v3h2v5h3v4h2v6h-2v2h-4v-2h2v-5h-2v-2H61z" />
            <path
                fill="var(--paper)"
                d="M67 25h3v1h-3zm6 0h3v1h-3zm-3 2h3v1h-3zm3 3h6v1h-6zm9 0h4v1h-4z"
            />
            <path
                fill="var(--soft)"
                d="M85 19h2v4h-2zm5 0h2v6h-2zm5 2h2v3h-2zM58 25h5v1h-5zm1 3h3v1h-3z"
            />
            <g
                fill="var(--soft)"
                className="motion-safe:transition-transform group-hover:-translate-y-[2px]"
            >
                <path d="M67 9h5v2h-2v1h-1v1h3v1h-5v-2h1v-1h2v-1h-3zM75 2h6v2h-1v1h-1v1h-1v1h3v1h-6V6h1V5h1V4h2V3h-4z" />
            </g>
        </svg>
    )
}
