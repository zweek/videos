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

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {PlotGraph} from '../components/PlotGraph'
import {
    playeruseVsFramerate,
    framerateVsFrame,
    framerateVsFrameNoUse,
    framerateVsDist,
    framerateVsDistNoUse,
} from '/data/obbosim_data.ts?url'

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const speedReduction = playeruseVsFramerate.map(p => {
        return [
            p[0],
            3200 / p[1],
        ]
    })

    const realTimeDataNoUse = framerateVsFrameNoUse.map(p => {
        return [
            p[0],
            2 / (p[1] / p[0]),
        ]
    })

    const realTimeData = framerateVsFrame.map(p => {
        return [
            p[0],
            2 / (p[1] / p[0]),
        ]
    })

    const drawAxisProgress = createSignal(1)
    const plot = createRef<PlotGraph>()
    const labelX = createRef<Rect>()
    const labelY = createRef<Rect>()
    view.add(
        <>
            <PlotGraph ref={plot}
                plot={speedReduction}
                fontFamily={jbm}
                yRange={[0,100]}
                yLabelIncrement={20}
                ySubdivIncrement={20}
                xLabelIncrement={20}
                plotLineWidth={10}
                plotStroke={mocha.Yellow}
            />
            <Rect layout ref={labelY}
                offset={[-1,0]}
                position={() => deepLerp(plot().bottomLeft(), plot().topLeft(), drawAxisProgress()).add([30,-30])}
                gap={20}
                alignItems={'top'}
                opacity={() => drawAxisProgress() * drawAxisProgress()}
            >
                <Txt
                    text={"+use Speed reduction"}
                    fill={'white'}
                    fontFamily={jbmnf}
                />
                <Latex
                    tex={"\\vphantom{Q}u"}
                    fill={mocha.Yellow}
                    fontSize={54}
                />
                <Txt
                    text={'in %'}
                    fontFamily={jbm}
                    fill={'white'}
                    scale={0.6}
                    offset={[-1,0.7]}
                />
            </Rect>
            <Rect layout ref={labelX}
                offset={[1,1]}
                position={() => deepLerp(plot().bottomLeft(), plot().bottomRight(), drawAxisProgress()).add([0,-30])}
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
        </>
    )
    const lPlot = plot().children()[2].children()[1]
    yield* plot().drawAxes(0)
    yield* plot().drawSubdivs(0,0)
    yield* plot().drawPlot(0,1.5)

    yield* waitUntil("very slightly")

    const useLabel = createRef<Txt>()
    lPlot.add(
        <Txt ref={useLabel}
            text={'+use'}
            fontFamily={jbm}
            fontSize={30}
            fill={mocha.Red}
            offset={[1,1]}
            position={() => lPlot.parsedPoints()[47].sub([0,30])}
            opacity={0}
        />
    )

    yield* all(
        chain(
            plot().plotEnd(0, 0.3),
            plot().plot(realTimeDataNoUse, 0),
            plot().plotStroke(mocha.Peach, 0),
            all(
                plot().drawPlot(0,0.5),
                slideIn(useLabel(), "l", 100, 1),
            ),
        ),
        chain(
            slideOut(labelY(), "u", 100, 0.5),
            labelY().children()[0].text("Acceleration", 0),
            labelY().children()[1].tex('\\vphantom{Q}a', 0),
            labelY().children()[1].fill(mocha.Peach, 0),
            labelY().children()[2].text("in 1000u/s^2", 0),
            slideIn(labelY(), "d", 100, 0.5),
        ),
        plot().yRange([0,20], 0.5),
        plot().yLabelIncrement(10, 0.5),
    )

    // add little label (without +use / with +use) or something about framerate independence
    yield* waitUntil("at lower framerates")
    yield* all(
        useLabel().fill(mocha.Green, 0),
        chain(
            useLabel().scale(1.2, 0),
            useLabel().scale(1, 0.5, easeOutCubic),
        ),
        plot().plot(realTimeData, 0.5, easeOutCubic),
        chain(
            plot().plotStroke(mocha.Green, 0),
            plot().plotStroke(mocha.Peach, 0.5),
        ),
    )

    yield* waitUntil("same behavior")
    yield* all(
        slideOut(useLabel(), 'l', 100, 0.5),
        slideOut(labelY(), 'u', 100, 0.5),
        plot().plotEnd(0, 0.5),
        plot().yRange([0,700], 1),
        plot().yLabelIncrement(128, 1),
        plot().ySubdivIncrement(128, 1),
        labelX().y(labelX().y()+20, 1),
    )
    yield* all(
        plot().plot(framerateVsDistNoUse, 0),
        plot().plotStroke(c.bDist, 0),
        useLabel().fill(mocha.Red, 0),
        useLabel().offset([-1,1], 0),
        useLabel().position(() => lPlot.parsedPoints()[34].add([20,-10]), 0),
        labelY().y(labelY().y()-20, 0),
        labelY().children()[0].text('Distance', 0),
        labelY().children()[1].tex('d_b', 0),
        labelY().children()[1].fill(c.bDist, 0),
        labelY().children()[2].text('to reach 2000u/s', 0),
    )
    yield* all(
        plot().drawPlot(0, 0.8),
        slideIn(useLabel(), "l", 100, 0.5),
        slideIn(labelY(), 'd', 100, 0.5),
    )

    yield* waitUntil("distance")
    yield* all(
        useLabel().fill(mocha.Green, 0),
        chain(
            useLabel().scale(1.2, 0),
            useLabel().scale(1, 0.5, easeOutCubic),
        ),
        plot().plot(framerateVsDist, 0.5, easeOutCubic),
        chain(
            plot().plotStroke(mocha.Green, 0),
            plot().plotStroke(c.bDist, 0.5),
        ),
    )

    yield* waitFor(10)
})
