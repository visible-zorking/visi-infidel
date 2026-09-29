import React from 'react';
import { useState, useContext, createContext } from 'react';

import { ZStatePlus, ZObject } from '../visi/zstate';
import { ObjectData, GlobalData } from '../visi/gametypes';
import { ReactCtx, StackCallCtx } from '../visi/context';
import { ArgShowObject, ArgShowProperty } from '../visi/actshowers';
import { VarShowObject, VarShowProperty } from '../visi/globshow';
import { gamedat_ids, gamedat_distances, gamedat_object_treesort } from '../visi/gamedat';

export function contains_label(obj: ObjectData) : string
{
    if (!obj.isroom) {
        // ...or other NPCs
        if (obj.onum == gamedat_ids.ADVENTURER)
            return 'carries';
        else
            return 'contains'
    }
    return '';
}

export function sorter_for_key(key: number, zstate: ZStatePlus) : (roots:ZObject[], map:Map<number, ZObject>) => void
{
    let originobj: number = gamedat_ids.ADVENTURER;

    return function(roots: ZObject[], map: Map<number, ZObject>) {
        let advroom = originobj;

        while (true) {
            let tup = map.get(advroom);
            if (!tup || tup.parent == 0 || tup.parent == gamedat_ids.ROOMS)
                break;
            advroom = tup.parent;
        }
        
        if (!gamedat_distances[advroom])
            advroom = gamedat_ids.STARTROOM;
        let distmap = gamedat_distances[advroom];

        roots.sort((o1, o2) => {
            let sort1 = gamedat_object_treesort.get(o1.onum) ?? 0;
            let sort2 = gamedat_object_treesort.get(o2.onum) ?? 0;
            if (sort1 != sort2)
                return sort1 - sort2;
            if (sort1 == 1 && distmap !== undefined)
                return distmap[o1.onum] - distmap[o2.onum];
            return (o1.onum - o2.onum);
        });
    }
}

export function ObjListSorter({ followKey, setFollowKey } : { followKey:number, setFollowKey:(v:number)=>void })
{
    return (
        <div>
            (Following Adventurer)
        </div>
    );
}

export function global_value_display(tag: string, value: number, glo: GlobalData) : JSX.Element|null
{
    switch (tag) {
        
    case 'PRSO':
        let rctx = useContext(ReactCtx);
        if (rctx.zstate.globals[121] == 153) {  /* PRSA == WALK */
            return (
                <VarShowProperty value={ value } />
            )
        }
        return (
            <VarShowObject value={ value } />
        )

    case 'GRIDLOC':
        return (
            <VarShowGridLoc value={ value } />
        )

    case 'OBJLISTTABLE':
        return (
            <VarShowObjectListTable value={ value } />
        )
    }
    
    return null;
}

export function property_value_display(tag: string, values: number[]) : JSX.Element|null
{
    switch (tag) {
        
    case 'GRIDLOC':
        return (
            <VarShowGridLoc value={ values[0]*0x100+values[1] } />
        );
    }
    
    return null;
}

export function stack_call_arg_display(tag: string, value: number) : JSX.Element|null
{
    switch (tag) {
        
    case 'PERFORMO':
        let ctx = useContext(StackCallCtx);
        if (ctx.args[0] == 153) {      /* action WALK */
            return (
                <ArgShowProperty value={ value } />
            );
        }
        return (
            <ArgShowObject value={ value } />
        )
        
    case 'PERFORMI':
        return (
            <ArgShowObject value={ value } />
        )
    
    case 'GRIDLOC':
        return (
            <VarShowGridLoc value={ value } />
        )
    }

    return null;
}

function VarShowGridLoc({ value }: { value:number })
{
    if (value == 0) {
        return (
            <span>{ value }=<i>?&#xD7;?</i></span>
        );
    }

    if (value >= 32768)
        value -= 65536;
    
    let xpos = (value + 2023) % 50;
    let ypos = Math.floor((value + 2023 - xpos) / 50) - 4;

    xpos *= 2;
    ypos *= 2;

    let xstr;
    let ystr;
    
    if (xpos >= 74) 
        xstr = '32\u00B013\u2019'+(xpos-73)+'\u201D';
    else if (xpos >= 14) 
        xstr = '32\u00B012\u2019'+(xpos-13)+'\u201D';
    else 
        xstr = '32\u00B011\u2019'+(xpos+47)+'\u201D';

    if (ypos >= 106)
        ystr = '24\u00B010\u2019'+(165-ypos)+'\u201D';
    else if (ypos >= 46)
        ystr = '24\u00B011\u2019'+(105-ypos)+'\u201D';
    else
        ystr = '24\u00B012\u2019'+(45-ypos)+'\u201D';
    
    return (
        <span>{ value }=<i>{ ystr }&#xD7;{ xstr }</i></span>
    );
}

function VarShowObjectListTable({ value }: { value:number })
{
    let rctx = useContext(ReactCtx);
    let zstate = rctx.zstate;

    let tbl: number[];

    if (value == zstate.globals[21])  // TRUNK-TBL
        tbl = zstate.specifics.trunk_tbl;
    else if (value == zstate.globals[5])  // CRATE-TBL
        tbl = zstate.specifics.crate_tbl;
    else if (value == zstate.globals[44])  // SLAB-TBL
        tbl = zstate.specifics.slab_tbl;
    else return (
        <span>{ value }=<i>???</i></span>
    );

    let ells: JSX.Element[] = [];

    let index = 0;
    for (let val of tbl) {
        if (val) {
            ells.push(
                <span key={ index }>
                    { index ? ', ' : null }
                    <VarShowObject value={ val } />
                </span>
            );
            index++;
        }
    }

    if (index == 0) {
        return (
            <i>no objects</i>
        );
    }

    return (
        <span>{ ells }</span>
    );
}
