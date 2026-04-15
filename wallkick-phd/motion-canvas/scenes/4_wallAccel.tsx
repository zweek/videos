import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

export default makeScene2D(function* (view) {

    const c = createRef<Code>()
    view.add(
        <Code ref={c}
            fontFamily={"JetBrains Mono"} language={"cpp"}
            code={"vel += (340-vel) * frametime * 4"}
        />
    )
    yield* slideIn(c(), "u", 100, 1)

    yield* waitFor(20)
});


