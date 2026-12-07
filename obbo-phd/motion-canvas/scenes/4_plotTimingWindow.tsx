import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {PlotGraph} from '../components/PlotGraph'
import {Bracket} from '../components/Bracket'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {framerateVsTimingWindow} from "/data/obbosim_data.ts?url"

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const drawAxisProgress = createSignal(0)

    const plot = createRef<PlotGraph>()
    const dip90 = createRef<Line>()
    const dip90label = createRef<Txt>()
    const labelX = createRef<Rect>()
    const labelY = createRef<Rect>()

    view.add(
        <PlotGraph ref={plot}
            fontFamily={jbmnf}
            plot={framerateVsTimingWindow}
            yRange={[-0.5,5.5]}
            xRange={[0,100]}
            plotStroke={c.t}
            xLabelIncrement={20}
            yLabelIncrement={5}
            ySubdivIncrement={1}
            plotEnd={0}
        />
    )
    const lPlot = plot().children()[2].children()[1]
    view.add(
        <>
            <Rect layout ref={labelY}
                offset={[-1,0]}
                position={() => deepLerp(plot().bottomLeft(), plot().topLeft(), drawAxisProgress()).add([30,0])}
                gap={20}
                alignItems={'baseline'}
                opacity={() => drawAxisProgress() * drawAxisProgress()}
            >
                <Txt
                    text={"Timing window"}
                    fill={'white'}
                    fontFamily={jbmnf}
                />
                <Latex
                    tex={"t"}
                    fill={c.t}
                    fontSize={50}
                />
                <Txt
                    text={"(in frames)"}
                    fill={'white'}
                    fontFamily={jbmnf}
                    fontSize={30}
                />
            </Rect>
            <Rect layout ref={labelX}
                offset={[1,1]}
                position={() => deepLerp(plot().bottomLeft(), plot().bottomRight(), drawAxisProgress()).sub([0,20])}
                gap={20}
                alignItems={'baseline'}
                opacity={() => drawAxisProgress() * drawAxisProgress()}
            >
                <Txt
                    text={"Frame rate"}
                    fill={'white'}
                    fontFamily={jbmnf}
                />
                <Latex
                    tex={"r"}
                    fill={c.dt}
                    fontSize={50}
                />
            </Rect>
            <Line ref={dip90}
                points={() => [
                    lPlot.parsedPoints()[89],
                    [lPlot.parsedPoints()[89].x,plot().height()/2]
                ]}
                lineWidth={() => dynamicWidth(10, dip90())}
                lineDash={[30,30]}
                lineCap={'round'}
                stroke={'white'}
                zIndex={-1}
                opacity={0.6}
                end={0}
            />
            <Txt ref={dip90label}
                position={() => dip90().position().add(dip90().getPointAtPercentage(0.2 * dip90().end()).position).add([30,0])}
                opacity={() => dip90().end() * dip90().end()}
                offset={[-1,0]}
                text={"90 fps"}
                fill={'white'}
                fontFamily={jbmnf}
            />
        </>
    )

    yield* waitUntil("if we")
    yield* sequence(
        0.2,
        plot().drawAxes(1),
        drawAxisProgress(1, 1),
        plot().drawSubdivs(2),
    )
    yield* plot().drawPlot(1, 2)

    yield* waitUntil("instead")
    yield* sequence(
        0.8,
        all(
            plot().xRange([80,100], 2),
            plot().yRange([0.5,5.5], 2),
        ),
        dip90().end(1, 1),
    )

    yield* waitUntil("timing window")
    yield* all(
        slideOut(dip90label(), "r", 100, 1),
    )

    // suddenly 3 frames instead of 4
    // blender hand drawn arrows

    const labelBrack1 = createRef<Txt>()
    const labelBrack2 = createRef<Txt>()
    const brack1 = createRef<Bracket>()
    const brack2 = createRef<Bracket>()
    view.add(
        <>
            <Bracket ref={brack1}
                startPoint={() => lPlot.parsedPoints()[48]}
                endPoint={() => lPlot.parsedPoints()[50]}
                y={20}
                end={0}
            />
            <Txt ref={labelBrack1}
                text={'51-49'}
                fontFamily={jbmnf}
                fill={c.dt}
                position={() => brack1().children()[0].parsedPoints()[3]}
                offset={[0,-1.5]}
                fontSize={40}
                opacity={0}
            />
            <Bracket ref={brack2}
                startPoint={() => lPlot.parsedPoints()[45]}
                endPoint={() => lPlot.parsedPoints()[47]}
                direction={-1}
                y={-20}
                end={0}
            />
            <Txt ref={labelBrack2}
                text={'48-46'}
                fontFamily={jbmnf}
                fill={c.dt}
                position={() => brack2().children()[0].parsedPoints()[3]}
                offset={[0,1.5]}
                fontSize={40}
                opacity={0}
            />
        </>
    )
    yield* waitUntil("another inconsistency")
    yield* all(
        plot().xRange([35,60], 2),
        plot().yRange([-1.5,3.5], 2),
        dip90().opacity(0, 1),
    )

    yield* waitUntil("not possible")
    yield* all(
        brack1().end(1, 1),
        chain(
            waitUntil("51-49"),
            slideIn(labelBrack1(), 'u', 100, 1),
        ),
    )

    yield* waitUntil("possible")
    yield* all(
        brack2().end(1, 1),
        chain(
            waitUntil("48-46"),
            slideIn(labelBrack2(), 'd', 100, 1),
        ),
    )

    yield* waitFor(10)
})
