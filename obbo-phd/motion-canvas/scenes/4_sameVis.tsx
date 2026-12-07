import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine, easeOutElastic, linear, easeOutQuint, easeOutCirc, easeInOutQuint,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {PlotGraph} from '../components/PlotGraph'
import {Measure} from '../components/Measure'
import {Bracket} from '../components/Bracket'

import {catppuccin, Colors, mocha, latte, c} from '../presets/consts'
import {slideIn, slideOut, wiggleSine} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {boxFrames, framerateVsFrame, framerateVsDist, framerateVsTimingWindow} from '/data/obbosim_data.ts?url'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const box = createRef<Rect>()

    const traceLine = createRef<Line>()
    const traceSegments : Line[] = []
    const segmentCircles : Circle[] = []

    const lineRoundingOffset = createSignal(0)
    const fps = createSignal(48)

    const fpsCounter = createRef<Txt>()
    const framesPlot = createRef<PlotGraph>()
    const plotEarlier = createRef<PlotGraph>()

    const tFrames : Txt[] = []
    let sigFrameVels = []

    const cutoffLine = createRef<Line>()

    view.add(
        <>
            <Line ref={traceLine}
                position={[-700,-200]}
                points={() => [
                    [0,0],
                    [1000 + (100 - fps())*20,0]
                ]}
                stroke={c.bDist}
                lineWidth={30}
                end={0}
            >
                <Rect ref={box}
                    size={150}
                    stroke={'white'}
                    lineWidth={() => dynamicWidth(10, box())}
                    lineCap={'round'}
                    radius={10}
                />
                {range(boxFrames.length-1).map(i => (
                    <Line ref={makeRef(traceSegments, i)}
                        points={() => [
                            traceLine().getPointAtPercentage(boxFrames[i][1]/boxFrames[boxFrames.length-1][1]).position,
                            traceLine().getPointAtPercentage(boxFrames[i+1][1]/boxFrames[boxFrames.length-1][1]).position
                        ]}
                        lineWidth={20}
                        stroke={() => i % 2 ? mocha.Blue : c.bDist}
                    />
                ))}
                {range(boxFrames.length).map(i => (
                    <Node>
                        <Circle ref={makeRef(segmentCircles, i)}
                            size={30}
                            fill={'white'}
                            position={() => {
                                return i == boxFrames.length-1 ? traceSegments[i-1].parsedPoints()[1] : traceSegments[i].parsedPoints()[0]}
                            }
                            shadowColor={'black'}
                            shadowBlur={10}
                        />
                        <Txt ref={makeRef(tFrames, i)}
                            position={() => segmentCircles[i].position()}
                            offset={[-1,-2]}
                            text={() => `${Math.ceil(sigFrameVels[i]())}u`}
                            fontFamily={jbm}
                            fill={c.bVel}
                            fontWeight={700}
                            opacity={0}
                        />
                    </Node>
                ))}
                <Line ref={cutoffLine}
                    position={() => segmentCircles[segmentCircles.length-4].position()}
                    points={[[0,-100],[0,100]]}
                    lineWidth={() => dynamicWidth(10, cutoffLine())}
                    stroke={mocha.Green}
                    lineDash={[10,25]}
                    lineCap={'round'}
                />
            </Line>
            <Txt ref={fpsCounter}
                text={() => `${parseInt(fps())} fps`}
                fill={mocha.Peach}
                fontFamily={jbm}
                fontSize={52}
                fontWeight={700}
                position={[0,-400]}
            />
            <PlotGraph ref={framesPlot}
                position={[0,200]}
                size={[1920-200,1080/2.5]}
                plot={framerateVsDist}
                plotStroke={c.dt}
                xRange={[20,90]}
                yRange={[30,400]}
                fontFamily={jbm}
                xLabelIncrement={10}
                xSubdivIncrement={() => fps()}
                yLabelIncrement={1000}
                ySubdivIncrement={1000}
            >
                <Line
                    points={() => [framesPlot().bottom().sub(framesPlot().position()), framesPlot().top().sub(framesPlot().position())]}
                    stroke={mocha.Peach}
                    lineWidth={10}
                    lineCap={'round'}
                    lineDash={[30,50]}
                    x={() => framesPlot().children()[4].children()[1].points()[0][0]}
                    shadowBlur={15}
                    shadowColor={'black'}
                />
                <PlotGraph ref={plotEarlier}
                    plotOnly
                    size={() => framesPlot().size()}
                    plot={framerateVsDist}
                    xRange={[40,100]}
                    yRange={[30,200]}
                    opacity={0.5}
                    zIndex={-1}
                    plotStart={1}
                />
            </PlotGraph>
        </>
    )
    yield* framesPlot().drawAxes(0)
    range(segmentCircles.length).map(i => sigFrameVels[i] = createSignal(2000))
    tFrames[9].opacity(1).offset([1.5,-2]).fill(mocha.Green)
    tFrames[10].opacity(0.5).fill(mocha.Red)
    segmentCircles[10].opacity(0.5).fill(mocha.Red)
    traceSegments[9].opacity(0.5).stroke(mocha.Red)
    segmentCircles.slice(11, segmentCircles.length).map(n => n.opacity(0))
    traceSegments.slice(10, traceSegments.length).map(n => n.opacity(0))

    yield* all(
        cutoffLine().end(0, 1),
        tFrames[tFrames.length-4].offset([-1,-2], 1),
        ...tFrames.map(n => n.opacity(0, 1)),
        ...segmentCircles.map(n => n.opacity(1, 1)),
        ...segmentCircles.map(n => n.fill('white', 1)),
        ...traceSegments.map(n => n.opacity(1, 1)),
        ...traceSegments.map(n => n.stroke(() => traceSegments.indexOf(n) % 2 ? mocha.Blue : c.bDist, 1)),
        fps(100, 1),
        framesPlot().xRange([40,100], 1),
        framesPlot().yRange([-1,6], 1),
        framesPlot().plotEnd(0, 1),
    )
    cutoffLine().remove()

    framesPlot().plot(framerateVsTimingWindow)

    yield* all(
        framesPlot().plotEnd(1, 1),
    )

    yield* waitUntil("all we need to do")
    yield* all(
        sequence( 0.05, ...segmentCircles.reverse().map(n => n.size(0, 0.5)) ),
        sequence( 0.05, ...traceSegments.reverse().map(n => n.end(0, 0.5)) ),
    )
    segmentCircles.map(n => n.parent().remove())
    traceSegments.map(n => n.remove())

    yield* waitUntil("look at the frames")

    const reach = createRef<Circle>()

    const accelTrace = createRef<Line>()

    const maxspeedTrace = createRef<Line>()
    const maxspeedBracket = createRef<Bracket>()
    const maxspeedLabel = createRef<Txt>()
    const maxspeedTraces : Line[] = []
    const maxspeedTraceCircs : Circle[] = []

    const mask = createRef<Rect>()

    const fudgeScalar = createSignal(20)
    traceLine().add(
        <>
            <Node cache>
                <Rect ref={mask}
                    size={[2000,400]}
                    fill={'red'}
                />
                <Circle ref={reach}
                    size={0}
                    lineWidth={15}
                    lineDash={[20,40]}
                    lineCap={'round'}
                    stroke={mocha.Green}
                    compositeOperation={'source-in'}
                />
            </Node>
            <Line ref={accelTrace}
                points={() => [
                    [0,0],
                    [maxspeedTrace().x(),0]
                ]}
                stroke={c.bDist}
                lineWidth={20}
                end={0}
            />
            <Line ref={maxspeedTrace}
                x={() => 200 + (100 - fps())*fudgeScalar()}
                points={[[0,0],[850,0]]}
            >
                {range(6).map(i => (
                    <Line ref={makeRef(maxspeedTraces, i)}
                        points={() => [
                            maxspeedTrace().getPointAtPercentage(i/6).position,
                            maxspeedTrace().getPointAtPercentage((i+1)/6).position
                        ]}
                        stroke={mocha.Red}
                        lineWidth={20}
                        end={0}
                    />
                ))}
                <Bracket ref={maxspeedBracket}
                    startPoint={() => maxspeedTrace().points()[0]}
                    endPoint={() => maxspeedTrace().points()[1]}
                    y={40}
                    end={0}
                />
                <Txt ref={maxspeedLabel}
                    text={"2000u"}
                    fontFamily={jbm}
                    fill={mocha.Red}
                    position={() => maxspeedBracket().children()[0].getPointAtPercentage(0.5).position}
                    offset={[0,-3]}
                    opacity={0}
                />
            </Line>
            {range(8).map(i => (
                <Circle ref={makeRef(maxspeedTraceCircs, i)}
                    size={30}
                    fill={'white'}
                    shadowColor={'black'}
                    shadowBlur={20}
                    position={() => {
                        switch ( i ) {
                            case 0: return [0,0]
                            default: return maxspeedTrace().getPointAtPercentage((i-1)/6).position.add(maxspeedTrace().position())
                        }
                    }}
                    scale={0}
                />
            ))}
        </>
    )
    mask().filters.blur(20)

    yield* all(
        accelTrace().end(1, 1),
        sequence( 0.1, ...maxspeedTraces.map(n => n.end(1, 1)) ),
        sequence( 0.1, ...maxspeedTraceCircs.map(n => n.scale(1, 1)) ),
    )

    yield* sequence(
        0.5,
        maxspeedBracket().end(1, 1),
        slideIn(maxspeedLabel(), 'd', 30, 1),
    )

    yield* all(
        slideOut(maxspeedLabel(), 'd', 100, 1),
        maxspeedBracket().children()[0].start(1, 1),
        reach().size(1910, 1),
    )

    yield* sequence(
        0.5,
        ...maxspeedTraces.slice(0,5).map(n => n.stroke(mocha.Green, 0.3)),
        maxspeedTraces[5].y(15, 0.05, easeOutCubic).to(-10, 0.1).to(5, 0.15).to(0, 0.2),
    )

    yield* waitUntil("as the framerate decreases")
    yield* fps(98, 3)

    yield* waitUntil("player's reach")
    yield* fps(97, 1, easeOutCubic)

    yield* waitUntil("discard")
    yield* all(
        maxspeedTraces[4].stroke(latte.Red, 0).to(mocha.Red, 0.3),
        maxspeedTraces[4].lineWidth(30, 0).to(20, 0.5, easeOutCubic),
    )

    yield* waitUntil("remember")
    yield* all(
        fps(90, 3),
        maxspeedTraces[5].end(0, 1),
        maxspeedTraceCircs[7].scale(0, 1),
        chain(
            waitUntil("threshold1"),
            all(
                maxspeedTraces[3].stroke(latte.Red, 0).to(mocha.Red, 0.3),
                maxspeedTraces[3].lineWidth(30, 0).to(20, 0.5, easeOutCubic),
            )
        ),
        chain(
            waitUntil("at the thresholds"),
            all(
                plotEarlier().plotStart(0.9, 1),
                maxspeedTraces[4].end(0, 1),
                maxspeedTraceCircs[6].scale(0, 1),
            ),
        ),
    )

    yield* waitUntil("one frame back")
    const maxspeedTracesLeft : Line[] = []
    const maxspeedTraceCircsLeft : Circle[] = []
    maxspeedTrace().add(
        <>
        {range(3).map(i => (
            <>
                <Line ref={makeRef(maxspeedTracesLeft, i)}
                    points={() => [
                        [-maxspeedTraces[0].arcLength() * i, 0],
                        [-maxspeedTraces[0].arcLength() * (i+1), 0]
                    ]}
                    stroke={mocha.Green}
                    lineWidth={20}
                    end={0}
                />
                <Circle ref={makeRef(maxspeedTraceCircsLeft, i)}
                    position={() => [-maxspeedTraces[0].arcLength() * (i+1), 0] }
                    size={30}
                    fill={'white'}
                    shadowColor={'black'}
                    shadowBlur={20}
                    zIndex={1}
                    scale={0}
                />
            </>
        ))}
        </>
    )
    yield* all(
        fps(89, 0.5, easeOutCubic),
        maxspeedTracesLeft[0].end(1, 0.5, easeOutCubic),
        maxspeedTracesLeft[0].stroke(latte.Green, 0).to(mocha.Green, 0.5),
        maxspeedTracesLeft[0].lineWidth(30, 0).to(20, 0.5, easeOutCubic),
        maxspeedTraceCircsLeft[0].scale(1, 0.5, easeOutCubic),
    )

    // "acting on opposite sides" blender arrows

    yield* waitUntil("particularly interesting")
    
    yield* all(
        fudgeScalar(18.4, 3),
        fps(67, 4),

        chain(
            waitUntil("threshold2"),
            all(
                maxspeedTraces[2].stroke(latte.Red, 0).to(mocha.Red, 0.3),
                maxspeedTraces[2].lineWidth(30, 0).to(20, 0.5, easeOutCubic),
                maxspeedTraces[3].end(0, 0.5),
                maxspeedTraceCircs[5].scale(0, 0.5),
            ),
            waitUntil("threshold3"),
            all(
                maxspeedTraces[1].stroke(latte.Red, 0).to(mocha.Red, 0.3),
                maxspeedTraces[1].lineWidth(30, 0).to(20, 0.5, easeOutCubic),
                maxspeedTraces[2].end(0, 0.5),
                maxspeedTraceCircs[4].scale(0, 0.5),
            ),
        ),
    )
    yield* fps(66, 0.5, easeOutCubic)

    yield* waitUntil("lose one")
    yield* all(
        maxspeedTraces[0].stroke(latte.Red, 0).to(mocha.Red, 0.3),
        maxspeedTraces[0].lineWidth(30, 0).to(20, 0.5, easeOutCubic),
        maxspeedTraces[1].end(0, 0.5),
        maxspeedTraceCircs[3].scale(0, 0.5),
    )

    yield* waitUntil("get one back")
    yield* all(
        maxspeedTracesLeft[1].end(1, 0.5, easeOutCubic),
        maxspeedTracesLeft[1].stroke(latte.Green, 0).to(mocha.Green, 0.5),
        maxspeedTracesLeft[1].lineWidth(30, 0).to(20, 0.5, easeOutCubic),
        maxspeedTraceCircsLeft[1].scale(1, 0.5, easeOutCubic),
    )

    // "timing window doesnt change" blender hand written text -1 + 1 = 0

    yield* waitFor(10)
})

