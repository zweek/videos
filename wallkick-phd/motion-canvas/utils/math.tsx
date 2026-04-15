import {clamp, Vector2} from '@motion-canvas/core'

export function radians(deg: Number) {
    return deg / 180 * Math.PI
}

export function degrees(rad: Number) {
    return rad * 180 / Math.PI
}

export function dynamicWidth(width: Number, node: Node) {
    return clamp(0, width, node.arcLength())
}

export function tipOf(node: Line, rotOffset: Number = 0) {
    return new Vector2(
        Math.cos(radians(node.rotation()+rotOffset)) * node.arcLength(),
        Math.sin(radians(node.rotation()+rotOffset)) * node.arcLength()
    )
}
