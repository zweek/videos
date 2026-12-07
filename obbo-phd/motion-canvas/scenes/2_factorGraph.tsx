import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT, clamp,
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

const jbm = 'JetBrains Mono'
const graphcol = c.bVel

export default makeScene2D(function* (view) {

    const graphWidth = createSignal(1400)
    const graphHeight = createSignal(700)

    const graphScaleX = createSignal(1)
    const graphScaleY = createSignal(.3)

    const speedVals = [ 19.2, 52.96, 96.85, 153.9, 228.07, 324.5, 449.84, 611.4, 819.48, 1087.49, 1407.49, 1812.85, 2000 ]

    const bars: Rect[] = []
    const framenums: Txt[] = []
    const speedLabels: Txt[] = []

    const mult1 = createRef<Line>()
    const mult2 = createRef<Line>()
    const speedcap = createRef<Line>()

    const yAxisResolution = 20

    view.add(
        <>
            <Node position={() => [-graphWidth()/2, graphHeight()/2]}>
                {range(speedVals.length).map(i => (
                    <Rect ref={makeRef(bars, i)}
                        size={() => [70 * Math.sqrt(graphScaleX()), speedVals[i] * graphScaleY()]}
                        fill={graphcol}
                        offset={[0,1]}
                        x={() => i * graphScaleX() * (1400/speedVals.length-5) + (1400/speedVals.length-5)}
                        radius={10}
                        opacity={() => (graphWidth() - bars[i].x())/50}
                        scale={[1,0]}
                    />
                ))}
                {range(speedVals.length).map(i => (
                    <Txt ref={makeRef(framenums, i)}
                        fontFamily={jbm} fill={"white"}
                        x={() => i * graphScaleX() * (1400/speedVals.length-5) + (1400/speedVals.length-5)}
                        offset={[0,-2]}
                        text={`${i+1}`}
                        opacity={0}
                    />
                ))}
                {range(yAxisResolution).map(i => (
                    <Txt ref={makeRef(speedLabels, i)}
                        fontFamily={jbm} fill={"white"}
                        offset={[2,0]}
                        y={() => -2000 / yAxisResolution * i * graphScaleY() - 2000/yAxisResolution*graphScaleY()}
                        text={`${(i+1)*2000/yAxisResolution}`}
                        opacity={() => {
                            let factor = 1
                            if (i%2==0)
                                factor *= (graphScaleY() - 1.4) * 4 
                            if (i%4==1)
                                factor *= (graphScaleY() - 0.7) * 4 
                            if (i%8==7)
                                factor *= (graphScaleY() - 0.3) * 4
                            return clamp(0,1,(speedLabels[i].y() + graphHeight())/50) * factor
                        }}
                    />
                ))}
                <Line stroke={"white"} lineWidth={15} lineCap={'round'} radius={1}
                    points={() => [
                        [0,-graphHeight()],
                        [0,0],
                        [graphWidth(),0],
                    ]}
                />
                <Latex tex={"v_{_{b}}"}
                    fill={graphcol}
                    scale={2}
                    position={() => [-70,-graphHeight()-70]}
                />
                <Latex tex={"t"}
                    fill={c.t}
                    scale={2}
                    position={() => [graphWidth()+70,70]}
                />
                <Line ref={speedcap}
                    points={() => [[0,0],[graphWidth(),0]]}
                    lineWidth={15} stroke={"white"} lineDash={[40,40]} lineCap={"round"}
                    y={() => -2000*graphScaleY()}
                    opacity={0.5}
                />
                <Line ref={mult1} endArrow startArrow
                    points={() => [[0,0],[0,-(speedVals[1]-speedVals[0])*graphScaleY()]]}
                    stroke={"white"} lineWidth={15}
                    position={() => bars[0].position().add([0,-speedVals[0]*graphScaleY()])}
                    end={0} opacity={0}
                >
                    <Line
                        points={() => [[-60,0],[graphScaleX() * (1400/speedVals.length-5)+100,0]]}
                        stroke={"white"} lineWidth={15} lineCap={"round"} lineDash={[30,30]}
                        y={() => -(speedVals[1]-speedVals[0]) * graphScaleY()}
                        opacity={0.5}
                        end={0}
                    />
                    <Txt
                        text={"x2.75"}
                        fontFamily={jbm} fill={mocha.Lavender}
                        offset={[-1,2]}
                        position={() => mult1().points()[1]}
                    />
                </Line>
                <Line ref={mult2} endArrow startArrow
                    points={() => [[0,0],[0,-(speedVals[11]-speedVals[10])*graphScaleY()]]}
                    stroke={"white"} lineWidth={15}
                    position={() => bars[10].position().add([0,-speedVals[10]*graphScaleY()])}
                    end={0} opacity={0}
                >
                    <Line
                        points={() => [[-60,0],[graphScaleX() * (1400/speedVals.length-5)+45,0]]}
                        stroke={"white"} lineWidth={15} lineCap={"round"} lineDash={[30,30]}
                        y={() => -(speedVals[11]-speedVals[10]) * graphScaleY()}
                        opacity={0.5}
                        end={0}
                    />
                    <Txt
                        text={"x1.10"}
                        fontFamily={jbm} fill={mocha.Lavender}
                        offset={[2,2]}
                        position={() => mult1().points()[1]}
                    />
                </Line>
            </Node>
        </>
    )

    yield* all(
        sequence(
            0.05,
            ...bars.map(bar => bar.scale([1,1], .5, easeOutCubic)),
        ),
        sequence(
            0.05,
            ...framenums.map(num => num.opacity(() => (graphWidth() - num.x())/50), .5),
        ),
        chain(
            waitUntil("somewhere"),
            all(
                graphScaleX(4, 2),
                graphScaleY(4, 2),
                chain(
                    waitUntil("2.7ish"),
                    all(
                        mult1().end(1,1),
                        mult1().opacity(1,1),
                        mult1().children()[0].end(1,1),
                    ),
                ),
            ),
            waitUntil("gradually"),
            all(
                graphScaleX(1, 2.5),
                graphScaleY(.30, 2.5),
                mult1().opacity(0,1),
                chain(
                    waitUntil("1.1"),
                    all(
                        mult2().end(1,1),
                        mult2().opacity(1,1),
                        mult2().children()[0].end(1,1),
                    ),
                ),
            ),
        ),
    )
    yield* waitUntil("max velocity")
    yield* all(
        speedcap().stroke(c.maxVel, 1),
        speedcap().opacity(1, 1),
        speedLabels[speedLabels.length-1].fill(c.maxVel, 1),
    )

    yield* waitFor(10)
})
