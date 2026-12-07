import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic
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

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const cdPM_Friction = createRef<Code>()
    const cdCloseBracket = createRef<Code>()

    const nPlayer = createRef<Node>()
    const cPlayer = createRef<Circle>()
    const lPlayerVel = createRef<Line>()

    view.add(
        <>
            <Code ref={cdPM_Friction}
                code={`void PM_Friction ( void )`}
                fontFamily={jbmnf}
                opacity={0}
            />
            <Code ref={cdCloseBracket}
                code={`}`}
                fontFamily={jbmnf}
                opacity={0}
                offset={[-1,0]}
                position={() => [cdPM_Friction().x(), -cdPM_Friction().y()]}
            />
            <Node ref={nPlayer} x={-150}>
                <Line ref={lPlayerVel}
                    endArrow
                    arrowSize={50}
                    points={[[0,0], [600,0]]}
                    rotation={15}
                    lineWidth={() => dynamicWidth(30, lPlayerVel())}
                    lineCap={'round'}
                    stroke={c.pVel}
                    end={0}
                />
                <Circle ref={cPlayer}
                    size={100}
                    fill={'white'}
                    shadowColor={'black'}
                    shadowBlur={30}
                    scale={0}
                />
            </Node>
        </>
    )

    yield* waitUntil("ground friction")

    yield* slideIn(cdPM_Friction(), "up", 100, 1)

    yield* waitUntil("which scales down")

    yield* all(
        cdPM_Friction().code(`void PM_Friction ( void ) {`, 1),
        cdPM_Friction().offset([-1,0], 1),
        cdPM_Friction().position([-1920/2+100, -1080/2+100], 1),
        cdCloseBracket().opacity(1, 1),

        cPlayer().scale(1, 1),
        lPlayerVel().end(1, 1),
    )

    yield* waitUntil("fixed friction value")

    const lPlayerVelGhost = lPlayerVel().clone()
        .opacity(0.5)
        .zIndex(-1)
        .rotation(() => lPlayerVel().rotation())
    const cdVelSub = createRef<Code>()
    nPlayer().add(lPlayerVelGhost)
    nPlayer().add(
        <Code ref={cdVelSub}
            code={`vel -= friction`}
            position={() => tipOf(lPlayerVel()).add([20,-50])}
            offset={[-1,1]}
            opacity={0}
        />
    )

    yield* all(
        lPlayerVel().end(0.8, 1, easeOutCubic),
        cdVelSub().opacity(1, 1, easeOutCubic),
    )


    yield* waitUntil("typically 4")
    yield* cdVelSub().code(`vel -= 4`, 0.5)
    yield* waitUntil("multiplied by frametime")
    yield* cdVelSub().code(`vel -= 4 * frametime`, 0.5)

    yield* waitUntil("consistent")

    const tSpeedloss = createRef<Txt>()
    nPlayer().add(
        <Txt ref={tSpeedloss}
        position={[390,100]}
            text={"slowdown over 1s"}
            fontFamily={jbmnf}
            fill={mocha.Peach}
            opacity={0}
        />
    )

    yield* sequence(
        0.5,
        all(
            lPlayerVel().end(0.4, 1),
            lPlayerVel().rotation(0, 1),
            cdVelSub().opacity(0, 1),
            lPlayerVelGhost.stroke(mocha.Peach, 1),
        ),
        slideIn(tSpeedloss(), "up", 100, 1),
    )

    yield* waitFor(10)
})
