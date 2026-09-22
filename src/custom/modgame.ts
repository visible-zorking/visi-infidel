import { unpack_address } from '../visi/gametypes';
import { ZState, GnustoEngine } from '../visi/zstate';
import { gamedat_routine_names, gamedat_global_names, gamedat_string_map } from '../visi/gamedat';

import { translation_addrs } from './info';

export type TranslationEntry = { addr: number, text: string };

let translation_list: TranslationEntry[] = [];
const MAX_LIST = 40;

export function update_translation_list(ev: Event)
{
    let detail: ZState = (ev as CustomEvent).detail;

    let newentries = [];
    
    for (let addr of detail.strings) {
        let ent = translation_addrs[addr];
        if (!ent)
            continue;
        if (translation_list.length && translation_list[translation_list.length-1].addr == addr) 
            continue;
        newentries.push({ addr: addr, text: ent });
    }

    if (newentries.length)
        translation_list = [ ...translation_list, ...newentries ];

    if (translation_list.length > MAX_LIST)
        translation_list = translation_list.slice(translation_list.length - MAX_LIST);

    window.dispatchEvent(new CustomEvent('translation-list-update', { detail: translation_list }));
}

export function get_translation_list(): TranslationEntry[]
{
    return translation_list;
}

export function show_commentary_hook(topic: string, engine: GnustoEngine): string|null
{
    return null;
}

