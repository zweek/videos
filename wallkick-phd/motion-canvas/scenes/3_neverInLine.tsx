import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {dynamicWidth, tipOf} from '../utils/math'

export default makeScene2D(function* (view) {

    const wallSize = createSignal(1100)

    const vArrow = createRef<Line>()
    const impArrow = createRef<Line>()
    const diffLine = createRef<Line>()
    const diffCirc = createRef<Circle>()

    view.add(
    <>
        <Node cache>
            <Rect width={() => wallSize()*2} height={1000} fill={"red"} offset={[0,1]} y={-80} opacity={0.15}/>
            <Layout layout gap={150} alignItems={"center"} compositeOperation={"source-in"}>
                {range(10).map(i => (<Rect width={150} height={2000} fill={"white"} rotation={45}/>))}
            </Layout>
        </Node>
        <Line
            points={() => [[-wallSize(),0],[wallSize(),0]]}
            y={-70}
            lineWidth={20} lineCap={"round"}
            stroke={"white"}
        />
        <Line endArrow ref={impArrow}
            points={() => [[0,0],[0,200]]}
            position={() => deepLerp(vArrow().parsedPoints()[0],vArrow().parsedPoints()[1], vArrow().end())}
            rotation={-90}
            lineCap={"round"}
            lineWidth={() => dynamicWidth(20,impArrow())} arrowSize={35}
            stroke={Colors.BLUE}
            end={0}
        />
        <Line endArrow ref={vArrow}
            points={[[-800,0],[800,0]]}
            lineCap={"round"} lineWidth={20} arrowSize={40}
            stroke={Colors.MINT_GREEN}
            end={.1}
        />
        <Line ref={diffLine}
            position={vArrow().parsedPoints()[0]}
            points={() => [[0,0], tipOf(vArrow()).add(tipOf(impArrow(),90))]}
            lineCap={"round"} lineWidth={15}
            stroke={"white"}
            end={0} opacity={() => diffLine().end()*10}
        />
    </>)

    yield* waitUntil("wj impulse")
    yield* all(
        impArrow().end(1,1),
        slideIn(view, "d", 100, 1),
    )

    yield* waitUntil("never in line")
    yield* impArrow().rotation(-30,1.5)

    yield* waitUntil("as increases")
    const vArrowGhost = vArrow().clone()
    const impArrowGhost = impArrow().clone()
        .position(() => deepLerp(vArrowGhost.parsedPoints()[0],vArrowGhost.parsedPoints()[1], vArrowGhost.end()))
    const diffLineGhost = diffLine().clone()
        .points(() => [[0,0], tipOf(vArrowGhost).add(tipOf(impArrowGhost,90))])
    view.add([vArrowGhost, impArrowGhost, diffLineGhost])
    yield* vArrowGhost.end(.9,1.5)

    yield* waitUntil("off angle")
    yield* all(
        diffLine().end(1,1),
        diffLineGhost.end(1,1),
    )

    yield* waitUntil("decrease")
    view.add([
        diffLine().clone().stroke(Colors.RED).zIndex(-1),
        diffLineGhost.clone().stroke(Colors.RED).zIndex(-1),
    ])
    yield* all(
        diffLine().end(0.43, 1),
        diffLineGhost.end(0.91, 1),
    )
    
    yield* waitUntil("e")
    yield* slideOut(view, "up", 200, 1)

    yield* waitFor(20)
});


