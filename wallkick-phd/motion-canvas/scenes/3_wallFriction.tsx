import {Gradient, Code, Circle, Img, Layout, Rect, Line, Node, Txt, SVG, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, clamp, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, chain, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

import cursor from "../img/mousecursor.svg"


export default makeScene2D(function* (view) {

    const rightSliderHeight = createSignal(0)
    const leftSliderHeight = createSignal(0)

    const exp = createRef<Code>()

    const rightHandle = createRef<Circle>()
    const leftHandle = createRef<Circle>()
    const rightLine = createRef<Line>()
    const leftLine = createRef<Line>()
    const rightLabel = createRef<Txt>()
    const leftLabel = createRef<Txt>()

    const mouse = createRef<Img>()

    view.add(
        <>
            <Code ref={exp} language={"cpp"} fontFamily={"JetBrains Mono"}
                code={"vel -= x"}
                scale={1.6}
            />
            <Line ref={leftLine}
                stroke={"grey"} lineWidth={() => clamp(0, 30, leftLine().arcLength())} lineCap={"round"}
                points={() => [[0,leftSliderHeight()], [0,-leftSliderHeight()]]}
                x={-500}
            >
                <Circle ref={leftHandle} size={() => clamp(0, 70, leftLine().arcLength())} fill={"white"} y={() => -leftSliderHeight()}>
                    <Txt ref={leftLabel}
                        fontFamily={"JetBrains Mono"} fontWeight={600}
                        text={"vel"}
                        fill={"white"}
                        offset={[1,0]}
                        x={-60}
                        scale={0}
                    />
                </Circle>
            </Line>
            <Line ref={rightLine}
                stroke={"grey"} lineWidth={() => clamp(0, 30, rightLine().arcLength())} lineCap={"round"}
                points={() => [[0,rightSliderHeight()], [0,-rightSliderHeight()]]}
                x={500}
            >
                <Circle ref={rightHandle} size={() => clamp(0, 70, rightLine().arcLength())} fill={"white"} y={() => -rightSliderHeight()}>
                    <Txt ref={rightLabel}
                        fontFamily={"JetBrains Mono"} fontWeight={600}
                        text={"x"}
                        fill={"white"}
                        offset={[-1,0]}
                        x={60}
                        scale={0}
                    />
                </Circle>
            </Line>
            <Img ref={mouse} src={cursor} offset={[-1,-1]} scale={0.3} x={1000}/>
        </>
    )

    yield* waitUntil("start")
    yield* slideIn(exp(), "u", 100, 1)

    yield* waitUntil("sub")
    yield* all(
        rightSliderHeight(250, 1),
        rightLabel().scale(1, 0.5),
    )
    yield* mouse().position(rightLine().position().add(rightHandle().position()), 0.6)
    mouse().reparent(rightHandle())
    yield* rightHandle().y(-100, 0.7)
    mouse().reparent(view)

    yield* waitUntil("as")
    yield* all(
        leftSliderHeight(250, 1),
        leftLabel().scale(1, 0.5),
        mouse().position(() => leftLine().position().add(leftHandle().position()), 1)
    )
    mouse().reparent(leftHandle())
    yield* all(
        leftHandle().y(50, 1),
        rightHandle().y(100, 1),
    )

    yield* waitUntil("so")
    yield* all(
        slideOut(leftLine(), "left", 300, 1),
        slideOut(rightLine(), "right", 300, 1),
        chain(
            waitUntil("multiply"),
            exp().code.append(" * vel", 1)
        )
    )

    yield* waitUntil("to get")
    yield* exp().position([400,-300], 1)

    yield* waitUntil("this diff")
    yield* all(
        exp().selection(word(0,7,1), 0.5),
        exp().position([0,0], 1),
    )

    yield* waitUntil("ratio")
    yield* all(
        exp().code("vel -= (x / ) * vel", 1),
        exp().selection(DEFAULT, 0.5),
    )
    yield* waitUntil("vel")
    yield* exp().code("vel -= (x / vel) * vel", 1)

    yield* waitUntil("sus")
    yield* exp().code("vel -= (74 / 1110) * vel", 0.7)
    yield* waitFor(0.2)
    yield* exp().code("vel -= 0.066667 * vel", 0.7),

    yield* waitUntil("but")
    yield* all(
        exp().position([500,-400], 1),
        exp().scale(1.1, 1),
    )

    yield* waitFor(20)
});


