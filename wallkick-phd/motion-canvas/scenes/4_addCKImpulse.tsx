import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {

    const wallSize = createSignal(0)
    const ckImpulse = createSignal(0)
    const ckImpulseApplied = createSignal(0)

    const vArrow = createRef<Line>()
    const vnArrow = createRef<Line>()
    const impArrow = createRef<Line>()
    const impLabel = createRef<Txt>()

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
            opacity={() => wallSize()}
        />
        <Line endArrow ref={vArrow}
            points={[[-300,0],[0,0]]}
            lineCap={"round"} lineWidth={20} arrowSize={40}
            stroke={Colors.MINT_GREEN}
            end={0} opacity={0}
        />
        <Line endArrow ref={impArrow}
            points={() => [[0,0],Vector2.up.scale(ckImpulse())]}
            lineCap={"round"} lineDash={[20,50]}
            lineWidth={20} arrowSize={35}
            stroke={"white"}
        >
            <Txt ref={impLabel}
                text={"70u"}
                position={() => [-50, ckImpulse()/2]}
                offset={Vector2.right}
                fontFamily={"JetBrains Mono"}
                fill={"white"}
                opacity={0}
            />
        </Line>
        <Line endArrow ref={vnArrow}
            points={() => [[0,0],[400,100 + ckImpulseApplied()]]}
            lineCap={"round"}
            lineWidth={20} arrowSize={40}
            stroke={Colors.PINK}
            end={0} opacity={0}
        />
    </>)

    yield* all(
        wallSize(600, 1),
        sequence(
            0.3,
            all(
                vArrow().end(1, 1),
                vArrow().opacity(1, .3),
            ),
            all(
                vnArrow().end(1, 1),
                vnArrow().opacity(1, .3),
            ),
        ),
    )

    yield* waitUntil("add")
    yield* ckImpulse(200, 1)

    yield* waitUntil("70")
    yield* slideIn(impLabel(), "d", 50, .7)

    const vnArrowGhost = vnArrow().clone()
        .opacity(0.5)
        .points([[0,0], [400,100]])
    view.add(vnArrowGhost)

    yield* waitUntil("to existing")
    yield* all(
        ckImpulseApplied(200,1),
        impArrow().position(vnArrowGhost.parsedPoints()[1], 1),
        impLabel().x(-impLabel().x(), 1),
        impLabel().offset(Vector2.left, 1),
    )

    yield* waitFor(20)
});

