import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Circle, Line} from '@motion-canvas/2d';
import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';

import {catppuccin} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

export default makeScene2D(function* (view) {
    const kickCode = createRef<Code>();

    view.add(
        <Code ref={kickCode} language={"javascript"} fontFamily={"JetBrains Mono"} fontSize={45} lineHeight={90} code={`
if (isOnLeftWall) {
	SetRotation(Player.Rotation +  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity >> rotator(0, 6000, 0));
} else {
	SetRotation(Player.Rotation -  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity << rotator(0, 6000, 0));
}
SetVelocity(Player.Velocity * 1.2);
            `}
        />
    );

    yield* all(
        slideIn(kickCode(), "up", 200, 1),
        kickCode().lineHeight(54, 1, easeOutCubic),
    )

    yield* waitUntil("first")
    yield* kickCode().selection([lines(2,2), lines(5,5)], 0.5)

    yield* waitUntil("rotate")
    const playerDot = createRef<Circle>()
    const playerViewDir = createRef<Line>()
    const angleArc = createRef<Circle>()
    const angle = createSignal(0)
    view.add(<Circle ref={playerDot} size={60} fill={'white'} y={300} opacity={0}>
        <Line ref={playerViewDir} points={[[0,0],[0,-90]]} endArrow arrowSize={40} stroke={'white'} rotation={() => angle()}/>
        <Circle ref={angleArc} size={400} stroke={'white'} lineWidth={10} lineCap={'round'} rotation={-90} startAngle={0} endAngle={() => angle()} opacity={0}/>
    </Circle>)
    yield* sequence(0.3,
        kickCode().y(-250, 0.5),
        slideIn(playerDot(), "up", 150, 0.5),
    )

    yield* waitUntil("33")
    yield* all(
        angle(32.9599, 1.5),
        angleArc().opacity(1, 0.5),
    )
    // IN RESOLVE, ADD NUMBER TO THE RIGHT OF THE ANGLE ARC, EACH DIGIT SYNCED TO THE VOICEOVER

    yield* waitUntil("next")
    yield* kickCode().selection([lines(3,3), lines(6,6)], 1)

    yield* waitUntil("As you can see")
    yield* all(
        kickCode().offset([0.4,-0.3], 1),
        kickCode().y(0,1),
        kickCode().selection(word(3,32,20), 1),
        kickCode().scale(2, 1),
        slideOut(playerDot(), "down", 150, 1),
    )
    // IN FUSION, ADD PATH CIRCLE AROUND "6000", THEN CURVED ARROW POINTING TO "ROTATOR"

    yield* waitFor(10)
});

