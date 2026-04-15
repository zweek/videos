import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {

    const scene = createRef<Node>()

    const wallSize = createSignal(700)

    const frameBefore = createRef<Circle>()
    const frameDuring1 = createRef<Circle>()
    const frameDuring5 = createRef<Circle>()
    const frameAfter = createRef<Circle>()

    const arrowIn = createRef<Line>()
    const arrowDuring = createRef<Line>()
    const arrowOut = createRef<Line>()

    const wallframes = createRef<Node>()
    const frames = createRef<Node>()

    const wallframePadding = 200

    const red = new Color("#fc7979")
    const green = new Color("#88fc79")
    const blue = new Color("#7986fc")
    const yellow = new Color("#f0fc4e")

    const rects: Rect[] = []

    view.add(
        <Node ref={scene}>
            <Node cache>
                <Rect width={() => wallSize() * 2} height={1000} fill={"red"} offset={[0,1]} y={-80} opacity={0.15}/>
                <Layout layout gap={150} alignItems={"center"} compositeOperation={"source-in"}>
                    {range(10).map(i => (<Rect width={150} height={2000} fill={"white"} rotation={45}/>))}
                </Layout>
            </Node>

            <Line
            points={() => [Vector2.left.scale(wallSize()), Vector2.right.scale(wallSize())]}
            lineWidth={20} lineCap={"round"}
            stroke={"white"}
            y={-80}/>

            <Line ref={arrowOut} endArrow
            points={[[wallframePadding*2,0],[wallframePadding*3,wallframePadding]]}
            lineWidth={20} lineCap={"round"}
            arrowSize={40}
            stroke={green}
            shadowBlur={10} shadowColor={"black"}
            />
            <Line ref={arrowDuring} endArrow
            points={[[-wallframePadding*2,0], [wallframePadding*2,0]]}
            lineWidth={20} lineCap={"round"}
            arrowSize={40}
            stroke={blue}
            shadowBlur={10} shadowColor={"black"}
            />
            <Line ref={arrowIn} endArrow
            points={[[-wallframePadding*3,wallframePadding], [-wallframePadding*2,0]]}
            lineWidth={20} lineCap={"round"}
            arrowSize={40}
            stroke={red}
            shadowBlur={10} shadowColor={"black"}
            />
        </Node>
    );

    yield* waitUntil("each")
    const hlt = 0.2
    yield* all(
        arrowIn().stroke("white", hlt).to(red, hlt),
        arrowIn().lineWidth(30, hlt).to(20, hlt),
    ) 
    yield* all(
        arrowDuring().stroke("white", hlt).to(blue, hlt),
        arrowDuring().lineWidth(30, hlt).to(20, hlt),
    ) 
    yield* all(
        arrowOut().stroke("white", hlt).to(green, hlt),
        arrowOut().lineWidth(30, hlt).to(20, hlt),
    ) 

    yield* waitUntil("in angle")
    arrowIn().position(() => [-arrowDuring().arcLength()/2,0])
    arrowIn().points([arrowIn().parsedPoints()[0].add(arrowIn().position().scale(-1)), [0,0]])
    arrowOut().position(() => [arrowDuring().arcLength()/2,0])
    arrowOut().points([[0,0], arrowOut().parsedPoints()[1].add(arrowOut().position().scale(-1))])
    const inAngleCirc = createRef<Circle>()
    view.add(
        <>
            <Circle ref={inAngleCirc}
                size={arrowIn().arcLength()*2}
                position={arrowIn().position()}
                startAngle={() => 180-45 + arrowIn().rotation()} endAngle={180}
                stroke={"white"} lineWidth={15} lineCap={"round"} lineDash={[20,40]}
                zIndex={-1} opacity={0}
            >
                <Txt
                    fontFamily={"JetBrains Mono"} fontWeight={700}
                    text={() => parseInt(45 - arrowIn().rotation()).toString() + "°"}
                    fill={"white"}
                    x={-350}
                />
            </Circle>
        </>
    )
    yield* all(
        inAngleCirc().opacity(1,0.3),
        arrowIn().rotation(45, 1.5),
    )

    yield* waitUntil("timing")
    yield* all(
        inAngleCirc().opacity(0,0.3),
        arrowDuring().points([[-50,0], [50,0]],1),
        arrowOut().end(0.8,1),
    )

    yield* waitUntil("first frame")
    const anim = createSignal(0)
    view.add(
        <>
            <Line
                points={[[0,30],[0,-30]]}
                x={arrowDuring().parsedPoints()[1].x}
                stroke={"white"} lineCap={"round"}
                lineWidth={() => Math.min(10, anim()*40)}
                end={() => anim()}
            />
            <Line
                points={[[0,30],[0,-30]]}
                x={arrowDuring().parsedPoints()[0].x}
                stroke={"white"} lineCap={"round"}
                lineWidth={() => Math.min(10, anim()*40)}
                end={() => anim()}
            />
        </>
    )
    yield* anim(1,.5)

    yield* waitUntil("wall fric")
    const cdFric = createRef<Code>()
    view.add(
        <Code ref={cdFric}
            fontFamily={"JetBrains Mono"}
            code={"vel -= 4 * frametime * vel"}
            y={-200} opacity={0}
        />
    )
    yield* slideIn(cdFric(), "d", 100, 1)

    yield* waitUntil("input dir")
    const arrowWishdir = createRef<Line>()
    view.add(
        <Line ref={arrowWishdir} endArrow
            points={[[0,0],[200,0]]}
            position={arrowDuring().parsedPoints()[1]}
            lineWidth={20} lineCap={"round"}
            arrowSize={40}
            stroke={Colors.ORANGE}
            shadowBlur={10} shadowColor={"black"}
            end={0} zIndex={-1}
        />
    )
    yield* all(
        anim(0, 0.5),
        slideOut(cdFric(), "up", 100, 1),
        arrowWishdir().end(1,1),
    )

    yield* waitUntil("max")
    yield* arrowOut().end(1,1)

    yield* waitFor(20);
});

