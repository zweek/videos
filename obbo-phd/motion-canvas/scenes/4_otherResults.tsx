import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine,
    deepLerp,
    useLogger,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {PlotGraph} from '../components/PlotGraph'
import {framerateVsTimingWindow, framerateVsFrame, framerateVsEffectiveDist} from "/data/obbosim_data.ts?url"

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {
    const log = useLogger()

    const realTimeData = framerateVsFrame.map(p => {
        return [
            p[0],
            p[1] / p[0],
        ]
    })

    const plot = createRef<PlotGraph>()

    const realTime = createRef<PlotGraph>()
    const effectiveDist = createRef<PlotGraph>()

    const plotLabels : Node[] = []

    view.add(
        <>
            <PlotGraph ref={plot}
                plot={framerateVsTimingWindow}
                fontFamily={jbmnf}
                yRange={[-0.5,5.5]}
                xRange={[0,100]}
                plotStroke={c.t}
                xLabelIncrement={20}
                yLabelIncrement={1}
                ySubdivIncrement={1}
            />
            <PlotGraph ref={realTime}
                plotOnly
                plot={realTimeData}
                yRange={[0,1]}
                xRange={() => plot().xRange()}
                plotStroke={c.dt}
                plotEnd={0}
            />
            <PlotGraph ref={effectiveDist}
                plotOnly
                plot={framerateVsEffectiveDist}
                yRange={[0,1000]}
                xRange={() => plot().xRange()}
                plotStroke={c.bDist}
                plotEnd={0}
            />
            <Rect layout direction={'column'} gap={30} position={plot().topRight().add([-300,100])}>
            {range(3).map(i => (
                <Rect layout alignItems={'center'} gap={30}>
                    <Node ref={makeRef(plotLabels, i)} opacity={0}>
                        <Circle
                            size={30}
                            fill={() => {
                                switch ( i ) {
                                    case 0: return c.dt
                                    case 1: return c.bDist
                                    case 2: return c.t
                                }
                            }}
                        />
                        <Txt
                            text={() => {
                                switch ( i ) {
                                    case 0: return "Real Time to 2000u"
                                    case 1: return "Effective Distance"
                                    case 2: return "Frames to 2000u"
                                }
                            }}
                            fontFamily={jbm}
                            fill={'white'}
                        />
                    </Node>
                </Rect>
            ))}
            </Rect>
        </>
    )
    yield* plot().drawAxes(0)
    yield* plot().drawSubdivs(0, 0)

    yield* waitUntil("plot other")
    yield* all(
        plot().plotEnd(0, 1),
        plot().yRange([0,1], 1),
        sequence(
            0.1,
            ...plot().children()[3].children().map(n => n.end(0, 1)),
        ),
        sequence(
            0.1,
            ...plot().children()[5].children().slice(0,2).map(n => n.opacity(0, 1)),
        ),
    )

    yield* waitUntil("real time")
    yield* all(
        realTime().drawPlot(-1, 2, easeInOutSine),
        slideIn(plotLabels[0], "l", 100, 1),
    )

    yield* waitUntil("effective distance")
    yield* all(
        effectiveDist().drawPlot(-1, 2, easeInOutSine),
        slideIn(plotLabels[1], "l", 100, 1),
    ) 

    yield* waitUntil("spikes")
    const lPlotRealTime = realTime().children()[0].children()[1]
    const lPlotEffectiveDist = effectiveDist().children()[0].children()[1]

    const spikeCircles : Circle[] = []
    const spikeLines : Line[] = []
    view.add(<>
        {range(12).map(i => (
            <Circle ref={makeRef(spikeCircles, i)}
                position={() => {
                    switch ( i ) {
                        case 0: return lPlotRealTime.parsedPoints()[14]
                        case 1: return lPlotRealTime.parsedPoints()[23]
                        case 2: return lPlotRealTime.parsedPoints()[34]
                        case 3: return lPlotRealTime.parsedPoints()[48]
                        case 4: return lPlotRealTime.parsedPoints()[66]
                        case 5: return lPlotRealTime.parsedPoints()[89]
                        case 6: return lPlotEffectiveDist.parsedPoints()[14]
                        case 7: return lPlotEffectiveDist.parsedPoints()[23]
                        case 8: return lPlotEffectiveDist.parsedPoints()[34]
                        case 9: return lPlotEffectiveDist.parsedPoints()[48]
                        case 10: return lPlotEffectiveDist.parsedPoints()[66]
                        case 11: return lPlotEffectiveDist.parsedPoints()[89]
                    }
                }}
                size={40}
                stroke={'white'}
                lineWidth={() => dynamicWidth(7, spikeCircles[i])}
                lineDash={[10,15]}
                lineCap={'round'}
                shadowColor={'black'}
                shadowBlur={10}
                end={0}
            />
        ))}
        {range(6).map(i => (
            <Line ref={makeRef(spikeLines, i)}
                points={[ plot().bottom(), plot().top() ]}
                x={() => {
                    switch ( i ) {
                        case 0: return lPlotRealTime.parsedPoints()[14].x
                        case 1: return lPlotRealTime.parsedPoints()[23].x
                        case 2: return lPlotRealTime.parsedPoints()[34].x
                        case 3: return lPlotRealTime.parsedPoints()[48].x
                        case 4: return lPlotRealTime.parsedPoints()[66].x
                        case 5: return lPlotRealTime.parsedPoints()[89].x
                    }
                }}
                stroke={'white'}
                lineWidth={() => dynamicWidth(7, spikeLines[i])}
                opacity={0.2}
                lineCap={'round'}
                lineDash={[20, 50]}
                zIndex={-1}
                end={0}
            />
        ))}
    </>)

    yield* sequence(0.05, ...spikeCircles.map(n => n.end(1, 0.5)))
    yield* sequence(0.1, ...spikeLines.map(n => n.end(1, 1)))

    yield* waitUntil("number of frames")

    const frameAccel = createRef<PlotGraph>()
    view.add(
        <PlotGraph ref={frameAccel}
            plotOnly
            plot={framerateVsFrame}
            yRange={[3,20]}
            xRange={() => plot().xRange()}
            plotStroke={c.t}
            plotEnd={0}
            zIndex={-1}
        />
    )

    yield* all(
        frameAccel().drawPlot(1, 1),
        effectiveDist().opacity(0.5, 1, easeInOutSine),
        realTime().opacity(0.5, 1, easeInOutSine),
        slideIn(plotLabels[2], 'l', 100, 1),
    )

    yield* waitUntil("transitions")
    yield* all(
        plot().xRange([43,54], 1),

        frameAccel().yRange([8,14], 1),
        realTime().yRange([0.2,0.3], 1),
        effectiveDist().yRange([100,350], 1),

        sequence( 0.05, ...spikeCircles.map(n => n.end(0, 0.5)) ),
    )
    spikeCircles.map(n => n.remove())

    // from one value to another: blender arrows

    yield* waitUntil("best way to vis")

    yield* all(
        sequence( 0.1, ...plotLabels.reverse().map(n => slideOut(n, 'r', 100, 1))),
        sequence(
            0.1,
            frameAccel().children()[0].children()[1].lineWidth(0, 0.5),
            realTime().children()[0].children()[1].lineWidth(0, 0.5),
            effectiveDist().children()[0].children()[1].lineWidth(0, 0.5),
        ),
        ...spikeLines.map(n => n.end(0, 1)),
        ...plot().children()[1].children().map(n => n.end(0, 1))
    )
    plotLabels[0].parent().parent().remove()
    frameAccel().remove()
    realTime().remove()
    effectiveDist().remove()
    plot().remove()
    spikeLines.map(n => n.remove())
})
