import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic, easeOutQuart} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Circle, Line, Txt} from '@motion-canvas/2d';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {
    const vecVel = createRef<Line>()
    const vecAdd = createRef<Line>()
    const vecNewVel = createRef<Line>()
    const lineSpeedloss = createRef<Line>()
    const group = createRef<Node>()

    const rot = createSignal(0)

    view.add(
        <Node ref={group} position={[-500, 200]}>
            <Line ref={vecVel} endArrow stroke={Colors.MINT_GREEN}
                points={[[0,0], Vector2.right.scale(700)]}
                rotation={-25}
                lineWidth={25}
                arrowSize={40}
                shadowColor={"#000"} shadowBlur={30}
            />
            <Line ref={vecAdd} endArrow stroke={Colors.PINK} lineCap={"round"}
                points={[[0,0], Vector2.right.scale(300)]}
                position={[
                    Math.cos(vecVel().rotation() * (Math.PI/180)) * vecVel().arcLength(),
                    Math.sin(vecVel().rotation() * (Math.PI/180)) * vecVel().arcLength()
                ]}
                rotation={() => rot() - 25}
                lineWidth={25}
                arrowSize={40}
                zIndex={-1}
                shadowColor={"#000"} shadowBlur={30}
            />
            <Line ref={vecNewVel} endArrow stroke={"#aaa"}
                points={() => [[0,0], [
                    vecAdd().position().x + Math.cos(vecAdd().rotation() * (Math.PI/180)) * vecAdd().arcLength(),
                    vecAdd().position().y + Math.sin(vecAdd().rotation() * (Math.PI/180)) * vecAdd().arcLength()
                ]]}
                lineWidth={25}
                arrowSize={40}
                zIndex={-2}
                shadowColor={"#000"} shadowBlur={30}
            />
            <Line ref={lineSpeedloss} stroke={Colors.RED} lineCap={"round"}
                points={() => [[0,0], [
                    vecNewVel().parsedPoints()[1].x / vecNewVel().arcLength() * (vecVel().arcLength() + vecAdd().arcLength()),
                    vecNewVel().parsedPoints()[1].y / vecNewVel().arcLength() * (vecVel().arcLength() + vecAdd().arcLength())
                ]]}
                lineWidth={25}
                zIndex={-3}
                opacity={0}
            />
            <Circle size={70} fill="white" shadowColor={"#000"} shadowBlur={30}/>
        </Node>
    )

    yield* waitUntil("s")
    yield* all(
        rot(60, 2),
        lineSpeedloss().opacity(1, 1),
    )

    yield* waitUntil("no longer in line")
    const vecAddGhost = vecAdd().clone()
        .rotation(-25)
        .stroke("#aaa")
        .zIndex(-2)
        .lineDash([30,50])
        .points([[0,0],[0,0]])
    group().add(vecAddGhost)
    yield* vecAddGhost.points([[0,0],Vector2.right.scale(vecAdd().arcLength())], 1)

    yield* waitFor(10)
})


