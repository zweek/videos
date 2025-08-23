import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Circle, Txt} from '@motion-canvas/2d'
import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d'
import {parser} from '@lezer/javascript';

import {catppuccin} from '../presets/consts'
import {slideIn} from '../presets/anims'

Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin)

export default makeScene2D(function* (view) {
    const kickCode = createRef<Code>()

    view.add(
        <Code ref={kickCode} language={"javascript"} fontFamily={"JetBrains Mono"} fontSize={45} code={() => `
if (isOnLeftWall) {
	SetRotation(Player.Rotation +  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity >> rotator(0, 2147483647, 0));
} else {
	SetRotation(Player.Rotation -  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity << rotator(0, 6000, 0));
}
SetVelocity(Player.Velocity * 1.2);
            `}
            offset={[0.45,-0.3]} selection={word(3,32,25)} scale={2}
        />
    );

    yield* waitUntil("6000")
    yield* kickCode().code.replace(word(3,43,10), "6000", 0.5)

    yield* waitUntil("maps to")
    yield* kickCode().y(-200,1)
    // IN FUSION, ADD A PATH ARROW POINTING DOWN

    yield* waitUntil("33")
    const text33deg = createRef<Txt>()
    view.add(<Txt ref={text33deg} text={"32.95999023407697"} fontFamily={"JetBrains Mono"} fontWeight={600} fill={'white'} scale={1.8} opacity={0} y={250}/>)
    yield* slideIn(text33deg(), "up", 100, 1)

    yield* waitFor(10)
});



