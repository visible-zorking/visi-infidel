import React from 'react';

import { ExtWebLink } from './about';

export function FeeliesPage()
{
    return (
        <div className="ScrollContent">
            <div className="FeeliesPage">
                <p>
                    You have come to Egypt following the trail of a
                    map and a hieroglyph-inscribed cube. As you begin the
                    game, they are temporarily unavailable, but I trust
                    you&#x2019;ll soon retrieve them.
                </p>
                <h2>The map</h2>
                <p>
                    The map locates your encampment near the Nile. The
                    firepit at the center of camp is at
                    24&#xB0; 11&#x2019; 5&#x201D; N,
                    32&#xB0; 12&#x2019; 37&#x201D; E.
                <p>
                </p>
                    An <code>X</code> labelled with the note
                    &#x201C;Hieroglyphic cube found here&#x201D; is at
                    24&#xB0; 11&#x2019; 3&#x201D; N,
                    32&#xB0; 12&#x2019; 43&#x201D; E.
                </p>
                <FeelieLink url={ 'map.jpeg' } width={ 250 } height={ 206 } text={ 'The map' } />
                <h2>The cube</h2>
                <h2>The journal and letter</h2>
                <p>
                    For a scan of the complete manual, visit the{' '}
                    <ExtWebLink url={ 'https://infodoc.plover.net/manuals/temp/infidel.pdf' } text={ 'InfoDoc Project' } />.
                    For high-resolution scans, visit the{' '}
                    <ExtWebLink url={ 'https://archive.org/details/Infocom_Infidel_Apple/' } text={ 'Internet Archive' } />.
                </p>
            </div>
        </div>
    );
}

function FeelieLink({ url, text, width, height } : { url:string, text:string, width:number, height:number })
{
    return (
        <p className="Feelie">
            <a href={ './pic/'+url } target="_blank">
                <img src={ './pic/thumb/'+url } width={ width } height={ height } />
            </a>
            <br/>
            <a href={ './pic/'+url } target="_blank">{ text }</a>
        </p>
    )
}
