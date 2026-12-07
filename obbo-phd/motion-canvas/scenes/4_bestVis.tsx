import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine, easeOutElastic, linear, easeOutQuint, easeOutCirc,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {PlotGraph} from '../components/PlotGraph'
import {Measure} from '../components/Measure'

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut, wiggleSine} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {boxFrames, framerateVsFrame, framerateVsDist, framerateVsTimingWindow} from '/data/obbosim_data.ts?url'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const traceSegments : Line[] = []
    const distances : Txt[] = []

    const traceLine = createRef<Line>()
    const box = createRef<Rect>()

    const boxProgress = createSignal(0)
    const lineRoundingOffset = createSignal(0)
    const fps = createSignal(100)

    view.add(
        <>
            <Line ref={traceLine}
                x={-700}
                points={() => [
                    [0,0],
                    [1000 + (100 - fps())*20,0]
                ]}
                stroke={c.bDist}
                lineWidth={30}
                end={() => boxProgress()}
            >
                <Rect ref={box}
                    size={150}
                    stroke={'white'}
                    lineWidth={() => dynamicWidth(10, box())}
                    lineCap={'round'}
                    radius={10}
                    position={() => traceLine().getPointAtPercentage(boxProgress()).position}
                    end={0}
                />
                {range(boxFrames.length-1).map(i => (
                    <Node>
                        <Line ref={makeRef(traceSegments, i)}
                            points={() => [
                                traceLine().getPointAtPercentage(boxFrames[i][1]/boxFrames[boxFrames.length-1][1]).position,
                                traceLine().getPointAtPercentage(boxFrames[i+1][1]/boxFrames[boxFrames.length-1][1]).position
                            ]}
                            lineWidth={30}
                            stroke={c.bDist}
                            opacity={0}
                        />
                        <Txt ref={makeRef(distances, i)}
                            text={`${(boxFrames[i+1][1] - boxFrames[i][1]).toFixed(2)}`}
                            fontFamily={jbm}
                            fill={'white'}
                            position={() => {
                                let point = traceSegments[i].getPointAtPercentage(0.5).position
                                switch ( i ) {
                                    case 0: return point.add([0,190])
                                    case 1: return point.sub([0,190])
                                    case 2: return point.add([0,70])
                                    case 3: return point.sub([0,70])
                                    case 4: return point.add([0,130])
                                    case 5: return point.sub([0,130])
                                    case 6: return point.add([0,70])
                                    case 7: return point.sub([0,70])
                                    case 8: return point.add([0,70])
                                    case 9: return point.sub([0,70])
                                    case 10: return point.add([0,70])
                                    case 11: return point.sub([0,70])
                                }
                                return point
                            }}
                            shadowBlur={10}
                            shadowColor={'black'}
                            opacity={0}
                        />
                    </Node>
                ))}
            </Line>
        </>
    )

    yield* waitUntil("box traces")
    yield* box().end(1, 1)
    yield* boxProgress(1, 1.5)

    yield* waitUntil("dividing")
    yield* all(
        traceLine().end(0, 0),
        ...traceSegments.map(n => n.opacity(1, 0)),
        sequence( 0.2, ...traceSegments.map(n => n.y(-50, 0.3, easeOutCubic).to(0, 0.3, easeInCubic))),
        sequence( 0.2, ...traceSegments.map(n => traceSegments.indexOf(n) % 2 ? n.stroke(mocha.Blue, 0) : n.stroke(c.bDist, 0))),
    )

    yield* sequence(
        0.1,
        ...distances.map(n => slideIn(n, distances.indexOf(n) % 2 ? 'd' : 'u', 50, 1))
    )

    yield* waitUntil("each")

    const segmentCircles : Circle[] = []
    traceLine().add(
        <>
        {range(boxFrames.length).map(i => (
            <Circle ref={makeRef(segmentCircles, i)}
                size={5}
                fill={'white'}
                position={() => {
                    return i == boxFrames.length-1 ? traceSegments[i-1].parsedPoints()[1] : traceSegments[i].parsedPoints()[0]}
                }
                shadowColor={'black'}
                shadowBlur={10}
                opacity={0}
            />
        ))}
        </>
    )

    yield* all(
        box().position(traceLine().parsedPoints()[0], 1.5),
        sequence( 0.05, ...distances.reverse().map(n => slideOut(n, distances.indexOf(n) % 2 ? 'd' : 'u', 200, 0.5))),
        traceLine().scale(4, 2),
        traceLine().x(-500, 2),
        ...traceSegments.map(n => n.lineWidth(3, 2)),
        sequence(0.1, ...segmentCircles.map(n => n.opacity(1, 1))),
    )

    yield* sequence(
        0.7,
        all(
            box().position(traceSegments[0].parsedPoints()[1], 0.1, easeOutQuint),
            segmentCircles[1].scale(2, 0.03, easeOutQuint).to(1, 0.2, easeOutCubic),
        ),
        all(
            box().position(traceSegments[1].parsedPoints()[1], 0.1, easeOutQuint),
            segmentCircles[2].scale(2, 0.03, easeOutQuint).to(1, 0.2, easeOutCubic),
        ),
        all(
            box().position(traceSegments[2].parsedPoints()[1], 0.1, easeOutQuint),
            segmentCircles[3].scale(2, 0.03, easeOutQuint).to(1, 0.2, easeOutCubic),
        ),
        all(
            box().position(traceSegments[3].parsedPoints()[1], 0.1, easeOutQuint),
            segmentCircles[4].scale(2, 0.03, easeOutQuint).to(1, 0.2, easeOutCubic),
        ),
    )

    const fpsCounter = createRef<Txt>()
    const framesPlot = createRef<PlotGraph>()
    view.add(
        <>
            <Txt ref={fpsCounter}
                text={() => `${parseInt(fps())} fps`}
                fill={mocha.Peach}
                fontFamily={jbm}
                fontSize={52}
                fontWeight={700}
                position={[0,-400]}
                opacity={0}
            />
            <PlotGraph ref={framesPlot}
                position={[0,200]}
                size={[1920-200,1080/2.5]}
                plot={framerateVsDist}
                plotStroke={c.dt}
                yRange={[50,500]}
                fontFamily={jbm}
                xLabelIncrement={10}
                xSubdivIncrement={() => fps()}
                yLabelIncrement={1000}
                ySubdivIncrement={1000}
                opacity={0}
            >
                <Line
                    points={() => [framesPlot().bottom().sub(framesPlot().position()), framesPlot().top().sub(framesPlot().position())]}
                    stroke={mocha.Peach}
                    lineWidth={10}
                    lineCap={'round'}
                    lineDash={[30,50]}
                    x={() => framesPlot().children()[3].children()[1].points()[0][0]}
                    shadowBlur={15}
                    shadowColor={'black'}
                />
            </PlotGraph>
        </>
    )
    yield* framesPlot().drawAxes(0)

    yield* all(
        box().position(() => traceLine().parsedPoints()[0], 1),
        ...traceSegments.map(n => n.lineWidth(20, 1)),
        ...segmentCircles.map(n => n.size(30, 1)),
        slideIn(fpsCounter(), 'd', 100, 1),
        traceLine().scale(1, 1),
        traceLine().position([-700,-200], 1),
        slideIn(framesPlot(), "u", 100, 1),
    )

    yield* waitUntil("that line")
    yield* fps(90, 4, easeInOutSine)

    yield* waitUntil("until")

    yield* all(
        framesPlot().xRange([80,100], 2),
        framesPlot().yRange([50,100], 2),
    )

    yield* waitUntil("2000u")
    const tFrames : Txt[] = []
    let sFrameVels = []
    range(segmentCircles.length).map(i => sFrameVels[i] = createSignal(2000))
    traceLine().add(
        <>
        {range(segmentCircles.length).map(i => (
            <Txt ref={makeRef(tFrames, i)}
                position={() => segmentCircles[i].position()}
                offset={[-1,-2]}
                text={() => `${Math.ceil(sFrameVels[i]())}u`}
                fontFamily={jbm}
                fill={c.bVel}
                fontWeight={700}
                opacity={0}
            />
        ))}
        </>
    )
    tFrames[tFrames.length-1].fill(mocha.Green)
    sFrameVels[tFrames.length-2](1984)
    sFrameVels[tFrames.length-3](1958)
    sFrameVels[tFrames.length-4](1949)
    yield* sequence(
        0.2,
        slideIn(tFrames[tFrames.length-1], 'u', 100, 1),
        slideIn(tFrames[tFrames.length-2], 'u', 100, 1),
    )

    yield* waitUntil("instantly")
    yield* all(
        fps(89, 0.3, easeOutCirc),
        sFrameVels[tFrames.length-2](2000, 0),
        tFrames[tFrames.length-2].fill(mocha.Green, 0),
        tFrames[tFrames.length-1].fill(mocha.Red, 0),
        segmentCircles[segmentCircles.length-1].fill(mocha.Red, 0),
        traceSegments[traceSegments.length-1].stroke(mocha.Red, 0),
    )

    yield* waitUntil("exactly the distance")
    const measVis = createRef<Measure>()
    const measGraph = createRef<Measure>()
    view.add(
        <>
        <Measure ref={measVis}
            points={() => [
                segmentCircles[segmentCircles.length-2].position().add(traceLine().position()),
                segmentCircles[segmentCircles.length-1].position().add(traceLine().position())
            ]}
            y={-50}
            lineWidth={10}
            end={0}
            stroke={mocha.Red}
        />
        <Measure ref={measGraph}
            points={() => {
                let ppoints = framesPlot().children()[1].children()[1].parsedPoints()
                return [
                    ppoints[88].add(framesPlot().position().add([ppoints[1].x-ppoints[0].x, 0])),
                    ppoints[89].add(framesPlot().position())
                ]
            }}
            lineWidth={10}
            end={0}
            shadowColor={'black'}
            shadowBlur={20}
            stroke={mocha.Red}
        />
        </>
    )

    yield* all(
        measVis().end(1, 1),
        measGraph().end(1, 1),
    )

    yield* waitUntil("and this process")
    yield* all(
        measVis().end(0, 0.5),
        measGraph().end(0, 0.5),
        framesPlot().xRange([20,90], 1),
        framesPlot().yRange([30,400], 1),
        fps(67, 3),
        sFrameVels[tFrames.length-3](1999, 3),
        tFrames[tFrames.length-3].opacity(1, 1),
        tFrames[tFrames.length-1].opacity(0, 0.5),
        segmentCircles[segmentCircles.length-1].opacity(0, 0.5),
        traceSegments[traceSegments.length-1].opacity(0, 0.5),
    )

    yield* waitFor(0.2)

    yield* all(
        fps(66, 0.5, easeOutCirc),
        sFrameVels[tFrames.length-3](2000, 0),
        tFrames[tFrames.length-3].fill(mocha.Green, 0),
        tFrames[tFrames.length-2].fill(mocha.Red, 0),
        segmentCircles[segmentCircles.length-2].fill(mocha.Red, 0),
        traceSegments[traceSegments.length-2].stroke(mocha.Red, 0),
        tFrames[tFrames.length-2].opacity(0, 0.5),
        segmentCircles[segmentCircles.length-2].opacity(0, 0.5),
        traceSegments[traceSegments.length-2].opacity(0, 0.5),
    )

    yield* waitUntil("line grows")
    yield* all(
        fps(49, 4),
        sFrameVels[tFrames.length-4](1999, 4),
        tFrames[tFrames.length-4].opacity(1, 1),
    )

    yield* waitUntil("last frame")
    yield* all(
        fps(48, 0.5, easeOutCirc),
        sFrameVels[tFrames.length-4](2000, 0),
        tFrames[tFrames.length-4].fill(mocha.Green, 0),
        tFrames[tFrames.length-3].fill(mocha.Red, 0),
        segmentCircles[segmentCircles.length-3].fill(mocha.Red, 0),
        traceSegments[traceSegments.length-3].stroke(mocha.Red, 0),
        
    )

    yield* waitUntil("thrown out")
    yield* all(
        tFrames[tFrames.length-3].opacity(0.5, 0.5),
        segmentCircles[segmentCircles.length-3].opacity(0.5, 0.5),
        traceSegments[traceSegments.length-3].opacity(0.5, 0.5),
    )

    // "second frame" blender arrows

    yield* waitUntil("cutoff")
    const cutoffLine = createRef<Line>()
    traceLine().add(
        <Line ref={cutoffLine}
            position={() => segmentCircles[segmentCircles.length-4].position()}
            points={[[0,-100],[0,100]]}
            lineWidth={() => dynamicWidth(10, cutoffLine())}
            stroke={mocha.Green}
            lineDash={[10,25]}
            lineCap={'round'}
            end={0}
        />
    )

    yield* all(
        tFrames[tFrames.length-4].offset([1.5,-2], 1),
        cutoffLine().end(1, 1),
    )

    yield* waitUntil("with this same vis")
    // yield* all(
    //     cutoffLine().end(0, 1),
    //     tFrames[tFrames.length-4].offset([-1,-2], 1),
    //     ...tFrames.map(n => n.opacity(0, 1)),
    //     ...segmentCircles.map(n => n.opacity(1, 1)),
    //     ...segmentCircles.map(n => n.fill('white', 1)),
    //     ...traceSegments.map(n => n.opacity(1, 1)),
    //     ...traceSegments.map(n => n.stroke(() => traceSegments.indexOf(n) % 2 ? mocha.Blue : c.bDist, 1)),
    //     fps(100, 1),
    //     framesPlot().xRange([40,100], 1),
    //     framesPlot().yRange([-1,6], 1),
    //     framesPlot().plotEnd(0, 1),
    // )
    //
    // framesPlot().plot(framerateVsTimingWindow)
    //
    // yield* all(
    //     framesPlot().plotEnd(1, 1),
    // )
    //
    // yield* waitUntil("all we need to do")
    // yield* all(
    //     sequence( 0.05, ...segmentCircles.reverse().map(n => n.size(0, 0.5)) ),
    //     sequence( 0.05, ...traceSegments.reverse().map(n => n.end(0, 0.5)) ),
    // )
    // segmentCircles.map(n => n.remove())
    // traceSegments.map(n => n.remove())

    // "the line expands": add on-screen correction "to be more precise, it shifts away from the player, since we're now only looking at the frames where the velocity is constant. only the part of the trace where the box accelerates actually expands"
})
