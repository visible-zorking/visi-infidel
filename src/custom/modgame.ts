import { unpack_address } from '../visi/gametypes';
import { ZState, GnustoEngine } from '../visi/zstate';
import { gamedat_routine_names, gamedat_global_names, gamedat_string_map } from '../visi/gamedat';

import { translation_addrs, HieroDictType } from './info';

export type SpecificInfidel = {
    trunk_tbl: number[];
    crate_tbl: number[];
    slab_tbl: number[];
};

export function get_specifics(engine: GnustoEngine, state: ZState): SpecificInfidel
{
    let trunk_tbl: number[] = [];
    let crate_tbl: number[] = [];
    let slab_tbl: number[] = [];
    
    let addr = state.globals[21]; // TRUNK-TBL
    let count = engine.getWord(addr);
    for (let ix=0; ix<count; ix++) {
        trunk_tbl.push(engine.getWord(addr + 2*(ix+1)));
    }
    
    addr = state.globals[5]; // CRATE-TBL
    count = engine.getWord(addr);
    for (let ix=0; ix<count; ix++) {
        crate_tbl.push(engine.getWord(addr + 2*(ix+1)));
    }
    
    addr = state.globals[44]; // SLAB-TBL
    count = engine.getWord(addr);
    for (let ix=0; ix<count; ix++) {
        slab_tbl.push(engine.getWord(addr + 2*(ix+1)));
    }
    
    return { trunk_tbl, crate_tbl, slab_tbl };
}

export type TranslationEntry = {
    key: string,
    hieros: string[],
};

let translation_list: TranslationEntry[] = [];
const MAX_LIST = 40;

export function update_translation_list(ev: Event)
{
    let zstate: ZState = (ev as CustomEvent).detail;

    let message: string[] = [];
    
    for (let addr of zstate.strings) {
        let ent = translation_addrs.get(addr);
        if (!ent)
            continue;
        let newls = ent.hieros;
        if (addr == 22775) { //  ")) / #"
            let loc = zstate.globals[0];  // HERE
            if (loc == 137) {  // ROOM-OF-ISIS
                newls = [ 'nl', ...newls, 'spacefwoverdot' ];
            }
            else if (loc == 139) {  // ROOM-OF-SELKIS
                newls = [ 'nl', ...newls, 'spacedotoverfw' ];
            }
            else if (loc == 135) {  // ROOM-OF-NEITH
                newls = [ 'nl', ...newls, 'bkoverspacedot' ];
            }
            else if (loc == 145) {  // ROOM-OF-NEPHTHYS
                newls = [ 'nl', ...newls, 'dotoverspacebk' ];
            }
        }
        message = [ ...message, ...newls ];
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

export function show_commentary_hook(topic: string, engine: GnustoEngine): string|null
{
    return null;
}

