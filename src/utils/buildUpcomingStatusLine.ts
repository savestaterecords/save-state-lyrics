import type { ResolvedUpcoming } from "./resolveUpcoming.ts"
import { getArtistBySlug } from "../data/registry.ts"
import { pickText } from "./pickText.tsx"
import { formatReleaseDate } from "./formatReleaseDate.ts"

export function buildUpcomingStatusLine(
    upcoming: ResolvedUpcoming,
    showTranslation: boolean,
): { head: string, details: string } {
    const artist = getArtistBySlug(upcoming.artistSlug)
    const artistLabel = artist
        ? pickText(artist.name, showTranslation)
        : upcoming.artistSlug

    const titleLabel = pickText(upcoming.title, showTranslation)

    const details: string[] = []
    if (upcoming.releaseDate) details.push(formatReleaseDate(upcoming.releaseDate))
    if (upcoming.note) details.push(upcoming.note)

    return { head: `${artistLabel} ~ ${titleLabel}`, details: details.join(" - ") }
}
