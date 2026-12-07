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

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const fric = createRef<Code>()
    const maxspeed = createRef<Code>()
    const dist = 400
    view.add(
        <>
            <Code ref={fric}
                code={`pev->friction = 0`}
                fontFamily={jbmnf}
                x={-dist}
                opacity={0}
            />
            <Code ref={maxspeed}
                code={`m_maxSpeed = 400`}
                fontFamily={jbmnf}
                x={dist}
                opacity={0}
            />
        </>
    )

    yield* waitUntil("zero")
    yield* slideIn(fric(), "up", 100, 1)
    yield* waitUntil("maxspeed")
    yield* slideIn(maxspeed(), "up", 100, 1)
    yield* waitFor(10)
})
