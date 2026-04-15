import {Gradient, Img, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, clamp, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import bg from '../img/angledWall.png'

export default makeScene2D(function* (view) {

    const wallSize = createSignal(0) // 270
    const wallRot = 113
    const wallOffset = createSignal(-20)

    const player = createRef<Circle>()
    const vIn = createRef<Line>()

    // <Img src={bg}/>
    view.add(
        <>
            <Node rotation={wallRot}>
                <Node cache>
                    <Rect width={() => wallSize()*2} height={1500} fill={"red"} offset={[0,1]} opacity={0.15} y={() => wallOffset()}/>
                        <Layout layout gap={150} alignItems={"center"} compositeOperation={"source-in"}>
                            {range(10).map(i => (<Rect width={150} height={4000} fill={"white"} rotation={45}/>))}
                        </Layout>
                </Node>
                <Line
                    points={() => [[-wallSize(),0],[wallSize(),0]]}
                    lineWidth={() => clamp(0, 20, wallSize())} lineCap={"round"}
                    stroke={"white"}
                    y={() => wallOffset()}
                />
            </Node>
            <Circle ref={player} size={50} fill={"white"} position={[5, -100]} scale={0}>
            </Circle>
            <Line ref={vIn} startArrow
                points={[[0,0],[0,-500]]}
                stroke={"#e9887d"}
                lineWidth={11}
                position={[9.5,-177]}
                lineCap={"round"}
                arrowSize={0}
                start={0.05}
            />
        </>
    )

    let timing = 0.5
    yield* all(
        wallSize(270, timing),
        player().scale(1,timing),
    )
    timing = 0.7
    yield* all(
        player().position([0,0],timing),
        wallOffset(-50,timing),
        vIn().start(0,timing),
        vIn().end(0.4,timing),
        vIn().arrowSize(20,timing),
        vIn().position(() => player().position().add(Vector2.down.scale(40)),timing),
    )

    yield* waitUntil("add wnorm")
    const vWnorm = createRef<Line>()
    view.add(
        <Line endArrow ref={vWnorm}
            points={[[0,0],Vector2.up.scale(100)]}
            lineWidth={() => dynamicWidth(11,vWnorm())} arrowSize={20}
            stroke={Colors.BLUE} lineCap={"round"}
            rotation={wallRot}
            zIndex={-1}
            end={0}
        />
    )
    yield* vWnorm().end(1,1)
    yield* vWnorm().end(0.8,0.5)

    yield* waitUntil("yada")
    vIn().position(deepLerp(vIn().parsedPoints()[0].add(vIn().position()),vIn().parsedPoints()[1].add(vIn().position()),vIn().end()))
    vIn().points([ [0,0], Vector2.up.scale(vIn().arcLength()) ])
    vIn().start(0).end(1).startArrow(false).endArrow(true)
    timing = 0.1
    let timing2 = 0.2
    yield* sequence(
        timing,
        vIn().position(player().position(), timing2),
        vWnorm().position(player().position().add(vIn().parsedPoints()[1]), timing2),
        vIn().points([[0,0], [-74,167]], timing2),
        vWnorm().start(0.8, timing2),
    )

    yield* waitUntil("convert")
    const lvx = createRef<Latex>()
    const lvy = createRef<Latex>()
    const lvz = createRef<Latex>()
    view.add(
        <>
            <Latex ref={lvz}
                tex={"v_{\\color{#64a3f7}z}"}
                fill={"white"}
                scale={2}
                x={-700}
                opacity={0}
            />
            <Latex ref={lvx}
                tex={"v_{\\color{#ff6c6c}x}"}
                fill={"white"}
                scale={2}
                position={[-400,-100]}
                opacity={0}
            />
            <Latex ref={lvy}
                tex={"v_{\\color{#5ff359}y}"}
                fill={"white"}
                scale={2}
                position={[-400,100]}
                opacity={0}
            />
        </>
    )
    yield* slideIn(lvz(), "r", 100, 1)

    yield* waitUntil("into horiz")
    yield* sequence(
        0.3,
        slideIn(lvx(), "r", 100, .5),
        slideIn(lvy(), "r", 100, .5),
    )

    yield* waitFor(20)
});


