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
import {slideIn, slideOut, draw} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {Bracket} from '../components/Bracket.tsx'

const jbm = 'JetBrains Mono'
const jbmnf = 'JetBrainsMono Nerd Font'

export default makeScene2D(function* (view) {

    const grp = createRef<Node>()

    const player = createRef<Node>()
    const playerCirc = createRef<Circle>()
    const playerReach = createRef<Circle>()
    const playerReachHL = createRef<Circle>()
    const playerReachLine = createRef<Line>()

    const pushable = createRef<Node>()
    const pushableBox = createRef<Rect>()
    const lBoxVel = createRef<Txt>()
    const accelHl = createRef<Line>()

    const brack = createRef<Bracket>()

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
                <Circle ref={playerReachHL}
                    fill={c.pReach}
                    opacity={0.4}
                />
                <Circle ref={playerReach}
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
                    opacity={0}
                    shadowColor={'black'}
                    shadowBlur={30}
                />
                <Line ref={playerReachLine}
                    points={() => [
                        [-playerCirc().width()/2 - margin,0],
                        [-playerReach().width()/2 + margin,0]
                    ]}
                    lineWidth={() => dynamicWidth(13, playerReachLine())}
                    stroke={c.pReach}
                    lineCap={'round'}
                    startArrow endArrow
                    lineDash={[20,40]}
                    opacity={0}
                    end={0}
                    shadowColor={'black'}
                    shadowBlur={30}
                />
                <Txt
                    x={() => deepLerp(playerReachLine().points()[0][0], playerReachLine().points()[1][0], playerReachLine().end()/2)}
                    y={60}
                    fontFamily={jbmnf}
                    fontSize={38}
                    fill={c.pReach}
                    text={() => `${parseInt(playerReach().width()/500*64*playerReachLine().opacity())}u`}
                    opacity={() => playerReachLine().end()}
                    shadowColor={'black'}
                    shadowBlur={20}
                />
            </Node>
            <Node ref={pushable}
                position={[0,-60]}
            >
                <Bracket ref={brack}
                    y={-30}
                    startPoint={[0,0]}
                    endPoint={() => [accelDistance(),0]}
                    bigness={-50}
                    end={0}
                    lineWidth={() => dynamicWidth(7, brack().children()[0])}
                />
                <Line
                    points={[[0,0], () => [accelDistance(),0]]}
                    stroke={c.bDist}
                    lineWidth={13}
                    lineCap={'round'}
                    opacity={0.5}
                />
                <Line ref={accelHl}
                    points={[[0,0], () => [accelDistance(),0]]}
                    stroke={c.bDist}
                    lineWidth={() => dynamicWidth(13, accelHl())}
                    lineCap={'round'}
                    end={0}
                />
                <Line
                    points={() => [[accelDistance(),0], [accelDistance() + maxspDistance(),0]]}
                    stroke={c.bDist}
                    lineWidth={13}
                    lineCap={'round'}
                    opacity={0.5}
                />
                <Circle
                    x={() => accelDistance()}
                    size={20}
                    fill={'white'}
                    opacity={() => maxspDistance()}
                />
                <Rect ref={pushableBox}
                    fill={'white'}
                    size={100}
                    radius={8}
                    x={() => accelDistance() + maxspDistance()}
                    opacity={0}
                >
                    <Txt ref={lBoxVel}
                        y={-100}
                        fontFamily={jbmnf} // remember to change this back to jbm when home
                        text={() => `${parseInt(accelDistanceT()*2000)}u`}
                        fill={c.bDist}
                        fontWeight={700}
                        opacity={() => accelDistanceT()}
                    />
                </Rect>
            </Node>
        </Node>
    )

    yield* sequence(
        0.3,
        draw(playerCirc(), 0.7),
        draw(pushableBox(), 0.7),
    )
    yield* waitUntil("first covers distance")
    yield* accelDistanceT(1, 2)

    yield* waitUntil("after which")
    yield* all(
        lBoxVel().fill(c.maxVel, 0.3),
        maxspDistanceT(1, 2),
    )

    yield* waitUntil("exits reach")
    yield* reachSizeT(1, 1)

    yield* waitUntil("perfect")
    yield* all(
        grp().scale(2.5,2),
        grp().position([-300,150],2),
        lBoxVel().opacity(0, 0.6),
    )

    yield* waitUntil("line traces")
    yield* accelHl().end(1, 2)

    yield* waitUntil("completely within")
    yield* playerReachHL().size(() => reachSize * reachSizeT(), 2)

    yield* waitUntil("defined as")
    yield* all(
        grp().scale(1.3,1),
        grp().position([0,0],1),
    )

    yield* waitUntil("radius of")
    yield* all(
        playerReachLine().end(1, 1.5),
        playerReachLine().opacity(1, 1.5),
    )

    yield* waitUntil("how long is this line")
    yield* all(
        grp().scale(2.5,2),
        grp().position([-300,150],2),
        playerReachHL().opacity(0, 2),
        playerReach().end(0, 1),
        playerReachLine().end(0, 1),
        brack().end(1, 2),
    )

    yield* waitUntil("accels along")
    const qm = createRef<Txt>()
    pushable().add(
        <Txt ref={qm}
            text={"?"}
            fontFamily={jbm}
            fill={Colors.MINT_GREEN}
            position={() => [accelDistance()/2+2,-120]}
            fontWeight={800}
        />
    )
    yield* all(
        slideIn(qm(), "down", 30, 0.7),
        qm().rotation(-15,0).to(0, 1, easeOutCubic),
    )

    yield* waitFor(30)
})
