import {
    Line, LineProps,
    Shape, ShapeProps,
    Curve, CurveProps,
    initial,
    signal, vector2Signal, colorSignal, canvasStyleSignal,
} from '@motion-canvas/2d'
import {
    deepLerp,
    Vector2,
    createRef,
} from '@motion-canvas/core'

import {perpendicularVector, dynamicWidth} from '../utils/math'

export interface BracketProps extends ShapeProps {
    startPoint?: SignalValue<PossibleVector2>;
    endPoint?: SignalValue<PossibleVector2>;
    direction?: SignalValue<number>;
    bigness?: SignalValue<number>;
    radius?: SignalValue<number>;
    end?: SignalValue<number>;
}

export class Bracket extends Shape {
    @initial([0,0])
    @vector2Signal('startPoint')
    public declare readonly startPoint: Vector2Signal<this>;

    @initial([0,0])
    @vector2Signal('endPoint')
    public declare readonly endPoint: Vector2Signal<this>;

    @initial(1)
    @signal()
    public declare readonly direction: SimpleSignal<number, this>;

    @initial(50)
    @signal()
    public declare readonly bigness: SimpleSignal<number, this>;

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

    constructor(props: BracketProps) {
        super({
            ...props,
        })

        const line = createRef<Line>()
        this.add(
            <Line ref={line}
                points={() => {
                    let sp = new Vector2(this.startPoint.x(), this.startPoint.y())
                    let ep = new Vector2(this.endPoint.x(), this.endPoint.y())
                    let perp = sp.sub(ep).mul(this.direction()).perpendicular.normalized
                    let scale = this.bigness.context.current
                    return [
                        sp,
                        sp.add(perp.scale(scale/2)),
                        deepLerp(sp,ep,0.49).add(perp.scale(scale/2)),
                        deepLerp(sp,ep,0.5).add(perp.scale(scale*1.5)),
                        deepLerp(sp,ep,0.51).add(perp.scale(scale/2)),
                        ep.add(perp.scale(scale/2)),
                        ep,
                    ]
                }}

                lineWidth={() => dynamicWidth(this.lineWidth(), line())}
                stroke={this.stroke}
                lineCap={this.lineCap}
                radius={this.radius}
                end={this.end}
            />
        )
    }     
}
