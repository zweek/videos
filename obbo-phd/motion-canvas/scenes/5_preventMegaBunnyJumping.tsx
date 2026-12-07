import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
    Gradient,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

const jode = `pev->vel.x += pevToucher->vel.x * factor;
pev->vel.y += pevToucher->vel.y * factor;

pevToucher->vel.x = pev->vel.x;
pevToucher->vel.y = pev->vel.y;`

export default makeScene2D(function* (view) {

    const bg = new Gradient({
        type: 'linear',
        from: [0,180],
        to: [0,-180],
        toRadius: 700,
        stops: [
            {offset: 0, color: '#21222c'},
            {offset: 1, color: '#00040d'},
        ],
    })

    const func = createRef<Code>()
    view.add(
        <>
        <Rect
            fill={bg}
            size={() => func().size().add(60)}
            radius={20}
            stroke={'#ffffff70'}
            lineWidth={12}
            opacity={0.874}
            strokeFirst
        />
        <Code ref={func}
            // code={"void PM_PreventMegaBunnyJumping( void ) {}"}
            // code={jode}
            code={"CPushable::Move()"}
            fontFamily={jbm}
        />
        </>
    )
})

