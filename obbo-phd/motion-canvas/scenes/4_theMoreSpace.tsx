import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic,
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
import {slideIn, slideOut, draw} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {Bracket} from '../components/Bracket.tsx'

const jbm = 'JetBrains Mono'
const jbmnf = 'JetBrainsMono Nerd Font'

export default makeScene2D(function* (view) {

    const grp = createRef<Node>()

    const player = createRef<Node>()
    const playerCirc = createRef<Circle>()
    const playerReach = createRef<Circle>()
    const playerReachHL = createRef<Circle>()
    const playerReachLine = createRef<Line>()

    const pushable = createRef<Node>()
    const pushableBox = createRef<Rect>()
    const lBoxVel = createRef<Txt>()
    const accelHl = createRef<Line>()

    const brack = createRef<Bracket>()

    const accelDistance = createSignal(0)
    const maxspDistance = createSignal(0)

    const reachSize = 500
    const reachSizeT = createSignal(0) // 0-1

    const margin = 20
    view.add(
        <Node ref={grp} scale={1.3}>
            <Node ref={pushable}>
                <Line ref={accelHl}
                    points={[[0,0], () => [accelDistance(),0]]}
                    stroke={c.bVel}
                    lineWidth={() => dynamicWidth(13, accelHl())}
                    lineCap={'round'}
                />
                <Line
                    points={() => [[accelDistance(),0], [accelDistance() + maxspDistance(),0]]}
                    stroke={c.maxVel}
                    lineWidth={13}
                    lineCap={'round'}
                />
                <Line
                    points={() => [[Math.min(accelDistance(), reachSize* reachSizeT()),0], [reachSize * reachSizeT()/2,0]]}
                    stroke={c.pReach}
                    lineWidth={13}
                    lineCap={'round'}
                />
                <Circle
                    x={() => accelDistance()}
                    size={20}
                    fill={'white'}
                    opacity={() => maxspDistance()}
                    shadowColor={'black'}
                    shadowBlur={15}
                />
                <Rect ref={pushableBox}
                    fill={'white'}
                    size={100}
                    radius={8}
                    x={() => accelDistance() + maxspDistance()}
                    shadowColor={'black'}
                    shadowBlur={30}
                >
                </Rect>
            </Node>
            <Node ref={player}>
                <Circle ref={playerReach}
                    size={() => reachSize * reachSizeT()}
                    lineWidth={() => dynamicWidth(15, playerReach())}
                    stroke={c.pReach}
                    lineDash={() => [30, playerReach().arcLength()/16-30]}
                    lineCap={'round'}
                    shadowColor={'black'}
                    shadowBlur={30}
                    rotation={10}
                />
            </Node>
        </Node>
    )

    yield* sequence(
        0.2,
        accelDistance(150, 1),
        maxspDistance(200, 1),
    )

    yield* waitUntil("fewer frames")
    yield* reachSizeT(1.3, 1)
    yield* accelDistance(300, 3)

    yield* waitFor(30)
})
