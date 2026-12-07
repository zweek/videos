import {makeScene2D} from '@motion-canvas/2d';
import {Circle, Node, Line, Layout, Rect, Code, Txt, Latex} from '@motion-canvas/2d';
import {createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color} from '@motion-canvas/core';
import {all, sequence, chain} from '@motion-canvas/core';

import {Colors} from '../presets/consts.tsx'
import {dynamicWidth} from '../utils/math.tsx'

export default makeScene2D(function* (view) {

    const bounds = createRef<Rect>()
    const vel = createRef<Line>()
    const player = createRef<Circle>()

    const xvel = createSignal(0)
    const yvel = createSignal(0)

    view.add(
        <>
            <Node shadowBlur={50} shadowColor={"black"}>
                <Rect ref={bounds} size={0} stroke={"white"}
                    lineWidth={() => dynamicWidth(10, bounds())} lineCap={"round"}
                    lineDash={[50,50]} lineDashOffset={25}
                    radius={1} end={0} opacity={0.6}
                />
                <Layout layout direction={"column"} offset={[-1,0]}
                    position={() => [xvel(), yvel()]}
                    fontFamily={"JetBrains Mono"} fontWeight={600} fontSize={50}
                    padding={50}
                    opacity={() => Math.min(1, vel().arcLength()/100)}
                >
                    <Txt text={() => `vel.x = ${parseInt(xvel()/400*2000)}`}
                        fill={Colors.RED}
                    />
                    <Txt text={() => `vel.y = ${parseInt(yvel()/400*2000)}`}
                        fill={Colors.GREEN}
                    />
                </Layout>
                <Line points={() => [[xvel(),0],[xvel(), yvel()]]}
                    lineWidth={15} stroke={Colors.GREEN} lineCap={"round"}
                    opacity={() => yvel()/100}
                    shadowBlur={50} shadowColor={'black'}
                />
                <Line points={() => [[0,0],[xvel(), 0]]}
                    lineWidth={15} stroke={Colors.RED} lineCap={"round"}
                    opacity={() => yvel()/100}
                    shadowBlur={10} shadowColor={'black'}
                />
            </Node>
            <Line ref={vel} endArrow arrowSize={50}
                points={() => [[0,0], [xvel(), yvel()]]}
                lineWidth={() => dynamicWidth(30, vel())} lineCap={"round"}
                stroke={Colors.MAUVE}
                shadowBlur={50} shadowColor={'black'}
            />
            <Circle ref={player} fill={"white"}
                shadowBlur={50} shadowColor={'black'}
            />
        </>
    );

    yield* all(
        bounds().size(800, 0.8),
        bounds().end(1,0.8),
        player().size(70, 1),
        xvel(400, 1),
    )

    yield* waitUntil("for each")
    yield* yvel(400, 0.8)

    yield* waitFor(5)
});

