import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {

    const texVC = createRef<Latex>()
    const textAs = createRef<Txt>()
    const texVN = createRef<Latex>()
    const group = createRef<Node>()

    view.add(
    <Node ref={group} scale={2} y={200}>
        <Latex ref={texVC}
            tex={["\\Delta{v_c}"]}
            y={-100}
            fill={"yellow"}
            opacity={0}
        />
        <Txt ref={textAs}
            text={"as"}
            fontFamily={"JetBrains Mono"}
            fill={"white"}
            opacity={0}
        />
        <Latex ref={texVN}
            tex={["v_{n-1} \\color{white}\\rightarrow \\infty"]}
            y={100}
            fill={Colors.BLUE}
            opacity={0}
        />
    </Node>)

    yield* waitUntil("bonus")
    yield* slideIn(texVC(), "u", 100, 1)
    yield* waitUntil("decreases")
    yield* texVC().tex(["\\Delta{v_c}", "\\color{white}\\rightarrow 0"], 1)
    yield* waitUntil("as")
    yield* sequence(
        0.5,
        all(
            group().y(0, 1),
            slideIn(textAs(), "u", 100, 1),
        ),
        all(
            slideIn(texVN(), "u", 100, 1),
        ),
    )

    yield* waitFor(20)
});


