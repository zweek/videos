import {
    Layout, LayoutProps,
    Line,
    initial,
    signal, vector2Signal, colorSignal, canvasStyleSignal,
} from '@motion-canvas/2d'
import {
    deepLerp,
    Vector2,
    createRef,
} from '@motion-canvas/core'

import {dynamicWidth} from '../utils/math'

export interface MeasureProps extends LayoutProps {
    // points?: SignalValue<PossibleVector2[]>
}

export class Measure extends Layout {
    @initial(null)
    @signal()
    public declare readonly points: SimpleSignal< SignalValue<PossibleVector2>[] | null, this >;
    @initial(10)
    @signal()
    public declare readonly lineWidth: SimpleSignal<number, this>;
    @initial('white')
    @canvasStyleSignal()
    public declare readonly stroke: CanvasStyleSignal<this>;
    @initial('round')
    @signal()
    public declare readonly lineCap: SimpleSignal<CanvasLineCap, this>;
    @initial(20)
    @signal()
    public declare readonly radius: SimpleSignal<number, this>;
    @initial(0)
    @signal()
    public declare readonly start: SimpleSignal<number, this>;
    @initial(1)
    @signal()
    public declare readonly end: SimpleSignal<number, this>;

    constructor(props: MeasureProps) {
        super({
            ...props,
        })

        const line = createRef<Line>()
        const startNotch = createRef<Line>()
        const endNotch = createRef<Line>()
        this.add(
            <>
            <Line ref={line}
                points={this.points()}
                lineWidth={() => dynamicWidth(this.lineWidth(), line())}
                stroke={this.stroke}
                lineCap={'butt'}
                start={this.start}
                end={this.end}
            />
            <Line ref={startNotch}
                points={() => {
                    let points = line().parsedPoints()
                    return [
                        points[0].sub(points[1]).perpendicular.normalized.mul(this.lineWidth()),
                        points[0].sub(points[1]).perpendicular.normalized.mul(-this.lineWidth())
                    ]
                }}
                position={() => line().parsedPoints()[0]}
                lineWidth={() => dynamicWidth(this.lineWidth(), startNotch())}
                stroke={this.stroke}
                lineCap={this.lineCap}
                start={this.start}
                end={this.end}
            />
            <Line ref={endNotch}
                points={() => {
                    let points = line().parsedPoints()
                    return [
                        points[points.length-1].sub(points[points.length-2]).perpendicular.normalized.mul(this.lineWidth()),
                        points[points.length-1].sub(points[points.length-2]).perpendicular.normalized.mul(-this.lineWidth()),
                    ]
                }}
                position={() => line().parsedPoints()[1]}
                lineWidth={() => dynamicWidth(this.lineWidth(), startNotch())}
                stroke={this.stroke}
                lineCap={this.lineCap}
                start={this.start}
                end={this.end}
            />
            </>
        )
    }     
}

