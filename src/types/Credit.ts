import type {TranslatableText} from "./Lyric.ts";

export type CreditPeople = string | string[] | TranslatableText

export type Composition = {
    lyrics?: CreditPeople
    music?: CreditPeople
    production?: CreditPeople
}