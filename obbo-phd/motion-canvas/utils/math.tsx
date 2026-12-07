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

export function tipOf(node: Line, positionOffset: boolean = true) {
    if (positionOffset)
        return node.getPointAtPercentage(node.end()).position.rotate(node.rotation()).add(node.position())
    else
        return node.getPointAtPercentage(node.end()).position.rotate(node.rotation())
}

export function perpendicularVector(v: Vector2, dir: Number = 0)
{
    // dir = 0 -> clockwise, dir = 1 -> counter clockwise
    v = v.normalized()
    if (dir == 0)
        return new Vector2(v.y(), -v.x())
    else
        return new Vector2(-v.y(), v.x())
}

export function clamp(min: number, max: number, value: number)
{
    if (value < min) {
        return min
    } else if (value > max) {
        return max
    } else {
        return value
    }
}
