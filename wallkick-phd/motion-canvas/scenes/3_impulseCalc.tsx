import {Gradient, Circle, Layout, Grid, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeInOutCubic, easeOutQuart, easeInOutQuart, easeInOutQuint, linear, easeInOutSine} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees} from '../utils/math'

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

export default makeScene2D(function* (view) {

    const rectDimensions = [1920/2 - 200, 1080 - 200]
    const boxOffset = 1920/4 - 25
    const leftRectSize = createSignal([0,0])
    const rightRectSize = createSignal([0,0])
    const wallsize = createSignal(2000)

    const boxLeft = createRef<Node>()
    const sineWave = createRef<Line>()

    const boxRight = createRef<Node>()
    const wall = createRef<Node>()
    const player = createRef<Node>()
    const cPlayer = createRef<Circle>()
    const aWnorm = createRef<Line>()
    const aVel = createRef<Line>()
    const lWnorm = createRef<Txt>()

    view.add(
        <>
            // RIGHT
            <Node ref={boxRight} x={boxOffset}>
                <Node cache>
                    <Rect size={() => rightRectSize()} radius={40} fill={"red"}/>
                    <Node cache compositeOperation={"source-in"} rotation={-90}>
                        <Node ref={wall}>
                            <Node cache>
                                <Rect width={() => wallsize()} height={1000} fill={"red"} offset={[0,1]} opacity={0.15}/>
                                <Layout layout gap={150} alignItems={"center"} compositeOperation={"source-in"}>
                                    {range(10).map(i => (<Rect width={150} height={3000} fill={"white"} rotation={45}/>))}
                                </Layout>
                            </Node>
                            <Line
                                points={() => [[-wallsize()/2,0],[wallsize()/2,0]]}
                                lineWidth={15} lineCap={"round"}
                                stroke={"white"}
                            />
                        </Node>
                        <Node ref={player} y={60}>
                            <Line ref={aVel} endArrow
                                points={[[0,0], [300,0]]}
                                rotation={-35}
                                zIndex={-1}
                                lineWidth={15} arrowSize={30}
                                stroke={Colors.MINT_GREEN}
                            >
                            </Line>
                            <Line ref={aWnorm} endArrow
                                points={[[0,0],[0,200]]}
                                position={[
                                    aVel().arcLength() * Math.cos(radians(aVel().rotation())),
                                    aVel().arcLength() * Math.sin(radians(aVel().rotation()))
                                ]}
                                lineWidth={15} arrowSize={30} lineCap={"round"}
                                stroke={Colors.BLUE}
                                end={0} opacity={0}
                            />
                            <Circle ref={cPlayer} size={40} fill={"white"}/>
                            <Txt ref={lWnorm}
                                position={() => aWnorm().parsedPoints()[1].add([-50,50]).add(aWnorm().position())}
                                rotation={90}
                                text={"{?}u"}
                                fontFamily={"JetBrains Mono"} fontWeight={800} fontSize={40}
                                fill={Colors.BLUE}
                                opacity={0}
                            />
                        </Node>
                    </Node>
                </Node>
                <Rect
                    size={() => rightRectSize()}
                    lineWidth={15} radius={40}
                    stroke={"white"}
                />
            </Node>
            // LEFT
            <Node ref={boxLeft}>
                <Node cache>
                    <Rect size={() => leftRectSize()} radius={40} fill={"red"}/>
                    <Node compositeOperation={"source-in"}>
                        <Grid size={"100%"} stroke={"gray"} scale={2}/>
                        <Line ref={sineWave}
                        points={range(50).map(i => () => [
                            (i - 50/2) * 1000 / 50,
                            Math.sin(Math.PI * i / 10) * 100
                        ])}
                            lineWidth={15} lineCap={"round"}
                            stroke={Colors.MINT_GREEN} 
                            radius={100}
                        />
                    </Node>
                </Node>
                <Rect
                    size={() => leftRectSize()}
                    lineWidth={15} radius={40}
                    stroke={"white"}
                />
            </Node>
        </>
    )

    yield* sequence(
        0.3,
        leftRectSize(rectDimensions, 1),
        sineWave().end(0,0).to(1,1.5),
    )

    yield* waitUntil("imp")
    yield* all(
        boxLeft().x(-boxOffset, 1),
        slideIn(boxRight(), "l", 200, 1),
        rightRectSize(rectDimensions, 1),
    )

    yield* all(
        aWnorm().end(1, 1),
        aWnorm().opacity(1, 0.3)
    )

    yield* waitUntil("only thing")
    yield* all(
        boxLeft().x(-550, 1),
        boxLeft().scale(0.8, 1),
        boxLeft().opacity(0.6, 1),
        boxRight().x(250, 1),
    )

    yield* waitUntil("how big")
    yield* slideIn(lWnorm(), "u", 100, 1)

    yield* waitUntil("AND")
    yield* all(
        boxLeft().x(-1500, 1),
        boxRight().x(1500, 1),
    )

    yield* waitUntil("dot product")

    const formula = createRef<Latex>()

    view.add(
        <Latex ref={formula}
            tex={["\\color{white}\\cdot \\vphantom{\\vec{v}}"]}
            fill={"white"}
            scale={0}
        />
    )

    yield* formula().scale(2, 0.7)

    yield* formula().tex(["\\color{#3cfca2}\\vec{v}", "\\color{white}\\cdot \\vphantom{\\vec{v}}"], 1)
    yield* formula().tex(["\\color{#3cfca2}\\vec{v}", "\\color{white}\\cdot \\vphantom{\\vec{v}}", "\\color{#64a3f7}\\hat{n}"], 1)

    yield* waitUntil("returns")

    const gPlayerWall = createRef<Node>()
    view.add(<Node ref={gPlayerWall}/>)

    player()
        .reparent(gPlayerWall())
        .position([-100,180])
    lWnorm().remove()

    wall()
        .reparent(gPlayerWall())
        .position([-160,300])
        .zIndex(-1)

    aWnorm().position([0,0])
    cPlayer().scale(0)
    aWnorm().end(0)
    aVel()
        .end(0)
        .rotation(20)
        .shadowColor("black").shadowBlur(30)
    wallsize(0)

    const dotresult = createRef<Line>()
    player().add(
        <>
            <Line ref={dotresult}
                points={() => [[0,0], Vector2.up.scale(Math.sin(aVel().rotation() / 180 * Math.PI) * aVel().arcLength())]}
                x={-50}
                lineWidth={15} lineCap={"round"}
                stroke={() => deepLerp(Colors.BLUE, Colors.MINT_GREEN, Math.sin(aVel().rotation() / 180 * Math.PI))}
                opacity={() => cPlayer().scale().x}
                shadowColor={"black"} shadowBlur={30}
            />
        </>
    )
    yield* all(
        formula().position([0,-400], 1),
        cPlayer().scale(1, 1, easeOutCubic),
        aVel().end(1, 1),
        aWnorm().end(1, 1),
        wallsize(1000, 1),
    )

    yield* aVel().rotation(5, 1).to(67, 1.5)

    yield* waitUntil("though")
    yield* aVel().rotation(-50, 2)

    yield* waitUntil("negative")
    yield* all(
        formula().tex(["\\color{#3cfca2}\\vec{v}", "\\color{white}\\cdot \\vphantom{\\vec{v}}", "\\color{#64a3f7}\\hat{n}", "\\color{white}<", "0"], 1),
    )

    yield* waitUntil("flip")
    yield* formula().tex(["-(", "\\color{#3cfca2}\\vec{v}", "\\color{white}\\cdot \\vphantom{\\vec{v}}", "\\color{#64a3f7}\\hat{n}", "\\color{white})", "\\color{white}>", "0"], 1)

    yield* waitUntil("impulsevec")
    const aImp = createRef<Line>()
    player().add(
        <Line ref={aImp} endArrow
            points={[
                Vector2.up.scale(-Math.sin(aVel().rotation() / 180 * Math.PI) * aVel().arcLength() / 2),
                Vector2.up.scale(Math.sin(aVel().rotation() / 180 * Math.PI) * aVel().arcLength() / 2)
            ]}
            position={[
                Math.cos(aVel().rotation() / 180 * Math.PI) * aVel().arcLength(),
                Math.sin(aVel().rotation() / 180 * Math.PI) * aVel().arcLength() / 2
            ]}
            lineWidth={15} arrowSize={30} lineCap={"round"} lineDash={[20,45]}
            stroke={Colors.BLUE}
            end={0}
            shadowColor={"black"} shadowBlur={30}
        />
    )
    yield* aImp().end(1,0.6)

    yield* waitUntil("point")
    yield* all(
        aImp().rotation(180, 1),
    )

    yield* waitUntil("this line")
    const codeline = createRef<Code>()
    view.add(
        <Code ref={codeline} language={"cpp"} fontFamily={"JetBrains Mono"}
            code={`vel += wallNormal * -DotProduct(vel, WallNormal);`}
            y={-150} opacity={0}
        />
    )

    yield* sequence(
        0.3,
        gPlayerWall().y(200,1),
        slideIn(codeline(), "d", 100, 1),
    )

    yield* waitFor(20)
});
