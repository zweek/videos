import {
    Layout, LayoutProps,
    Line, Txt, Latex, Rect, Node,
    initial,
    signal, vector2Signal, colorSignal, canvasStyleSignal,
    resolveCanvasStyle,
} from '@motion-canvas/2d'
import {
    deepLerp,
    range,
    Vector2,
    makeRef, createRef, createSignal, createEffect,
    spawn,
    all, sequence, chain,
} from '@motion-canvas/core'

import {radians, degrees, dynamicWidth, tipOf, clamp} from '../utils/math'

export interface PlotGraphProps extends LayoutProps {
    size?: SignalValue<PossibleVector2>

    xRange?: SignalValue<PossibleVector2>
    yRange?: SignalValue<PossibleVector2>
    xLabelIncrement?: SignalValue<number>
    yLabelIncrement?: SignalValue<number>

    axisStroke?: SignalValue<PossibleCanvasStyle>
    axisLineWidth?: SignalValue<number>
    axisEnd?: SignalValue<number>

    xSubdivOpacity?: SignalValue<number>
    ySubdivOpacity?: SignalValue<number>
    xSubdivIncrement?: SignalValue<number>
    ySubdivIncrement?: SignalValue<number>
    xSubdivLabelColor?: SignalValue<PossibleCanvasStyle>
    ySubdivLabelColor?: SignalValue<PossibleCanvasStyle>

    plot?: SignalValue<SignalValue<PossibleVector2>[]>
    plotStroke?: SignalValue<PossibleCanvasStyle>
    plotLineWidth?: SignalValue<number>
    plotStart?: SignalValue<number>
    plotEnd?: SignalValue<number>

    plotOnly?: SignalValue<boolean>
}

export class PlotGraph extends Layout {
    @initial([1920-400,1080-400])
    @vector2Signal('size')
    public declare readonly size: Vector2Signal<this>

    @initial([0,100])
    @vector2Signal('xRange')
    public declare readonly xRange: Vector2Signal<this>
    @initial([0,100])
    @vector2Signal('yRange')
    public declare readonly yRange: Vector2Signal<this>
    @initial(100)
    @signal('xLabelIncrement')
    public declare readonly xLabelIncrement: SimpleSignal<number, this>
    @initial(100)
    @signal('yLabelIncrement')
    public declare readonly yLabelIncrement: SimpleSignal<number, this>

    @initial('white')
    @canvasStyleSignal('axisStroke')
    public declare readonly axisStroke: CanvasStyleSignal<this>
    @initial(15)
    @signal('axisLineWidth')
    public declare readonly axisLineWidth: SimpleSignal<number, this>
    @initial(1)
    @signal('axisEnd')
    public declare readonly axisEnd: SimpleSignal<number, this>

    @initial(0.2)
    @signal('xSubdivOpacity')
    public declare readonly xSubdivOpacity: SimpleSignal<number, this>
    @initial(0.2)
    @signal('ySubdivOpacity')
    public declare readonly ySubdivOpacity: SimpleSignal<number, this>
    @initial(100)
    @signal('xLabelIncrement')
    public declare readonly xSubdivIncrement: SimpleSignal<number, this>
    @initial(100)
    @signal('yLabelIncrement')
    public declare readonly ySubdivIncrement: SimpleSignal<number, this>
    @initial('white')
    @canvasStyleSignal('xSubdivLabelColor')
    public declare readonly xSubdivLabelColor: CanvasStyleSignal<this>
    @initial('white')
    @canvasStyleSignal('ySubdivLabelColor')
    public declare readonly ySubdivLabelColor: CanvasStyleSignal<this>
    @initial(30)
    @signal('subdivLabelPadding')
    public declare readonly subdivLabelPadding: SimpleSignal<number, this>
    
    @initial(false)
    @signal('plotOnly')
    public declare readonly plotOnly: SimpleSignal<boolean, this>

    @initial([[0,0],[100,100]])
    @signal('plot')
    public declare readonly plot: SimpleSignal<
        SignalValue<PossibleVector2>[] | null,
        this
    >
    @initial('white')
    @canvasStyleSignal('plotStroke')
    public declare readonly plotStroke: CanvasStyleSignal<this>
    @initial(15)
    @signal('plotLineWidth')
    public declare readonly plotLineWidth: SimpleSignal<number, this>
    @initial(1)
    @signal('plotEnd')
    public declare readonly plotEnd: SimpleSignal<number, this>
    @initial(0)
    @signal('plotStart')
    public declare readonly plotStart: SimpleSignal<number, this>

