import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeInCubic, easeInOutSine,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'
import {unDuck} from '../presets/scripts'

import {Bracket} from '../components/Bracket'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const cd = createRef<Code>()
    const brack = createRef<Bracket>()
    const label = createRef<Layout>()
    view.add(
        <>
            <Code ref={cd}
                code={unDuck}
                offset={[-1,-.5]}
                scale={.7}
                x={50}
            />
            <Bracket ref={brack}
                startPoint={[300,-20]}
                endPoint={[900,-20]}
                direction={-1}
                lineWidth={5}
                bigness={30}
                end={0}
            />
            <Layout ref={label}
                position={() => brack().children()[0].points()[3]}
                opacity={0}
                offset={[0,1]}
                height={60}
            >
                <Txt
                    fill={'white'}
                    fontFamily={jbm}
                    fontWeight={800}
                    fontSize={30}
                >
                    <Txt text={'['}/>
                    <Txt text={'0'} fill={mocha.Red}/>
                    <Txt text={', '}/>
                    <Txt text={'0'} fill={mocha.Green}/>
                    <Txt text={', '}/>
                    <Txt text={'18'} fill={mocha.Blue}/>
                    <Txt text={']'}/>
                </Txt>
            </Layout>
        </>
    )

    yield* slideIn(cd(), 'l', 500, 1)

    yield* waitUntil("moves player up")
    yield* all(
        cd().scale(.41, 1),
        cd().offset([-1,-.4], 1),
        cd().x(-100, 1),
        cd().selection(lines(13), 1),
    )

    yield* waitUntil("18u")
    yield* sequence(
        0.5,
        brack().end(1, 1),
        slideIn(label(), 'd', 50, 0.7),
    )

    yield* waitFor(10)
})
