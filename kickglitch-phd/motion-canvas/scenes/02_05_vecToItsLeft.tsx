import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'

import {makeScene2D, Node, Txt} from '@motion-canvas/2d';
import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';

import {catppuccin} from '../presets/consts'
import {slideIn} from '../presets/anims'

Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

export default makeScene2D(function* (view) {
    const codeVector = createRef<Code>()
    const codeOperator = createRef<Txt>()
    const codeRotator = createRef<Code>()

    view.add(<Node scale={2}>
        <Code ref={codeVector} language={"javascript"} fontFamily={"JetBrains Mono"} fontSize={45} code={`vector()`} x={-200} fontWeight={700} opacity={0}/>
        <Txt ref={codeOperator} fontFamily={"JetBrains Mono"} fontSize={45} text={`<<`} fill={"#89dceb"} fontWeight={700} opacity={0}/>
        <Code ref={codeRotator} language={"javascript"} fontFamily={"JetBrains Mono"} fontSize={45} code={`rotator()`} x={200} fontWeight={700} opacity={0}/>
    </Node>);

    yield* slideIn(codeOperator(), "up", 100, 1)
    yield* waitUntil("vector")
    yield* slideIn(codeVector(), "right", 100, 1)
    yield* waitUntil("rotator")
    yield* slideIn(codeRotator(), "left", 100, 1)

    yield* waitFor(3)
});


