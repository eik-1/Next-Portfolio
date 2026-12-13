"use client"

import Link from "next/link"
import { useState } from "react"

import Desk from "./Desk"

const shortDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
})

export default function Archive({ entries }) {
    const [tag, setTag] = useState("")
    const tags = [...new Set(entries.flatMap((entry) => entry.tags))].sort()
    const visible = entries.filter((entry) => !tag || entry.tags.includes(tag))
    const years = [...new Set(visible.map((entry) => entry.date.slice(0, 4)))]
    if (!entries.length)
        return (
            <section className="col flex flex-col items-center pt-24 pb-12 text-center md:pt-32">
                <div className="w-[min(100%,320px)]">
                    <Desk empty />
                </div>
                <h1 className="mt-9 text-title tracking-tight">
                    No notes yet.
                </h1>
                <p className="mt-2 text-read text-soft">
                    The first one is still a draft. The editor’s asleep.
                </p>
                <Link
                    href="/library"
                    className="ink-link mt-7 font-sans text-ui"
                >
                    Browse the bookshelf instead →
                </Link>
            </section>
        )
    return (
        <section className="col pt-12 md:pt-20">
            <header className="flex items-center justify-between gap-4">
                <div>
                    <h1 className="text-title tracking-tight">Notes</h1>
                    <p className="mt-2 max-w-[325px] text-read text-pretty text-soft">
                        Things I’ve been building, turning over in my head, or
                        quietly laughing at.
                    </p>
                </div>
                <button
                    className="group w-[36%] max-w-44 shrink-0 cursor-pointer text-ink"
                    onClick={() =>
                        window.location.assign(
                            visible[Math.floor(Math.random() * visible.length)]
                                .href,
                        )
                    }
                >
                    <Desk />
                    <span className="mt-1 block font-sans text-ui text-soft underline-offset-4 group-hover:text-ink group-hover:underline">
                        {visible.length === 1 ? "Read note" : "Surprise me"}
                    </span>
                </button>
            </header>
            {tags.length > 0 && (
                <div
                    role="group"
                    aria-label="Filter by tag"
                    className="mt-9 flex flex-wrap gap-x-3 min-[380px]:gap-x-5 font-sans text-ui"
                >
                    {["", ...tags].map((t) => (
                        <button
                            key={t}
                            type="button"
                            aria-pressed={tag === t}
                            onClick={() => setTag(t === tag ? "" : t)}
                            className="cursor-pointer py-2 text-soft decoration-red decoration-2 underline-offset-[6px] hover:text-ink aria-pressed:text-ink aria-pressed:underline"
                        >
                            {t || "All"}
                        </button>
                    ))}
                </div>
            )}
            <p className="sr-only" role="status">
                {visible.length} notes {tag && "tagged " + tag}
            </p>
            {years.map((year) => (
                <section key={year} className="mt-9">
                    <h2 className="label pb-1">{year}</h2>
                    <ul className="divide-y divide-line">
                        {visible
                            .filter((entry) => entry.date.startsWith(year))
                            .map(({ href, title, date, image, summary }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group flex items-center gap-4 py-5 sm:gap-6"
                                    >
                                        {image && (
                                            <span className="grid size-13 shrink-0 place-items-center rounded-md bg-tile p-1.5 sm:size-16 sm:p-2 dark:bg-[#e9e9e5]">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={image}
                                                    alt=""
                                                    className="aspect-square w-full rounded-xs object-cover motion-safe:transition-transform motion-safe:group-hover:-rotate-6"
                                                />
                                            </span>
                                        )}
                                        <span className="min-w-0 grow">
                                            <span className="flex items-baseline justify-between gap-2">
                                                <span className="text-[19px] min-[380px]:text-intro leading-tight text-pretty wrap-anywhere decoration-line-2 underline-offset-4 group-hover:underline">
                                                    {title}
                                                </span>
                                                <time
                                                    dateTime={date}
                                                    className="shrink-0 font-sans text-ui text-soft tabular-nums"
                                                >
                                                    {shortDate.format(
                                                        new Date(date),
                                                    )}
                                                </time>
                                            </span>
                                            {summary && (
                                                <span className="mt-1 block text-small leading-snug text-pretty wrap-anywhere text-soft">
                                                    {summary}
                                                </span>
                                            )}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                    </ul>
                </section>
            ))}
        </section>
    )
}
