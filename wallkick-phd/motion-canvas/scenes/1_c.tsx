import {Gradient, Circle, Rect, Line, Layout, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, range, waitUntil, Vector2, Color} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';

import {catppuccin} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {

    const scene = createRef<Node>()

    const wallSize = 600

    const frameBefore = createRef<Circle>()
    const frameDuring1 = createRef<Circle>()
    const frameDuring2 = createRef<Circle>()
    const frameDuring3 = createRef<Circle>()
    const frameDuring4 = createRef<Circle>()
    const frameDuring5 = createRef<Circle>()
    const frameAfter = createRef<Circle>()

    const angleStuff = createRef<Node>()

    const wallframes = createRef<Node>()
    const frames = createRef<Node>()
    const tex = createRef<Node>()

    const inputdir = createRef<Line>()
    const lookdir = createRef<Line>()

    const formula = createRef<Latex>()

    const wallframePadding = 200

    const red = new Color("#fc7979")
    const pink = new Color("#fca4c0")
    const green = new Color("#88fc79")
    const blue = new Color("#7986fc")
    const yellow = new Color("#f0fc4e")
    const orange = new Color("#fcb558")

    const rects: Rect[] = []

    view.add(
        <Node ref={scene} position={[500,-150]} scale={2}>
            <Node cache>
                <Rect width={wallSize * 2} height={1000} fill={"red"} offset={[0,1]} y={-80} opacity={0.15}/>
                <Layout layout gap={150} alignItems={"center"} compositeOperation={"source-in"}>
                    {range(10).map(i => (<Rect width={150} height={2000} fill={"white"} rotation={45}/>))}
                </Layout>
            </Node>
            <Node ref={wallframes}>
                <Line
                points={[Vector2.left.scale(wallSize), Vector2.right.scale(wallSize)]}
                lineWidth={20}
                stroke={"white"}
                lineCap={"round"}
                y={-80}/>

                <Circle ref={frameDuring1} size={80} stroke={blue} lineWidth={15} x={-wallframePadding*2}/>
                <Circle ref={frameDuring2} size={80} stroke={blue} lineWidth={15} x={-wallframePadding}/>
                <Circle ref={frameDuring3} size={80} stroke={blue} lineWidth={15}/>
                <Circle ref={frameDuring4} size={80} stroke={blue} lineWidth={15} x={wallframePadding}/>
                <Circle ref={frameDuring5} size={80} stroke={blue} lineWidth={15} x={wallframePadding*2}/>
            </Node>

            <Node ref={frames}>
                <Circle ref={frameBefore} size={80} stroke={red} lineWidth={15} x={-wallframePadding*2.75} y={wallframePadding*0.75}/>
                <Circle ref={frameAfter} size={80} stroke={green} lineWidth={15} x={wallframePadding*2.75} y={wallframePadding*0.75}/>
            </Node>

            <Node ref={angleStuff}>
                <Line endArrow ref={inputdir}
                    points={[[0,0]]} position={frameBefore().position()}
                    lineWidth={12} stroke={orange}/>
                <Line endArrow ref={lookdir}
                    points={[[0,0]]} position={frameBefore().position()}
                    stroke={pink}/>
                <Line endArrow
                    points={[frameBefore().position(), frameDuring1().position()]}
                    lineWidth={12} stroke={"white"} lineCap={"round"}/>
                <Line endArrow
                    points={[frameDuring1().position(), frameDuring2().position()]}
                    lineWidth={12} stroke={"white"} lineCap={"round"}/>
            </Node>

            <Node ref={tex}>
                <Latex ref={formula}
                    tex={[
                        "\\alpha", " = \\arccos\\left(",
                        "\\frac{", "\\color{#fc7979}\\vec{v_0}", "\\color{#fff}\\cdot", "\\color{#7986fc}\\vec{v_1}", "}{|",
                        "\\color{#fc7979}\\vec{v_0}\\color{#fff}", "| |", "\\color{#7986fc}\\vec{v_1}\\color{#fff}", "|}",
                        "\\right)",
                    ]}
                    position={[-150,190]} scale={0.9}
                    fill={"white"}
                />
            </Node>
        </Node>
    );

    yield* waitUntil("look")
    yield* all(
        lookdir().rotation(140,0).to(90,1),
        lookdir().points([[0,0],[0,-80]],1),
        formula().tex([
            "\\theta_{\\color{#fca4c0}l}", " = \\arccos\\left(",
            "\\frac{", "\\color{#fca4c0}\\hat{l}", "\\color{#fff}\\cdot", "\\color{#7986fc}\\vec{v_1}", "}{|",
            "\\color{#fca4c0}\\hat{l}\\color{#fff}", "| |", "\\color{#7986fc}\\vec{v_1}\\color{#fff}", "|}",
            "\\right)",
        ],1)
    )

    yield* waitUntil("input")
    yield* all(
        inputdir().rotation(140,0).to(70,1),
        inputdir().points([[0,0],[0,-120]],1),
        formula().tex([
            "\\theta_{\\color{#fcb558}i}", " = \\arccos\\left(",
            "\\frac{", "\\color{#fcb558}\\hat{i}", "\\color{#fff}\\cdot", "\\color{#7986fc}\\vec{v_1}", "}{|",
            "\\color{#fcb558}\\hat{i}\\color{#fff}", "| |", "\\color{#7986fc}\\vec{v_1}\\color{#fff}", "|}",
            "\\right)",
        ],1)
    )

    yield* waitFor(20);
});

