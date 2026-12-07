import {makeScene2D} from '@motion-canvas/2d';
import {Circle, Node, Line, Layout, Rect, Code, Txt, Latex} from '@motion-canvas/2d';
import {createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color} from '@motion-canvas/core';
import {all, sequence, chain} from '@motion-canvas/core';

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {MoveFunc} from '../presets/scripts.tsx'

export default makeScene2D(function* (view) {

    const cd = createRef<Code>()
    view.add(
        <>
            <Code ref={cd} code={MoveFunc}
                language={"cpp"}
                fontFamily={"JetBrains Mono"}
                offset={[-1,-1]}
                y={-1080/2 + 100} x={-1920/2 + 100}
            />
        </>
    );

    yield* all(
        cd().scale(2, 1.5),
        cd().position([-550,-180], 1.5),
        chain(
            waitFor(0.5),
            cd().selection(word(1,5,9), 1),
        ),
    )

    yield* waitFor(5)
});
