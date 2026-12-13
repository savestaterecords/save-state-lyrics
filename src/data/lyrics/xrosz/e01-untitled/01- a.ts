import type { Lyric } from "../../../../types/Lyric.ts"

const a: Lyric = {
    slug: "a",

    head: {
        title: "a",
        PV: "",
        composition: {
            music: "Zen",
            lyrics: "Zen, Rain"
        }
    },

    body: {
        blocks: [
            {
                type: "lyrics",
                text: `
                I can’t help but wonder
                what you do with him
                no matter what it is
                i’m lost and lonely
                cuz you’re the only one for me
                am I for you?
                
                and when you turned away
                I felt my heart drop through the floor again
                it’s hard to take your words when you are gone
                and i’m left in dismay
                
                so here I sit in my own contemplative masochistic abyss
                it’s like i’m walking through a door i don’t want to look within
                
                cuz you’re the only one for me
                and I for you
                
                an autumn breeze stirs the fallen leaves
                in my heart, in my soul i know
                i had so many times alone
                pictured spring
                imagining that you could see it too
                `
            },
            {
                type: "feature",
                text: `
                an autumn breeze stirs the fallen leaves
                in my heart, in my soul i know
                i had so many times alone
                pictured spring
                imagining that you could see it too
                `
            }
        ],
        credits: ``,
    },
}

export default a