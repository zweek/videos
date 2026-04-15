import {Gradient, Circle, Rect, Img, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';

import {catppuccin} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

import refimg from '../img/Still 2025-10-31 134116_1.23.1.png'

export default makeScene2D(function* (view) {

    const formula = createRef<Latex>()
    // <Img src={refimg}/>
    view.add(
        <>
            <Latex ref={formula}
            tex={[
                "\\alpha \\color{#fff}= \\arccos\\left(",
                "\\frac{", "{a}", "\\color{#fff}\\cdot", "{b}", "}{|", "a", "| |", "b", "|}",
                "\\right)",
            ]}
            fill={"pink"}
            position={[-135,8]} scale={0.97}/>
        </>
    )

    yield* all(
        formula().position([0,0], 0.7),
        formula().scale(2, 0.7),
    )

    yield* waitUntil("dot")
    yield* formula().tex([
        "\\alpha \\color{#fff}= \\arccos\\left(",
        "\\frac{", "\\color{#fc7979}\\vec{v_0}", "\\color{#fff}\\cdot", "\\color{#7986fc}\\vec{v_1}", "}{|", "a", "| |", "b", "|}",
        "\\right)",
    ], 1)

    yield* waitUntil("lengths")
    yield* formula().tex([
        "\\alpha \\color{#fff}= \\arccos\\left(",
        "\\frac{", "\\color{#fc7979}\\vec{v_0}", "\\color{#fff}\\cdot", "\\color{#7986fc}\\vec{v_1}", "}{|",
        "\\color{#fc7979}\\vec{v_0}\\color{#fff}", "| |", "\\color{#7986fc}\\vec{v_1}\\color{#fff}", "|}",
        "\\right)",
    ], 1)

    yield* waitUntil("arccos")

    yield* waitFor(10);
});

