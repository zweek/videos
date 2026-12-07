import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine, linear, easeInOutExp, easeInOutQuart, easeInOutQuint,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {preventBhop} from '../presets/scripts'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const cd = createRef<Code>()
    view.add(
        <>
            <Code ref={cd}
                code={preventBhop}
                fontFamily={jbm}
                scale={0.6}
            />
        </>
    )
    cd().x(cd().x())

    yield* waitUntil("defined")
    yield* all(
        cd().offset([-0.4,-0.9], 1),
        cd().scale(1.1, 1),
        cd().selection(lines(1), 1),
        cd().y(0, 1),
    )

    yield* waitUntil("walking speed")
    yield* all(
        cd().offset([0,-0.1], 1),
        cd().scale(0.85, 1),
        cd().selection(lines(12), 1),
    )

    yield* waitUntil("any faster")
    yield* all(
        cd().offset([-0.4,0.5], 1),
        cd().scale(1.1, 1),
        cd().selection(lines(20,21), 1),
    )

    yield* waitUntil("scaled down")
    yield* all(
        cd().offset([-0.2,0.67], 1),
        cd().selection(lines(23), 1),
    )

    yield* waitUntil("which then")
    yield* all(
        cd().offset([-0.0,0.8], 1),
        cd().scale(1, 1),
        cd().selection(lines(25), 1),
    )


    yield* waitFor(10)
})
