import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeInCubic, easeOutCubic, easeInOutCubic, easeInOutSine,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, latte, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

import {framerateVsFrame, baseAccelSim} from "/data/obbosim_data.ts?url"

export default makeScene2D(function* (view) {

    // slowly draw a graph showing frame rate on the x axis
    // and frames to 2000 units on the y axis
    // text elements that update as the graph is being drawn
    // circle that's always at the tip of the line being drawn
    // based on csv obboData

    const edgePadding = 200
    const graphMaxXValue = createSignal(framerateVsFrame.length)
    const graphMaxYValue = createSignal(13)
    const graphXScale = createSignal(() => (1920 - 2*edgePadding) / graphMaxXValue())
    const graphYScale = createSignal(() => -(1080 - 2*edgePadding) / graphMaxYValue())
    const obboData = framerateVsFrame.map(p => {
        return [
            p[0] * graphXScale(),
            p[1] * graphYScale(),
        ]
    })

    const lGraph = createRef<Line>()
    const lyAxis = createRef<Line>()
    const lxAxis = createRef<Line>()

    const yAxisValues: Txt[] = []

    const title = createRef<Txt>()
    const tNumOfFrames = createRef<Text>()
    const tFramerate = createRef<Text>()

    const drawGraph = createSignal(0)

    view.add(
        <>
            <Txt ref={title}
                text={"Time until entity reaches 2000u per Framerate"}
                fontFamily={jbm}
                fill={'white'}
                offset={[-1,4]}
                scale={0.8}
                position={() => tipOf(lyAxis())}
                opacity={0}
            />
            <Line ref={lGraph}
                points={() => obboData}
                stroke={c.t}
                lineWidth={() => dynamicWidth(10, lGraph())}
                lineCap={'round'}
                position={[-1920/2+edgePadding, 1080/2-edgePadding]}
                start={1}
            >
                <Rect
                    position={() => lGraph().getPointAtPercentage(lGraph().start()).position}
                    offset={() => [
                        (lGraph().start()-0.5) * 2.5,
                        -1.5
                    ]}
                    size={[100,100]}
                    opacity={0}
                >
                    <Txt
                        text={() => `${Math.ceil(lGraph().getPointAtPercentage(lGraph().start()).position.y/graphYScale())}`}
                        fontFamily={jbm}
                        fontWeight={800}
                        fill={c.t}
                    />
                </Rect>
            </Line>
            <Line ref={lyAxis}
                points={[
                    [-1920/2 + edgePadding, 1080/2 - edgePadding],
                    [-1920/2 + edgePadding, -1080/2 + edgePadding],
                ]}
                stroke={'white'}
                lineWidth={() => dynamicWidth(15, lxAxis())}
                lineCap={'round'}
                end={() => drawGraph()}
            >
                <Rect
                    topLeft={() => lyAxis().getPointAtPercentage(drawGraph()).position}
                    size={[400,100]}
                    opacity={0}
                >
                    <Latex
                        tex={`\\phantom{g}f`}
                        fontSize={53}
                        bottomLeft={() => tNumOfFrames().bottomRight()}
                        fill={c.t}
                    />
                    <Txt ref={tNumOfFrames}
                        fontFamily={jbm}
                        text={'# of Frames'}
                        fill={'white'}
                    />
                </Rect>
                {range(3).map(i => (
                    <Txt ref={makeRef(yAxisValues, i)}
                        text={() => (i*5).toString()}
                        offset={[1,0]}
                        fontFamily={jbm}
                        fill={'white'}
                        position={() => lyAxis().getPointAtPercentage(drawGraph() * (i*5)/graphMaxYValue()).position.sub([30,0])}
                        opacity={() => drawGraph()*drawGraph()}
                    />
                ))}
            </Line>
            <Line ref={lxAxis}
                points={[
                    [-1920/2 + edgePadding, 1080/2 - edgePadding],
                    [1920/2 - edgePadding, 1080/2 - edgePadding],
                ]}
                stroke={'white'}
                lineWidth={() => dynamicWidth(15, lxAxis())}
                lineCap={'round'}
                end={() => drawGraph()}
            >
                <Rect
                    bottomRight={() => lxAxis().getPointAtPercentage(drawGraph()).position}
                    size={[400,150]}
                    opacity={() => drawGraph()*drawGraph()}
                >
                    <Txt ref={tFramerate}
                        fontFamily={jbm}
                        text={'Framerate'}
                        fill={'white'}
                    />
                    <Latex
                        tex={`\\phantom{g}r`}
                        fontSize={50}
                        bottomLeft={() => tFramerate().bottomRight()}
                        fill={c.dt}
                    />
                </Rect>
                {range(6).map(i => (
                    <Txt
                        text={(i*20).toString()}
                        fontFamily={jbm}
                        fill={'white'}
                        position={() => lxAxis().getPointAtPercentage(drawGraph()/100*i*20).position.add([0,70])}
                        offset={[1,0]}
                        opacity={() => drawGraph()*drawGraph()}
                    />
                ))}
            </Line>
        </>
    )

    yield* drawGraph(1, 1)

    yield* waitUntil("number of frames")
    yield* all(
        sequence(
            0.3,
            slideIn(tNumOfFrames().parent(), "l", 100, 1),
            slideIn(title(), "l", 100, 1),
        ),
        lGraph().start(0, 5, easeInOutSine),
        lGraph().children()[0].opacity(1, 1),
    )

    yield* waitUntil("after all")
    yield* all(
        slideOut(title(), "u", 100, 0.5),
        slideOut(lGraph().children()[0], "d", 100, 0.5),
        lGraph().end(0, 0.5, easeInCubic),
        graphMaxYValue(14, 1),
    )

    title().text("Time until entity reaches 320u per Framerate")
    const baseAccelData = baseAccelSim.map(p => {
        return [
            p[0] * graphXScale(),
            p[1] * graphYScale(),
        ]
    })
    lGraph().points(() => baseAccelData)
    lGraph().start(1)
    lGraph().end(1)

    yield* all(
        slideIn(title(), "d", 100, 0.5),
        lGraph().start(0, 3, easeInOutSine),
    )

    // "so that in real time, the acceleration stays consistent"
    // fusion drawn arrows w/ jbm text "~0.14s" at the top & bottom of the graph
    
    yield* waitUntil("it takes")
    tNumOfFrames().parent().topLeft(() => lyAxis().getPointAtPercentage(drawGraph()).position)
    tNumOfFrames().parent().opacity(() => drawGraph() * drawGraph())
    lyAxis().children()[1].opacity(() => drawGraph() * drawGraph())
    yield* all(
        slideOut(title(), "u", 100, 0.7),
        lGraph().end(0, 0.6, easeInCubic),
        drawGraph(0, 0.7, easeInCubic),
    )

    const lowFrames: Rect[] = []
    const highFrames: Rect[] = []

    const tlLowFrames = createRef<Txt>()
    const tlHighFrames = createRef<Txt>()

    const tFrametimeLowFrames = createRef<Txt>()
    const tFrametimeHighFrames = createRef<Txt>()

    view.add(
        <>
        {range(4).map(i => (
            <Rect ref={makeRef(lowFrames, i)}
                size={[150,150]}
                offset={() => [-i*2 - 1,0]}
                position={[
                    -1920/3,
                    -1080/4
                ]}
                fill={latte.Flamingo}
                opacity={0}
            >
                <Rect
                    size={() => lowFrames[i].size()}
                    stroke={'white'}
                    lineWidth={10}
                    shadowBlur={80}
                    shadowColor={'black'}
                />
            </Rect>
        ))}
        {range(10).map(i => (
            <Rect ref={makeRef(highFrames, i)}
                size={[150,150]}
                offset={() => [-i*2 - 1,0]}
                position={[
                    -1920/3,
                    1080/4
                ]}
                stroke={'white'}
                fill={latte.Rosewater}
                lineWidth={10}
                opacity={0}
            >
                <Rect
                    size={() => highFrames[i].size()}
                    stroke={'white'}
                    lineWidth={10}
                    shadowBlur={80}
                    shadowColor={'black'}
                />
            </Rect>
        ))}
        <Txt ref={tlLowFrames}
            text={"High Framerate"}
            fontFamily={jbm}
            fill={'white'}
            position={highFrames[0].position().sub([0,150])}
            offset={[-1,0]}
            opacity={0}
        />
        <Txt ref={tlHighFrames}
            text={"Low Framerate"}
            fontFamily={jbm}
            fill={'white'}
            position={lowFrames[0].position().sub([0,150])}
            offset={[-1,0]}
                opacity={0}
        />
        <Txt ref={tFrametimeHighFrames}
            text={() => `${(highFrames[0].width()/11).toFixed(1)}ms`}
            fontFamily={jbm}
            fill={c.dt}
            position={() => highFrames[9].middle().add([0,150])}
                opacity={0}
        />
        <Txt ref={tFrametimeLowFrames}
            text={() => `${(lowFrames[0].width()/11).toFixed(1)}ms`}
            fontFamily={jbm}
            fill={c.dt}
            position={() => lowFrames[3].middle().add([0,150])}
                opacity={0}
        />
        </>
    )
    yield* all(
        sequence(
            0.05,
            ...highFrames.map(n => slideIn(n, "l", 100, 1)),
            slideIn(tFrametimeHighFrames(), "u", 100, 1),
        ),
        sequence(
            0.05,
            ...lowFrames.map(n => slideIn(n, "l", 100, 1)),
            slideIn(tFrametimeLowFrames(), "u", 100, 1),
        ),
        slideIn(tlLowFrames(), "r", 100, 1),
        slideIn(tlHighFrames(), "r", 100, 1),
    )
    yield* sequence(
        0.3,
        all(
            ...lowFrames.map(n => n.width(1280 / 4, 3)),
            ...highFrames.map(n => n.width(1280 / 10, 3)),
        ),
        all(
            ...lowFrames.map(n => n.fill(c.t, 3)),
            ...highFrames.map(n => n.fill(c.t, 3)),
        ),
    )

    yield* waitFor(50)
})
