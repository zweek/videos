import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

export default makeScene2D(function* (view) {

    const wallSize = createSignal(11000)
    const scroll = createSignal(0)
    const grp = createRef<Node>()

    const vel = createRef<Line>()
    const imp = createRef<Line>()
    const diff = createRef<Line>()
    const diffHL = createRef<Line>()
    const diffCalc = createRef<Line>()

    view.add(
        <Node ref={grp} x={() => -scroll()}>
            <Node cache>
                <Rect width={() => wallSize()*2} height={1000} fill={"red"} offset={[0,1]} y={-80} opacity={0.15}/>
                <Layout layout gap={150} alignItems={"center"} compositeOperation={"source-in"}>
                    {range(100).map(i => (<Rect width={150} height={2000} fill={"white"} rotation={45}/>))}
                </Layout>
            </Node>
            <Line
                points={() => [[-wallSize(),0],[wallSize(),0]]}
                y={-70}
                lineWidth={20} lineCap={"round"}
                stroke={"white"}
            />
            <Line ref={diffCalc}
                points={() => [[-200,0],tipOf(imp()).add(new Vector2(scroll(),0))]}
            />
            <Line ref={diffHL}
                points={() => diffCalc().parsedPoints()}
                stroke={Colors.RED}
                lineWidth={20} arrowSize={40} lineCap={"round"}
                end={0}
            />
            <Line ref={diff}
                points={() => diffCalc().parsedPoints()}
                stroke={"white"}
                lineWidth={20} arrowSize={40} lineCap={"round"}
                end={0}
            />
            <Line endArrow ref={vel}
                points={() => [[-200,0],[scroll(),0]]}
                stroke={Colors.MINT_GREEN}
                lineWidth={20} arrowSize={40} lineCap={"round"}
            />
            <Line endArrow ref={imp}
                x={() => scroll()}
                points={[[0,0],[200,0]]}
                stroke={Colors.BLUE}
                lineWidth={() => dynamicWidth(20,imp())} arrowSize={40} lineCap={"round"}
                end={0}
            />
        </Node>
    )
    
    yield* imp().end(1,1)

    yield* waitUntil("not in line")
    yield* imp().rotation(50,1)

    yield* waitUntil("overall speedgain")
    yield* all(
        diffHL().end(1,1),
        diff().end(() => vel().arcLength() / diffCalc().arcLength(),1),
    )
    yield* scroll(4000,2.5)

    yield* waitUntil("drawing")

    const graph = createRef<Line>()
    const graphDot = createRef<Circle>()
    const dotLabel = createRef<Txt>()
    const grpGraph = createRef<Node>()
    const dotPos = createSignal(25)
    const speedgainLabel = createSignal(218)
    view.add(
        <Node ref={grpGraph}>
            <Line ref={graph}
                points={range(50).map(i => () => [
                    (i - 50/2) * 1300 / 50,
                    -(Math.sqrt(Math.pow(i*20+75,2) + Math.pow(205,2)) - i*20)*3.5 + 700
                ])}
                stroke={Colors.MINT_GREEN}
                lineCap={"round"}
                radius={100}
                end={0} lineWidth={() => dynamicWidth(15,graph())}
            />
            <Circle ref={graphDot}
                size={30}
                fill={"white"}
                position={() => deepLerp(
                    graph().parsedPoints()[Math.floor(dotPos())],
                    graph().parsedPoints()[Math.ceil(dotPos())],
                    dotPos() - Math.floor(dotPos())
                )}
                scale={0}
            >
                <Txt ref={dotLabel}
                    fontFamily={"JetBrains Mono"}
                    fill={"white"}
                    position={[70,-50]}
                    text={() => parseInt(speedgainLabel()).toString()}
                    opacity={0}
                />
            </Circle>
        </Node>
    )

    yield* all(
        grp().y(-400, 1),
        grp().opacity(0.5, 1),
    )
    yield* waitUntil("looks like this")
    yield* graph().end(1,1)

    yield* waitUntil("at zero")
    yield* all(
        graphDot().scale(1,1),
        dotPos(0,1),
    )

    yield* waitUntil("218")
    yield* slideIn(dotLabel(), "l", 100, 1)

    yield* waitUntil("340")
    yield* all(
        dotPos(15, 2),
        speedgainLabel(123, 2),
    )

    yield* waitUntil("approaches")
    yield* all(
        dotPos(49, 2),
        speedgainLabel(76, 2),
    )

    yield* waitUntil("to inf")
    const toInf = createRef<Latex>()
    grpGraph().add(
        <Latex ref={toInf}
            tex={"\\rightarrow \\infty"}
            fill={"white"}
            scale={1.4}
            position={[550,50]}
            opacity={0}
        />
    )
    yield* slideIn(toInf(), "r", 100, 1)

    yield* waitUntil("we can")
    yield* all(
        slideOut(grpGraph(), "down", 500, 1),
        grp().y(0, 1),
        grp().opacity(1, 1),
        scroll(200, 1),
    )

    yield* waitUntil("components")
    imp().points([deepLerp(new Vector2(0,0), tipOf(imp()), 0.5),tipOf(imp())])
    imp().rotation(0)
    diffCalc().points(() => [[-200,0],imp().parsedPoints()[1].add(new Vector2(scroll(),0))])
    const impForward = createRef<Line>()
    imp().add(
        <Line endArrow ref={impForward}
            points={[[0,0], deepLerp(new Vector2(0,0), imp().parsedPoints()[1], 0.5)]}
            lineWidth={20} stroke={Colors.BLUE} lineCap={"round"}
            arrowSize={0}
        />
    )
    yield* all(
        impForward().points([[0,0],[imp().parsedPoints()[1].x,0]], 1),
        impForward().arrowSize(40, 1),
        impForward().stroke(Colors.MAUVE, 1),
        imp().points([[imp().parsedPoints()[1].x,0],imp().parsedPoints()[1]], 1),
    )

    yield* waitUntil("forward")
    yield* scroll(10000, 7)

    yield* waitFor(20)
});


