import {Gradient, Img, Circle, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';

import {catppuccin} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

import bg from '../img/bg.jpg'

export default makeScene2D(function* (view) {

    const red = new Color("#fc7979")
    const pink = new Color("#fca4c0")
    const green = new Color("#88fc79")
    const blue = new Color("#7986fc")
    const yellow = new Color("#f0fc4e")
    const orange = new Color("#fcb558")

    const speedgain = createRef<Node>()
    const timing = createRef<Node>()
    const angle = createRef<Node>()
    const lookdir = createRef<Node>()
    const inputdir = createRef<Node>()
    const inspeed = createRef<Node>()

    const separator = createRef<Line>()
    const horizSpacing = 450
    const horizSpacingTop = 300
    const vertSpacing = 80

    view.add(<>
        <Node ref={speedgain} position={[150,-100]} scale={2} opacity={0}>
            <Latex tex={"\\text{Speedgain} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
            <Latex tex={"\\Delta v \\vphantom{Sg}"} fill={yellow} offset={[-1,0]} x={horizSpacingTop}/>
            <Line ref={separator} points={[[0,0]]} stroke={"white"} lineWidth={3} lineCap={"round"} position={[190,50]} opacity={0}/>
        </Node>
        <Node position={[300,-200]}>
            <Node ref={timing} y={vertSpacing * 0} opacity={0}>
                <Latex tex={"\\text{Timing} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
                <Latex tex={"t \\vphantom{Sg}"} fill={blue} offset={[-1,0]} x={horizSpacing}/>
            </Node>
            <Node ref={angle} y={vertSpacing * 1} opacity={0}>
                <Latex tex={"\\text{Incoming Angle} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
                <Latex tex={"\\alpha \\vphantom{Sg}"} fill={"pink"} offset={[-1,0]} x={horizSpacing}/>
            </Node>
            <Node ref={lookdir} y={vertSpacing * 2} opacity={0}>
                <Latex tex={"\\text{Look direction} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
                <Latex tex={"\\hat l \\vphantom{Sg}"} fill={pink} offset={[-1,0]} x={horizSpacing}/>
            </Node>
            <Node ref={inspeed} y={vertSpacing * 3} opacity={0}>
                <Latex tex={"\\text{Incoming Speed} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
                <Latex tex={"\\vec{v_0} \\vphantom{Sg}"} fill={red} offset={[-1,0]} x={horizSpacing}/>
            </Node>
            <Node ref={inputdir} y={vertSpacing * 4} opacity={0}>
                <Latex tex={"\\text{Input direction} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
                <Latex tex={"\\hat i \\vphantom{Sg}"} fill={orange} offset={[-1,0]} x={horizSpacing}/>
            </Node>
        </Node>
    </>)

    yield* waitUntil("speedgain")
    yield* slideIn(speedgain(), "u", 100, 1)

    yield* waitUntil("parameters")
    yield* all(
        speedgain().scale(1.2,1),
        speedgain().position([300,-400], 1),
        separator().points([[-300,0],[300,0]],1),
        separator().opacity(1,.3),
    )
    yield* waitUntil("timing")
    yield* slideIn(timing(), "u", 100, 1)
    yield* waitUntil("angle")
    yield* slideIn(angle(), "u", 100, 1)
    yield* waitUntil("lookdir")
    yield* slideIn(lookdir(), "u", 100, 1)
    yield* waitUntil("inspeed")
    yield* slideIn(inspeed(), "u", 100, 1)
    yield* waitUntil("inputdir")
    yield* slideIn(inputdir(), "u", 100, 1)

    yield* waitFor(10)
});

