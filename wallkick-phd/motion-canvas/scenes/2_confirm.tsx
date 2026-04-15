import {Gradient, Img, Circle, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color} from '@motion-canvas/core';
import {sequence, chain, all, DEFAULT} from '@motion-canvas/core';
import {easeInQuart, easeOutQuart} from '@motion-canvas/core';
import {easeInQuint, easeOutQuint} from '@motion-canvas/core';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

const texAngle = createRef<Latex>()
const texInspeed = createRef<Latex>()
const texLookdir = createRef<Latex>()
const texInputdir = createRef<Latex>()

const lineSpacing = 150

export default makeScene2D(function* (view) {

    view.add(<>
        <Latex ref={texAngle}
            tex={`\\color{#7986fc} v_1
                \\color{white} -
                \\color{#fc7070} v_0
                \\color{white} \\propto
                \\color{pink} \\alpha`}
            scale={2}
            opacity={0}
        />
        <Latex ref={texInspeed}
            tex={`\\color{#7986fc} v_1
                \\color{white} -
                \\color{#fc7070} v_0
                \\color{white} \\propto
                \\color{#fc7070} v_0`}
            scale={2}
            position={() => [texAngle().x(), texAngle().y() + lineSpacing]}
            opacity={0}
        />
        <Latex ref={texLookdir}
            tex={`\\color{#7986fc} v_1
                \\color{white} -
                \\color{#fc7070} v_0
                \\color{white} \\not\\propto
                \\color{#fca4c0} \\hat{l}`}
            scale={2}
            position={() => [texAngle().x(), texAngle().y() + lineSpacing*2]}
            opacity={0}
        />
        <Latex ref={texInputdir}
            tex={`\\color{#7986fc} v_1
                \\color{white} -
                \\color{#fc7070} v_0
                \\color{white} \\not\\propto
                \\color{#fcb558} \\hat{i}`}
            scale={2}
            position={() => [texAngle().x(), texAngle().y() + lineSpacing*3]}
            opacity={0}
        />
    </>);


    yield* waitUntil("initial")
    yield* all(
        texAngle().tex([
        `
        \\color{#7986fc} v_1
        \\color{white} -
        \\color{#fc7070} v_0
        `,
        ], 0),
        texLookdir().tex([
            `
            \\color{#7986fc} v_1
            \\color{white} -
            \\color{#fc7070} v_0
            `,
            `
            \\color{white} \\propto
            `,
            `
            \\color{#fca4c0} \\hat{l}
            `,
        ], 0),
        texInputdir().tex([
            `
            \\color{#7986fc} v_1
            \\color{white} -
            \\color{#fc7070} v_0
            `,
            `
            \\color{white} \\propto
            `,
            `
            \\color{#fcb558} \\hat{i}
            `,
        ], 0),
    )
    yield* slideIn(texAngle(), "u", 200, 1)

    yield* waitUntil("prop")
    yield* texAngle().tex([
        `
        \\color{#7986fc} v_1
        \\color{white} -
        \\color{#fc7070} v_0
        `,
        `
        \\color{white} \\propto
        `
    ], 1)

    yield* waitUntil("angle")
    yield* texAngle().tex([
        `
        \\color{#7986fc} v_1
        \\color{white} -
        \\color{#fc7070} v_0
        `,
        `
        \\color{white} \\propto
        `,
        `
        \\color{pink} \\alpha
        `
    ], 1)


    yield* waitUntil("inspeed")
    yield* all(
        texAngle().y(-50, 1),
        texInspeed().opacity(1, 1),
    )

    yield* waitUntil("lookdir")
    yield* sequence(
        0.4,
        all(
            texAngle().y(-200, 1),
            texLookdir().opacity(1,1),
        ),
        texInputdir().opacity(1,1),
    )

    yield* waitUntil("no effect")
    yield* all(
        texLookdir().tex([
            `
            \\color{#7986fc} v_1
            \\color{white} -
            \\color{#fc7070} v_0
            `,
            `
            \\color{white} \\not\\propto
            `,
            `
            \\color{#fca4c0} \\hat{l}
            `,
        ], 0.5),
        texInputdir().tex([
            `
            \\color{#7986fc} v_1
            \\color{white} -
            \\color{#fc7070} v_0
            `,
            `
            \\color{white} \\not\\propto
            `,
            `
            \\color{#fcb558} \\hat{i}
            `,
        ], 0.5),
    )

    yield* waitFor(20)
});

