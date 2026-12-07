import {makeScene2D} from '@motion-canvas/2d';
import {Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video} from '@motion-canvas/2d';
import {createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, DEFAULT} from '@motion-canvas/core';
import {all, sequence, chain} from '@motion-canvas/core';

import {easeInQuad, easeOutQuad, easeInOutQuad, easeInCubic, easeOutCubic, easeInQuart, easeOutQuart, easeInOutQuart, easeInOutCirc, easeInOutExp, easeInOutSine, linear} from '@motion-canvas/core'

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {MoveFunc, MoveFuncAdjusted, pevStruct} from '../presets/scripts.tsx'

import vid from '/media/2_edgeCases.mp4'

export default makeScene2D(function* (view) {

    const cd = createRef<Code>()
    const refvid = createRef<Video>()
    const pivot = createRef<Rect>()
    const grp = createRef<Node>()
    const mask = createRef<Rect>()

    view.add(
        <>
            <Video ref={refvid} src={vid}/>
            <Node cache>
                <Node ref={grp}>
                    <Rect ref={pivot}
                        size={() => cd().size().scale(cd().scale().x)}
                        position={() => [
                            pivot().width()*pivot().offset().x/2,
                            pivot().height()*pivot().offset().y/2
                        ]}
                    >
                        <Code ref={cd} code={MoveFuncAdjusted}
                            language={"cpp"}
                            fontFamily={"JetBrains Mono"}
                            offset={[-0.85,-0.96]}
                            scale={2}
                        />
                    </Rect>
                </Node>
                <Rect ref={mask} size={[1920,1080]} offset={[-1,0]} x={-1920/2} fill={"red"} compositeOperation={"destination-in"}/>
            </Node>
        </>
    );
    refvid().play()

    yield* all(
        cd().position([-1920/2 + 100, 0], 1),
        cd().offset([-1,-0.7], 1),
        cd().scale(1, 1),
        cd().selection(lines(6,16), 1)
    )

    yield* waitUntil("pushing")
    yield* all(
        cd().x(cd().x() - 130, 1),
        cd().scale(0.8, 1),
    )

    yield* waitUntil("floating")
    yield* all(
        cd().offset([-1, -0.06], 1),
        cd().selection(lines(32,35), 1),
    )

    yield* waitUntil("sound")
    yield* all(
        cd().offset([-1, 0.73], 1),
        cd().scale(0.7, 1),
        cd().selection(lines(56,68), 1),
    )

    yield* waitUntil("all of this")
    yield* all(
        cd().offset([0,0], 2),
        cd().position([0,0], 2),
        cd().scale(0.26, 2),
        cd().selection([lines(6,16), lines(32,35), lines(56,68)], 1),
    )

    yield* waitUntil("relevant")
    yield* all(
        cd().selection(DEFAULT, 1),
    )

    yield* waitUntil("as it turns out")
    const dur = 0.7
    yield* chain(
        cd().code.remove(lines(5,17), dur),
        cd().code.replace(lines(19,22), "            factor = 0.1;\n", dur),
        cd().code.remove(lines(40,52), dur),
        cd().code.replace(lines(36,40), `    pevToucher->vel.x = pev->vel.x;
    pevToucher->vel.y = pev->vel.y;\n`, dur),
        cd().code.remove(lines(4,11), dur),
        cd().code.remove(lines(5,18), dur),
    )

    yield* waitUntil("this short snippet")
    yield* grp().scale(3, 1)

    yield* waitUntil("pev")
    pivot().offset([-0.85,-0.45]),
    yield* all(
        pivot().scale(1.5, 1),
        grp().position([300,200], 1),
        cd().selection([word(5,1,6), word(6,1,6)], 1),
    )

    yield* waitUntil("handle")
    const entvars = createRef<Code>()
    view.add(
        <Code ref={entvars} code={pevStruct}
            fontFamily={"JetBrains Mono"}
            offset={[-1.05,-0.5]}
            scale={0.9}
            x={1920/2}
        />
    )
    yield* all(
        mask().width(1920/2, 1),
        mask().filters.blur(50, 1),
        grp().x(0, 1),
        entvars().x(50, 1.2),
    )

    yield* waitUntil("position")
    yield* entvars().selection(lines(6,6), 0.5)
    yield* waitUntil("velocity")
    yield* entvars().selection([lines(6,6), lines(8,8)], 0.5)
    yield* waitUntil("so on")
    // yield* entvars().selection(DEFAULT, 0.5)

    yield* waitUntil("pevToucher")
    yield* all(
        grp().x(grp().x()-200, 1),
        cd().selection(word(3,16,10), 1),
    )

    yield* waitUntil("whichever ent")
    yield* all(
        grp().x(grp().x()-250, 1),
        cd().selection(word(3,16,24), 1),
    )

    yield* waitFor(10)
});

