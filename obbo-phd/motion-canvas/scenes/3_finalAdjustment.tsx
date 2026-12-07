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

import {sim3} from "/data/obbosim_data.ts?url"
import {parseCsv} from "../utils/csv"

const csv = parseCsv(sim3, ",")

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const edgePadding = 200
    const graphMaxXValue = createSignal(csv.length-1)
    const graphMaxYValue = createSignal(230)
    const graphXScale = createSignal(() => (1920 - 2*edgePadding) / graphMaxXValue())
    const graphYScale = createSignal(() => -(1080 - 2*edgePadding) / graphMaxYValue())
    const dataBoxDist = csv.slice(1).map(p => {
        return [
            p[0] * graphXScale(),
            p[3] * graphYScale(),
        ]
    })
    const dataPlayerDist = csv.slice(1).map(p => {
        return [
            p[0] * graphXScale(),
            p[2] * graphYScale(),
        ]
    })

    const graphMask = createRef<Rect>()
    const lPlayerDist = createRef<Line>()
    const lBoxDist = createRef<Line>()
    const lyAxis = createRef<Line>()
    const lxAxis = createRef<Line>()

    const tDist = createRef<Txt>()
    const tFrame = createRef<Txt>()

    const drawGraph = createSignal(0)

    view.add(
        <Node cache>
            <Rect ref={graphMask}
                size={[1920,1080]}
                x={1920/2}
                offset={[1,0]}
                fill={'red'}
            />
            <Node compositeOperation={'source-in'}>
                <Line ref={lBoxDist}
                    points={dataBoxDist}
                    stroke={c.bDist}
                    lineWidth={() => dynamicWidth(10, lPlayerDist())}
                    lineCap={'round'}
                    position={[-1920/2+edgePadding, 1080/2-edgePadding]}
                    end={0}
                >
                    <Rect
                        position={() => lBoxDist().getPointAtPercentage(lBoxDist().end()).position}
                        size={50}
                        fill={'white'}
                        radius={10}
                        opacity={() => lBoxDist().end()}
                        shadowBlur={30}
                        shadowColor={'black'}
                    />
                </Line>
                <Line ref={lPlayerDist}
                    points={dataPlayerDist}
                    stroke={c.pDist}
                    lineWidth={() => dynamicWidth(10, lPlayerDist())}
                    lineCap={'round'}
                    position={[-1920/2+edgePadding, 1080/2-edgePadding]}
                    end={0}
                >
                    <Circle
                        position={() => lPlayerDist().getPointAtPercentage(lPlayerDist().end()).position}
                        size={50}
                        fill={'white'}
                        opacity={() => lPlayerDist().end()}
                        shadowBlur={30}
                        shadowColor={'black'}
                    />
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
                        size={[300,0]}
                        opacity={() => drawGraph()*drawGraph()}
                    >
                        <Txt ref={tDist}
                            fontFamily={jbm}
                            text={'Distance'}
                            fill={'white'}
                        />
                    </Rect>
                    {range(3).map(i =>(
                        <Txt
                            text={() => (i * graphMaxYValue() / 2).toString()}
                            fontFamily={jbm}
                            fill={'white'}
                            position={() => lyAxis().getPointAtPercentage(drawGraph()/graphMaxYValue()*i*115).position.sub([50,0])}
                            offset={[1,0]}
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
                        size={[0,120]}
                        opacity={() => drawGraph()*drawGraph()}
                    >
                        <Txt ref={tFrame}
                            offset={[1,0]}
                            fontFamily={jbm}
                            text={'Frame'}
                            fill={'white'}
                        />
                    </Rect>
                    {range(5).map(i => (
                        <Txt
                            text={(i*5).toString()}
                            fontFamily={jbm}
                            fill={'white'}
                            position={() => lxAxis().getPointAtPercentage(drawGraph()/20*i*5).position.add([0,70])}
                            offset={[1,0]}
                            opacity={() => drawGraph()*drawGraph()}
                        />
                    ))}
                </Line>
            </Node>
        </Node>
    )
    graphMask().filters.blur(50)

    yield* waitUntil("now mirrors")

    yield* sequence(
        0.05,
        drawGraph(1, 1),
        lBoxDist().end(1, 1.5),
        lPlayerDist().end(1, 1.5),
    )

    yield* waitUntil("extended")

    const lEffectiveDist = createRef<Line>()
    view.add(
        <Line ref={lEffectiveDist}
            points={[
                [350,230],
                [350,0]
            ]}
            lineWidth={() => dynamicWidth(15, lEffectiveDist())}
            stroke={c.pReach}
            lineCap={'round'}
            endArrow startArrow
            start={0.5} end={0.5}
            lineDash={[30,40]}
        />
    )

    yield* all(
        lEffectiveDist().start(0,1),
        lEffectiveDist().end(1,1),
    )

    const lines: Rect[] = []
    const hl = createRef<Rect>()
    const table = createRef<Node>()

    view.add(
        <Node ref={table} position={[-500,250]} scale={0.9} opacity={0}>
            <Rect ref={hl}
                width={() => lines[0].width()}
                height={70}
                fill={Colors.MINT_GREEN}
                radius={10}
                y={() => lines[1].y()}
                opacity={0.5}
            />
            <Rect layout direction={'column'} shadowColor={'black'} shadowBlur={15}>
                {range(csv.length).map(i => (
                    <Rect ref={makeRef(lines, i)} padding={[8,0]}>
                        <Rect width={200} justifyContent={"right"} padding={[0,50]}>
                            <Txt // frame
                                text={csv[i][0]}
                                fontFamily={jbmnf}
                                fill={i == 0 ? c.t : 'white'}
                            />
                        </Rect>
                        <Rect width={360} justifyContent={"right"} padding={[0,50]}>
                            <Txt // box velocity
                                text={csv[i][1]}
                                fontFamily={jbmnf}
                                fill={i == 0 ? c.bVel : 'white'}
                            />
                        </Rect>
                        <Rect width={300} justifyContent={"left"}>
                            <Txt // effective distance
                                text={i == 0 ? csv[i][4] : parseFloat(csv[i][4]).toFixed(2)}
                                fontFamily={jbmnf}
                                fill={i == 0 ? c.pReach : 'white'}
                            />
                        </Rect>
                    </Rect>
                ))}
            </Rect>
        </Node>
    )

    yield* waitUntil("first reaches")

    yield* sequence(
        0.5,
        graphMask().size([1920/2, 1080], 1),
        slideIn(table(), 'r', 300, 1)
    )

    yield* waitUntil("only traveled")
    yield* all(
        hl().y(() => lines[13].y(), 1.5),
        table().y(0, 1.5),
    )

    yield* waitUntil("stays in range")
    yield* all(
        hl().y(() => lines[15].y(), 1.5),
        hl().height(70*5+10, 1.5),
        table().y(-100, 1.5),
    )

    // "50 milliseconds"
    // blender arrow & hand writing

    yield* waitFor(50)
})
