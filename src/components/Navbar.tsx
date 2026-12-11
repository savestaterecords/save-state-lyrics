import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { artists } from "../data/registry.ts"
import "../style/Navbar.css"
import {useTranslation} from "../context/TranslationContext.tsx";
import {pickText} from "../utils/pickText.tsx";
import ssrLettersLogo from "../img/logo/adaptive/ssr_letters.png"
import ssrLyricsLogo from "../img/logo/adaptive/ssr_lyricsB.png"

export default function Navbar() {
    const location = useLocation()
    const pathParts = location.pathname.split("/").filter(Boolean)
    const currentArtistSlug = pathParts[0] ?? null
    const { showTranslation } = useTranslation()

    const [searchOpen, setSearchOpen] = useState(false)
    const searchRef = useRef<HTMLFormElement | null>(null)
    const searchInputRef = useRef<HTMLInputElement | null>(null)

    useEffect(() => {
        if (!searchOpen) return

        searchInputRef.current?.focus()

        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setSearchOpen(false)
            }
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setSearchOpen(false)
        }

        document.addEventListener("mousedown", handleClickOutside)
        document.addEventListener("keydown", handleKeyDown)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
            document.removeEventListener("keydown", handleKeyDown)
        }
    }, [searchOpen])

    return (
        <header className="site-navbar">
            <div className="site-column navbar-inner">
                <Link
                    to="/"
                    className="navbar-mark"
                    aria-label="save state records — home"
                >
                    <span
                        className="navbar-mark-logo navbar-mark-logo-letters"
                        style={{ maskImage: `url(${ssrLettersLogo})`, WebkitMaskImage: `url(${ssrLettersLogo})` }}
                        aria-hidden="true"
                    />
                    <span
                        className="navbar-mark-logo navbar-mark-logo-lyrics"
                        style={{ maskImage: `url(${ssrLyricsLogo})`, WebkitMaskImage: `url(${ssrLyricsLogo})` }}
                        aria-hidden="true"
                    />
                </Link>

                <nav className="navbar-artists" aria-label="Artists">
                    {artists.map((artist) => {
                        const isCurrent = artist.slug === currentArtistSlug

                        return (
                            <Link
                                key={artist.slug}
                                to={`/${artist.slug}/`}
                                className={`navbar-artist${isCurrent ? " is-current" : ""}`}
                                aria-current={isCurrent ? "page" : undefined}
                            >
                                {pickText(artist.name, showTranslation)}
                            </Link>
                        )
                    })}
                </nav>

                <form
                    ref={searchRef}
                    className={`navbar-search${searchOpen ? " is-expanded" : ""}`}
                    onSubmit={(event) => {
                        event.preventDefault()
                        window.alert("search doesn't work yet. tell rain to work harder.")
                    }}
                >
                    <input
                        ref={searchInputRef}
                        type="search"
                        className="navbar-search-input"
                        placeholder="Search"
                        aria-label="Search"
                        tabIndex={searchOpen ? 0 : -1}
                    />
                    <button
                        type="button"
                        className="navbar-search-icon"
                        aria-label="Toggle search"
                        onClick={() => setSearchOpen((open) => !open)}
                    />
                </form>
            </div>
        </header>
    )
}
