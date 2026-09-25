import React from 'react';
import { useState, useContext, useEffect, useLayoutEffect, useRef } from 'react';

import { TranslationEntry } from './modgame';
import { get_translation_list } from './modgame';

import { ReactCtx } from '../visi/context';
import { Commentary } from '../visi/widgets';
import { check_commentary } from '../visi/combuild';

import { hieroglyph_table, get_initial_hiero_dict, get_hiero_dict, update_hiero_dict, HieroDictType } from './info';

export function TranslatePage()
{
    const [ translationList, setTranslationList ] = useState(get_translation_list());
    const [ hieroDict, setHieroDict ] = useState(get_hiero_dict());
    const [ editingSymbol, setEditingSymbol ] = useState('');
    
    let noderef = useRefDiv();

    let rctx = useContext(ReactCtx);
    
    useEffect(() => {
        function evhan_list(ev: Event) {
            let list: TranslationEntry[] = (ev as CustomEvent).detail;
            setTranslationList(list);
        };
        window.addEventListener('translation-list-update', evhan_list);
        return () => {
            window.removeEventListener('translation-list-update', evhan_list);
        };
    });

    useLayoutEffect(() => {
        if (noderef.current) {
            let nod = noderef.current;
            let nodparent = noderef.current.parentElement;
            if (nod && nodparent)
                nod.scrollTop = nod.scrollHeight - nodparent.scrollHeight;
        }
    }, [translationList]);
    
    let counter = 0;
    let ells = translationList.map((ent) => {
        let sls = ent.hieros.map((sym) => {
            if (sym == 'nl') {
                return (
                    <br key={ counter++ } />
                );
            }
            else {
                return (
                    <HieroPair key={ counter++ } symbol={ sym } hieroDict={ hieroDict } onClick={ evhan_click_pair } />
                );
            }
        });
        return (
            <div key={ counter++ } className="Translation">
                { sls }
            </div>
        );
    });
    
    function evhan_click_tab(ev: React.MouseEvent<HTMLAnchorElement, MouseEvent>, tab: string) {
        ev.preventDefault();
        rctx.setTab(tab);
    }

    function evhan_click_pair(symbol: string) {
        setEditingSymbol(symbol);
    }

    function evhan_editor_blur() {
        setEditingSymbol('');
    }
    
    function evhan_editor_enter(val: string) {
        setEditingSymbol('');
        if (editingSymbol != '') {
            val = val.trim();
            const init_dict = get_initial_hiero_dict();
            if (val == '' && init_dict[editingSymbol]) {
                val = init_dict[editingSymbol];
            }
            if (hieroDict[editingSymbol] != val) {
                let newdict = update_hiero_dict(editingSymbol, val);
                setHieroDict(newdict);
            }
        }
    }
    
    return (
        <div className="TranslateScrollContentHolder">
            <HieroEditor symbol={ editingSymbol } hieroDict={ hieroDict } onBlur={ evhan_editor_blur } onEnter={ evhan_editor_enter } />
            <div className="ScrollContent" ref={ noderef }>
                <div className="TranslatePage">
                    <p>
                        This tab shows all the hieroglyphic inscriptions that
                        you encounter, along with their translation.
                        But I&#x2019;m not giving anything away! You initially
                        know only the symbols that are translated on the
                        cube rubbing. (See the 
                        {' '}<a className="Internal" href="#" onClick={ (ev)=>evhan_click_tab(ev, 'feelies') }>Feelies</a>{' '}
                        tab.) All other translations must be supplied by you.
                        Click on any symbol and type your best guess at its
                        meaning. Good luck!
                    </p>
                    <hr/>
                    { ells }
                    <p>&nbsp;</p>
                </div>
            </div>
        </div>
    );
}

function HieroSymbol({ symbol }: { symbol:string })
{
    const hiero = hieroglyph_table[symbol];
    if (!hiero) {
        return (
            <span>?{ symbol }?</span>
        );
    }

    let ells: JSX.Element[] = [];

    let counter = 0;
    for (let val of hiero) {
        if (counter != 0) {
            ells.push(
                <br key={ counter++ } />
            );
        }
        ells.push(
            <span key={ counter++ }>{ val }</span>
        );
    }

    return (
        <span>{ ells }</span>
    );
}

function HieroPair({ symbol, hieroDict, onClick }: { symbol:string, hieroDict:HieroDictType, onClick:(sym:string)=>void })
{
    let result = hieroDict[symbol] || '???';

    function evhan_click_pair(ev: React.MouseEvent<HTMLDivElement, MouseEvent>) {
        ev.preventDefault();
        onClick(symbol);
    }
    
    return (
        <div className="HieroPair" onClick={ evhan_click_pair }>
            <div className="Hiero"><HieroSymbol symbol={ symbol } /></div>
            <div className="Def">{ result }</div>
        </div>
    )
}

function HieroEditor({ symbol, hieroDict, onBlur, onEnter }: { symbol:string, hieroDict:HieroDictType, onBlur:()=>void, onEnter:(val:string)=>void })
{
    if (symbol == '') {
        return null;
    }

    let text: string = hieroDict[symbol] || '';
    
    let inputref = useRefInput();

    useLayoutEffect(() => {
        if (inputref.current) {
            let nod = inputref.current;
            nod.value = hieroDict[symbol] || '';
            nod.focus();
            nod.select();
        }
    }, [ symbol ]);
    
    function evhan_keypress(ev: React.KeyboardEvent<HTMLInputElement>) {
        if (inputref.current) {
            if (ev.key == 'Enter') {
                ev.preventDefault();
                onEnter(inputref.current.value);
            }
        }
    }

    return (
        <div className="HieroEditor">
            <div className="HieroDefSymbol"><HieroSymbol symbol={ symbol } /></div>
            <input className="HieroDefInput" placeholder="???" ref={ inputref } onBlur={ onBlur } onKeyPress={ evhan_keypress } defaultValue={ text } />
        </div>
    );
}

type ChangeEv = React.ChangeEvent<HTMLInputElement>;
const useRefInput = () => useRef<HTMLInputElement>(null);
const useRefDiv = () => useRef<HTMLDivElement>(null);

