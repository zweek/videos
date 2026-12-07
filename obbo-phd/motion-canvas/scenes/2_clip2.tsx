import {makeScene2D} from '@motion-canvas/2d'
import {Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img} from '@motion-canvas/2d'
import {createRef, makeRef, createSignal, waitFor, waitUntil, beginSlide, Vector2, Color, range} from '@motion-canvas/core'
import {all, sequence, chain} from '@motion-canvas/core'
import {easeOutCubic, easeOutElastic, easeInOutCubic} from '@motion-canvas/core'

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'
import {MoveFuncMinimal} from '../presets/scripts'

import bg from '/media/bg partial.jpg'

export default makeScene2D(function* (view) {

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
            <Img src={bg}/>
            <Code ref={cd} code={MoveFuncMinimal} fontFamily={"JetBrains Mono"}
                position={[-1920/2 + 50, -100]}
                offset={[-1,0]}
                scale={0.65}
                selection={lines(16,17)}
            />
            <Node ref={visGrp} x={1920/3.5} y={200}>
                <Node ref={player} x={-130}>
                    <Line ref={playerVel} endArrow
                        points={[[0,0],[0,-300]]} stroke={mocha.Mauve}
                        lineWidth={30} arrowSize={45} lineCap={"round"}
                    />
                    <Circle size={80} fill={"white"} radius={10}/>
                </Node>
                <Node ref={box} x={70}>
                    <Line ref={boxVel} endArrow
                        points={[[0,0],[0,-500]]} stroke={Colors.ORANGE}
                        lineWidth={30} arrowSize={45} lineCap={"round"}
                    />
                    <Rect size={80} fill={"white"} radius={10}/>
                </Node>
                <Txt ref={greater} text={">"} y={-150}
                    fill={mocha.Sky}
                    scale={1.5} opacity={0}
                />
                <Line ref={maxspeed} x={-box().x()}
                    points={[[0,0],[0,-300 + (15/2)]]} stroke={Colors.RED}
                    lineWidth={() => dynamicWidth(15, maxspeed())} arrowSize={45} lineCap={"round"}
                    opacity={0}
                />
            </Node>
        </>
    )

    yield* beginSlide("clip")
    yield* all(
        boxVel().points([[0,0],[0,-300]], 1),
        cd().selection(lines(13,14), 1),
    )

    yield* waitFor(10)
})

