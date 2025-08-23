import {createRef, createSignal, Vector2, range, useRandom} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'

import {Node, Rect, Circle, Layout, makeScene2D} from '@motion-canvas/2d'
import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d'

import {HighlightStyle} from '@codemirror/language'
import {tags} from '@lezer/highlight'
import {parser} from '@lezer/javascript'

import {slideIn} from '../presets/anims'

const catppuccin = HighlightStyle.define([
    {tag: tags.keyword, color: '#f38ba8'},
    {tag: tags.function(tags.variableName), color: '#89b4fa'},
    {tag: tags.number, color: '#fab387'},
    {tag: tags.string, color: '#a6e3a1'},
    {tag: tags.operator, color: '#89dceb'},
    {tag: tags.name, color: '#b4befe'},
    {tag: tags.variableName, color: '#cdd6f4'},
])
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin)

const otherLineColor = '#b4befe'

export default makeScene2D(function* (view) {
    const lines = createRef<Rect>()
    const line1 = createRef<Node>()
    const line2 = createRef<Node>()
    const line3 = createRef<Node>()
    const count = createSignal(10)
    const random = useRandom()

    view.add(<Rect layout ref={lines} direction={"column"} fontSize={28} gap={10}>
        {() => range(count()).map(() => <Rect size={[random.nextInt(500,1800),41]} fill={'white'} radius={10} opacity={0.3}/>)}
    </Rect>)

    lines().add([
        <Node ref={line1} opacity={0}><Code fontFamily={"JetBrains Mono"} code={`SetPreciseRotation(bLeft ? PawnOwner.Rotation + rot(0, 6000, 0) : PawnOwner.Rotation - rot(0, 6000, 0), 0.1);`}/></Node>,
        <Node ref={line2} opacity={0}><Code fontFamily={"JetBrains Mono"} code={`PawnOwner.Velocity = bLeft ? PawnOwner.Velocity << rot(0, -6000, 0) : PawnOwner.Velocity << rot(0, 6000, 0);`}/></Node>,
        <Node ref={line3} opacity={0}><Code fontFamily={"JetBrains Mono"} code={`PawnOwner.Velocity *= 1.2;`}/></Node>,
    ])

    // lines().add(<Layout layout direction={"column"} gap={10}>
    //     {() => range(count()).map(() => <Rect size={[random.nextInt(500,1800),41]} fill={'white'} radius={10} opacity={0.3}/>)}
    // </Layout>)

    yield* sequence(0.15,
        slideIn(line1(), 'up', 150, 1),
        slideIn(line2(), 'up', 150, 1),
        slideIn(line3(), 'up', 150, 1),
    )

    yield* waitUntil("first line")

    const habibi = 1.8
    yield* sequence(0.7,
        all(
            lines().scale(2, habibi),
            lines().gap(20, habibi),
            lines().position([320,80], habibi),
            line2().children()[0].selection([[0,0],[0,0]], habibi),
            line3().children()[0].selection([[0,0],[0,0]], habibi),
        ),
        line1().children()[0].selection(word(0, 27, 36), 1),
    )

    yield* waitUntil("which side")

    yield* all(
        lines().scale(1.8, 1),
        lines().x(500, 1),
        line1().children()[0].selection(word(0, 19, 7), 1),
    )

    yield* waitUntil("short timespan")
    yield* all(
        lines().x(-1000, 1.5),
        line1().children()[0].selection(word(0, 104, 3), 1.5),
    )

    yield* waitUntil("second line")
    yield* all(
        lines().position([0,0], 1),
        lines().scale(1, 1),
        line1().children()[0].selection([[0,0],[0,0]], 1),
        line2().children()[0].selection(DEFAULT, 1),
    )

    yield* waitFor(10)
});

