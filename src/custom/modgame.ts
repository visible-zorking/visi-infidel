import { unpack_address } from '../visi/gametypes';
import { ZState, GnustoEngine } from '../visi/zstate';
import { gamedat_routine_names, gamedat_global_names, gamedat_string_map } from '../visi/gamedat';

import { translation_addrs, HieroDictType } from './info';

let hiero_dict: HieroDictType = {
    'hash': 'the',
    'hashdot': 'this',
    'colcol': 'and',
    'openopencloseclose': 'all',
    'bangatbang': 'queen',
    'dash': 'lies',
    'fw': 'to',
    'dashgt': 'through',
    'bangdashbang': 'door',
    'fwfwbkbk': 'treasures',
};

export type TranslationEntry = {
    key: string,
    hieros: string[],
};

let translation_list: TranslationEntry[] = [];
const MAX_LIST = 40;

export function update_translation_list(ev: Event)
{
    let detail: ZState = (ev as CustomEvent).detail;

    let message: string[] = [];
    
    for (let addr of detail.strings) {
        let ent = translation_addrs.get(addr);
        if (!ent)
            continue;
        message = [ ...message, ...ent.hieros ];
    }

    if (!message.length) 
        return;

    let key = message.join(' ');
    if (translation_list.length && translation_list[translation_list.length-1].key == key) 
        return;

    translation_list = [ ...translation_list, { key: key, hieros: message } ];

    if (translation_list.length > MAX_LIST)
        translation_list = translation_list.slice(translation_list.length - MAX_LIST);

    window.dispatchEvent(new CustomEvent('translation-list-update', { detail: translation_list }));
}

export function get_translation_list(): TranslationEntry[]
{
    return translation_list;
}

export function get_hiero_dict(): HieroDictType
{
    return hiero_dict;
}

export function show_commentary_hook(topic: string, engine: GnustoEngine): string|null
{
    return null;
}