    public yMin = createSignal(() => Math.min(this.yRange().x, this.yRange().y))
    public yMax = createSignal(() => Math.max(this.yRange().x, this.yRange().y))
    public yScale = createSignal(() => Math.abs(this.yRange().x - this.yRange().y))

    public yOffset = createSignal(() => -this.yMin() % this.yLabelIncrement())
    public yZeroPos = createSignal(() => deepLerp( this.size().y/2, -(this.size().y/2), -this.yMin() / this.yScale() ))

    public xMin = createSignal(() => Math.min(this.xRange().x, this.xRange().y))
    public xMax = createSignal(() => Math.max(this.xRange().x, this.xRange().y))
    public xScale = createSignal(() => Math.abs(this.xRange().x - this.xRange().y))

    public xOffset = createSignal(() => this.xLabelIncrement() + this.xMin() % this.xLabelIncrement())
    public xZeroPos = createSignal(() => deepLerp( -(this.size().x/2), this.size().x/2, -this.xMin() / this.xScale() ))

    public subdivEnd = createSignal(0)

    public xAxis = createRef<Line>()
    public yAxis = createRef<Line>()
    public lPlot = createRef<Line>()

    public xNegativeLabels: Txt[] = []
    public xPositiveLabels: Txt[] = []
    public yNegativeLabels: Txt[] = []
    public yPositiveLabels: Txt[] = []

    public xNegativeSubdivs: Line[] = []
    public xPositiveSubdivs: Line[] = []
    public yNegativeSubdivs: Line[] = []
    public yPositiveSubdivs: Line[] = []

    createSubdivs(subdivArray, labelArray, subdivParent, labelParent, direction: number, axis: string): void {
        const zeroPos = createSignal()
        const scale = createSignal()
        const labelIncrement = createSignal()
        const subdivIncrement = createSignal()
        const subdivOpacity = createSignal()
        const min = createSignal()
        const max = createSignal()

        if (axis == 'x') {
            zeroPos(() => this.xZeroPos())
            scale(() => this.xScale())
            labelIncrement(() => this.xLabelIncrement())
            subdivIncrement(() => this.xSubdivIncrement())
            subdivOpacity(() => this.xSubdivOpacity())
            min(() => this.xMin())
            max(() => this.xMax())
        }
        if (axis == 'y') {
            zeroPos(() => this.yZeroPos())
            scale(() => this.yScale())
            labelIncrement(() => this.yLabelIncrement())
            subdivIncrement(() => this.ySubdivIncrement())
            subdivOpacity(() => this.ySubdivOpacity())
            min(() => this.yMin())
            max(() => this.yMax())
        }
        let comparison = direction > 0 ? max() : Math.abs(min())
        let offset = direction > 0 ? 0 : 1

        for ( let i = labelArray.length + offset; i <= Math.round(comparison / labelIncrement()); i++ ) {
            const label = (
                <Txt ref={makeRef(labelArray, i)}
                    text={() => `${(i*direction*labelIncrement()).toFixed(0)}`}
                    fontFamily={this.fontFamily()}
                    fill={'white'}
                    position={() => {
                        if ( axis == 'x' ) return [
                            zeroPos() + i*this.size().x/scale() * labelIncrement() * direction,
                            this.size().y/2 + 20
                        ]
                        if ( axis == 'y' ) return [
                            -(this.size().x/2) - 20,
                            zeroPos() - i*this.size().y/scale() * labelIncrement() * direction
                        ]
                    }}
                    offset={() => {
                        if ( axis == 'x' ) return [0,-1]
                        if ( axis == 'y' ) return [1,0]
                    }}
                    opacity={() => clamp(
                        0, 1,
                        Math.min(
                            30*((max() - i * labelIncrement())/scale()+(1/30)),
                            30*((direction*i * labelIncrement() - min())/scale()+(1/30)),
                        ) * this.xAxis().end()*this.xAxis().end()
                    )}
                />
            )
            labelParent.add(label)
        }

        for ( let i = subdivArray.length + offset; i <= Math.round(comparison / subdivIncrement()); i++ ) {
            const subdiv = (
                <Line ref={makeRef(subdivArray, i)}
                    points={() => {
                        if ( axis == 'x' ) return [
                            [zeroPos() + i*this.size().x/scale() * subdivIncrement() * direction, this.size().y/2],
                            [zeroPos() + i*this.size().x/scale() * subdivIncrement() * direction, -(this.size().y/2)]
                        ]
                        if ( axis == 'y' ) return [
                            [-(this.size().x/2), zeroPos() - i*this.size().y/scale() * subdivIncrement() * direction],
                            [this.size().x/2, zeroPos() - i*this.size().y/scale() * subdivIncrement() * direction]
                        ]
                    }}
                    stroke={() => this.axisStroke()}
                    lineWidth={() => dynamicWidth(this.axisLineWidth()/3, subdivArray[i])}
                    opacity={() => clamp(
                        0, subdivOpacity(),
                        Math.min(
                            30*((max() - i * subdivIncrement())/scale()),
                            30*((direction*i * subdivIncrement() - min())/scale()),
                        )
                    )}
                    end={() => this.subdivEnd()}
                />
            )
            subdivParent.add(subdiv)
        }
    }

