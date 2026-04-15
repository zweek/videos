import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {

    const wallSize = createSignal(1100)

    const vArrow = createRef<Line>()
    const impArrow = createRef<Line>()
    const diffLine = createRef<Line>()
    const diffCirc = createRef<Circle>()
    const ddv = createRef<Latex>()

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
            lineCap={"round"} lineDash={[20,50]}
            lineWidth={20} arrowSize={35}
            stroke={"white"}
        />
        <Line endArrow ref={vArrow}
            points={[[-800,0],[800,0]]}
            lineCap={"round"} lineWidth={20} arrowSize={40}
            stroke={Colors.MINT_GREEN}
            // end={0} opacity={0}
            end={.1}
        />
        <Line ref={diffLine}
            position={vArrow().parsedPoints()[0]}
            points={() => [[0,0], impArrow().parsedPoints()[1].add(impArrow().position().scale(2))]}
            lineCap={"round"} lineWidth={15}
            stroke={Colors.RED}
            end={0} opacity={() => diffLine().end()*10}
        />
        <Circle ref={diffCirc}
            position={diffLine().position()}
            size={() => diffLine().arcLength() * 2}
            lineCap={"round"} lineWidth={15}
            stroke={Colors.RED}
            startAngle={9} endAngle={9}
        />
        <Latex ref={ddv}
            tex={["\\downarrow", "\\color{yellow}\\Delta{v}"]}
            y={350}
            fill={"white"}
            scale={3}
            opacity={0}
        />
    </>)

    const vArrowGhost = vArrow().clone()
    const impArrowGhost = impArrow().clone()
        .position(() => deepLerp(vArrowGhost.parsedPoints()[0],vArrowGhost.parsedPoints()[1], vArrowGhost.end()))
    const diffLineGhost = diffLine().clone()
        .points(() => [[0,0], impArrowGhost.parsedPoints()[1].add(impArrowGhost.position().scale(-.25))])
    const diffCircGhost = diffCirc().clone()
        .size(() => diffLineGhost.arcLength() * 2)
        .endAngle(55)
        .startAngle(55)
    view.add([vArrowGhost, impArrowGhost, diffLineGhost, diffCircGhost])

    yield* waitUntil("s")
    yield* all(
        vArrow().end(1, 2),
    )

    yield* waitUntil("sideways")
    yield* all(
        impArrow().lineDash([50,1], 0.4).to([20,50], 0.4),
        impArrowGhost.lineDash([50,1], 0.4).to([20,50], 0.4),
    )
    
    yield* waitUntil("smaller")
    yield* all(
        diffLine().end(1, 1),
        diffLineGhost.end(1, 1),
    )
    // yield* all(
    //     diffCirc().startAngle(-2, 1),
    //     diffCircGhost.startAngle(-8, 1),
    // )

    yield* waitUntil("smoler")
    yield* slideIn(ddv(), "up", 100, 1)
    yield* ddv().tex(["\\downarrow", "\\Delta", "\\color{yellow}\\Delta{v}"], 0.7)

    yield* waitFor(20)
});


