import type { Lyric } from "../../../../types/Lyric.ts"

const b: Lyric = {
    slug: "b",

    head: {
        title: "b",
        PV: "",
        composition: {
            music: "Zen, Gio",
            lyrics: "Zen, Grex"
        }
    },

    body: {
        blocks: [
            {
                type: "lyrics",
                text: `
                -
                `
            },
            {
                type: "feature",
                text: `
                -
                `
            }
        ],
        credits: ``,
    },
}

export default b