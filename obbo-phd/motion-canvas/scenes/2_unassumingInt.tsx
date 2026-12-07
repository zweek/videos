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

import {catppuccin, Colors, mocha} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {MoveFuncMinimal, Use, Touch} from '../presets/scripts'
const jbm = "JetBrains Mono"

export default makeScene2D(function* (view) {

    const cd = createRef<Code>()
    const mask = createRef<Rect>()
    const cdGrp = createRef<Node>()

    const a = createSignal(false)
    const b = createSignal(false)

    view.add(
        <>
            <Node ref={cdGrp} cache>
                <Rect ref={mask}
                    size={[1920,1080]} fill={"red"}
                />
                <Code ref={cd} code={MoveFuncMinimal}
                    fontFamily={jbm}
                    scale={.95}
                    compositeOperation={"source-in"}
                />
            </Node>
        </>
    )
    mask().filters.blur(20)

    yield* waitUntil("unassuming")
    yield* all(
        cd().offset([-.6,.15], 2),
        cd().scale(1.5, 2),
        chain(
            waitUntil("push"),
            cd().selection(word(11, 9,4), .7),
        ),
    )
    yield* waitUntil("combined")
    yield* all(
        cd().offset(cd().offset().add([0.4,0]), 1.5),
        chain(
            waitUntil("maxspeed"),
            cd().selection(word(11, 9,30), .7),
        ),
    )

    yield* waitUntil("which means")

    const and = createRef<Node>()
    const aCirc = createRef<Circle>()
    const bCirc = createRef<Circle>()
    const rCirc = createRef<Circle>()
    view.add(
        <Node ref={and} y={-150} opacity={0}>
            <Circle ref={aCirc} size={100} fill={() => a() ? mocha.Green : mocha.Red} x={-300}/>
            <Circle ref={bCirc} size={100} fill={() => b() ? mocha.Green : mocha.Red} x={300}/>
            <Txt text={"&&"} fill={mocha.Sky} fontFamily={jbm} scale={2}/>
            <Line lineWidth={10} stroke={"white"}
                points={[
                    [-380,-50],
                    [-380,-100],
                    [-1,-100],
                    [0,-180],
                    [1,-100],
                    [380,-100],
                    [380,-50],
                ]}
                radius={100}
                start={.5} end={.5}
            />
            <Circle ref={rCirc} size={100} fill={() => a() && b() ? mocha.Green : mocha.Red} y={-250}/>
        </Node>
    )

    yield* all(
        mask().offset([0,-1], 1),
        cd().y(100, 1),
        cd().selection(lines(11,11), 1),
        chain(
            waitUntil("both"),
            all(
                slideIn(and(), "down", 200, 1),
                and().children()[3].start(0, .7),
                and().children()[3].end(1, .7),
            ),
        ),
    )

    yield* waitUntil("must")
    const scaleFactor = 1.2
    const scaleSpeed = 0.4
    yield* sequence(
        1,
        all(
            a(true, 0),
            chain(
                aCirc().scale(scaleFactor,0),
                aCirc().scale(1,scaleSpeed, easeOutCubic),
            ),
        ),
        all(
            b(true, 0),
            chain(
                bCirc().scale(scaleFactor,0),
                bCirc().scale(1,scaleSpeed, easeOutCubic),
            ),
            chain(
                rCirc().scale(scaleFactor,0),
                rCirc().scale(1,scaleSpeed, easeOutCubic),
            ),
        ),
    )

    yield* waitUntil("next 2 lines")
    yield* all(
        cd().y(0, 1),
        cd().selection(lines(13,14), 1),
        cd().offset([.13,.23], .8),
        cd().scale(1.3, .8),
    )

    yield* waitUntil("scrolling")
    yield* all(
        mask().offset(0, 1),
        slideOut(and(), "up", 300, 1),
        cd().scale(1.1, 2),
        cd().offset([0,-.6], 2),
        cd().selection(DEFAULT, 1),
    )

    yield* waitUntil("follow chain")
    yield* all(
        cd().y(500,1),
    )

    yield* waitUntil("collides")
    const cdTouch = createRef<Code>()
    view.add(
        <Code ref={cdTouch} code={Touch} fontFamily={jbm} offset={[-1,0]} scale={1.2}
            selection={lines(1,1)} position={[-1920/2+50, -200]}
            opacity={0} 
        />
    )
    yield* all(
        slideIn(cdTouch(), "right", 200, 1),
        slideOut(cdGrp(), "down", 200, 1),
    )

    yield* waitUntil("use")
    const cdUse = createRef<Code>()
    view.add(
        <Code ref={cdUse} code={Use} fontFamily={jbm} offset={[-1,0]} scale={1.2}
            selection={lines(1,1)} position={[-1920/2+50, 200]}
            opacity={0} 
        />
    )
    yield* slideIn(cdUse(), "right", 200, 1)

    yield* waitUntil("looking")
    yield* all(
        cdTouch().selection([lines(1,1), lines(3,3)], 0.7),
        cdUse().selection([lines(1,1), lines(3,3)], 0.7),
    )

    yield* waitUntil("this")
    yield* all(
        cdTouch().code.edit(0.5)`
${remove(`void CPushable :: Touch( CBaseEntity *pOther ) {
    // ...`)}
    Move( pOther, 1 );
${remove(`}`)}
`,
        cdUse().code.edit(0.5)`
${remove(`void CPushable :: Use( CBaseEntity *pActivator, CBaseEntity *pCaller, USE_TYPE useType, float value ) {
    // ...`)}
    Move( pActivator, 0 );
${remove(`}`)}
`,
        cdTouch().selection(DEFAULT, 0.5),
        cdUse().selection(DEFAULT, 0.5),
        cdTouch().y(-400, 1),
        cdUse().y(-300, 1),
        cd().y(200),
        slideIn(cdGrp(), "up", 400, 1, easeInOutCubic),
    )

    yield* waitFor(10)
})
