import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { parse } from "yaml"

const folder = join(process.cwd(), "content/notes")

function readNote(file) {
    const raw = readFileSync(join(folder, file), "utf8").replaceAll(
        "\r\n",
        "\n",
    )
    const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(raw)
    if (!match) throw new Error(`Missing front matter in ${file}`)
    const { title, date, tags, draft, summary, image } = parse(match[1])
    if (draft && process.env.PREVIEW_NOTES !== "1") return null
    const body = raw.slice(match[0].length).trim()
    if (
        !title?.trim() ||
        !body ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date
    )
        throw new Error(`Check title, date (YYYY-MM-DD) and body in ${file}`)
    const slug = file.slice(0, -3)
    return {
        slug,
        href: "/blogs/" + encodeURIComponent(slug),
        title,
        summary: summary || "",
        image: image || "",
        date,
        tags: [
            ...new Set(
                (tags ?? [])
                    .map(String)
                    .map((t) => t.trim())
                    .filter(Boolean),
            ),
        ],
        body,
    }
}

export function notes() {
    if (!existsSync(folder)) return []
    return readdirSync(folder)
        .filter((file) => file.endsWith(".md"))
        .map(readNote)
        .filter(Boolean)
        .sort((a, b) => b.date.localeCompare(a.date))
}

export function indexEntries() {
    return notes().map(({ title, href, date, tags, summary, image }) => ({
        title,
        href,
        date,
        tags,
        summary,
        image,
    }))
}
