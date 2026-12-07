import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    LezerHighlighter, lines, word, replace, remove,
    Gradient,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const bg = new Gradient({
        type: 'linear',
        from: [0,180],
        to: [0,-180],
        toRadius: 700,
        stops: [
            {offset: 0, color: '#21222c'},
            {offset: 1, color: '#00040d'},
        ],
    })

    const filename : Txt[] = []
    const txtbox : Rect[] = []
    const strings : Rect[] = []
    const movableStringContainer : Node[] = []

    view.add(
        <>
        {range(3).map(i => (
            <>
            <Txt ref={makeRef(filename, i)}
                text={() => {
                    switch ( i ) {
                        case 0: return 'file #1' 
                        case 1: return 'file #2'
                        case 2: return 'diff'
                    }
                }}
                fill={'white'}
                fontFamily={jbm}
                fontSize={35}
                bottomLeft={() => txtbox[i].topLeft().add([10,-20])}
                opacity={0}
            />
            <Rect ref={makeRef(txtbox, i)}
                fill={bg}
                size={() => txtbox[i].children()[0].size().add(60)}
                radius={20}
                stroke={'#ddd'}
                lineWidth={12}
                strokeFirst
                shadowColor={'#0005'}
                shadowBlur={30}
                x={() => i ? 400 : -400}
                opacity={0}
            >
                <Txt ref={makeRef(strings, i)}
                    fontFamily={jbm}
                />
                <Node ref={makeRef(movableStringContainer, i)}/>
            </Rect>
            </>
        ))}
        </>
    )
    strings[0].add(
        <>
            <Txt text={'we are '} offset={[-1,0]}/>
            <Txt text={'the knights'}/>
            <Txt text={'\n'}/>
            <Txt text={'who say "'}/>
            <Txt text={'nee'}/>
            <Txt text={'"'}/>
            <Txt text={'\n\n'}/>
        </>
    )

    strings[1].add(
        <>
            <Txt text={'we are '} offset={[-1,0]}/>
            <Txt text={'now '} offset={[-1,0]}/>
            <Txt text={'the knights'}/>
            <Txt text={'\n'}/>
            <Txt text={'who say "'}/>
            <Txt text={'ekki ekki ekki'}/>
            <Txt text={'\n'}/>
            <Txt text={'ekki f\'kang zoop boing'}/>
            <Txt text={'"'}/>
        </>
    )
    strings[2].add(
        <>
            <Txt text={'we are '} offset={[-1,0]}/>
            <Txt text={'now '} offset={[-1,0]}/>
            <Txt text={'the knights'}/>
            <Txt text={'\n'}/>
            <Txt text={'who say "'}/>
            <Txt text={'nee'}/>
            <Txt text={'ekki ekki ekki'}/>
            <Txt text={'\n'}/>
            <Txt text={'ekki f\'kang zoop boing'}/>
            <Txt text={'"'}/>
        </>
    )

    const movableStrings : Txt[] = [[],[],[]]
    strings.map(s => s.children().map(n =>
        movableStrings[strings.indexOf(s)].push(n.clone()
            .fontFamily(jbm)
            .fill('white')
            .position(strings[strings.indexOf(s)].children()[strings[strings.indexOf(s)].children().indexOf(n)].position())
    )))
    movableStringContainer[0].add(movableStrings[0])
    movableStringContainer[1].add(movableStrings[1])
    movableStringContainer[2].add(movableStrings[2])
    movableStrings[2][2].fill(mocha.Green)
    movableStrings[2][6].fill(mocha.Red)
    movableStrings[2][7].fill(mocha.Green)
    movableStrings[2][9].fill(mocha.Green)
    txtbox[2].position([0,250])

    strings.map(n => n.opacity(0))

    yield* waitUntil("two strings")
    yield* sequence(
        0.1,
        ...txtbox.slice(0,2).map(n => slideIn(n, 'u', 100, 0.7)),
    )

    yield* waitUntil("files")
    yield* sequence(
        0.1,
        ...filename.slice(0,2).map(n => slideIn(n, 'u', 30, 1))
    )
    filename.map(n => n.bottomLeft(() => txtbox[filename.indexOf(n)].topLeft().add([10,-20])))

    yield* waitUntil("longest common substrings")
    yield* sequence(
        0.1,
        movableStrings[0][1].fill(mocha.Teal, 0.3),
        movableStrings[1][1].fill(mocha.Teal, 0.3),

        movableStrings[0][2].fill(mocha.Peach, 0.3),
        movableStrings[1][3].fill(mocha.Peach, 0.3),

        movableStrings[0][4].fill(mocha.Lavender, 0.3),
        movableStrings[1][5].fill(mocha.Lavender, 0.3),

        movableStrings[0][6].fill(mocha.Mauve, 0.3),
        movableStrings[1][9].fill(mocha.Mauve, 0.3),
    )

    yield* waitUntil("ignoring")
    yield* all(
        movableStrings[0][1].fill('gray', 0.6),
        movableStrings[1][1].fill('gray', 0.6),
        movableStrings[0][2].fill('gray', 0.6),
        movableStrings[1][3].fill('gray', 0.6),
        movableStrings[0][4].fill('gray', 0.6),
        movableStrings[1][5].fill('gray', 0.6),
        movableStrings[0][6].fill('gray', 0.6),
        movableStrings[1][9].fill('gray', 0.6),
    )

    yield* waitUntil("leftover")
    yield* all(
        movableStrings[0][1].opacity(0, 1.2),
        movableStrings[1][1].opacity(0, 1.2),
        movableStrings[0][2].opacity(0, 1.2),
        movableStrings[1][3].opacity(0, 1.2),
        movableStrings[0][4].opacity(0, 1.2),
        movableStrings[1][5].opacity(0, 1.2),
        movableStrings[0][6].opacity(0, 1.2),
        movableStrings[1][9].opacity(0, 1.2),
    )

    yield* waitUntil("added")
    yield* all(
        movableStrings[1][2].fill(mocha.Green, 0.6),
        movableStrings[1][6].fill(mocha.Green, 0.6),
        movableStrings[1][8].fill(mocha.Green, 0.6),
    )

    yield* waitUntil("removed")
    yield* all(
        movableStrings[0][5].fill(mocha.Red, 0.6),
    )

    yield* waitUntil("next to eachother")
    const next = createRef<Line>()
    view.add(
        <Line ref={next}
            points={[
                txtbox[0].position().add(movableStrings[0][5].right()).add([20,0]),
                txtbox[1].position().add(movableStrings[1][6].left()).sub([20,0])
            ]}
            y={() => txtbox[0].y()}
            stroke={'white'}
            lineWidth={10}
            lineCap={'round'}
            lineDash={[15,30]}
            opacity={0.6}
            end={0}
        />
    )
    yield* next().end(1,1)

    yield* waitUntil("visualized")
    yield* all(
        txtbox[0].y(-150, 1),
        txtbox[1].y(-150, 1),
        slideIn(txtbox[2], 'u', 100, 1),
        filename[2].opacity(1, 1),
    )

    yield* waitUntil("substitution")
    yield* sequence(
        0.3,
        movableStrings[2][6].opacity(0, 1),
        all(
            movableStrings[2][7].left(movableStrings[2][6].left(), 0.7),
            movableStrings[2][7].fill(mocha.Yellow, 0.5),
            movableStrings[2][9].fill(mocha.Yellow, 0.5),
        )
    )

    yield* waitUntil("we apply")
    yield* all(
        slideOut(txtbox[0], 'u', 200, 1),
        slideOut(txtbox[1], 'u', 200, 1),
        slideOut(txtbox[2], 'd', 200, 1),
        ...filename.map(n => n.opacity(0, 0.5)),
        next().opacity(0, 0.5),
    )
})
