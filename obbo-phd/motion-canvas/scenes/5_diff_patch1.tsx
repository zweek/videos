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

    const windows : Node[] = []
    const txtbox : Rect[] = []
    const filenames : Txt[] = []
    const cd : Code[] = []

    const commitMsgs : Txt[] = []
    const commitSHAs : Txt[] = []

    view.add(<>
        {range(3).map(i => (<>
            <Node ref={makeRef(windows, i)}
                y={1080/2+200}
            >
                <Txt ref={makeRef(filenames, i)}
                    text={i != 2 ? 'func_break.cpp' : 'diff'}
                    fill={'white'}
                    fontFamily={jbm}
                    fontSize={35}
                    bottomLeft={() => txtbox[i].topLeft().add([10,-20])}
                />
                <Rect ref={makeRef(txtbox, i)}
                    fill={() => bg(txtbox[i].height())}
                    size={() => txtbox[i].children()[0].size().add(60)}
                    radius={20}
                    stroke={'#ddd'}
                    lineWidth={12}
                    strokeFirst
                    shadowColor={'#0005'}
                    shadowBlur={30}
                    offset={[0,-1]}
                >
                    <Code ref={makeRef(cd, i)}
                        language={'cpp'}
                        code={!i ? MoveFunc : MoveFuncPatched}
                        code={() => {
                            switch ( i ) {
                                case 0: return MoveFunc
                                case 1: return MoveFuncPatched
                                case 2: return MoveFuncDiff
                            }
                        }}
                        fontFamily={jbm}
                        fontSize={20}
                    />
                </Rect>
                <Txt ref={makeRef(commitMsgs, i)}
                    text={!i ? "Replace HTTP link\nin license\nwith HTTPS link" : "HL25 SDK Update"}
                    fill={'white'}
                    textAlign={'center'}
                    fontFamily={jbm}
                    offset={[0,1]}
                    x={() => txtbox[i].x()}
                    y={300}
                    opacity={0}
                />
                <Txt ref={makeRef(commitSHAs, i)}
                    text={!i ? "deed2de" : "0fc8913"}
                    fill={'gray'}
                    fontFamily={jbm}
                    y={350}
                    x={() => txtbox[i].x()}
                    opacity={0}
                />
            </Node>
        </>))}
    </>)
    windows[0].opacity(0)
    windows[2].opacity(0)

    cd[2].fontSize(12)
    txtbox[2].offset([0,0])

    txtbox[2].add(<>
        {range(9).map(i => (<>
            <Rect
                position={() => {
                    switch ( i ) {
                        case 0: return startpos(4, 0, cd[2])
                        case 1: return startpos(8, 0, cd[2])
                        case 2: return startpos(9, 0, cd[2])
                        case 3: return startpos(19, 0, cd[2])
                        case 4: return startpos(31, 0, cd[2])
                        case 5: return startpos(35, 0, cd[2])
                        case 6: return startpos(36, 0, cd[2])
                        case 7: return startpos(43, 0, cd[2])
                        case 8: return startpos(51, 0, cd[2])
                    }
                }}
                size={() => {
                    switch ( i ) {
                        case 0: return hllines(4, 80, cd[2])
                        case 1: return hllines(1, 80, cd[2])
                        case 2: return hllines(1, 80, cd[2])
                        case 3: return hllines(11, 80, cd[2])
                        case 4: return hllines(1, 80, cd[2])
                        case 5: return hllines(1, 80, cd[2])
                        case 6: return hllines(1, 80, cd[2])
                        case 7: return hllines(6, 80, cd[2])
                        case 8: return hllines(1, 80, cd[2])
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

    yield* windows.slice(0,2).map(n => n.y(-300, 1, easeOutCubic))

    yield* waitUntil("comparing")
    yield* all(
        windows[0].x(-470, 1),
        windows[1].x(470, 1),
        cd[0].fontSize(8, 0.7),
        cd[1].fontSize(8, 0.7),
        windows[0].opacity(1, 1),
    )

    yield* waitUntil("named hl25sdk")
    yield* sequence(
        0.1,
        slideIn(commitMsgs[1], 'u', 100, 1),
        slideIn(commitSHAs[1], 'u', 100, 1),
    )

    yield* waitUntil("previous version")
    yield* sequence(
        0.1,
        slideIn(commitMsgs[0], 'u', 100, 1),
        slideIn(commitSHAs[0], 'u', 100, 1),
    )

    yield* waitUntil("this lets us see")
    windows[2].y(30)
    yield* sequence(
        0.2,
        all(
            slideOut(windows[0], 'left', 200, 1),
            slideOut(windows[1], 'right', 200, 1),
        ),
        slideIn(windows[2], 'u', 200, 1),
    )

    yield* waitUntil("starting from the top")
    yield* all(
        cd[2].fontSize(40, 1),
        windows[2].position([700,1000], 1),
    )

    yield* waitUntil("replaces this expr")
    yield* cd[2].selection(lines(8,9), 1)

    yield* waitUntil("first version")
    yield* cd[2].selection(word(8,0,62), 0.5)

    yield* waitFor(10)
})
