import {Gradient, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, clamp, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeInQuint, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

export default makeScene2D(function* (view) {

    const allat = createRef<Node>()
    const imp = createRef<Line>()
    const imp2 = createRef<Line>()
    const imp3 = createRef<Line>()
    const impLabel = createRef<Txt>()

    const wishdir = createRef<Line>()
    const wishdirLabel = createRef<Latex>()

    const wallSize = createSignal(0)
    const impNum = createSignal(0)
    const rot = createSignal(-20)

    view.add(
    <Node ref={allat}>
        <Node rotation={-90}>
            <Node cache>
                <Rect width={() => wallSize() * 2} height={1000} fill={"red"} offset={[0,1]} y={-80} opacity={0.15}/>
                <Layout layout gap={150} alignItems={"center"} compositeOperation={"source-in"}>
                    {range(10).map(i => (<Rect width={150} height={3000} fill={"white"} rotation={45}/>))}
                </Layout>
            </Node>
            <Line
                points={() => [Vector2.left.scale(wallSize()), Vector2.right.scale(wallSize())]}
                y={-80}
                lineWidth={20}
                stroke={"white"}
                lineCap={"round"}
                opacity={() => wallSize()}
            />
        </Node>
        <Line ref={imp} endArrow
            points={[[0,0], Vector2.right.scale(500)]}
            lineWidth={20} arrowSize={40}
            lineCap={"round"}
            stroke={Colors.MINT_GREEN}
            end={0} opacity={0}
        />
        <Txt ref={impLabel}
            text={() => parseInt(impNum()).toString() + "u"}
            position={[imp().parsedPoints()[1].x/2, 90]}
            fontFamily={"JetBrains Mono"} fontSize={60} fontWeight={800}
            fill={Colors.MINT_GREEN}
            opacity={0}
        />
    </Node>)

    yield* sequence(
        0.5,
        wallSize(1000, 1),
        all(
            imp().end(1, 1),
            imp().opacity(1, 0.3),
        )
    )

    yield* waitUntil("205u")
    yield* all(
        slideIn(impLabel(), "r", 150, 1),
        impNum(205, 0.5),
    )

    yield* waitUntil("this way")
    yield* all(
        slideOut(impLabel(), "down", 100, 1),
        allat().x(-200, 1),
    )

    yield* waitUntil("three vectors")
    allat().add(
        <>
            <Line ref={imp2} endArrow
                position={imp().parsedPoints()[1]}
                points={[[0,0],[0,-200]]}
                end={0}
                lineWidth={() => dynamicWidth(20, imp2())} arrowSize={40} lineCap={"round"}
                stroke={Colors.BLUE} zIndex={-1}
            />
            <Line ref={imp3} endArrow
                position={() => tipOf(imp2(), -90).add(imp().parsedPoints()[1])
                }
                points={[[0,0],[-300,0]]}
                end={0}
                lineWidth={() => dynamicWidth(20, imp3())} arrowSize={40} lineCap={"round"}
                stroke={Colors.MAUVE} zIndex={-1}
            />
        </>
    )
    yield* all(
        imp2().end(1,1),
        imp3().end(1,1),
    )

    yield* waitUntil("away")
    yield* all(
        imp().stroke("white", 0.5).to(Colors.MINT_GREEN, 0.5),
        imp().lineWidth(30, 0.5).to(() => dynamicWidth(20, imp()), 0.5),
    )

    yield* waitUntil("forward")
    yield* all(
        imp2().stroke("white", 0.5).to(Colors.BLUE, 0.5),
        imp2().lineWidth(30, 0.5).to(() => dynamicWidth(20, imp2()), 0.5),
    )
     
    yield* waitUntil("inward")
    yield* all(
        imp3().stroke("white", 0.5).to(Colors.MAUVE, 0.5),
        imp3().lineWidth(30, 0.5).to(() => dynamicWidth(20, imp3()), 0.5),
    )

    yield* waitUntil("big question")
    yield* slideOut(allat(), "left", 500, 1)

    yield* waitUntil("step by step")
    imp().end(0)
    imp2().end(0)
    imp3().end(0)
    yield* slideIn(allat(), "right", 500, 1)
     
    yield* waitUntil("205u 2")
    yield* all(
        imp().end(1,1),
        slideIn(impLabel(), "r", 150, 1),
        impNum(205, 0.5),
    )

    yield* waitUntil("check off")
    const cModel = createRef<Code>()
    allat().add(
        <Code ref={cModel} fontFamily={"JetBrains Mono"} fontSize={41}
            code={"vel += wallNormal * awaySpeed // 205"}
            offset={[-1,-1]} y={-440}
            opacity={0}
        />
    )
    yield* slideIn(cModel(), "down", 100, 1)


    yield* waitUntil("forward impulse")
    yield* all(
        slideOut(cModel(), "up", 100, 1),
        slideOut(impLabel(), "down", 100, 1),
        imp2().end(1,1),
    )

    yield* waitUntil("we know")
    yield* slideOut(allat(), "left", 500, 1)

    yield* waitUntil("tempting")
    const allat2 = createRef<Node>()
    view.add(
        <Node ref={allat2}/>
    )
    cModel().reparent(allat2()).position([0,0]).offset([0,0]).scale(1.3)
    cModel().code("wishdir")
    yield* slideIn(cModel(), "right", 500, 1)

    yield* waitUntil("scale wishdir")
    yield* cModel().code("wishdir * 75", 1)

    yield* waitUntil("slap")
    yield* cModel().code("vel += wishdir * 75", 1)

    yield* waitUntil("same sine wave")
    const sineWave = createRef<Node>()
    allat2().add(
        <Node ref={sineWave} opacity={0}>
            <Code fontFamily={"JetBrains Mono"}
                code={"forwardImpulse.X"}
                y={350}
            />
            <Line
                points={range(50).map(i => () => [
                    (i - 50/2) * 1000 / 50,
                    Math.sin(Math.PI * i / 23) * 100
                ])}
                lineWidth={15} lineCap={"round"}
                end={0}
                stroke={Colors.MINT_GREEN} 
                radius={100}
                y={150}
            />
        </Node>
    )
    yield* all(
        cModel().y(-200, 1),
        slideIn(sineWave(), "up", 200, 1),
        sineWave().children()[1].end(1,1),
    )

    yield* waitUntil("but this")
    const traceCirc = createRef<Circle>()
    allat().add(
        <Circle ref={traceCirc}
            size={imp2().arcLength() * 2}
            position={imp2().position()}
            stroke={"white"} lineWidth={10} lineCap={"round"}
            zIndex={-2}
        />
    )
    imp3().lineDash([20,40])
    yield* all(
        slideOut(allat2(), "right", 700, 1),
        slideIn(allat(), "right", 500, 1),
        imp3().end(1, 1),
    )
    yield* imp2().rotation(230, 1.5)
    yield* imp2().rotation(120, 2)

    yield* waitUntil("flatten down")
    const forwardSpeed = createSignal(tipOf(imp2(), -90).y)
    const sidewaysSpeed = createSignal(tipOf(imp2(), -90).x)
    imp3().position(imp3().position())
    imp2().points(() => [[0,0],[sidewaysSpeed(),forwardSpeed()]]).rotation(0)
    yield* all(
        traceCirc().width(0, 1),
        imp3().end(0, 1),
        imp3().x(imp().arcLength(), 1),
        sidewaysSpeed(0, 1),
    )
    yield* waitFor(1)
    yield* forwardSpeed(-150, 2) 

    yield* waitUntil("naive approach")
    const anim = createSignal(0)
    const xComp = createRef<Line>()
    allat().add(
        <Node x={800}>
            <Line ref={xComp} endArrow
                points={[[0,0],[150,0]]}
                lineWidth={() => clamp(0, 20, anim() * 40)} arrowSize={30}
                stroke={Colors.RED}
                end={() => anim()}
            />
            <Line endArrow
                points={[[0,0],[150,0]]}
                rotation={-90}
                lineWidth={() => clamp(0, 20, anim() * 40)} arrowSize={30}
                stroke={Colors.GREEN}
                end={() => anim()}
            />
            <Circle size={() => 45 * anim()} fill={"white"}/>
        </Node>
    )
    yield* anim(1, 1)
    yield* waitUntil("take x")
    yield* all(
        xComp().stroke("white", 0.5).to(Colors.RED, 0.5),
        xComp().lineWidth(30, 0.5).to(() => clamp(0, 20, anim() * 40), 0.5),
    )

    yield* waitUntil("x to 0")
    yield* xComp().end(0, 0.8)

    yield* waitUntil("direction")
    allat().add(
        <Line ref={wishdir} endArrow
            points={[[0,0],[200,0]]}
            end={0}
            lineWidth={() => clamp(0, 20, wishdir().arcLength())} arrowSize={40} lineCap={"round"}
            stroke={Colors.ORANGE}
            rotation={() => rot()}
        />
    )
        
    yield* waitUntil("offscreen change 1")
    allat().opacity(0)

    yield* waitUntil("wall normal")
    const nhat = createRef<Latex>()
    view.add(
        <Latex ref={nhat}
            tex={"\\hat{n}"}
            fill={Colors.BLUE}
            scale={2} opacity={0}
        />
    )
    yield* slideIn(nhat(), "up", 100, 1)

    yield* waitUntil("offscreen change 2")
    allat().opacity(1).x(-200)
    nhat().opacity(0)
    traceCirc().opacity(0)
    xComp().parent().remove()
    imp().end(0).lineWidth(() => clamp(0, 20, imp().arcLength()))
    imp2().end(0).lineWidth(() => clamp(0, 20, imp2().arcLength()))
    wishdir().end(0).rotation(-65)
    cModel().opacity(0)

    yield* waitUntil("dot")
    const cModel2 = createRef<Code>()
    const wallnorm = createRef<Line>()
    allat().add(
        <>
            <Code ref={cModel2} fontFamily={"JetBrains Mono"} fontSize={41}
                code={"vel += DotProduct()"}
                offset={[-1,-1]} y={-440}
                opacity={0}
            />
            <Line ref={wallnorm} endArrow
                points={[[0,0],[200,0]]}
                lineWidth={() => clamp(0, 20, wallnorm().arcLength())} arrowSize={40}
                lineCap={"round"}
                stroke={Colors.BLUE}
                end={0}
            />
        </>
    )
    yield* slideIn(cModel2(), "u", 100, 1)

    const addVec = createRef<Line>()
    allat().add(
        <Line endArrow ref={addVec}
            points={() => [[0,0],[Math.cos(radians(wishdir().rotation()))*200,0]]}
            y={50}
            lineWidth={() => clamp(0, 20, addVec().arcLength())} arrowSize={30}
            lineDash={[10,35]}
            lineCap={"round"}
            stroke={"white"}
            end={0}
            shadowBlur={20} shadowColor={"black"}
        />
    )
    yield* all(
        wishdir().opacity(1,0),
        wishdir().end(1,0.7),
        cModel2().code("vel += DotProduct(wishdir)", 0.7),
    )
    yield* all(
        wallnorm().end(1,0.7),
        cModel2().code("vel += DotProduct(wishdir, wallNormal)", 0.7),
        addVec().end(1, 1),
    )

    yield* waitUntil("flip")
    yield* all(
        addVec().rotation(180, 1),
        cModel2().code("vel += -DotProduct(wishdir, wallNormal)", 0.7),
    )

    yield* waitUntil("multiply")
    yield* all(
        cModel2().code("vel += wallNormal * -DotProduct(wishdir, wallNormal)", 0.7),
        cModel2().scale(0.8, 0.7),
    ) 

    yield* waitUntil("vector add")
    yield* all(
        addVec().position(() => tipOf(wishdir()), 1),
    )

    yield* waitUntil("parallel")
    addVec()
        .position(addVec().position())
        .points(addVec().parsedPoints())
    wishdir()
        .points([[0,0],tipOf(wishdir())])
        .rotation(0)
    yield* all(
        wishdir().points([[0,0],[0,wishdir().parsedPoints()[1].y]], 1),
        addVec().start(1,1),
        cModel2().code("vel += wishdir + wallNormal * -DotProduct(wishdir, wallNormal)", 0.7),
        cModel2().scale(0.7, 0.7),
    )

    yield* waitUntil("forward speed")
    yield* all(
        cModel2().code("vel += wishdir + wallNormal * -DotProduct(wishdir, wallNormal) * forwardSpeed // 75", 0.7),
        cModel2().scale(0.55, 0.7),
    )

    yield* waitUntil("inward component")
    imp().lineDash(imp3().lineDash()).stroke("white").endArrow(false)
    imp2().lineDash(imp3().lineDash()).stroke("white").endArrow(false)
    imp3().lineDash(DEFAULT)
    imp2().position(() => tipOf(imp()))
    imp3().position(() => tipOf(imp()).add(tipOf(imp2(), -90)))
    yield* all(
        slideOut(cModel2(), "up", 100, 1),
        wishdir().end(0,1),
        imp().end(1,1),
        imp2().end(1,1),
        imp3().end(0.3,1),
    )

    yield* waitUntil("use wall norm")
    cModel2().code("vel += -wallNormal").scale(1)
    yield* all(
        wallnorm().stroke("white", 0.5).to(Colors.BLUE, 0.5),
        wallnorm().lineWidth(30, 0.5).to(() => dynamicWidth(20, wallnorm()), 0.5),
        slideIn(cModel2(), "down", 100, 1),
    )

    yield* waitUntil("scale to inspeed")
    yield* all(
        cModel2().code("vel += -wallNormal * inwardSpeed", 1),
        imp3().end(1,1),
    )
    
    yield* waitUntil("172")
    yield* all(
        cModel2().code("vel += -wallNormal * inwardSpeed // 172", 1)
    )
    
    yield* waitUntil("mult by wishdotwall")
    yield* all(
        cModel2().code("vel += -wallNormal * wishdotwall * inwardSpeed // 172", 0.7),
        cModel2().scale(0.8, 0.7),
    )
    
    yield* waitUntil("this alone")
    const impDot = createRef<Circle>()
    const modelShape = createRef<Circle>()
    allat().add(
        <Circle ref={impDot}
            position={tipOf(imp())}
            fill={"white"}
            shadowBlur={10} shadowColor={"black"}
            size={0}
        >
            <Node cache>
                <Circle ref={modelShape}
                    stroke={"white"}
                    lineCap={"round"}
                    lineWidth={10}
                    size={0}
                />
            </Node>
        </Circle>
    )
    yield* all(
        imp3().end(0,1),
        imp2().end(0,1),
        wallnorm().end(0,1),
        impDot().size(40, 1),
        modelShape().size(imp2().arcLength()*2, 1),
    )

    yield* waitUntil("stretches")
    yield* modelShape().width(600, 1)

    yield* waitUntil("if we make sure")
        yield* all(
            cModel2().code(`if ()
    vel += -wallNormal * wishdotwall * inwardSpeed // 172`, 1),
            cModel2().scale(0.75, 1)
        )

    yield* waitUntil("wishdir points into wall")
    yield* cModel2().code(`if (wishdotwall < 0)
    vel += -wallNormal * wishdotwall * inwardSpeed // 172`, 1)

    yield* waitUntil("outer half")
    const shapeHighlight = createRef<Rect>()
    modelShape().parent().add(
        <Rect ref={shapeHighlight}
            size={500}
            fill={Colors.RED}
            offset={[-1,0]}
            compositeOperation={"source-atop"}
            opacity={0}
        />
    )
    yield* shapeHighlight().opacity(1,0.5).to(0,0.5)

    yield* waitUntil("clipped to 0")
    impDot().add(impDot().children()[0].clone())
    const modelShapeClone = impDot().children()[1].children()[0]
    modelShapeClone.parent().children()[1].opacity(1).compositeOperation("destination-in")
    shapeHighlight().opacity(1).compositeOperation("destination-out")
    yield* sequence(0.7,
        modelShapeClone.width(1, 1),
        modelShapeClone.parent().children()[1].x(-5, 0.3)
    )
    
    yield* waitFor(30)
});


