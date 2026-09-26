import React from 'react';
import { useContext } from 'react';

import { ReactCtx } from '../visi/context';
import { ExtWebLink } from './about';

export function FeeliesPage()
{
    let rctx = useContext(ReactCtx);
    
    function evhan_click_tab(ev: React.MouseEvent<HTMLAnchorElement, MouseEvent>, tab: string) {
        ev.preventDefault();
        rctx.setTab(tab);
    }
    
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
                    24&#xB0; 11&#x2019; 5&#x201D; N by
                    32&#xB0; 12&#x2019; 37&#x201D; E.
                </p>
                <p>
                    An <code>X</code> labelled
                    &#x201C;Hieroglyphic cube found here&#x201D; is at
                    24&#xB0; 11&#x2019; 3&#x201D; N by
                    32&#xB0; 12&#x2019; 43&#x201D; E.
                </p>
                <FeelieLink url={ 'map.jpeg' } width={ 250 } height={ 206 } text={ 'The map' } />
                <h2>The cube</h2>
                <p>
                    Infocom did not go so far as to include a four-inch
                    stone cube in the package. Instead, there was a rubbing
                    with translation notes.
                </p>
                <p>
                    This was long before Unicode, so the game creates
                    &#x201C;hieroglyphics&#x201D; from ASCII characters.
                    The cube has this inscription:
                </p>
                <p className="Hiero">#  !@!  ::  (())  !@!  //\\
                </p>
                <p>
                    You are provided with some translations to start you off:
                </p>
                <table className="TranslationTable"><tbody>
                    <tr>
                        <td className="Hiero">#</td>
                        <td className="Def">the</td>
                    </tr>
                    <tr>
                        <td className="Hiero">#.</td>
                        <td className="Def">this</td>
                    </tr>
                    <tr>
                        <td className="Hiero">::</td>
                        <td className="Def">and</td>
                    </tr>
                    <tr>
                        <td className="Hiero">(())</td>
                        <td className="Def">all</td>
                    </tr>
                    <tr>
                        <td className="Hiero">!@!</td>
                        <td className="Def">queen</td>
                    </tr>
                    <tr>
                        <td className="Hiero">-</td>
                        <td className="Def">sits / lies / rests</td>
                    </tr>
                    <tr>
                        <td className="Hiero">/</td>
                        <td className="Def">to / toward</td>
                    </tr>
                    <tr>
                        <td className="Hiero">-&gt;</td>
                        <td className="Def">through</td>
                    </tr>
                    <tr>
                        <td className="Hiero">!-!<br/>! !</td>
                        <td className="Def">entrance / door</td>
                    </tr>
                    <tr>
                        <td className="Hiero">//\\</td>
                        <td className="Def">treasures</td>
                    </tr>
                </tbody></table>
                <p>
                    When you encounter hieroglyphics in the game, the
                    {' '}<a className="Internal" href="#" onClick={ (ev)=>evhan_click_tab(ev, 'hiero') }>Hieroglyphs</a>{' '}
                    tab will show them with these initial symbols translated.
                    New symbols will show as &#x201C;???&#x201D;; you can
                    enter your own translations as you figure them out.
                </p>
                <p>
                    The original rubbing looked like this:
                </p>
                <FeelieLink url={ 'cube.jpeg' } width={ 250 } height={ 194 } text={ 'The cube rubbing' } />
                <h2>The journal and letter</h2>
                <p>
                    You also began with your personal diary, as well
                    as a letter you were writing to one Rose
                    Ellingsworth.
                </p>
                <p>
                    To summarize, you are a cad and a scoundrel who
                    has gone behind the back of your boss (Craige) to
                    steal his client (Rose Ellingsworth). Decades ago,
                    Rose&#x2019;s father discovered hints of a
                    &#x201C;lost pyramid.&#x201D; You figure on finding
                    the pyramid itself, along with fame and fortune.
                    Unfortunately the GPS navigation box you need
                    is late arriving, and the local workers you hired
                    are unhappy with you. Because you&#x2019;re a cad.
                </p>
                <p>
                    To read these documents in full, visit the{' '}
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
