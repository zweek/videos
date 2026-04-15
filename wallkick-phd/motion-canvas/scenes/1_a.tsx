import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';

import {catppuccin} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {

    const scene = createRef<Node>()

    const wallSize = createSignal(0)

    const frameBefore = createRef<Circle>()
    const frameDuring1 = createRef<Circle>()
    const frameDuring2 = createRef<Circle>()
    const frameDuring3 = createRef<Circle>()
    const frameDuring4 = createRef<Circle>()
    const frameDuring5 = createRef<Circle>()
    const frameAfter = createRef<Circle>()

    const wallframes = createRef<Node>()
    const frames = createRef<Node>()
    const tex = createRef<Node>()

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
            <Node ref={wallframes}>
                <Line
                points={() => [Vector2.left.scale(wallSize()), Vector2.right.scale(wallSize())]}
                lineWidth={20}
                stroke={"white"}
                lineCap={"round"}
                y={-80}/>

                <Circle ref={frameDuring1} size={80} stroke={blue} lineWidth={15} x={-wallframePadding*2} opacity={0}/>
                <Circle ref={frameDuring2} size={80} stroke={blue} lineWidth={15} x={-wallframePadding} opacity={0}/>
                <Circle ref={frameDuring3} size={80} stroke={blue} lineWidth={15} opacity={0}/>
                <Circle ref={frameDuring4} size={80} stroke={blue} lineWidth={15} x={wallframePadding} opacity={0}/>
                <Circle ref={frameDuring5} size={80} stroke={blue} lineWidth={15} x={wallframePadding*2} opacity={0}/>
            </Node>

            <Node ref={frames}>
                <Circle ref={frameBefore} size={80} stroke={red} lineWidth={15} x={-wallframePadding*2.75} y={wallframePadding*0.75} opacity={0}/>
                <Circle ref={frameAfter} size={80} stroke={green} lineWidth={15} x={wallframePadding*2.75} y={wallframePadding*0.75} opacity={0}/>
            </Node>
        </Node>
    );

    yield* wallSize(600, 1)

    yield* waitUntil("before")
    view.add()
    yield* slideIn(frameBefore(), "ur", 100, 1)

    yield* waitUntil("during")
    yield* sequence(0.2, 
        slideIn(frameDuring1(), "ur", 100, 1),
        slideIn(frameDuring2(), "r", 100, 1),
        slideIn(frameDuring3(), "r", 100, 1),
        slideIn(frameDuring4(), "r", 100, 1),
        slideIn(frameDuring5(), "r", 100, 1),
    )

    yield* waitUntil("after")
    yield* slideIn(frameAfter(), "dr", 100, 1)

    const deltaV = createRef<Latex>()
    const v0 = createRef<Latex>()
    const vn = createRef<Latex>()
    const opop = createSignal(0)

    scene().add(
        <Node ref={tex}>
            <Latex ref={v0} tex={"\\color{#fc7979} \\vec {v_0}"} fill={"white"} scale={1.5} x={frameBefore().x()} y={frameBefore().y() + 100} opacity={0}/>
            <Latex ref={vn} tex={"\\color{#88fc79} \\vec {v_n}"} fill={"white"} scale={1.5} x={frameAfter().x()} y={frameAfter().y() + 100} opacity={0}/>
            <Latex ref={deltaV} tex={"\\Delta v"} fill={yellow} scale={2} y={400} opacity={0}/>

            <Latex tex={"="} fill={"white"} scale={1.5} position={[-100, 400]} opacity={() => opop()}/>
            <Latex tex={"-"} fill={"white"} scale={1.5} position={[113, 400]} opacity={() => opop()}/>
        </Node>
    )

    yield* waitUntil("get speedgain")
    yield* sequence(0.5,
        scene().y(-150, 1),
        slideIn(deltaV(), "u", 100, 1),
    )

    yield* waitUntil("pre")
    yield* slideIn(v0(), "d", 50, 0.5)
    yield* waitUntil("post")
    yield* slideIn(vn(), "d", 50, 0.5)

    yield* waitUntil("lengths")
    yield* all(
        v0().tex(["\\color{#fff}|", "\\color{#fc7979} \\vec {v_0}", "\\color{#fff}|"], 0.5),
        vn().tex(["\\color{#fff}|", "\\color{#88fc79} \\vec {v_n}", "\\color{#fff}|"], 0.5),
    )

    yield* waitUntil("difference")
    yield* sequence(0.5,
        all(
            wallframes().opacity(0.5, 1),
            v0().position([220,400], 1),
            vn().position([0,400], 1),
            deltaV().position([-220,400], 1),
            deltaV().scale(1.5, 1),
        ),
        opop(1, 1),
    )

    yield* waitUntil("inspeed")
    const inspeed = createRef<Latex>()
    tex().add(
        <Latex ref={inspeed} tex={["\\color{#fff}|", "\\color{#fc7979} \\vec {v_0}", "\\color{#fff}|"]} scale={1.5} fill={red} position={v0().position()}/>
    )
    yield* all(
        inspeed().tex(["v_0\\color{#fff}=", "\\color{#fff}|", "\\color{#fc7979} \\vec {v_0}", "\\color{#fff}|"], 1),
        inspeed().position([deltaV().x() + 150, deltaV().y() + 150], 1),
    )

    const wallframeLabels = createRef<Node>()

    wallframes().add(
        <Node ref={wallframeLabels}>
            <Txt text={"1"} fontFamily={"JetBrains Mono"} fontWeight={800} fill={blue} x={frameDuring1().x()} y={-150} opacity={0}/>
            <Txt text={"2"} fontFamily={"JetBrains Mono"} fontWeight={800} fill={blue} x={frameDuring2().x()} y={-150} opacity={0}/>
            <Txt text={"3"} fontFamily={"JetBrains Mono"} fontWeight={800} fill={blue} x={frameDuring3().x()} y={-150} opacity={0}/>
            <Txt text={"4"} fontFamily={"JetBrains Mono"} fontWeight={800} fill={blue} x={frameDuring4().x()} y={-150} opacity={0}/>
            <Txt text={"5"} fontFamily={"JetBrains Mono"} fontWeight={800} fill={blue} x={frameDuring5().x()} y={-150} opacity={0}/>
            <Latex tex={"t"} fill={blue} position={[frameDuring1().x()-150, frameDuring1().y()-150]} scale={1.5} opacity={0}/>
        </Node>
    )

    yield* waitUntil("timing")
    yield* all(
        wallframes().opacity(1, 1),
        frames().opacity(0.5, 1),
        tex().opacity(0.5, 1),
        scene().y(0, 1),
        slideIn(wallframeLabels().children()[5], "d", 100, 1),
    )

    yield* waitUntil("count up")
    yield* sequence(0.2,
        slideIn(wallframeLabels().children()[0], "u", 100, 0.5),
        slideIn(wallframeLabels().children()[1], "u", 100, 0.5),
        slideIn(wallframeLabels().children()[2], "u", 100, 0.5),
        slideIn(wallframeLabels().children()[3], "u", 100, 0.5),
        slideIn(wallframeLabels().children()[4], "u", 100, 0.5),
    )

    const angleStuff = createRef<Node>()
    const alpha = createRef<Latex>()
    scene().add(
        <Node ref={angleStuff}>
            <Latex ref={alpha} tex={"\\alpha"} fill={"pink"} scale={1.5} position={[-300,150]} opacity={0}/>
            <Line points={[frameBefore().position()]} lineWidth={12} endArrow stroke={"white"} lineCap={"round"} opacity={0}/>
            <Line points={[frameDuring1().position()]} lineWidth={12} endArrow stroke={"white"} lineCap={"round"} opacity={0}/>
        </Node>
    )

    yield* waitUntil("inangle")
    yield* all(
        wallframeLabels().opacity(0.5, 1),
        frames().opacity(1, 1),
        scene().scale(1.3, 1),
        scene().position([300,-50], 1),
    )
    yield* waitFor(0.3)
    yield* slideIn(alpha(), "u", 100, 1),

    yield* waitUntil("velpre")
    yield* all(
        angleStuff().children()[1].points([frameBefore().position(), frameDuring1().position()], 1),
        angleStuff().children()[1].opacity(1, 0.3),
    )
    yield* waitUntil("velwall")
    yield* all(
        angleStuff().children()[2].points([frameDuring1().position(), frameDuring2().position()], 1),
        angleStuff().children()[2].opacity(1, 0.3),
    )

    yield* waitFor(20);
});
