import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic, linear} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Circle, Line} from '@motion-canvas/2d';
import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

export default makeScene2D(function* (view) {
    const playerDot = createRef<Circle>()
    const playerViewDir = createRef<Line>()
    const playerVel = createRef<Line>()
    const wall = createRef<Line>()
    const distanceLine = createRef<Line>()
    const mainGroup = createRef<Node>()

    view.add(<Node ref={mainGroup} x={200} opacity={0}>
        <Circle ref={playerDot} fill={'white'} position={[550,450]}>
            <Line ref={playerViewDir} points={[[0,0],[0,0]]} endArrow arrowSize={40} stroke={'white'} rotation={-20}/>
        </Circle>
        <Line ref={playerVel} points={[[0,0],[0,0]]} endArrow arrowSize={40} lineWidth={20} stroke={Colors.MINT_GREEN} position={()=> playerDot().position()} zIndex={-1} rotation={-20} lineCap={'round'}/>
        <Line ref={wall} points={[[0,0],[0,0]]} lineWidth={20} stroke={'white'} lineCap={"round"} x={300}/>
        <Line ref={distanceLine} points={() => [[wall().x(), playerDot().y()],playerDot().position()]} stroke={"#aaa"} lineWidth={15} lineDash={[30,40]} lineCap={"round"} zIndex={-1} opacity={0}/>
    </Node>);

    yield* all(
        mainGroup().opacity(1, 0.3),
        wall().points([[0,400],[0,-400]], 1),
        playerDot().size(60, 1),
        playerViewDir().points([[0,0],[0,-90]], 1),
        playerVel().points([[0,0],[0,-300]], 1),
        distanceLine().opacity(1, 1),
        chain(
            playerDot().position([400,0], 2, linear),
            all(
                playerVel().rotation(playerVel().rotation() + 33, 0.07, easeOutCubic),
                playerViewDir().rotation(playerViewDir().rotation() + 33, 0.5, easeOutCubic),
                playerDot().position([500,-460], 2, linear),
                chain(
                    waitFor(1.5),
                    distanceLine().opacity(0, 0.3),
                )
            )
        )
    )

    yield* waitUntil("when you do")

    yield* waitFor(3)
});



