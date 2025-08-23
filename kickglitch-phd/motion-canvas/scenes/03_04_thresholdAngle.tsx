import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic, easeOutQuart} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Circle, Line, Txt} from '@motion-canvas/2d';
import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

export default makeScene2D(function* (view) {
    const viewDir = createRef<Line>()
    const labelImpulse = createRef<Txt>()
    const group1 = createRef<Node>()
    const vecVel = createRef<Line>()
    const thresholdLine = createRef<Line>()
    const circAngle = createRef<Circle>()

    const thresholdAngle = createSignal(0)

    view.add(
        <Node ref={group1} x={-300}>
            <Line ref={thresholdLine} points={[[0,0],Vector2.right.scale(700)]} lineWidth={15} stroke={"gray"} lineCap={"round"} lineDash={[30,30]} rotation={() => -thresholdAngle()}/>
            <Line ref={vecVel} points={[[0,0],Vector2.down.scale(300)]} lineWidth={20} stroke={Colors.MINT_GREEN} endArrow arrowSize={40} opacity={0.5}/>
            <Circle ref={circAngle} stroke={() => viewDir().rotation() <= 0 ? Colors.GREEN : Colors.RED} size={vecVel().arcLength()*2} lineWidth={15} lineDash={[30,50]} lineCap={"round"} rotation={-90} startAngle={0} endAngle={() => viewDir().rotation()-270} zIndex={-1} opacity={0.7}/>
            <Node shadowBlur={20} shadowColor={"#000"}>
                <Line ref={viewDir} rotation={-40} endArrow points={[[0,0],Vector2.right.scale(80)]} stroke={"white"} arrowSize={40}/>
                <Circle size={50} fill={"white"}/>
                <Txt ref={labelImpulse}
                    text={() => viewDir().rotation() <= 0 ? "yes impulse" : "no impulse"}
                    fill={() => viewDir().rotation() <= 0 ? Colors.GREEN : Colors.RED}
                    offset={[-1,0]}
                    fontFamily={"JetBrains Mono"}
                    fontWeight={700}
                    position={() => [
                        Math.cos(viewDir().rotation() * (Math.PI/180)) * viewDir().arcLength() * 4.5,
                        Math.sin(viewDir().rotation() * (Math.PI/180)) * viewDir().arcLength() * 4.5
                    ]}
                />
            </Node>
        </Node>
    )

    yield* waitUntil("s")
    yield* all(
        viewDir().rotation(20, 4),
    )

    yield* waitUntil("determined by")
    const codeDotProd = createRef<Code>()
    view.add(
        <Code ref={codeDotProd} fontFamily={"JetBrains Mono"} fontSize={40} opacity={0} code={`
if ((Vector(Player.Rotation) Dot Player.Velocity > 10) &&
    CurrentWeaponType != WeaponType.Heavy)
{
    WantedJumpVelocity += JumpAddXY * Vector(Player.Rotation);
}

if (CurrentWeaponType == WeaponType.Heavy)
    WantedJumpVelocity.Z = BaseJumpHeavy * Player.GetMobilityMultiplier();
else
    WantedJumpVelocity.Z = BaseJumpZ * Player.GetMobilityMultiplier();
`}/>
    )
    codeDotProd()
        .offset([-1,0])
        .middle([0,0])
        .scale(1.3)
        .y(280)

    yield* sequence(
        0.3,
        slideOut(group1(), "up", 300, 1),
        slideIn(codeDotProd(), "up", 100, 1),
        codeDotProd().selection(word(1, 5, 48), 1),
    )

    yield* waitUntil("translates")
    const circSize = 1700
    const bg = createRef<Node>()
    const lineBg = createRef<Line>()

    group1().scale(1.5).x(-600)
    circAngle().opacity(0)
    thresholdLine().points([[0,0],[circSize/2,0]]).stroke("white").opacity(0.8)
    labelImpulse().opacity(0)
    vecVel().opacity(1)

    group1().add(<>
        <Circle size={circSize} stroke={"white"} lineWidth={15}/>
        <Node ref={bg} cache zIndex={-2}>
            <Line ref={lineBg} points={[[-circSize/2,0],[circSize/2,0]]} stroke={"white"} lineWidth={100} rotation={-45} opacity={0.5}/>
        </Node>
    </>)
    group1().add(thresholdLine().clone().rotation(() => thresholdAngle()+180).zIndex(-1))
    for(let i=1; i<=5; i++)
    {
        bg().add(lineBg().clone().x(200*i))
        bg().add(lineBg().clone().x(-200*i))
    }
    bg().add(<Circle size={circSize} fill={Colors.RED} startAngle={() => -thresholdAngle()} endAngle={() => thresholdAngle()+180} closed compositeOperation={"source-in"}/>)
    
    const bg2 = bg().clone()
    bg2.children()[11]
        .fill(Colors.GREEN)
        .startAngle(() => thresholdAngle()-180)
        .endAngle(() => -thresholdAngle())
    group1().add(bg2)

    yield* sequence(
        0.3,
        slideOut(codeDotProd(), "up", 300, 1),
        slideIn(group1(), "up", 100, 1),
    )

    yield* thresholdAngle(5, 2)

    yield* waitUntil("exact")
    const annotation = createRef<Txt>()
    view.add(<Txt ref={annotation} text={"higher velocity -> closer to 90°"} fontFamily={"JetBrains Mono"} fontWeight={700} fill={"white"} position={[100,150]} opacity={0}/>)

    yield* sequence(
        1,
        thresholdAngle(3, 2),
        slideIn(annotation(), "up", 100, 1),
    )


    yield* waitFor(10)
})



