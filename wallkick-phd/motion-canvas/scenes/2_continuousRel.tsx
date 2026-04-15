import {Gradient, Img, Circle, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color} from '@motion-canvas/core';
import {sequence, chain, all, DEFAULT} from '@motion-canvas/core';
import {easeInQuart, easeOutQuart} from '@motion-canvas/core';
import {easeInQuint, easeOutQuint} from '@motion-canvas/core';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

const iLabel = createRef<Latex>()
const vwLabel = createRef<Latex>()
const circ1 = createRef<Circle>()
const circ2 = createRef<Circle>()
const angleRange = createRef<Circle>()
const rangeBorder = createRef<Line>()
const four = createRef<Txt>()
const degrees = createRef<Txt>()

const inputdir = Vector2.createSignal(Vector2.zero)
const borderLength = createSignal(0)

export default makeScene2D(function* (view) {

    view.add(<>
             <Circle ref={circ1} size={500} stroke={"white"} lineWidth={10}>
                <Txt ref={degrees} text={"90°"} fontFamily={"JetBrains Mono"} fill={"white"} position={[0,-130]} fontSize={50} opacity={0}/>
                <Line ref={rangeBorder} stroke={"white"} lineWidth={10} lineDash={[20,20]} lineCap={"round"} opacity={0.5}
                    points={[[0,0], [0,250]]}
                    rotation={45}
                    end={() => borderLength()}
                />
                <Circle ref={angleRange} size={500} fill={Colors.MINT_GREEN} closed rotation={-45} opacity={0.3}
                    startAngle={0}
                    endAngle={0}
                />
                <Line endArrow
                    lineWidth={20}
                    arrowSize={40}
                    lineCap={"round"}
                    stroke={Colors.ORANGE}
                    points={() => [Vector2.zero,inputdir()]}
                />
                <Circle size={40} fill={"white"}/>
                <Latex ref={iLabel} tex={"\\hat{i}"} fill={Colors.ORANGE} scale={0}
                    position={() => [inputdir().x + 70,inputdir().y - 70]}
                    shadowBlur={10} shadowColor={"black"}
                />
             </Circle>
             <Circle ref={circ2} size={500} stroke={"gray"} lineWidth={10} lineDash={[20,43]} lineCap={"round"}
                 position={[800,0]}
                 opacity={0}
                 >
                 <Txt fontFamily={"JetBrains Mono"} fill={"white"} fontSize={60}
                    text={() => parseInt(inputdir().y * 0.93).toString()} 
                    position={() => [-inputdir().x * .7, -inputdir().y * .7]}
                 />
                 <Latex ref={vwLabel} tex={"v_w"} fill={Colors.MINT_GREEN} scale={1.2}/>
             </Circle>
             <Txt ref={four} text={"4"} fontFamily={"JetBrains Mono"} fill={"white"} fontWeight={800} fontSize={100} x={-500} opacity={0}/>
    </>);

    borderLength(0)
    circ1().add([
        rangeBorder().clone().rotation(90+45),
        rangeBorder().clone().rotation(180+45),
        rangeBorder().clone().rotation(270+45),
        degrees().clone().position([-130,0]),
        degrees().clone().position([0,130]),
    ])

    yield* all(
        inputdir(Vector2.zero, 0)
            .to([200,100], 1)
            .to([-20,200], 1)
            .to([-20,-200], 1)
            .to([220,0], 1),
        iLabel().scale(1.5, 1),

        chain(
            waitUntil("wallrun"),
            all(
                circ1().position([-300,0], 1),
                circ2().position([300,0], 1),
                circ2().opacity(1, 1),
            ),
            waitUntil("range"),
            all(
                circ2().opacity(0, 0.3),
                circ2().position([800,0], 1),
                circ1().position([0,0], 1),
                chain(
                    waitFor(0.5),
                    angleRange().endAngle(90, 1),
                ),
            ),
            inputdir([220, -50], 1).to([230, 20], 1),
            waitUntil("four"),
            slideIn(four(), "d", 100, 1),
            waitUntil("angle ranges"),
            borderLength(0, 0).to(1, 1),
            waitUntil("90 degrees"),
            sequence(0.1,
                     circ1().children()[0].opacity(0.5, 0.5),
                     circ1().children()[9].opacity(0.5, 0.5),
                     circ1().children()[10].opacity(0.5, 0.5),
            )
        ),
        waitFor(20)
    )
});
