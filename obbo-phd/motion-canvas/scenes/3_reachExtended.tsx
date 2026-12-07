import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbm = 'JetBrains Mono'
const jbmnf = 'JetBrainsMono Nerd Font'

export default makeScene2D(function* (view) {

    const grp = createRef<Node>()

    const player = createRef<Node>()
    const playerReachHL = createRef<Line>()
    const playerReach = createRef<Circle>()
    const playerCirc = createRef<Circle>()

    const accelHl = createRef<Line>()

    const pushable = createRef<Node>()
    const pushableBox = createRef<Rect>()

    const accelDistanceV = 150
    const maxspDistanceV = 300
    const accelDistanceT = createSignal(0)
    const maxspDistanceT = createSignal(0)
    function accelDistance() {
        return accelDistanceV*accelDistanceT()
    }
    function maxspDistance() {
        return maxspDistanceV*maxspDistanceT()
    }

    const reachSize = 500
    const reachSizeT = createSignal(0) // 0-1

    const margin = 20
    view.add(
        <Node ref={grp} scale={1.3}>
            <Node ref={player}
                position={[0,60]}
            >
                <Line ref={playerReachHL}
                    points={() => [[0,0],playerCirc().position().add([0,0.000001])]}
                    stroke={c.pReach}
                    lineWidth={() => reachSize * reachSizeT()}
                    lineCap={'round'}
                    opacity={0.4}
                />
                <Circle ref={playerReach}
                    position={() => playerCirc().position()}
                    size={() => reachSize * reachSizeT()}
                    lineWidth={() => dynamicWidth(15, playerReach())}
                    stroke={c.pReach}
                    lineDash={() => [30, playerReach().arcLength()/15-30]}
                    lineCap={'round'}
                    shadowColor={'black'}
                    shadowBlur={30}
                />
                <Circle ref={playerCirc}
                    fill={'white'}
                    size={80}
                    stroke={'white'}
                    shadowColor={'black'}
                    shadowBlur={30}
                />
            </Node>
            <Node ref={pushable}
                position={[0,-60]}
            >
                <Rect ref={pushableBox}
                    fill={'white'}
                    size={100}
                    radius={8}
                    x={() => accelDistance() + maxspDistance()}
                    shadowColor={'black'}
                    shadowBlur={30}
                >
                </Rect>
            </Node>
        </Node>
    )

    yield* all(
        reachSizeT(1, 1),
        pushableBox().x(350, 1)
    )

    yield* waitUntil("extended")
    const playerReachClone = playerReach().clone()
        .position([0,0])
        .opacity(0)
    player().add(playerReachClone)
    yield* all(
        playerReachClone.opacity(0.5,1),
        playerCirc().x(150, 2),
    )

    yield* waitUntil("so if we sub")
    const lPlayerDist = createRef<Line>()
    const circPlayerStart = createRef<Circle>()
    player().add(
        <>
            <Circle ref={circPlayerStart}
                size={30}
                fill={'white'}
                scale={0}
                shadowColor={'black'}
                shadowBlur={30}
            />
            <Line ref={lPlayerDist}
                points={[[0,0],[0,0]]}
                stroke={c.pDist}
                lineWidth={() => dynamicWidth(10, lPlayerDist())}
                zIndex={-1}
                lineCap={'round'}
            />
        </>
    )
    const tbDist = createRef<Txt>()
    const minus = createRef<Txt>()
    const tpDist = createRef<Txt>()
    view.add(
        <>
            <Txt ref={tbDist}
                text={"112u"}
                fill={c.bDist}
                fontFamily={jbmnf}
                fontWeight={800}
                position={[-100,-400]}
                opacity={0}
            />
            <Txt ref={minus}
                text={"-"}
                fill={'white'}
                fontFamily={jbmnf}
                fontWeight={800}
                position={[7,-400]}
                opacity={0}
            />
            <Txt ref={tpDist}
                text={"34u"}
                fill={c.pDist}
                fontFamily={jbmnf}
                fontWeight={800}
                position={[100,-400]}
                opacity={0}
            />
        </>
    )
    yield* all(
        circPlayerStart().scale(1, 1),
        lPlayerDist().points([[0,0],playerCirc().position()], 1),
        slideIn(tpDist(), "up", 100, 1),
    )

    const lBoxDist = createRef<Line>()
    const circPushableStart = createRef<Circle>()
    pushable().add(
        <>
            <Circle ref={circPushableStart}
                size={30}
                fill={'white'}
                shadowColor={'black'}
                shadowBlur={30}
                scale={0}
            />
            <Line ref={lBoxDist}
                points={[[0,0],[0,0]]}
                stroke={c.bDist}
                lineWidth={() => dynamicWidth(10, lBoxDist())}
                zIndex={-1}
                lineCap={'round'}
            />
        </>
    )
    yield* waitUntil("from")
    yield* all(
        slideIn(minus(), "up", 100, 1),
        chain(
            waitUntil("bDist"),
            all(
                slideIn(tbDist(), "up", 100, 1),
                circPushableStart().scale(1, 1),
                lBoxDist().points([[0,0],pushableBox().position()], 1),
            ),
        )
    )

    yield* waitFor(10)
})
