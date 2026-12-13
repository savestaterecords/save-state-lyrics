import type {Artist} from "../../types/Artist.ts";
import deliveranceDemo from "../releases/XROSZ/deliverance-demo.ts";
import elegy from "../releases/XROSZ/elegy.ts";
import yesterday from "../releases/XROSZ/yesterday.ts";
import bloodlust from "../releases/XROSZ/bloodlust.ts";
import untitled from "../releases/XROSZ/untitled.ts";

const xrosz: Artist = {
    slug: "xrosz",
    name: "XROSZ",
    zeroIndexedTypes: ["ep"],
    releases: [deliveranceDemo, elegy, yesterday, bloodlust, untitled],
}

export default xrosz