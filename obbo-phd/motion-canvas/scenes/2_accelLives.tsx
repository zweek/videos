import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbm = 'JetBrains Mono'

import {MoveFuncMinimal} from '../presets/scripts'

const move = `CPushable::Move()`
const accel = `
pev->vel += pevToucher->vel;
pevToucher->vel = pev->vel;
`

const playeruse = `CBasePlayer::PlayerUse()`
const usecall = `
pObject->Use( this, this, USE_SET, 1 );
`

const use = `CPushable::Use()`
const movecall = `
Move( pActivator, 0 );
`

export default makeScene2D(function* (view) {

    view.add(
        <>
            <Code fontFamily={jbm} code={use} scale={2}/>
            <Code fontFamily={jbm} code={movecall} scale={1} offset={[0,-1]}/>
        </>
    )

    // yield* waitFor(10)
})
