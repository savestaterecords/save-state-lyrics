import type {Artist} from "../../types/Artist.ts";
import stillLife from "../releases/reset-memory/still-life.ts";
import ameTokei from "../releases/reset-memory/ame-tokei.ts";
import auroraBorealis from "../releases/reset-memory/aurora-borealis.ts";
import ifAllElseFails from "../releases/reset-memory/if-all-else-fails.ts";
import yurameku from "../releases/reset-memory/yurameku.ts";
import yume from "../releases/reset-memory/yume.ts";
import lifeEverlasting from "../releases/reset-memory/life-everlasting.ts";


const resetMemory: Artist = {
    slug: "reset-memory",
    name: "reset memory",
    zeroIndexedTypes: ["single"],
    releases: [
        // albums
        stillLife,
        yume,

        // singles
        ameTokei,
        auroraBorealis,
        ifAllElseFails,
        yurameku,
        lifeEverlasting,
    ],
}

export default resetMemory