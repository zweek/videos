import {makeScene2D} from '@motion-canvas/2d'
import {Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img} from '@motion-canvas/2d'
import {createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range} from '@motion-canvas/core'
import {all, sequence, chain} from '@motion-canvas/core'
import {easeOutCubic, easeOutElastic, easeInOutCubic} from '@motion-canvas/core'

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'
import {MoveFuncMinimal} from '../presets/scripts'

export default makeScene2D(function* (view) {

    const mask = createRef<Rect>()
    const visGrp = createRef<Node>()
    const player = createRef<Circle>()
    const playerVel = createRef<Line>()
    const box = createRef<Rect>()
    const boxVel = createRef<Line>()
    const maxspeed = createRef<Line>()
    const greater = createRef<Txt>()
    const cd = createRef<Code>()

    view.add(
        <>
            <Node cache>
                <Rect ref={mask} fill={"red"} size={[1920,1080]} offset={[1,0]}/>
                <Code ref={cd} code={MoveFuncMinimal} fontFamily={"JetBrains Mono"}
                    offset={[-1,0]} x={-1920/2 + 50}
                    scale={0.7}
                    selection={lines(11,11)}
                    compositeOperation={"source-in"}
                />
            </Node>

            <Node ref={visGrp} x={1920/3.5} y={200}>
                <Node ref={player} x={-130} opacity={0}>
                    <Line ref={playerVel} endArrow
                        points={[[0,0],[0,-500]]} stroke={c.pVel}
                        lineWidth={30} arrowSize={45} lineCap={"round"}
                    />
                    <Circle size={80} fill={"white"} radius={10}/>
                </Node>
                <Node ref={box} x={-130}>
                    <Line ref={boxVel} endArrow
                        points={[[0,0],[0,-500]]} stroke={c.bVel}
                        lineWidth={30} arrowSize={45} lineCap={"round"}
                        end={0}
                    />
                    <Rect size={80} fill={"white"} radius={10}/>
                </Node>
                <Txt ref={greater} text={">"} y={-150}
                    fill={mocha.Sky}
                    scale={1.5} opacity={0}
                />
                <Line ref={maxspeed} x={-box().x()}
                    points={[[0,0],[0,-300 + (15/2)]]} stroke={c.maxVel}
                    lineWidth={() => dynamicWidth(15, maxspeed())} arrowSize={45} lineCap={"round"}
                    end={0}
                >
                    <Line
                        y={() => maxspeed().points()[1][1] * maxspeed().end()}
                        points={[[-10,0],[10,0]]}
                        lineCap={'round'}
                        lineWidth={() => dynamicWidth(15,maxspeed())}
                        stroke={c.maxVel}
                    />
                    <Line
                        points={[[-10,0],[10,0]]}
                        lineCap={'round'}
                        lineWidth={() => dynamicWidth(15,maxspeed())}
                        stroke={c.maxVel}
                    />
                </Line>
            </Node>
        </>
    )
    mask().filters.blur(30)

    yield* maxspeed().end(1,.8)
    yield* waitUntil("exceeds")
    yield* sequence(
        0.3,
        boxVel().end(1,1),
        slideIn(greater(), "right", 100, 1),
    )

    yield* waitUntil("clipped")
    const boxVelGhost = boxVel().clone().zIndex(-1).opacity(0.3).stroke(c.bVel)
    box().add(boxVelGhost)
    yield* all(
        cd().selection(lines(13,14), 1),
        cd().position(cd().position().add([-170,-100]), 1),
        cd().scale(0.65, 1),
        boxVel().points([[0,0],[0,-300]], 1, easeOutElastic),
    )

    yield* waitUntil("set player")
    yield* all(
        cd().selection(lines(16,17), 1),
        cd().position([-1920/2 + 50, -200], 1),
        box().x(box().x()+200, 1),
        boxVelGhost.opacity(0, 1),
        slideIn(player(), "right", 150, 1, easeInOutCubic),
        sequence(
            0.1,
            slideOut(maxspeed(), "right", 100, 1),
            slideOut(greater(), "right", 100, 1),
        ),
    )

    yield* waitUntil("equal")
    const playerVelGhost = playerVel().clone().zIndex(-1).opacity(0.3)
    player().add(playerVelGhost)
    yield* all(
        playerVel().points([[0,0],[0,-300]], 0.7, easeOutElastic),
        playerVelGhost.opacity(0, 0.5),
    )

    yield* waitFor(10)
})
