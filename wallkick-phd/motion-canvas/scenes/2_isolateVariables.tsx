import {Gradient, Img, Circle, Rect, Line, Node, Txt, SVG, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color} from '@motion-canvas/core';
import {sequence, chain, all, DEFAULT} from '@motion-canvas/core';
import {easeInQuart, easeOutQuart} from '@motion-canvas/core';
import {easeInQuint, easeOutQuint} from '@motion-canvas/core';

import {catppuccin} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

import bg from '../img/bg.jpg'
import ilock from '../img/padlock.svg'
import iarrows from '../img/updownarrows.svg'

export default makeScene2D(function* (view) {

    const red = new Color("#fc7979")
    const pink = new Color("#fca4c0")
    const green = new Color("#88fc79")
    const blue = new Color("#7986fc")
    const yellow = new Color("#f0fc4e")
    const orange = new Color("#fcb558")

    const angle = createRef<Node>()
    const lookdir = createRef<Node>()
    const inputdir = createRef<Node>()
    const inspeed = createRef<Node>()
    const group = createRef<Node>()

    const separator = createRef<Line>()
    const horizSpacing = 450
    const horizSpacingTop = 300
    const vertSpacing = 80
    const iconScale = 0.2

    // <Img src={bg}/>
    view.add(<>
        <Node ref={group} position={[300,-300]}>
            <Node ref={angle} y={vertSpacing * 1} opacity={0}>
                <Latex tex={"\\text{Incoming Angle} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
                <Latex tex={"\\alpha \\vphantom{Sg}"} fill={"pink"} offset={[-1,0]} x={horizSpacing}/>
                <Img src={ilock} x={horizSpacing + 100} scale={iconScale} opacity={0}/>
                <Img src={iarrows} x={horizSpacing + 100} scale={iconScale} opacity={0}/>
            </Node>
            <Node ref={inspeed} y={vertSpacing * 3} opacity={0}>
                <Latex tex={"\\text{Incoming Speed} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
                <Latex tex={"\\vec{v_0} \\vphantom{Sg}"} fill={red} offset={[-1,0]} x={horizSpacing}/>
                <Img src={ilock} x={horizSpacing + 100} scale={iconScale} opacity={0}/>
                <Img src={iarrows} x={horizSpacing + 100} scale={iconScale} opacity={0}/>
            </Node>
            <Node ref={lookdir} y={vertSpacing * 4} opacity={0}>
                <Latex tex={"\\text{Look direction} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
                <Latex tex={"\\hat l \\vphantom{Sg}"} fill={pink} offset={[-1,0]} x={horizSpacing}/>
                <Img src={ilock} x={horizSpacing + 100} scale={iconScale} opacity={0}/>
                <Img src={iarrows} x={horizSpacing + 100} scale={iconScale} opacity={0}/>
            </Node>
            <Node ref={inputdir} y={vertSpacing * 5} opacity={0}>
                <Latex tex={"\\text{Input direction} \\vphantom{Sg}"} fill={"white"} offset={[-1,0]}/>
                <Latex tex={"\\hat i \\vphantom{Sg}"} fill={orange} offset={[-1,0]} x={horizSpacing}/>
                <Img src={ilock} x={horizSpacing + 100} scale={iconScale} opacity={0}/>
                <Img src={iarrows} x={horizSpacing + 100} scale={iconScale} opacity={0}/>
            </Node>
        </Node>
    </>)


    yield* slideIn(angle(), "u", 100, 1)

    yield* waitUntil("vary only that")
    yield* all(
        slideIn(angle().children()[3], "l", 70, 1),
        group().x(250, 1),
    )

    yield* all(
        chain(
            waitUntil("inspeed"),
            slideIn(inspeed(), "u", 100, 1),
        ),
        chain(
            waitUntil("lookdir"),
            slideIn(lookdir(), "u", 100, 1),
        ),
        chain(
            waitUntil("inputdir"),
            slideIn(inputdir(), "u", 100, 1),
        ),
        chain(
            waitUntil("fixed value"),
            sequence(0.1,
                slideIn(inspeed().children()[2], "l", 70, 1),
                slideIn(lookdir().children()[2], "l", 70, 1),
                slideIn(inputdir().children()[2], "l", 70, 1),
            ),
        ),
    )

    const rot = 30
    const timing = 0.3
    yield* waitUntil("vice versa")
    yield* chain(
        all(
            angle().children()[3].rotation(rot, timing, easeInQuint),

            lookdir().children()[2].rotation(rot, timing, easeInQuint),
        ),
        all(
            angle().children()[3].opacity(0, 0),
            angle().children()[2].opacity(1, 0),
            angle().children()[2].rotation(-rot, 0),
            angle().children()[2].scale(iconScale*1.3, 0),

            lookdir().children()[2].opacity(0, 0),
            lookdir().children()[3].opacity(1, 0),
            lookdir().children()[3].rotation(-rot, 0),
            lookdir().children()[3].scale(iconScale*1.3, 0),
        ),
        all(
            angle().children()[2].rotation(0, timing, easeOutQuint),
            angle().children()[2].scale(iconScale, timing, easeOutQuint),

            lookdir().children()[3].rotation(0, timing, easeOutQuint),
            lookdir().children()[3].scale(iconScale, timing, easeOutQuint),
        ),
    )
    yield* waitFor(0.2)
    yield* chain(
        all(
            lookdir().children()[3].rotation(rot, timing, easeInQuint),

            inspeed().children()[2].rotation(rot, timing, easeInQuint),
        ),
        all(
            lookdir().children()[3].opacity(0, 0),
            lookdir().children()[2].opacity(1, 0),
            lookdir().children()[2].rotation(-rot, 0),
            lookdir().children()[2].scale(iconScale*1.3, 0),

            inspeed().children()[2].opacity(0, 0),
            inspeed().children()[3].opacity(1, 0),
            inspeed().children()[3].rotation(-rot, 0),
            inspeed().children()[3].scale(iconScale*1.3, 0),
        ),
        all(
            lookdir().children()[2].rotation(0, timing, easeOutQuint),
            lookdir().children()[2].scale(iconScale, timing, easeOutQuint),

            inspeed().children()[3].rotation(0, timing, easeOutQuint),
            inspeed().children()[3].scale(iconScale, timing, easeOutQuint),
        ),
    )
    yield* waitFor(0.2)
    yield* chain(
        all(
            inspeed().children()[3].rotation(rot, timing, easeInQuint),

            inputdir().children()[2].rotation(rot, timing, easeInQuint),
        ),
        all(
            inspeed().children()[3].opacity(0, 0),
            inspeed().children()[2].opacity(1, 0),
            inspeed().children()[2].rotation(-rot, 0),
            inspeed().children()[2].scale(iconScale*1.3, 0),

            inputdir().children()[2].opacity(0, 0),
            inputdir().children()[3].opacity(1, 0),
            inputdir().children()[3].rotation(-rot, 0),
            inputdir().children()[3].scale(iconScale*1.3, 0),
        ),
        all(
            inspeed().children()[2].rotation(0, timing, easeOutQuint),
            inspeed().children()[2].scale(iconScale, timing, easeOutQuint),

            inputdir().children()[3].rotation(0, timing, easeOutQuint),
            inputdir().children()[3].scale(iconScale, timing, easeOutQuint),
        ),
    )


    yield* waitFor(10)
});

