import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic, easeOutQuint
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha} from '../presets/consts'
import {slideIn, slideOut, scaleIn, wiggleSine} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {PMove, MoveFuncMinimal} from '../presets/scripts'

import pressed from '/media/pressed.png'
import held from '/media/held.png'
import released from '/media/released.png'

import tick from '/media/icon_tick.png'
import x from '/media/icon_x.png'

const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const grp = createRef<Rect>()
    const move = createRef<Code>()
    const pmove = createRef<Txt>()
    const moveFrames : Rect[] = []
    const pmoveFrames : Rect[] = []
    const icons : Img[] = []
    const uses : Txt[] = []
    const keys : Rect[] = []

    const mask = createRef<Rect>()

    const framesizeFactor = 140
    const framesize = [framesizeFactor * 16/10,framesizeFactor]

    view.add(
        <>
        <Node cache>
            <Rect ref={grp}
                  layout
                  direction={"column"}
                  gap={80}
                  alignItems={"center"}
                  justifyContent={"center"}
            >
                <Rect layout
                      direction={"row"}
                      gap={50}
                      alignItems={"center"}
                      justifyContent={"center"}
                >
                    {range(6).map(i => (
                        <Rect size={framesize}><Rect layout={false}>
                            <Rect ref={makeRef(keys, i)}
                                  size={framesize}
                                  opacity={0}
                                  offset={[0,0.4]}
                                  y={40}
                            >
                                <Img ref={makeRef(icons, i)}
                                     src={held}
                                     scale={0.4}
                                />
                                <Txt ref={makeRef(uses, i)}
                                     text={"+use"}
                                     fill={mocha.Text}
                                     fontFamily={jbm}
                                     y={80}
                                     fontSize={30}
                                />
                            </Rect>
                        </Rect></Rect>
                    ))}
                </Rect>
                <Rect layout
                      direction={"row"}
                      gap={50}
                      alignItems={"center"}
                      justifyContent={"center"}
                >
                    <Rect size={framesize}><Rect layout={false}>
                        <Code ref={move}
                              code={"Move()"}
                              fontFamily={jbm}
                        />
                    </Rect></Rect>
                    {range(5).map(i => (
                        <Rect size={framesize}><Rect layout={false}>
                            <Rect ref={makeRef(moveFrames, i)}
                                  size={framesize}
                                  radius={10}
                                  opacity={0}
                            >
                                <Rect size={framesize}
                                      lineWidth={10}
                                      stroke={"white"}
                                      radius={10}
                                      shadowColor={"black"}
                                      shadowBlur={30}
                                />
                            </Rect>
                        </Rect></Rect>
                    ))}
                </Rect>
                <Rect layout
                      direction={"row"}
                      gap={50}
                      alignItems={"center"}
                      justifyContent={"center"}
                >
                    <Rect size={framesize}><Rect layout={false}>
                        <Txt ref={pmove}
                             text={"+use speed\nreduction"}
                             fill={mocha.Text}
                             fontFamily={jbm}
                             fontSize={35}
                             textAlign={"center"}
                             opacity={0}
                        />
                    </Rect></Rect>
                    {range(5).map(i => (
                        <Rect size={framesize}><Rect layout={false}>
                            <Rect ref={makeRef(pmoveFrames, i)}
                                  size={framesize}
                                  radius={10}
                                  opacity={0}
                            >
                                <Rect size={framesize}
                                      lineWidth={10}
                                      stroke={"white"}
                                      radius={10}
                                      shadowColor={"black"}
                                      shadowBlur={30}
                                />
                            </Rect>
                        </Rect></Rect>
                    ))}
                </Rect>
            </Rect>
            <Rect ref={mask}
                  fill={"red"}
                  size={[1920,1080]}
                  // size={[1920/2-40,1080]}
                  offset={[1,0]}
                  x={1920/2}
                  compositeOperation={"destination-in"}
            />
        </Node>
        </>
    )
    icons[0].src("")
    icons[1].src(pressed)
    icons[5].src(released)
    uses[0].text("")
    uses[5].text("-use")
    mask().filters.blur(30)

    yield* sequence(
        0.05,
        slideIn(move(), "down", 200, 1),
        ...moveFrames.map(frm => slideIn(frm, "down", 200, 1)),
    )

    yield* all(
        chain(
            waitUntil("pressed"),
            all(
                scaleIn(keys[1], 1.2, 0.5, -10, false),
                moveFrames[0].fill(mocha.Green, 0.2),
            ),
        ),
        chain(
            waitUntil("held"),
            all(
                sequence(
                    0.1,
                    ...keys.slice(2,5).map(key => scaleIn(key, 1.2, 0.5, -10)),
                ),
                sequence(
                    0.1,
                    ...moveFrames.slice(1,4).map(frm => frm.fill(mocha.Green, 0.2)),
                ),
            ),
        ),
        chain(
            waitUntil("released"),
            all(
                scaleIn(keys[5], 0.9, 0.5, -10, false),
                moveFrames[4].fill(mocha.Green, 0.2),
            )
        ),
    )

    yield* waitUntil("speed reduction")

    const cdPMove = createRef<Code>()
    const mask2 = createRef<Rect>()
    view.add(
        <Node cache>
            <Code ref={cdPMove}
                  code={PMove}
                  fontFamily={jbm}
                  offset={[-1,-0.33]}
                  x={-1920/2 + 50}
                  fontSize={23}
                  selection={lines(85,89)}
            />
            <Rect ref={mask2}
                  fill={"red"}
                  size={() => [0,1080]}
                  offset={[-1,0]}
                  x={-1920/2}
                  compositeOperation={"destination-in"}
            />
        </Node>
    )
    mask2().filters.blur(30)


    yield* all(
        mask().size([1920/2-60,1080], 1),
        mask2().size([1920/2-60,1080], 1),
        slideIn(cdPMove(), "r", 100, 1),
    )

    yield* waitUntil("diff file")
    const filename = createRef<Txt>()
    view.add(
        <Txt ref={filename}
             text={"pm_shared.c"}
             fontFamily={jbm}
             fill={mocha.Text}
             offset={[-1,-1]}
             position={[-1920/2+50,-1080/2+50]}
             opacity={0}
        />
    )
    yield* all(
        slideIn(filename(), "d" , 100, 1),
        mask2().y(150, 1, easeOutCubic),
    )

    yield* waitUntil("pmplayermove")
    yield* all(
        cdPMove().offset([-1,-0.91], 1.5),
        cdPMove().selection(lines(1,1), 1),
        cdPMove().scale(1.2, 1.5),
    )

    yield* waitUntil("only executes")
    yield* all(
        mask().size([1920,1080], 1),
        mask2().size([0,1080], 1),
        slideOut(cdPMove(), "l", 100, 1),
        slideOut(filename(), "l", 100, 1),
        sequence(
            0.1,
            ...pmoveFrames.reverse().map(frm => slideIn(frm, "u", 200, 1)),
            slideIn(pmove(), "u", 200, 1),
        ),
        chain(
            waitUntil("while"),
            sequence(
                0.3,
                ...pmoveFrames.reverse().slice(0,4).map(frm => frm.fill(mocha.Green, 0.3)),
                pmoveFrames[4].fill(mocha.Red, 0.3),
            )
        )
    )

    yield* waitUntil("this means")
    yield* all(
        grp().offset([0.85,0], 3),
        grp().scale(1.5, 3),
        chain(
            waitUntil("released2"),
            keys[5].rotation(5, 0.3, wiggleSine),
            keys[5].rotation(0,0),
        )
    )

    yield* waitUntil("one last time")
    const imgTick = createRef<Img>()
    moveFrames[4].add(
        <Img ref={imgTick}
             src={tick}
             scale={0.2}
             compositeOperation={"multiply"}
             opacity={0}
        />
    )
    yield* scaleIn(imgTick(), 0.3, 0.5, 0, false, easeOutQuint)

    yield* waitUntil("slowdown isn't")
    const imgX = createRef<Img>()
    pmoveFrames[4].add(
        <Img ref={imgX}
             src={x}
             scale={0.15}
             compositeOperation={"multiply"}
             opacity={0}
        />
    )
    yield* scaleIn(imgX(), 0.2, 0.5, 0, false, easeOutQuint)

    yield* waitUntil("last thing")

    const movefunc = createRef<Code>()
    view.add(
        <Code ref={movefunc}
              code={MoveFuncMinimal}
              offset={[-1,0]}
              fontFamily={jbm}
              fontSize={43}
              x={-150}
              opacity={0}
        />
    )

    yield* all(
        grp().x(-500, 1.5),
        slideIn(movefunc(), "l", 700, 1.5, easeInOutCubic),
    )

    yield* waitUntil("set vel equal")
    yield* all(
        movefunc().scale(1.15, 1),
        movefunc().offset([-1,0.6], 1),
        movefunc().selection(lines(16,17), 1),
    )

    yield* waitFor(32)
})
