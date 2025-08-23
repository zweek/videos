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
    const sig16BitNum = createSignal(65535)
    const sig32BitNum = createSignal(65535)

    view.add(
        <Code ref={kickCode} language={"javascript"} fontFamily={"JetBrains Mono"} fontSize={45} code={() => `
if (isOnLeftWall) {
	SetRotation(Player.Rotation +  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity >> rotator(0, ${parseInt(sig32BitNum())}, 0));
} else {
	SetRotation(Player.Rotation -  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity << rotator(0, 6000, 0));
}
SetVelocity(Player.Velocity * 1.2);
            `}
            offset={[0.45,-0.3]} selection={word(3,32,20)} scale={2}
        />
    );

    yield* waitUntil("that's the largest")

    const text16Bit = createRef<Node>()
    view.add(
        <Node ref={text16Bit} position={[-450,-370]} opacity={0}>
            <Txt text={"16-bit"} fill={'white'} fontFamily={"JetBrains Mono"} scale={1.5}/>
            <Txt text={() => sig16BitNum().toString(2).padStart(16, "0").replace(/(\d{4})/g, '$1 ').replace(/(^\s+|\s+$)/,'')} fill={'#aaa'} fontFamily={"JetBrains Mono"} scale={1.2} opacity={0} y={100} offset={[0,-1]}/>
        </Node>
    )

    yield* all(
        sequence(0.1,
            slideIn(text16Bit(), "down", 200, 1),
            slideIn(text16Bit().children()[1], "down", 100, 1),
        ),
        kickCode().y(200, 1),
    )

    yield* waitUntil("32-bit")

    const text32Bit = text16Bit().clone().opacity(0)
    text32Bit.x(-text16Bit().x())
    text32Bit.children()[0].text("32-bit")
    text32Bit.children()[1].text(() => {
        let str = parseInt(sig32BitNum()).toString(2).padStart(32, "0").replace(/(\d{4})/g, '$1 ').replace(/(^\s+|\s+$)/,'')
        return str.substring(0,19) + "\n" + str.substring(20)
    })
    view.add(text32Bit)

    yield* sequence(0.1,
        slideIn(text32Bit, "down", 200, 1),
        slideIn(text32Bit.children()[1], "down", 100, 1),
    ),

    yield* waitUntil("up to 2.1 bil")
    yield* all(
        sig32BitNum(2147483647, 2),
        kickCode().x(-100, 2),
        kickCode().selection(word(3,32,100), 0.2),
    )

    yield* waitFor(3)
});


