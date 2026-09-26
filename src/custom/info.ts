
/* Return the initial sourceloc to display. */
export function sourceloc_start() : string
{
    return 'Q:285:1:299:0';  // 'gverbs.zil', lines 285-298
}

// Presentation order. Filenames must match game-info!
export const sourcefile_presentation_list: string[] = [
    'infidel.zil',
    'camp.zil',
    'ra.zil',
    'cube.zil',
    'barge.zil',
    'diamond.zil',
    'ante.zil',
    'temple.zil',
    'globals.zil',
    'main.zil',
    'parser.zil',
    'syntax.zil',
    'verbs.zil',
    'macros.zil',
    'clock.zil',
    'interrupts.zil',
    'crufty.zil',
];

export type HieroDictType = { [key:string]: string };

const initial_hiero_dict: HieroDictType = {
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

let hiero_dict: HieroDictType = {}

export function init_hiero_dict()
{
    let res: HieroDictType|null = null;
    
    try {
        let val = window.localStorage['infidel_hiero_dict'];
        if (val) {
            res = JSON.parse(val);
        }
    }
    catch (ex) {}

    if (res) {
        hiero_dict = { ...res };
    }
    else {
        hiero_dict = { ...initial_hiero_dict };
    }
}

export function get_initial_hiero_dict(): HieroDictType
{
    return initial_hiero_dict;
}

export function get_hiero_dict(): HieroDictType
{
    return hiero_dict;
}

export function update_hiero_dict(key: string, val: string): HieroDictType
{
    hiero_dict = { ...hiero_dict };
    hiero_dict[key] = val;
    window.localStorage['infidel_hiero_dict'] = JSON.stringify(hiero_dict);
    return hiero_dict;
}

export const hieroglyph_table: { [key:string]: string[] } = {
    'bang':               [ '!' ],
    'bangatbang':         [ '!@!' ],
    'bangbangbang':       [ '!!!' ],
    'bangeqbang':         [ '!=!', '! !' ],
    'bangdashbang':       [ '!-!', '! !' ],
    'bangdashdashbang':   [ '!-!', '! !', '!-!' ],
    'bangdashesbang':     [ ' - ', '! !', ' - ' ],
    'bangstar':           [ '!*' ],
    'bkoverspacedot':     [ '\\ ', ' .' ],
    'col':                [ ':' ],
    'colcol':             [ '::' ],
    'closeclose':         [ '))' ],
    'dash':               [ '-' ],
    'dashbangdash':       [ '-:-' ],
    'dashclose':          [ '-)' ],
    'dashdashdashgtgt':   [ '--->>' ],
    'dashdot':            [ '-.' ],
    'dasheqdash':         [ '- -', ' = ' ],
    'dashgt':             [ '->' ],
    'dashoverdot':        [ '-', '.' ],
    'dotdash':            [ '.-' ],
    'dotoverdash':        [ '.', '-' ],
    'dotdotdot':          [ '...' ],
    'dotoverspacebk':     [ '. ', ' \\' ],
    'dotdotdotgt':        [ '...>' ],
    'eqoverstar':         [ '=', '*' ],
    'eqclose':            [ '=)' ],
    'eqbangeq':           [ '=!=' ],
    'fw':                 [ '/' ],
    'fwbangbk':           [ '/!\\' ],
    'fwfwbkbk':           [ '//\\\\' ],
    'hash':               [ '#' ],
    'hashdot':            [ '#.' ],
    'gtdotdotdot':        [ '>...' ],
    'gtstargt':           [ '>*>' ],
    'ltdotgt':            [ '<.>' ],
    'ltdotdotdot':        [ '<...' ],
    'ltcolgt':            [ '<:>' ],
    'ltcoldotgt':         [ '<:.>' ],
    'ltcolcolgt':         [ '<::>' ],
    'ltcolcoldotgt':      [ '<::.>' ],
    'ltcolcolcolgt':      [ '<:::>' ],
    'ltcolcolcoldotgt':   [ '<:::.>' ],
    'ltcolcolcolcolgt':   [ '<::::>' ],
    'ltcolcolcolcoldotgt': [ '<::::.>' ],
    'ltdashstar':         [ '<-*' ],
    'open':               [ '(' ],
    'openatclose':        [ '(@)' ],
    'openatatclose':      [ '(@@)' ],
    'openatatatclose':    [ '(@@@)' ],
    'openatatatatclose':  [ '(@@@@)' ],
    'opendotclose':       [ '(.)' ],
    'openeq':             [ '(=' ],
    'openopencloseclose': [ '(())' ],
    'openstarclose':      [ '(*)' ],
    'semi':               [ ';' ],
    'spacedotoverfw':     [ ' .', '/ ' ],
    'spacefwoverdot':     [ ' /', '. ' ],
    'starbang'  :         [ '*!' ],
    'stardashgt':         [ '*->' ],
    'starovereq':         [ '*', '=' ],
    'star':               [ '*' ],
    'starstar':           [ '**' ],
};

const translation_table = [
    // cube
    { addr: 66328, text: 'hash bangatbang colcol openopencloseclose bangatbang fwfwbkbk' },
    // rock-lock
    { addr: 63326, text: 'dashgt hashdot bangdashbang dash hash bangdashbang fw' },
    // central-room
    { addr: 22997, text: 'dotdotdotgt dashdot gtdotdotdot hash bang bangdashdashbang nl fw dotdotdotgt fw hash bangatbang' },
    // south-center
    { addr: 23137, text: 'ltdotgt ltcolgt ltcoldotgt nl ltcolcolgt ltcolcoldotgt ltcolcolcolgt nl ltcolcolcoldotgt ltcolcolcolcolgt ltcolcolcolcoldotgt' },
    // bend-hall
    { addr: 22867, text: 'bangatbang dotdotdotgt dotoverdash hash eqoverstar dasheqdash colcol ltdotdotdot semi nl hash starovereq' },
    // scroll
    { addr: 60937, text: 'stardashgt ltdotgt ltcoldotgt dotdotdot ltcolcoldotgt nl colcol col starstar dashdashdashgtgt dashclose openstarclose' },
    // stairs-bottom
    { addr: 53408, text: 'stardashgt hash bangbangbang colcol dotdotdotgt dotdash' },
    // west-end-of-passage
    { addr: 22312, text: 'ltdashstar hash fwbangbk dotoverdash hash openeq eqclose nl colcol stardashgt hash bangbangbang' },
    // skeleton-room, silver, gold
    { addr: 23299, text: 'dashbangdash hash bangstar colcol hash starbang colcol nl stardashgt hash bangatbang gtstargt' },
    // rooms of gods, part 1
    { addr: 22775, text: 'closeclose fw hash' },
    // rooms of gods, part 2
    { addr: 22792, text: 'colcol ltdashstar' },
    // rooms of gods, part 3
    { addr: 22815, text: 'eqbangeq fw star' },
    // south-antechamber
    { addr: 22545, text: 'ltdashstar hash fwbangbk opendotclose hash bangdashesbang colcol open hash bangdashesbang' },
    // north-antechamber
    { addr: 22437, text: 'ltdashstar hash fwbangbk dashoverdot hash bangeqbang colcol stardashgt hash bangbangbang' },
    // upper symbol bit
    { addr: 72096, text: 'nl' },
    { addr: 72098, text: 'nl' },
    { addr: 72100, text: 'nl' },
    { addr: 72102, text: 'nl' }, //###
    // lower symbol bit
    { addr: 72096, text: 'bkoverspacedot' },
    { addr: 72102, text: 'spacefwoverdot' },
    { addr: 72104, text: 'spacedotoverfw' },
    { addr: 72106, text: 'dotoverspacebk' },
    // bricks
    { addr: 85034, text: 'ltdotgt' },
    { addr: 85114, text: 'ltcolgt' },
    { addr: 85106, text: 'ltcoldotgt' },
    { addr: 85098, text: 'ltcolcolgt' },
    { addr: 85088, text: 'ltcolcoldotgt' },
    { addr: 85078, text: 'ltcolcolcolgt' },
    { addr: 85066, text: 'ltcolcolcoldotgt' },
    { addr: 85054, text: 'ltcolcolcolcolgt' },
    { addr: 85042, text: 'ltcolcolcolcoldotgt' },
    { addr: 61304, text: 'ltdotgt' },
    { addr: 61328, text: 'ltcolgt' },
    { addr: 61352, text: 'ltcoldotgt' },
    { addr: 61389, text: 'ltcolcolgt' },
    { addr: 61415, text: 'ltcolcoldotgt' },
    { addr: 61441, text: 'ltcolcolcolgt' },
    { addr: 61478, text: 'ltcolcolcoldotgt' },
    { addr: 61506, text: 'ltcolcolcolcolgt' },
    { addr: 61534, text: 'ltcolcolcolcoldotgt' },
    { addr: 61369, text: 'nl' },
    { addr: 61460, text: 'nl' },
    // deities
    { addr: 72056, text: 'openatclose' },
    { addr: 72062, text: 'openatatclose' },
    { addr: 72070, text: 'openatatatclose' },
    { addr: 72082, text: 'openatatatatclose' },
    // beam
    { addr: 60620, text: 'fwbangbk' },
    // scarab
    { addr: 55732, text: 'gtstargt' },
    // book cover
    // ###
    // book page
    // ###
];

export type Inscription = {
    addr: number,
    hieros: string[],
};

export const translation_addrs: Map<number, Inscription> = new Map();

if (true) {
    for (let row of translation_table) {
        let ls = row.text.split(' ');
        translation_addrs.set(row.addr, { addr: row.addr, hieros: ls });
    }
}
