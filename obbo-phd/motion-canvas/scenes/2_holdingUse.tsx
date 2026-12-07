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

import {MoveFuncMinimal, Use, Touch} from '../presets/scripts'
import vid from '/media/2_holdingUse.mp4'
const jbm = "JetBrains Mono"

const expr = `
if ( push && (length > MaxSpeed()) )
`

const nextlines = `{
    pev->vel.x = (pev->vel.x * MaxSpeed() / length );
    pev->vel.y = (pev->vel.y * MaxSpeed() / length );
}`

export default makeScene2D(function* (view) {

    const refvid = createRef<Video>()
    const use = createRef<Code>()
    const cd = createRef<Code>()
    const fls = createRef<Txt>()

    view.add(
        <>
            <Video ref={refvid} src={vid}/>
            <Code ref={use}
                code={Use} fontFamily={jbm}
                offset={[-1,0]} opacity={0}
            />
            <Code ref={cd}
                code={expr} fontFamily={jbm}
                scale={1.4} y={350} opacity={0}
            />
            <Txt ref={fls}
                text={"false"} fontFamily={jbm}
                scale={2} fill={mocha.Peach}
                opacity={0}
            />
        </>
    )
    // refvid().play()
    refvid().opacity(0)

    yield* waitUntil("push")
    yield* slideIn(use(), "right", 100, 1)

    yield* waitUntil("this whole")
    yield* all(
        slideOut(use(), "up", 200, 1),
        slideIn(cd(), "up", 100, 1),
    )

    yield* waitUntil("always")
    yield* cd().code.edit(1)`
if ( ${replace('push', '0')} && (length > MaxSpeed()) )
`

    yield* waitUntil("false")
    yield* slideIn(fls(), "down", 100, .6)

    yield* waitUntil("these 2 lines")
    yield* all(
        slideOut(fls(), "up", 100, 1),
        cd().code.append(nextlines, 1),
        cd().scale(1.1, 1),
        cd().y(250, 1),
    )

    yield* waitFor(10)
})
