import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine, easeInOutQuart, easeInOutQuint,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    LezerHighlighter, lines, word, replace, remove,
    Gradient,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, latte, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {MoveFunc, MoveFuncPatched, MoveFuncDiff, Touch, Use} from '../presets/scripts'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

const DontPush = `if ( push && !!(pevToucher->button & IN_USE) )`

import Held from '/media/held.png'
import NotHeld from '/media/unpressed.png'

export default makeScene2D(function* (view) {

    const cdDontPush = createRef<Code>()
    const cdTouch = createRef<Rect>()
    const cdUse = createRef<Rect>()

    const window = createRef<Node>()
    const txtbox = createRef<Rect>()
    const filename = createRef<Txt>()
    const cd = createRef<Code>()

    const iHeld = createRef<Img>()
    const iNotHeld = createRef<Img>()

    view.add(<>
        <Code ref={cdDontPush}
            fontFamily={jbmnf}
            code={DontPush}
        />
        <Rect layout
            direction={'column'}
            scale={0.6}
        >
            <Node ref={cdTouch} opacity={0}>
                <Code
                    code={Touch}
                    fontFamily={jbmnf}
                    offset={[-1,1]}
                />
            </Node>
            <Node ref={cdUse} opacity={0}>
                <Code
                    code={Use}
                    fontFamily={jbmnf}
                    offset={[-1,-1]}
                />
            </Node>
        </Rect>
        <Img ref={iHeld}
            scale={0.4}
            src={Held}
            position={[250,280]}
            offset={[0,1]}
            opacity={0}
        />
        <Img ref={iNotHeld}
            scale={0.4}
            src={NotHeld}
            position={[250,-150]}
            offset={[0,1]}
            opacity={0}
        />
    </>)

    yield* waitUntil("how movefunc is called")
    yield* sequence(
        0.3,
        slideOut(cdDontPush(), 'right', 500, 1),
        sequence(
            0.1,
            slideIn(cdTouch(), 'r', 100, 1),
            slideIn(cdUse(), 'r', 100, 1),
        )
    )

    yield* waitUntil("zero")
    yield* cdUse().children()[0].scale(2, 0.7)
    yield* slideIn(iHeld(), 'r', 100, 1)

    yield* waitUntil("one")
    yield* cdTouch().children()[0].scale(2, 0.7)
    yield* slideIn(iNotHeld(), 'r', 100, 1)

    yield* waitUntil("missing something")
    yield* sequence(
        0.1,
        slideOut(cdTouch(), 'l', 900, 1),
        slideOut(iNotHeld(), 'l', 900, 1),
        slideOut(cdUse(), 'l', 900, 1),
        slideOut(iHeld(), 'l', 900, 1),
        slideIn(cdDontPush(), 'l', 200, 1),
    )
    yield* cdDontPush().selection([word(0,5,4), word(0,15,29)], 1)

    yield* waitUntil("always either be")
    iHeld().position([0,-300])
    iNotHeld().position([0,-300])
    yield* slideIn(iNotHeld(), 'd', 100, 1)

    yield* waitUntil("1 and 0")
    const pushValue = createRef<Code>()
    const useHeldValue = createRef<Code>()
    view.add(<>
        <Code ref={pushValue}
            code={`1`}
            fontFamily={jbmnf}
            fontSize={65}
            fontWeight={700}
            position={[-460,-170]}
            opacity={0}
            scale={1.5}
        />
        <Code ref={useHeldValue}
            code={`0`}
            fontFamily={jbmnf}
            fontSize={65}
            fontWeight={700}
            position={[170,-170]}
            opacity={0}
            scale={1.5}
        />
    </>)

    yield* sequence(
        0.2,
        all(
            pushValue().opacity(1,0),
            pushValue().scale(1, 0.4, easeOutCubic),
        ),
        all(
            useHeldValue().opacity(1,0),
            useHeldValue().scale(1, 0.4, easeOutCubic),
        ),
    )

    yield* waitUntil("0 and 1")
    yield* sequence(
        0.3,
        all(
            chain(
                iNotHeld().opacity(0, 0),
                iHeld().opacity(1, 0),
                iHeld().scale([0.5, 0.3],0),
                iHeld().scale(0.4, 0.2, easeOutCubic),
            ),
            chain(
                pushValue().scale(1.5, 0),
                pushValue().code(`0`, 0),
                pushValue().scale(1, 0.4, easeOutCubic),
            ),
        ),
        chain(
            useHeldValue().scale(1.5, 0),
            useHeldValue().code(`1`, 0),
            useHeldValue().scale(1, 0.4, easeOutCubic),
        ),
    )

    yield* waitUntil("resolve to false")
    const cdFalse = createRef<Code>()
    view.add(
        <Code ref={cdFalse}
            code={`false`}
            fontFamily={jbmnf}
            fontWeight={700}
            y={300}
            fontSize={65}
            opacity={0}
        />
    )
    yield* slideIn(cdFalse(), 'u', 100, 1)

    yield* waitUntil("disagree")
    yield* all(
        iHeld().x(useHeldValue().x(), 1),
        iNotHeld().opacity(1, 0.6),
        iNotHeld().x(pushValue().x(), 1),
        pushValue().code('1', 1),
    )

    const patchedSnippet = `// ...
    
// Fixed to just check for USE being not set for PUSH.
// Should have the right effect.
if ( push && !!(pevToucher->button & IN_USE) )    // Don't push unless the player is not useing (pull)
    return;
playerTouch = 1;

// ...`

    yield* waitUntil("point out comment")
    yield* all(
        sequence(
            0.07,
            slideOut(iHeld(), 'l', 500, 1),
            slideOut(iNotHeld(), 'l', 500, 1),
            slideOut(pushValue(), 'l', 500, 1),
            slideOut(useHeldValue(), 'l', 500, 1),
            slideOut(cdFalse(), 'l', 500, 1),
        ),
        cdDontPush().selection(DEFAULT, 1),
        cdDontPush().code(patchedSnippet, 1),
        cdDontPush().x(-700, 2),
    )

    yield* waitFor(10)
})

