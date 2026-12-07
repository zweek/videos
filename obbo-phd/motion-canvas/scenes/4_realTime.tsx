import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine, easeOutSine,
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

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

import {framerateVsFrame, baseAccelSim} from "/data/obbosim_data.ts?url"

export default makeScene2D(function* (view) {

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

    const realTimeData = framerateVsFrame.map(p => {
        return () => [
            p[0] * graphXScale(),
            p[1] / p[0] * graphYScale(),
        ]
    })

    const lGraph = createRef<Line>()
    const lxAxis = createRef<Line>()
    const lyAxis = createRef<Line>()

    const yAxisValues: Txt[] = []

    const tNumOfFrames = createRef<Txt>()
    const inSeconds = createRef<Txt>()
    const tFramerate = createRef<Txt>()

    const drawGraph = createSignal(1)
    
    const grp = createRef<Node>()
    const pickedPointLine = createRef<Line>()
    const pickedPointT = createRef<Rect>()

    const cPoints: Circle[] = []
    const incrementLines: Line[] = []

    view.add(
        <Node ref={grp}
            scale={2}
            position={[1000,500]}
        >
            {range(13).map(i => (
                <Line ref={makeRef(incrementLines, i)}
                    points={[
                        [-1920/2 + edgePadding, 0],
                        [1920/2 - edgePadding, 0],
                    ]}
                    lineWidth={2}
                    stroke={'white'}
                    opacity={0.1}
                    y={(i+1) * graphYScale() + (1080/2 - edgePadding)}
                />
            ))}
            <Line ref={lGraph}
                points={() => obboData}
                stroke={c.t}
                lineWidth={() => dynamicWidth(5, lGraph())}
                lineCap={'round'}
                position={[-1920/2+edgePadding, 1080/2-edgePadding]}
                start={0}
            />
            {range(obboData.length).map(i => (
                <Circle ref={makeRef(cPoints, i)}
                    position={lGraph().parsedPoints()[i].add(lGraph().position())}
                    size={11}
                    fill={c.t}
                />
            ))}
            <Line ref={pickedPointLine}
                position={lGraph().position().add(lGraph().points()[45])}
                points={[[0,0],[0,-70]]}
                lineWidth={() => dynamicWidth(3, pickedPointLine())}
                lineCap={'round'}
                stroke={'white'}
                zIndex={-1}
                end={0}
            />
            <Rect layout ref={pickedPointT}
                position={() => tipOf(pickedPointLine())}
                offset={[0,1.3]}
                opacity={0}
                fontFamily={jbm}
                fontSize={35}
                gap={20}
            >
                <Txt
                    text={'10'}
                    fill={c.t}
                    width={0}
                />
                <Txt
                    text={'*'}
                    fill={'white'}
                    width={0}
                    opacity={0}
                />
                <Txt
                    text={'1/45'}
                    fill={c.dt}
                    width={0}
                    opacity={0}
                />
            </Rect>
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
                <Rect layout
                    topLeft={() => tipOf(lyAxis()).add([50,0])}
                    size={[700,100]}
                    gap={50}
                >
                    <Txt ref={tNumOfFrames}
                        fontFamily={jbm}
                        text={'# of Frames'}
                        fill={'white'}
                    />
                    <Latex
                        tex={`\\vphantom{g}f`}
                        fontSize={53}
                        fill={c.t}
                    />
                    <Txt ref={inSeconds}
                        text={'in seconds'}
                        fontFamily={jbm}
                        fill={'white'}
                        scale={0.6}
                        offset={[-1,0]}
                        opacity={0}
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
                        opacity={() => drawGraph()*drawGraph()}
                    />
                ))}
            </Line>
        </Node>
    )

    yield* all(
        grp().x(300, 3, easeOutSine),
        chain(
            waitUntil("reach 2000"),
            all(
                pickedPointT().opacity(1, 1),
                pickedPointT().scale(0.6,0).to(1, 1),
                sequence(
                    1,
                    pickedPointLine().end(1, 1),
                    pickedPointLine().start(1, 0.5),
                ),
                chain(
                    waitUntil("by corresponding"),
                    sequence(
                        0.1,
                        all(
                            pickedPointT().children()[0].width(40, 1),
                            pickedPointT().children()[1].opacity(1, 1),
                        ),
                        all(
                            pickedPointT().children()[1].width(20, 1),
                            pickedPointT().children()[2].width(60, 1),
                            pickedPointT().children()[2].opacity(1, 1),
                        ),
                    )
                )
            )
        )
    )

    yield* waitUntil("plot those values")
    yield* all(
        // yAxisValues.opacity(0, 0),
        slideOut(tNumOfFrames().parent(), "u", 100, 1),
        grp().scale(1, 2),
        grp().position([0,0], 2),
        lGraph().start(1, 1),
        sequence(
            0.1,
            ...incrementLines.reverse().map(n => n.end(0, 0.5)),
        ),
        sequence(
            0.005,
            ...cPoints.map(n => n.scale(0, 0.5)),
        ),
        sequence(
            0.1,
            ...pickedPointT().children().map(n => n.opacity(0, 0.5)),
        )
    )
    tNumOfFrames().text("Real time")
    tNumOfFrames().parent().children()[1].tex(`\\vphantom{f}t`)
    inSeconds().opacity(1)
    lGraph().points(() => realTimeData),
    lGraph().lineWidth(() => dynamicWidth(10, lGraph()))

    yield* all(
        graphMaxYValue(7, 1),
        yAxisValues[2].opacity(0, 0.6),
        slideIn(tNumOfFrames().parent(), "d", 100, 1),
        lGraph().start(0, 3),
    )

    // In fact, if we multiply the number of frames it takes to reach 2000 units
    // by the corresponding frametime and plot those values on a graph,
    // we can see that in real time, it actually takes longer for the box to
    // accelerate as the framerate goes down.

    yield* waitFor(10)
})
