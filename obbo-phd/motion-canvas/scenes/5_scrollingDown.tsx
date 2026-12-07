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

import {catppuccin, Colors, mocha, latte, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {MoveFunc, MoveFuncPatched, MoveFuncDiff} from '../presets/scripts'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

function bg(size: number) {
    return new Gradient({
        type: 'linear',
        from: [0,size/2],
        to: [0,-size/2],
        toRadius: 700,
        stops: [
            {offset: 0, color: '#21222c'},
            {offset: 1, color: '#00040d'},
        ],
    })
}

function hllines(n : number, width : number, node) {
    return [
        width * node.fontSize(),
        node.fontSize() * 1.2 * n
    ]
}

function startpos(n : number, offset: number, node) {
    return node.size()
        .mul(-0.5)
        .add([
            -5                  + node.fontSize()*offset,
            node.fontSize()*0.1 + node.fontSize()*1.2*n
        ])
}

export default makeScene2D(function* (view) {

    const diff = createRef<Node>()
    const txtbox = createRef<Rect>()
    const cd = createRef<Code>()
    const mask = createRef<Rect>()

    view.add(<>
        <Node ref={diff} cache
        >
            <Rect ref={txtbox}
                fill={() => bg(txtbox().height())}
                size={() => txtbox().children()[0].size().add(60)}
                radius={20}
                stroke={'#ddd'}
                lineWidth={12}
                strokeFirst
                shadowColor={'#0005'}
                shadowBlur={30}
                offset={[-1,-0.7]}
                x={-1920/2 + 100}
                scale={2}
            >
                <Code ref={cd}
                    language={'cpp'}
                    code={MoveFuncDiff}
                    fontFamily={jbm}
                    fontSize={23}
                />
            </Rect>
            <Rect ref={mask}
                size={[1920,1080]}
                fill={'red'}
                compositeOperation={'destination-in'}
            />
        </Node>
    </>)

    txtbox().add(<>
        {range(9).map(i => (<>
            <Rect
                position={() => {
                    switch ( i ) {
                        case 0: return startpos(4, 0, cd())
                        case 1: return startpos(8, 0, cd())
                        case 2: return startpos(9, 0, cd())
                        case 3: return startpos(19, 0, cd())
                        case 4: return startpos(31, 0, cd())
                        case 5: return startpos(35, 0, cd())
                        case 6: return startpos(36, 0, cd())
                        case 7: return startpos(43, 0, cd())
                        case 8: return startpos(51, 0, cd())
                    }
                }}
                size={() => {
                    switch ( i ) {
                        case 0: return hllines(4, 80, cd())
                        case 1: return hllines(1, 80, cd())
                        case 2: return hllines(1, 80, cd())
                        case 3: return hllines(11, 80, cd())
                        case 4: return hllines(1, 80, cd())
                        case 5: return hllines(1, 80, cd())
                        case 6: return hllines(1, 80, cd())
                        case 7: return hllines(6, 80, cd())
                        case 8: return hllines(1, 80, cd())
                    }
                }}
                fill={() => {
                    switch ( i ) {
                        case 0: return '#003300'
                        case 1: return '#330000'
                        case 2: return '#003300'
                        case 3: return '#003300'
                        case 4: return '#003300'
                        case 5: return '#330000'
                        case 6: return '#003300'
                        case 7: return '#003300'
                        case 8: return '#003300'
                    }
                }}
                offset={[-1,-1]}
                zIndex={-1}
                radius={5}
            />
        </>))}
    </>)

    yield* waitUntil("scrolling down")
    yield* txtbox().offset([-1, 0], 2)

    yield* waitUntil("section that added")
    yield* cd().selection([lines(30), lines(32)], 1)

    yield* waitUntil("introduces frametime")
    yield* all(
        cd().selection([lines(30), lines(32), lines(25)], 1),
        txtbox().offset([-1, -0.05], 1),
        txtbox().scale(1.7, 1),
    )

    yield* waitUntil("this is actual fix")
    yield* cd().selection(lines(19,32), 1)

    yield* waitUntil("effect from before")
    yield* mask().filters.blur(30, 1),
    yield* mask().x(-1920/2, 1),

    yield* waitUntil("value added")
    const velbox = createRef<Rect>()
    const valueAdded = createSignal(43)
    const addValues : Txt[] = []
    view.add(
        <Rect ref={velbox}
            size={() => velbox().children()[0].size().add(50)}
            fill={() => bg(velbox().height())}
            radius={20}
            stroke={'#ddd'}
            lineWidth={12}
            strokeFirst
            shadowColor={'#0005'}
            shadowBlur={30}
            x={1920/4}
            opacity={0}
        >
            <Txt
                text={'velocity'}
                fill={mocha.Blue}
                fontFamily={jbmnf}
                fontWeight={800}
            />
            {range(7).map(i => (
                <Txt ref={makeRef(addValues, i)}
                    text={() => `+${Math.round(valueAdded())}`}
                    fontFamily={jbmnf}
                    fontWeight={700}
                    fill={mocha.Red}
                    y={i*70+120}
                    opacity={0}
                />
            ))}
        </Rect>
    )
    yield* slideIn(velbox(), 'l', 200, 1)

    yield* waitUntil("each frame")
    yield* sequence(
        0.3,
        velbox().y(-200, 1),
        sequence(
            0.1,
            ...addValues.slice(0, 4).map(n => slideIn(n, 'u', 100, 1)),
        )
    )

    yield* waitUntil("more frames")
    yield* sequence(
        0.8,
        ...addValues.slice(4, 7).map(n => slideIn(n, 'u', 100, 1)),
    )

    yield* waitUntil("multiplying by frametime")
    yield* all(
        txtbox().offset([-0.93, -0.10], 1),
        cd().selection(lines(25), 1),
    )

    yield* waitUntil("equiv to dividing")
    const equals = createRef<Txt>()
    const cdDivide = createRef<Code>()
    view.add(
        <>
        <Node
            x={-1920/4}
            y={50}
            shadowColor={'000'}
            shadowBlur={30}
        >
            <Txt ref={equals}
                fontFamily={jbmnf}
                text={'='}
                fill={mocha.Sky}
                fontSize={90}
                fontWeight={700}
                opacity={0}
            />
            <Code ref={cdDivide}
                code={`factor / framerate`}
                fontFamily={jbmnf}
                y={100}
                opacity={0}
            />
        </Node>
        </>
    )
    yield* slideIn(equals(), 'u', 100, 1)
    yield* slideIn(cdDivide(), 'u', 100, 1)

    yield* waitUntil("accel consistent")
    const framerate = createSignal(30)
    const framerateCounter = createRef<Txt>()
    view.add(
        <Txt ref={framerateCounter}
            fontFamily={jbmnf}
            fontWeight={700}
            offset={[-1,0]}
            x={1920/4-190}
            y={-400}
            opacity={0}
        >
            <Txt
                text={'Framerate: '}
                fill={'white'}
            />
            <Txt
                text={() => `${Math.round(framerate())}`}
                fill={mocha.Mauve}
            />
        </Txt>
    )
    yield* sequence(
        0.5,
        slideIn(framerateCounter(), 'd', 100, 1),
        all(
            framerate(78, 3),
            valueAdded(12, 3),
        ),
    )

    yield* waitUntil("right below")
    yield* all(
        mask().x(0, 0.5),
        sequence(
            0.1,
            slideOut(framerateCounter(), 'r', 200, 0.5),
            slideOut(velbox(), 'r', 200, 0.5),
        ),
        sequence(
            0.1,
            slideOut(cdDivide(), 'd', 200, 0.5),
            slideOut(equals(), 'd', 200, 0.5),
        ),
        txtbox().offset([-0.95, 0.03], 2),
        chain(
            waitFor(0.5),
            mask().filters.blur(0, 1),
        )
    )
    yield* cd().selection(lines(29), 0.5)

    yield* waitUntil("moving slower than player")
    yield* all(
        txtbox().offset([-0.71, 0.03], 1),
        txtbox().scale(1.57, 1),
        cd().selection(word(29,15,84), 1),
    )

    yield* waitUntil("and below that")
    yield* all(
        txtbox().offset([-0.97, 0.7], 1),
        txtbox().scale(1.9, 1),
        cd().selection(lines(49,50), 1),
    )

    yield* waitUntil("only done")
    yield* all(
        txtbox().offset([-0.97, 0.6], 1),
        cd().selection(lines(47,47), 1),
    )

    yield* waitFor(10)
})

