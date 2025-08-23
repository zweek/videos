import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Circle, Line, Txt} from '@motion-canvas/2d';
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
    const velScale = createSignal(300)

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
            selection={[lines(4,6)]} y={-250}
        />
        <Circle ref={playerDot} size={60} fill={'white'} y={400}>
            <Line ref={playerViewDir} points={[[0,0],[0,-90]]} endArrow arrowSize={40} stroke={'white'} rotation={30}/>
        </Circle>
        <Line ref={playerVel} points={() => [[0,0],Vector2.down.scale(velScale())]} endArrow arrowSize={40} lineWidth={20} stroke={Colors.MINT_GREEN} position={()=> playerDot().position()} rotation={30} zIndex={-1}/>
    </>);

    yield* waitUntil("last step")
    yield* kickCode().selection(lines(8,8), 0.7)

    yield* waitUntil("1.2")
    const velClone = playerVel().clone().opacity(0.6).points([[0,0],[0,-300]]).stroke('white').zIndex(-2)
    view.add(velClone)
    yield* velScale(velScale() * 1.2, 1)

    yield* waitUntil("20%")
    const txt20percent = createRef<Txt>()
    view.add(<Txt ref={txt20percent} text={"+ 20%"} fill={Colors.MINT_GREEN} opacity={0} fontFamily={"JetBrains Mono"} fontWeight={700} position={[260,250]}/>)
    yield* slideIn(txt20percent(), "up", 100, 1)

    // Transition into Blender Scene that shows all the axes
    yield* waitUntil("worth noting")
    yield* all(
        txt20percent().opacity(0,0.5),
        kickCode().opacity(0,0.5),
        velClone.opacity(0,0.5),
    )

    yield* waitFor(3)
});



