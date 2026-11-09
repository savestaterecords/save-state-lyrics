import type {Release} from "../../../types/Release.ts";
import {parseTrackList} from "../../../utils/parseTrackList.ts";

const titlesSource = `
life everlasting
花束 \\hanataba
solaris
`

const lifeEverlasting: Release = {
    slug: "life-everlasting",
    title: "life everlasting",
    artist: "reset memory",
    artistSlug: "reset-memory",
    type: "single",
    releaseDate: 261228,
    tracklist: parseTrackList(titlesSource),
    credits: `
    reset memory is:
    vocals: rain @rsm_rain
    guitars: june @forte174
    bass: maivy @kimi.kosakurai
    drums: isai @rambeltran
    
    mix: Miles Tag @dirunewssss
    master: Kyle Cramer @kairuofficial
    
    photos and video by:
    grex @ezraazrael
    nav @navalabs
    
    cover painting: alex volk @lost.coloura
    `,
    theme: {
        Hue: 22,
        strength: "78%",
        falloffHue: 188,
        falloffStrength: "55%",
        toWhite: "4%",
        titlesHue: 195,
    }
}

export default lifeEverlasting