    constructor(props: PlotGraphProps) {
        super(props)

        this.add(
            <Node cache zIndex={-1}>
                <Rect size={() => this.size()}
                    fill={'red'}
                    stroke={'blue'}
                    lineWidth={() => this.axisLineWidth()}
                />
                <Line ref={this.lPlot}
                    stroke={() => this.plotStroke()}
                    lineWidth={() => dynamicWidth(this.plotLineWidth(), this.lPlot())}
                    lineCap={'round'}
                    lineJoin={'round'}
                    points={() => this.plot().map(p => {
                        return [
                            this.xZeroPos() + p[0] * this.size().x / this.xScale(),
                            this.yZeroPos() - p[1] * this.size().y / this.yScale()
                        ]
                    })}
                    start={() => this.plotStart()}
                    end={() => this.plotEnd()}
                    compositeOperation={'source-in'}
                />
            </Node>
        )

        if (this.plotOnly()) { return }

        const xSubdivs = createRef<Node>()
        const ySubdivs = createRef<Node>()
        const xLabels = createRef<Node>()
        const yLabels = createRef<Node>()

        this.add(
            <>
            <Node>
                <Line ref={this.xAxis}
                    stroke={() => this.axisStroke()}
                    lineWidth={() => dynamicWidth(this.axisLineWidth(), this.xAxis())}
                    lineCap={'round'}
                    points={() => [
                        [-this.size().x/2, this.size().y/2],
                        [this.size().x/2, this.size().y/2]
                    ]}
                    end={0}
                />
                <Line ref={this.yAxis}
                    stroke={() => this.axisStroke()}
                    lineWidth={() => dynamicWidth(this.axisLineWidth(), this.yAxis())}
                    lineCap={'round'}
                    points={() => [
                        [-this.size().x/2, this.size().y/2],
                        [-this.size().x/2, -this.size().y/2]
                    ]}
                    end={0}
                />
            </Node>
            <Node ref={xSubdivs} zIndex={-2}/>
            <Node ref={ySubdivs} zIndex={-2}/>
            <Node ref={xLabels}/>
            <Node ref={yLabels}/>
            </>
        )

        createEffect(() => {
            this.createSubdivs(this.xPositiveSubdivs, this.xPositiveLabels, xSubdivs(), xLabels(), 1, 'x')
            this.createSubdivs(this.xNegativeSubdivs, this.xNegativeLabels, xSubdivs(), xLabels(), -1, 'x')
            this.createSubdivs(this.yPositiveSubdivs, this.yPositiveLabels, ySubdivs(), yLabels(), 1, 'y')
            this.createSubdivs(this.yNegativeSubdivs, this.yNegativeLabels, ySubdivs(), yLabels(), -1, 'y')
        })
    }     

    *drawAxes(time: number) {
        yield* all (
            this.xAxis().end(1, time),
            this.yAxis().end(1, time),
        )
    }

    *drawSubdivs(time: number, delay?: number = 0.05) {
        yield* all(
            sequence(
                delay,
                ...this.xPositiveSubdivs.map(n => n.end(1, time)),
            ),
            sequence(
                delay,
                ...this.yPositiveSubdivs.map(n => n.end(1, time)),
            ),
            sequence(
                delay,
                ...this.xNegativeSubdivs.map(n => n.end(1, time)),
            ),
            sequence(
                delay,
                ...this.yNegativeSubdivs.map(n => n.end(1, time)),
            ),
            this.subdivEnd(1, time),
        )
    }

    *drawPlot(direction?: number = 1, time: number) {
        if ( direction > 0 ) {
            yield* all(
                this.plotEnd(0,0).to(1, time),
                this.plotStart(0,0)
            )
        } else {
            yield* all(
                this.plotStart(1,0).to(0, time),
                this.plotEnd(1,0)
            )
        }
    }
}
