import type { Release } from "../../../types/Release.ts"
import { parseTrackList } from "../../../utils/parseTrackList.ts"

const titlesSource = `
a
b
c
d
e
f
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
        Hue: 220,
        strength: "10%",
        falloffHue: 200,
        falloffStrength: "6%",
        toWhite: "2%",
        titlesHue: 210,
    }
}

export default untitled