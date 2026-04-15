import {Gradient, Circle, Layout, Grid, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeInOutCubic, easeOutQuart, easeInOutQuart, easeInOutQuint, linear, easeInOutSine} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, tipOf, dynamicWidth} from '../utils/math'

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

export default makeScene2D(function* (view) {

    const rectDimensions = [1920/2 - 200, 1080 - 200]
    const boxOffset = 1920/4 - 25
    const leftRectSize = createSignal([0,0])
    const rightRectSize = createSignal([0,0])
    const wallsize = createSignal(2000)

    const boxRight = createRef<Node>()
    const wall = createRef<Node>()
    const player = createRef<Node>()
    const cPlayer = createRef<Circle>()
    const aWnorm = createRef<Line>()
    const aVel = createRef<Line>()
    const lWnorm = createRef<Txt>()

    view.add(
        <>
            <Node ref={boxRight}>
                <Node rotation={-90}>
                    <Node ref={wall}>
                        <Node cache>
                            <Rect width={() => wallsize()} height={1000} fill={"red"} offset={[0,1]} opacity={0.15}/>
                            <Layout layout gap={150} alignItems={"center"} compositeOperation={"source-in"}>
                                {range(10).map(i => (<Rect width={150} height={3000} fill={"white"} rotation={45}/>))}
                            </Layout>
                        </Node>
                        <Line
                            points={() => [[-wallsize()/2,0],[wallsize()/2,0]]}
                            lineWidth={15} lineCap={"round"}
                            stroke={"white"}
                        />
                    </Node>
                    <Node ref={player} y={60}>
                        <Line ref={aVel} endArrow
                            points={[[0,0], [300,0]]}
                            rotation={-35}
                            zIndex={-1}
                            lineWidth={15} arrowSize={30}
                            stroke={Colors.MINT_GREEN}
                        >
                        </Line>
                        <Line ref={aWnorm} endArrow
                            points={[[0,0],[0,200]]}
                            position={[
                                aVel().arcLength() * Math.cos(radians(aVel().rotation())),
                                aVel().arcLength() * Math.sin(radians(aVel().rotation()))
                            ]}
                            lineWidth={15} arrowSize={30} lineCap={"round"}
                            stroke={Colors.BLUE}
                            end={0} opacity={0}
                        />
                        <Circle ref={cPlayer} size={40} fill={"white"}/>
                    </Node>
                </Node>
            </Node>
        </>
    )

    const gPlayerWall = createRef<Node>()
    view.add(<Node ref={gPlayerWall}/>)

    player()
        .reparent(gPlayerWall())

    wall()
        .reparent(gPlayerWall())
        .zIndex(-1)

    aWnorm().position([0,0])
    cPlayer().scale(0)
    aWnorm().end(0)
    aVel()
        .end(0)
        .rotation(-30)
        .shadowColor("black").shadowBlur(30)
    wallsize(0)

    yield* all(
        cPlayer().scale(1, 1, easeOutCubic),
        aVel().end(1, 1),
        aWnorm().end(1, 1),
        wallsize(1200, 1),
    )

    const aImp = createRef<Line>()
    player().add(
        <Line ref={aImp} endArrow
            points={[
                [0,0],
                Vector2.up.scale(-Math.sin(aVel().rotation() / 180 * Math.PI) * aVel().arcLength())
            ]}
            // position={tipOf(aVel())}
            lineWidth={() => dynamicWidth(15,aImp())} arrowSize={30} lineCap={"round"}
            stroke={Colors.BLUE}
            shadowColor={"black"} shadowBlur={30}
            zIndex={-2} end={0}
        />
    )

    yield* waitUntil("adds vector")
    yield* aImp().end(0.6,1)

    yield* waitUntil("scaled")
    yield* all(
        aImp().end(1,1),
        aImp().position(tipOf(aVel()),1),
    )

    yield* waitUntil("new vel")
    aVel().points([[0,0],tipOf(aVel())]).rotation(0)
    yield* all(
        aVel().points([[0,0],[aVel().parsedPoints()[1].x,0]], 1),
        aImp().start(1,1),
    )
    const par = createRef<Line>()
    player().add(
        <Line ref={par}
            points={[[-wallsize()/2,0],[wallsize()/2,0]]}
            lineWidth={10} lineCap={"round"}
            stroke={"white"}
            end={0}
        />
    )
    yield* sequence(
        0.4,
        par().end(1,0.5),
        par().start(1,0.5),
    )

    yield* waitFor(20)
});
