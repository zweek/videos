import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Circle, Line} from '@motion-canvas/2d';
import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

export default makeScene2D(function* (view) {
    const kickCode = createRef<Code>()
    const playerDot = createRef<Circle>()
    const playerViewDir = createRef<Line>()
    const playerVel = createRef<Line>()
    const angleArc = createRef<Circle>()
    const angle = createSignal(32.9599)

    view.add(<>
        <Code ref={kickCode} language={"javascript"} fontFamily={"JetBrains Mono"} fontSize={45} code={`
if (isOnLeftWall) {
	SetRotation(Player.Rotation +  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity >> rotator(0, 6000, 0));
} else {
	SetRotation(Player.Rotation -  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity << rotator(0, 6000, 0));
}
SetVelocity(Player.Velocity * 1.2);
            `}
            selection={[lines(2,2), lines(5,5)]} y={-250}
        />
        <Circle ref={playerDot} size={60} fill={'white'} y={400}>
            <Line ref={playerViewDir} points={[[0,0],[0,-90]]} endArrow arrowSize={40} stroke={'white'} rotation={() => angle()}/>
            <Circle ref={angleArc} size={400} stroke={'white'} lineWidth={10} lineCap={'round'} rotation={-90} startAngle={() => angle() > 0 ? 0 : angle()} endAngle={() => angle() > 0 ? angle() : 0}/>
        </Circle>
        <Line ref={playerVel} points={[[0,0],[0,0]]} endArrow arrowSize={40} lineWidth={20} stroke={Colors.MINT_GREEN} lineCap={"round"} position={()=> playerDot().position()} zIndex={-1}/>
    </>);

    yield* waitUntil("same rotation")
    yield* all(
        kickCode().selection([lines(3,3), lines(6,6)], 1),
        playerVel().points([[0,0],[0,-350]], 1),
    )

    yield* waitUntil("velocity")
    yield* playerVel().rotation(() => angle(), 1)

    yield* waitUntil("do need to check")
    const leftWall = createRef<Line>()
    playerDot().add(<Line ref={leftWall} lineWidth={20} stroke={'white'} points={[[0,0],[0,0]]} x={-60} lineCap={"round"} opacity={0}/>)

    yield* all(
        kickCode().selection(lines(1,3), 0.7),
        leftWall().points([[0,100],[0,-300]], 0.7),
        leftWall().opacity(1, 0.3),
    )

    yield* waitUntil("which direction")
    const rightWall = createRef<Line>()
    playerDot().add(<Line ref={rightWall} lineWidth={20} stroke={'white'} points={[[0,0],[0,0]]} x={60} lineCap={"round"} opacity={0}/>)

    yield* all(
        kickCode().selection(lines(4,6), 0.7),
        angle(-32.9599, 1),
        sequence(0.3,
            leftWall().points([[0,0],[0,0]], 0.7),
            all(
                leftWall().opacity(0, 0.4),
                rightWall().points([[0,100],[0,-300]], 0.7),
                rightWall().opacity(1, 0.3),
            )
        )
    )

    yield* waitUntil("in case you're confused")

    yield* all(
        kickCode().y(0, 1),
        kickCode().scale(1.5, 1),
        kickCode().selection([lines(3,3), lines(6,6)], 1),

        rightWall().points([[0,0],[0,0]], 0.7),
        rightWall().opacity(0, 0.7),
        playerDot().opacity(0, 0.7),
        playerDot().scale(0, 0.7),
        playerVel().points([[0,0],[0,0]], 0.7),
        playerVel().opacity(0, 0.7),
    )

    yield* waitFor(10)
});


