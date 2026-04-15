import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {

    const player = createRef<Node>()
    const velArrow = createRef<Line>()

    view.add(
        <>
            <Node cache>
                <Rect width={() => 2000} height={1000} fill={"red"} offset={[0,1]} y={-80} opacity={0.15}/>
                <Layout layout gap={150} alignItems={"center"} compositeOperation={"source-in"}>
                    {range(10).map(i => (<Rect width={150} height={2000} fill={"white"} rotation={45}/>))}
                </Layout>
            </Node>
            <Line
                points={() => [[-1000,0],[1000,0]]}
                y={-70}
                lineWidth={20} lineCap={"round"}
                stroke={"white"}
            />
            <Node ref={player} rotation={-45}>
                <Line ref={velArrow} endArrow
                    points={[[0,0],[500,0]]}
                    lineWidth={20}
                    arrowSize={40}
                    stroke={Colors.MINT_GREEN}
                />
                <Line endArrow
                    points={[[0,0],[80,0]]}
                    arrowSize={35}
                    stroke={"white"}
                />
                <Circle
                    size={70}
                    fill={"white"}
                />
            </Node>
        </>
    )

    yield* player().position([-300,300], 0).to([0,0], 3, easeOutCubic)

    yield* waitUntil("redir")
    yield* player().rotation(0, 1)

    yield* waitUntil("lose speed")
    const velArrowGhost = velArrow().clone()
        .opacity(0.5)
        .stroke("white")
        .zIndex(-1)
    player().add(velArrowGhost)

    const spdloss = createSignal(0)
    player().add(
        <Txt
            text={() => "-" + parseInt(spdloss()).toString() + "%"}
            position={() => deepLerp(velArrow().parsedPoints()[0],velArrow().parsedPoints()[1], velArrow().end()).add([30,70])}
            fontFamily={"JetBrains Mono"} fontWeight={800}
            fill={Colors.RED}
            opacity={() => spdloss()}
        />
    )

    yield* all(
        velArrow().end(0.77, 1),
        spdloss(23, 1),
    ) 

    yield* waitUntil("angle")

    const alpha = createRef<Latex>()
    const angleArc = createRef<Circle>()
    const dottedLines = createSignal(0)
    view.add(
        <>
            <Line
                points={[[0,0],[-500,0]]}
                lineWidth={15} lineCap={"round"} lineDash={[20,40]}
                stroke={"white"} opacity={0.5}
                rotation={-45}
                end={() => dottedLines()}
            />
            <Line
                points={[[0,0],[-500,0]]}
                lineWidth={15} lineCap={"round"} lineDash={[20,40]}
                stroke={"white"} opacity={0.5}
                end={() => dottedLines()}
            />
            <Circle ref={angleArc}
                size={400}
                lineWidth={15} lineCap={"round"}
                stroke={"pink"}
                startAngle={135 + 6} endAngle={135 + 6} opacity={0}
            />
            <Latex ref={alpha}
                tex={"\\alpha"}
                fill={"pink"}
                position={[-120,50]}
                opacity={0}
            />
        </>
    )

    yield* sequence(
        0.5,
        dottedLines(1, 1),
        all(
            angleArc().endAngle(180-6, 1),
            angleArc().opacity(1, 0.3),
            slideIn(alpha(), "l", 50, 1),
        )
    )

    yield* waitFor(20)
});


