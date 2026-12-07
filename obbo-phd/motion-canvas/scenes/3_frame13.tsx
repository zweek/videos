import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img, Shape, Layout,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {Bracket} from '../components/Bracket'

import {sim1} from "/data/obbosim_data.ts?url"
import {parseCsv} from "../utils/csv"

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

const csv = parseCsv(sim1, ",")

export default makeScene2D(function* (view) {

    const lines: Rect[] = []
    const hl = createRef<Rect>()
    const table = createRef<Node>()

    view.add(
        <Node ref={table} y={300} scale={0.9} opacity={0}>
            <Rect ref={hl}
                width={() => lines[0].width()}
                height={70}
                fill={Colors.MINT_GREEN}
                radius={10}
                y={() => lines[1].y()}
                opacity={0}
            />
            <Rect layout direction={'column'} scale={1} shadowColor={'black'} shadowBlur={15}>
                {range(csv.length).map(i => (
                    <Rect ref={makeRef(lines, i)} padding={[8,50]}>
                        <Rect width={60} justifyContent={"right"}>
                            <Txt // frame
                                text={csv[i][0]}
                                fontFamily={jbmnf}
                                fill={'white'}
                            />
                        </Rect>
                        <Rect width={300} justifyContent={"right"}>
                            <Txt // vel
                                text={i == 0 ? csv[i][1] : parseFloat(csv[i][1]).toFixed(2)}
                                fontFamily={jbmnf}
                                fill={'white'}
                            />
                        </Rect>
                        <Rect width={300} justifyContent={"right"}>
                            <Txt // distance
                                text={i == 0 ? csv[i][2] : parseFloat(csv[i][2]).toFixed(2)}
                                fontFamily={jbmnf}
                                fill={'white'}
                            />
                        </Rect>
                    </Rect>
                ))}
            </Rect>
        </Node>
    )
    lines[0].children()[0].children()[0].fill(c.t).fontWeight(800)
    lines[0].children()[1].children()[0].fill(c.bVel).fontWeight(800)
    lines[0].children()[2].children()[0].fill(c.bDist).fontWeight(800)

    yield* waitUntil("start")
    yield* slideIn(table(), "up", 100, 1)

    yield* waitUntil("on frame 13")
    yield* all(
        hl().y(lines[13].y(), 1.8),
        hl().opacity(0.5, 1.8),
        table().y(200, 1.8),
    )

    yield* waitUntil("90 units")
    yield* all(
        lines[13].children()[2].children()[0].fill(c.bDist, 0),
        lines[13].children()[2].children()[0].fontWeight(800, 0),
        lines[13].children()[2].children()[0].scale(1.3, 0).to(1, 0.5, easeOutCubic),
    )

    yield* waitUntil("next frame")
    yield* all(
        hl().y(lines[14].y(), 1),
        table().y(100, 1),
    )
    yield* waitUntil("110")
    yield* all(
        lines[14].children()[2].children()[0].fill(c.bDist, 0),
        lines[14].children()[2].children()[0].scale(1.3, 0).to(1, 0.5, easeOutCubic),
        lines[14].children()[2].children()[0].fontWeight(800, 0),
    )

    yield* waitUntil("frame after")
    yield* all(
        hl().y(lines[15].y(), 1),
        table().y(0, 1),
    )
    yield* waitUntil("130")
    yield* all(
        lines[15].children()[2].children()[0].fill(mocha.Red, 0),
        lines[15].children()[2].children()[0].scale(1.3, 0).to(1, 0.5, easeOutCubic),
        lines[15].children()[2].children()[0].fontWeight(800, 0),
    )

    yield* waitUntil("so that means")
    yield* all(
        table().x(-600, 1),
        lines[15].children()[2].children()[0].fill('white', 0.3),
        lines[15].children()[2].children()[0].fontWeight(500, 0.3),
        hl().y(deepLerp(lines[13].y(), lines[14].y(), 0.5), 1),
        hl().height(150, 1),
    )

    const player = createRef<Node>()
    const cPlayer = createRef<Circle>()
    const cReach = createRef<Circle>()
    const rBox = createRef<Rect>()
    const lGrab = createRef<Line>()
    view.add(
        <Node ref={player} x={300}>
            <Circle ref={cPlayer}
                fill={c.p}
            />
            <Circle ref={cReach}
                stroke={c.pReach}
                lineWidth={15}
                lineDash={() => [50,cReach().arcLength()/18-50]}
                lineCap={'round'}
            />
            <Rect ref={rBox}
                fill={c.b}
                radius={10}
                position={[-100,-150]}
            />
            <Line ref={lGrab}
                points={() => [cPlayer().position(), rBox().position()]}
                lineCap={'round'}
                stroke={'white'}
                lineDash={[10,40]}
                opacity={0.2}
            />
        </Node>
    )
    yield* sequence(
        0.1,
        cReach().size(700, 1),
        cPlayer().size(80, 1),
        rBox().size(100, 1),
        lGrab().lineWidth(15, 1),
    )

    yield* waitUntil("at the very edge")
    const targetPos = Vector2.createSignal([-300,-150])
    yield* all(
        rBox().position(() => targetPos(), 1),
        targetPos([-cReach().width()/2,0], 1),
    )

    yield* waitUntil("leniency")
    const lBoxDist = createRef<Line>()
    player().add(
        <Line ref={lBoxDist}
            endArrow
            arrowSize={30}
            points={[rBox().position(), rBox().position().scale(-1)]}
            lineWidth={() => dynamicWidth(15, lBoxDist())}
            stroke={c.bDist}
            shadowColor={'black'}
            shadowBlur={20}
            end={0}
        >
            <Line
                position={rBox().position()}
                points={[[0,15],[0,-15]]}
                lineWidth={() => dynamicWidth(15, lBoxDist())}
                lineCap={'round'}
                stroke={c.bDist}
            />
            <Txt
                y={80}
                x={() => deepLerp(lBoxDist().points()[0].x, lBoxDist().points()[1].x, lBoxDist().end()/2)}
                fontFamily={jbmnf}
                fontWeight={800}
                text={() => `${parseInt(128 * lBoxDist().end())}u`}
                fill={c.bDist}
                opacity={() => lBoxDist().end()}
            />
        </Line>
    )
    yield* all(
        lGrab().lineWidth(0, 1),
        lBoxDist().end(1, 1),
    )

    yield* waitUntil("still only")
    yield* all(
        player().x(500, 1),
        player().scale(0.8, 1),
        table().x(-400, 1),
    )

    yield* waitUntil("2 frames")
    yield* sequence(
        0.3,
        all(
            lines[13].children()[0].children()[0].fill(c.t, 0),
            lines[13].children()[0].children()[0].fontWeight(800, 0),
            lines[13].children()[0].children()[0].scale(1.3, 0).to(1, 0.3),
        ),
        all(
            lines[14].children()[0].children()[0].fill(c.t, 0),
            lines[14].children()[0].children()[0].fontWeight(800, 0),
            lines[14].children()[0].children()[0].scale(1.3, 0).to(1, 0.3),
        ),
    )

    yield* waitUntil("20 ms")
    const t20ms = createRef<Txt>()
    view.add(
        <Txt ref={t20ms}
            fontFamily={jbmnf}
            fontWeight={800}
            text={"20ms"}
            fill={c.t}
            position={hl().absolutePosition().sub([1920/2,1080/2]).sub([450,0])}
            opacity={0}
        />
    )
    yield* slideIn(t20ms(), "right", 50, 1)

    yield* waitUntil("moves at 2000")
    yield* sequence(
        0.3,
        all(
            lines[13].children()[1].children()[0].fill(c.bVel, 0),
            lines[13].children()[1].children()[0].fontWeight(800, 0),
            lines[13].children()[1].children()[0].scale(1.3, 0).to(1, 0.3),
        ),
        all(
            lines[14].children()[1].children()[0].fill(c.bVel, 0),
            lines[14].children()[1].children()[0].fontWeight(800, 0),
            lines[14].children()[1].children()[0].scale(1.3, 0).to(1, 0.3),
        ),
    )

    yield* waitUntil("still within")
    const tLT128 = createRef<Txt>()
    view.add(
        <Txt ref={tLT128}
            fontFamily={jbmnf}
            fontWeight={800}
            text={"< 128"}
            fill={c.bDist}
            position={hl().absolutePosition().sub([1920/2,1080/2]).add([450,0])}
            opacity={0}
        />
    )
    yield* slideIn(tLT128(), "left", 50, 1)


    yield* waitFor(10)
})
