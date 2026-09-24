import React from 'react';
import { useState, useEffect, useLayoutEffect, useRef } from 'react';

import { TranslationEntry } from './modgame';
import { get_translation_list } from './modgame';
import { Commentary } from '../visi/widgets';
import { check_commentary } from '../visi/combuild';

import { hieroglyph_table, get_hiero_dict, HieroDictType } from './info';

export function TranslatePage()
{
    const [ translationList, setTranslationList ] = useState(get_translation_list());
    const [ hieroDict, setHieroDict ] = useState(get_hiero_dict());
    
    let noderef = useRefDiv();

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
                    <HieroPair key={ counter++ } symbol={ sym } hieroDict={ hieroDict } />
                );
            }
        });
        return (
            <div key={ counter++ } className="Translation">
                { sls }
            </div>
        );
    });
    
    return (
        <div className="ScrollContent" ref={ noderef }>
            <div className="TranslatePage">
                <p>
                    EXPLANATION
                </p>
                <hr/>
                { ells }
                <p>&nbsp;</p>
            </div>
        </div>
    );
}

function HieroPair({ symbol, hieroDict }: { symbol:string, hieroDict:HieroDictType })
{
    const hiero = hieroglyph_table[symbol];
    if (!hiero) {
        return (
            <div className="HieroPair">???: { symbol }</div>
        );
    }

    let result = hieroDict[symbol] || '???';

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
        <div className="HieroPair">
            <div className="Hiero">{ ells }</div>
            <div className="Def">{ result }</div>
        </div>
    )
}

const useRefDiv = () => useRef<HTMLDivElement>(null);

