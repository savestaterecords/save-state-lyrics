import type { Release } from "../../../types/Release.ts"
import { parseTrackList } from "../../../utils/parseTrackList.ts"

const titlesSource = `
-睡眠- \\suimin
Elegy
Datura
Silent Screams
Damage
Rot Away
`

const untitled: Release = {
    private: true,
    slug: "untitled",
    title: "untitled",
    artist: "XROSZ",
    artistSlug: "xrosz",
    type: "ep",
    releaseDate: 279999,
    tracklist: parseTrackList(titlesSource),
    credits: `
    XROSZ is:
    Vocals: Zen @_z_e_n
    Guitars: Gio @xrz_gio
    Guitars: Rain @rsm_rain
    Bass: Grex @ezraazrael
    Drums: Isai @rambeltran
    
    mix: Miles Tag @dirunewssss
    master: Kyle Cramer @kairuofficial
    
    Photography:
    Videography:
    
    Logo Design: @jrocknroll_
    `,
    theme: {
        Hue: 0,
        strength: "100%",
        falloffHue: 0,
        falloffStrength: "0%",
        toWhite: "0%",
        titlesHue: 0
    }
}

export default untitled