import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic, easeOutQuart} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Circle, Line, Txt} from '@motion-canvas/2d';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

// In most other games, making contact with a wall will pretty much always cause
// you to lose speed because however much of your velocity that points into the wall is lost.
// Mirror's Edge doesn't do this and instead just rotates your entire velocity to be in line with the wall.

export default makeScene2D(function* (view) {
    const player = createRef<Node>()
    const lineYVel = createRef<Line>()
    const lineXVel = createRef<Line>()
    const vecVel = createRef<Node>()
    const axes = createRef<Node>()
    const txtYvel = createRef<Txt>()

    const xVel = createSignal(0) // -> 500
    const yVel = createSignal(0) // -> -300

    view.add(<>
        <Line points={[[-700,0], [700,0]]} stroke="white" lineCap="round" lineWidth={30} y={-200}/>
        <Node ref={player} position={[-700,300]}>
            <Circle size={70} fill="white" zIndex={1} shadowBlur={30} shadowColor={"#000a"}/>
            <Node ref={axes} opacity={0} shadowBlur={30} shadowColor={"#000a"}>
                <Line ref={lineXVel} points={() => [[0,0], [xVel(),0]]} stroke={Colors.GREEN} lineCap="round" lineWidth={20}/>
                <Txt ref={txtYvel} text={() => `${parseInt(Math.abs(yVel()))}`} fill={Colors.RED} fontFamily="JetBrains Mono" fontWeight={700} position={() => [-50,yVel()/2]} offset={[1,0]}/>
                <Line ref={lineYVel} points={() => [[0,0], [0,yVel()]]} stroke={Colors.RED} lineCap="round" lineWidth={20}/>
            </Node>
            <Node ref={vecVel}>
                <Line points={() => [[0,0], [xVel(),yVel()]]} endArrow arrowSize={40} stroke={Colors.MINT_GREEN} lineWidth={20} shadowBlur={30} shadowColor={"#000a"}/>
                <Line points={() => [[0,0], [xVel()/6,yVel()/6]]} stroke="white" endArrow arrowSize={40} shadowBlur={30} shadowColor={"#000a"}/>
            </Node>
            <Txt position={[50,70]} offset={[-1,0]} fill="white" fontFamily="JetBrains Mono" fontWeight={700} text={() => `vel = ${parseInt(Math.sqrt(xVel()*xVel() + yVel()*yVel()))}`}/>
        </Node>
    </>)

    yield* all(
        xVel(500, 1),
        yVel(-300, 1),
    )

    yield* waitUntil("making contact")
    yield* player().position([33, -131], 1)

    yield* waitUntil("lose speed")

    const txtSpeedloss = createRef<Txt>()
    player().add(<Txt ref={txtSpeedloss} position={[50,140]} offset={[-1,0]} fill={Colors.RED} fontFamily="JetBrains Mono" fontWeight={700} text={() => `${parseInt(Math.sqrt(xVel()*xVel() + yVel()*yVel())) - 583}`} opacity={0}/>)

    yield* all(
        slideIn(txtSpeedloss(), "down", 70, 1),
        yVel(0, 1.5),
    )

    yield* waitUntil("however much")
    yield* all(
        axes().opacity(1,1),
        txtSpeedloss().opacity(0,0.5),
        yVel(-300, 1),
    )

    yield* waitUntil("lost")
    yield* all(
        txtYvel().y(yVel()/2,0),
        yVel(0,1,easeOutQuart),
        txtYvel().text("0",0),
        lineYVel().opacity(0,0),
        lineXVel().opacity(0,1),
    )

    yield* waitUntil("mirror's edge")

    player().add(<Circle stroke={"#aaa"} size={583*2} lineWidth={10} rotation={-31} startAngle={0} endAngle={() => vecVel().rotation()} lineDash={[20,30]} lineCap={'round'}/>)

    yield* chain(
        player().opacity(0, 0.2),
        player().position([-700,300], 0),
        txtSpeedloss().opacity(0,0),
        lineXVel().opacity(0,0),
        yVel(-300,0),
        txtYvel().opacity(0,0),
        player().opacity(1, 0.2),
    )

    yield* player().position([33, -131], 1)

    yield* waitUntil("rotates")
    yield* vecVel().rotation(31, 1)


    yield* waitFor(3)
})

