import {makeScene2D} from '@motion-canvas/2d';
import {Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video} from '@motion-canvas/2d';
import {createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, DEFAULT} from '@motion-canvas/core';
import {all, sequence, chain} from '@motion-canvas/core';

import {easeOutElastic, easeInQuad, easeOutQuad, easeInOutQuad, easeInCubic, easeOutCubic, easeInQuart, easeOutQuart, easeInOutQuart, easeInOutCirc, easeInOutExp, easeInOutSine, linear} from '@motion-canvas/core'

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, c, mocha} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {friction, MoveFunc, MoveFuncAdjusted, MoveFuncMinimal, pevStruct} from '../presets/scripts.tsx'

import vid from '/media/2_edgeCases.mp4'

export default makeScene2D(function* (view) {

    const cd = createRef<Code>()
    const pivot = createRef<Rect>()
    const grp = createRef<Node>()
    const visGrp = createRef<Node>()
    const mask = createRef<Rect>()

    const player = createRef<Node>()
    const box = createRef<Node>()
    const boxVel = createRef<Line>()
    const len = createRef<Line>()
    const maxspeed = createRef<Line>()

    view.add(
        <>
            <Node ref={grp}>
                <Rect ref={pivot}
                    size={() => cd().size().scale(cd().scale().x)}
                    position={() => [
                        pivot().width()*pivot().offset().x/2,
                        pivot().height()*pivot().offset().y/2
                    ]}
                >
                    <Code ref={cd} code={MoveFuncMinimal}
                        language={"cpp"}
                        fontFamily={"JetBrains Mono"}
                        offset={[-1,0]}
                        x={-1920/2 + 80}
                        scale={0.7}
                        shadowColor={"black"} shadowBlur={5}
                    />
                </Rect>
            </Node>

            <Node ref={visGrp} x={1920/3.3} y={200}>

                <Node ref={player} x={-70}>
                    <Line endArrow
                        points={[[0,0],[0,-300]]} stroke={c.pVel}
                        lineWidth={30} arrowSize={45} lineCap={"round"}
                    />
                    <Circle size={80} fill={"white"}/>
                </Node>
                <Node ref={box} x={70}>
                    <Line ref={boxVel} endArrow
                        points={[[0,0],[0,-300]]} stroke={"white"}
                        lineWidth={30} arrowSize={45} lineCap={"round"}
                        x={-140} opacity={0}
                    />
                    <Rect size={80} fill={"white"} radius={10}/>
                </Node>

                <Line ref={len} x={160}
                    points={[[0,0],[0,-300+15/2]]} lineCap={"round"}
                    lineWidth={()=>dynamicWidth(15,len())} stroke={c.bSpeed}
                    end={0}
                >
                    <Line
                        y={() => len().points()[1][1] * len().end()}
                        points={[[-10,0],[10,0]]}
                        lineCap={'round'}
                        lineWidth={() => dynamicWidth(15,len())}
                        stroke={c.bSpeed}
                    />
                    <Line
                        points={[[-10,0],[10,0]]}
                        lineCap={'round'}
                        lineWidth={() => dynamicWidth(15,len())}
                        stroke={c.bSpeed}
                    />
                </Line>
                <Line ref={maxspeed} position={[player().x(),-400]}
                    points={[[0,0],[0,-400]]} lineCap={"round"}
                    lineWidth={()=>dynamicWidth(15,maxspeed())} stroke={c.maxVel}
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
    );

    yield* waitUntil("add")

    const hlPevToucher = createRef<Rect>()
    pivot().add(<Rect ref={hlPevToucher} size={[0,100]} fill={c.pVel} position={[-337,-160]} radius={10} zIndex={-1} opacity={0.5}/>)

    yield* all(
        cd().selection(lines(5,6), 1),
        hlPevToucher().width(380, 1),
    )

    yield* waitUntil("to")

    const hlPev = hlPevToucher().clone().fill("white")
    pivot().add(hlPev)
    
    yield* chain(
        boxVel().opacity(1, 0),
        all(
            boxVel().x(0, 0.5, easeInCubic),
            boxVel().rotation(-5, 0.5),
            boxVel().stroke(c.bVel, 0.5),
            hlPev.x(-698, 0.5),
            hlPev.width(220, 0.5),
            hlPev.fill(c.bVel, 0.5),
        ),
        boxVel().rotation(0, 0.5, easeOutElastic),
    )

    yield* waitUntil("calc speed")

    const hlLen = createRef<Rect>()
    pivot().add(<Rect ref={hlLen} size={[0,52]} fill={c.bSpeed} radius={10} opacity={0.5} position={[-618,-63]} zIndex={-1}/>)

    yield* all(
        cd().selection(lines(5,9), 1),
        len().end(1,1),
        hlLen().width(141, 1),
    )

    yield* waitUntil("compare")

    const hlmax = createRef<Rect>()
    pivot().add(<Rect ref={hlmax} size={[0,52]} fill={c.maxVel} radius={10} opacity={0.5} position={[-238,59]} zIndex={-1}/>)

    yield* all(
        cd().selection(lines(5,11), 1),
        visGrp().y(visGrp().y()+200, 1),
        maxspeed().end(1,1),
        len().position([box().x()-30, maxspeed().y()], 1),
        maxspeed().x(-50, 1),
        hlmax().width(210,1),
    )

    yield* waitUntil("generally defined")
    const fric = createRef<Node>()
    const cfric = createRef<Code>()
    view.add(
        <>
            <Node ref={fric} x={-1920/6} y={-900}>
                <Rect
                    size={() => cfric().size().add([150,0])}
                    scale={() => cfric().scale()}
                    radius={30} lineWidth={10} stroke={'white'}
                />
                <Code ref={cfric} code={friction}
                    fontFamily={"JetBrains Mono"}
                    scale={0.7} selection={lines(8,8)}
                />
            </Node>
        </>
    )
    fric().add(hlmax().clone().position([-220,80]))
    yield* all(
        grp().y(300, 1),
        fric().y(-400, 1),
    )

    yield* waitFor(10)
});
