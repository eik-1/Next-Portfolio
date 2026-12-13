import Link from "next/link"
import { notFound } from "next/navigation"
import Markdown from "react-markdown"
import remarkGfm from "remark-gfm"

import Archive from "../Archive"
import { indexEntries, notes } from "@/app/_lib/notes"
import styles from "./reading.module.css"

export const dynamicParams = false
export function generateStaticParams() {
    return [{ slug: [] }, ...notes().map(({ slug }) => ({ slug: [slug] }))]
}

async function getNote(params) {
    const { slug } = await params
    if (!slug?.length) return null
    if (slug.length !== 1) notFound()
    return notes().find((note) => note.slug === slug[0]) ?? notFound()
}

export async function generateMetadata({ params }) {
    const note = await getNote(params)
    if (!note)
        return {
            title: "Notes",
            description:
                "Essays, technical notes and other writing by Sarthak Rawat.",
        }
    const { title, date, body } = note
    const description =
        note.summary ||
        body
            .split("\n\n")[0]
            .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
            .slice(0, 160)
    return {
        title,
        description,
        openGraph: { title, description, type: "article", publishedTime: date },
    }
}

export default async function Note({ params }) {
    const note = await getNote(params)
    if (!note) return <Archive entries={indexEntries()} />
    const { title, date, body, tags } = note
    return (
        <article className="col pt-12 md:pt-20">
            <Link
                className="ink-link font-sans text-ui text-soft"
                href="/blogs"
            >
                ← All notes
            </Link>
            <h1 className="mt-9 text-name tracking-name text-balance wrap-anywhere">
                {title}
            </h1>
            <div className="label mt-5 flex flex-wrap gap-x-4 gap-y-1">
                <time dateTime={date}>
                    {new Date(date).toLocaleDateString("en-GB", {
                        dateStyle: "long",
                        timeZone: "UTC",
                    })}
                </time>
                <span>
                    {Math.ceil(body.split(/\s+/).length / 220)} min read
                </span>
                <span>{tags.join(", ")}</span>
            </div>
            <div className={styles.prose}>
                <Markdown remarkPlugins={[remarkGfm]}>{body}</Markdown>
            </div>
            <footer className="mt-14 flex justify-between border-t border-line pt-5 font-sans text-ui text-soft">
                <Link className="ink-link" href="/blogs">
                    ← All notes
                </Link>
                <a href="#main" className="ink-link">
                    Back to top ↑
                </a>
            </footer>
        </article>
    )
}
