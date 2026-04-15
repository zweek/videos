import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';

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
    yield* all(
        arrowIn().stroke("white", 0.3).to(red, 0.3),
        arrowIn().lineWidth(30, 0.3).to(20, 0.3),
    ) 
    yield* all(
        arrowDuring().stroke("white", 0.3).to(blue, 0.3),
        arrowDuring().lineWidth(30, 0.3).to(20, 0.3),
    ) 
    yield* all(
        arrowOut().stroke("white", 0.3).to(green, 0.3),
        arrowOut().lineWidth(30, 0.3).to(20, 0.3),
    ) 

    yield* waitFor(20);
});

