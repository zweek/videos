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
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {TxtBox} from '../components/TxtBox'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const cdAdd = createRef<Code>()
    const cdSet = createRef<Code>()
    const cdSpeedcap = createRef<Code>()
    const cdSpeedcapDef = createRef<Code>()
    const cdboxSpeedcapDef = createRef<TxtBox>()
    view.add(
        <>
            <Code ref={cdAdd}
                code={`pev->velocity += pevToucher->velocity`}
                fontFamily={jbmnf}
                y={-100}
                opacity={0}
            />
            <Code ref={cdSet}
                code={`pevToucher->velocity = pev->velocity`}
                fontFamily={jbmnf}
                y={100}
                opacity={0}
            />
            <Code ref={cdSpeedcap}
                code={`MaxSpeed()`}
                fontFamily={jbmnf}
                opacity={0}
            />
            <TxtBox ref={cdboxSpeedcapDef}
                size={() => cdSpeedcapDef().size().add(70)}
                y={-100}
                opacity={0}
            >
                <Code ref={cdSpeedcapDef}
                    code={'m_maxSpeed = 400 - pev->friction;'}
                    fontFamily={jbmnf}
                />
            </TxtBox>
        </>
    )

    // perhaps here put a rotating (wireframe) 3d render of a halflife box

    yield* waitUntil("adding")
    yield* slideIn(cdAdd(), 'd', 100, 1)

    yield* waitUntil("then updating")
    yield* slideIn(cdSet(), 'd', 100, 1)

    yield* waitUntil("only thing")
    yield* all(
        cdAdd().offset([-1,0], 1),
        cdSet().offset([-1,0], 1),
        cdAdd().position([-1920/2+100, 1080/2-200], 1),
        cdSet().position([-1920/2+100, 1080/2-100], 1),
    )

    yield* waitUntil("speedcap")
    yield* slideIn(cdSpeedcap(), 'd', 100, 1)

    yield* waitUntil("could be anything")
    yield* sequence(
        0.2,
        cdSpeedcap().y(150, 1),
        slideIn(cdboxSpeedcapDef(), 'd', 200, 1),
    )

    yield* waitFor(10)
})
