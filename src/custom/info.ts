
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
    'bangatbang':         [ '!@!' ],
    'bangdashbang':       [ '!-!', '! !' ],
    'colcol':             [ '::' ],
    'dash':               [ '-' ],
    'dashgt':             [ '->' ],
    'fw':                 [ '/' ],
    'fwfwbkbk':           [ '//\\\\' ],
    'hash':               [ '#' ],
    'hashdot':            [ '#.' ],
    'openopencloseclose': [ '(())' ],
};

export const translation_addrs: { [key:number]: string } = {
    // cube
    66328: 'hash bangatbang colcol openopencloseclose bangatbang fwfwbkbk',
    // rock-lock
    63326: 'dashgt hashdot bangdashbang dash hash bangdashbang fw',
};
