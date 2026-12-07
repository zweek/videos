import {
    Rect, RectProps,
    initial,
    signal, vector2Signal, colorSignal, canvasStyleSignal,
    Gradient,
} from '@motion-canvas/2d'
import {
    deepLerp,
    Vector2,
    createRef,
} from '@motion-canvas/core'

export interface TxtBoxProps extends RectProps {

}

export class TxtBox extends Rect {

    constructor(props: MeasureProps) {
        super({
            ...props,
        })

        this.fill(bg(this.size().y))
        this.radius(20)
        this.stroke('#ddd')
        this.lineWidth(12)
        this.strokeFirst(true)
        this.shadowColor('#0005')
        this.shadowBlur(30)
    }     
}

function bg(size: number) {
    return new Gradient({
        type: 'linear',
        from: [0,size/2],
        to: [0,-size/2],
        toRadius: 700,
        stops: [
            {offset: 0, color: '#21222c'},
            {offset: 1, color: '#00040d'},
        ],
    })
}

