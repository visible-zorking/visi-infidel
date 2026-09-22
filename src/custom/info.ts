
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

export const hieroglyph_table: { [key:string]: string[] } = {
    'bang':               [ '!' ],
    'bangatbang':         [ '!@!' ],
    'bangdashbang':       [ '!-!', '! !' ],
    'bangdashdashbang':   [ '!-!', '! !', '!-!' ],
    'colcol':             [ '::' ],
    'dash':               [ '-' ],
    'dashdot':            [ '-.' ],
    'dashgt':             [ '->' ],
    'dotdotdotgt':        [ '...>' ],
    'fw':                 [ '/' ],
    'fwfwbkbk':           [ '//\\\\' ],
    'hash':               [ '#' ],
    'hashdot':            [ '#.' ],
    'gtdotdotdot':        [ '>...' ],
    'openopencloseclose': [ '(())' ],
};

const translation_table = [
    // cube
    { addr: 66328, text: 'hash bangatbang colcol openopencloseclose bangatbang fwfwbkbk' },
    // rock-lock
    { addr: 63326, text: 'dashgt hashdot bangdashbang dash hash bangdashbang fw' },
    // central-room
    { addr: 22997, text: 'dotdotdotgt dashdot gtdotdotdot hash bang bangdashdashbang nl fw dotdotdotgt fw hash bangatbang' },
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
