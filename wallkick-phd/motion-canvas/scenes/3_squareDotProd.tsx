import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {

    view.add(
        <Latex fill={"white"}
            tex={["\\color{#ffb563}\\hat{i}\\color{white}\\cdot\\color{#64a3f7}\\hat{n}"]}
            scale={2}
        />
    )
    yield* waitUntil("square")
    yield* view.children()[0].tex(["(", "\\color{#ffb563}\\hat{i}\\color{white}\\cdot\\color{#64a3f7}\\hat{n}", "\\color{white})^2"], 1)
    yield* waitFor(20)
});


