import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Layout, Circle, Line, Txt, Latex} from '@motion-canvas/2d';
import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

export default makeScene2D(function* (view) {
    const formula = createRef<Latex>()
    const speedIncrease = createRef<Layout>()

    view.add(<>
        <Latex ref={formula} tex={["\\color{#3cfca2}v'", "\\color{white}=", "\\color{#fc3c96}v"]} fill={"white"} fontSize={100} opacity={0}/>
        <Layout layout ref={speedIncrease} y={200} direction={'row'} alignItems={"center"} gap={60} opacity={0}>
            <Txt text={"-> speed increase (25 km/h): "} fill="white" fontSize={50} fontFamily={"JetBrains Mono"}/>
            <Latex tex={["\\color{#3cfca2}13.32 \\tfrac{\\text{km}}{\\text{h}}\\"]} fill="white" fontSize={70}/>
        </Layout>
    </>)

    yield* slideIn(formula(), "up", 100, 1)

    yield* waitUntil("3 from the jump")
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "\\color{#fc3c96}v", "\\color{white}+ 3.78 \\tfrac{\\text{km}}{\\text{h}}"], 1)

    yield* waitUntil("20%")
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "1.2(", "\\color{#fc3c96}v", "\\color{white}+ 3.78 \\tfrac{\\text{km}}{\\text{h}}", ")"], 1)

    yield* waitUntil("another 3")
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "1.2(", "\\color{#fc3c96}v", "\\color{white}+ 3.78 \\tfrac{\\text{km}}{\\text{h}}", ")", "+ 3.78 \\tfrac{\\text{km}}{\\text{h}}\\ "], 1)

    yield* waitUntil("25")
    yield* all(
        formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "1.2(", "\\color{#fc3c96}25 \\tfrac{\\text{km}}{\\text{h}}", "\\color{white}+ 3.78 \\tfrac{\\text{km}}{\\text{h}}", ")", "+ 3.78 \\tfrac{\\text{km}}{\\text{h}}\\ "], 1),
        formula().scale(0.9, 1)
    ) 

    yield* waitUntil("a kg")
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "1.2(", "28.78 \\tfrac{\\text{km}}{\\text{h}}", ")", "+ 3.78 \\tfrac{\\text{km}}{\\text{h}}\\ "], 0.7)
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "34.54 \\tfrac{\\text{km}}{\\text{h}}", "+ 3.78 \\tfrac{\\text{km}}{\\text{h}}\\ "], 0.7)
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "38.32 \\tfrac{\\text{km}}{\\text{h}}"], 0.7)

    yield* waitUntil("13kmh")
    yield* slideIn(speedIncrease(), "down", 100, 1)

    yield* waitUntil("but")
    yield* slideOut(formula(), "up", 100, 0.3)
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "1.2(", "\\color{#fc3c96}25 \\tfrac{\\text{km}}{\\text{h}}", "\\color{white}+ 3.78 \\tfrac{\\text{km}}{\\text{h}}", ")", "+ 3.78 \\tfrac{\\text{km}}{\\text{h}}\\ "], 0)
    yield* slideIn(formula(), "down", 100, 0.3)

    yield* waitUntil("22")
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "1.2(", "\\color{#fc3c96}22 \\tfrac{\\text{km}}{\\text{h}}", "\\color{white}+ 3.78 \\tfrac{\\text{km}}{\\text{h}}", ")", "+ 3.78 \\tfrac{\\text{km}}{\\text{h}}\\ "], 0.5)
    yield* waitFor(0.5)
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "1.2(", "25.78 \\tfrac{\\text{km}}{\\text{h}}", ")", "+ 3.78 \\tfrac{\\text{km}}{\\text{h}}\\ "], 0.7)
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "30.94 \\tfrac{\\text{km}}{\\text{h}}", "+ 3.78 \\tfrac{\\text{km}}{\\text{h}}\\ "], 0.7)
    yield* formula().tex(["\\color{#3cfca2}v'", "\\color{white}=", "34.72 \\tfrac{\\text{km}}{\\text{h}}"], 0.7)

    yield* waitUntil("12.7")
    const speedIncrease2 = speedIncrease().clone().y(350).opacity(0)
    speedIncrease2.children()[1].remove()
    speedIncrease2.add(<Latex tex={["\\color{#3cfca2}12.72 \\tfrac{\\text{km}}{\\text{h}}\\"]} fill="white" fontSize={70}/>)
    view.add(speedIncrease2)
    yield* slideIn(speedIncrease2, "down", 100, 1)

    yield* waitUntil("generally")
    yield* sequence(
        0.1,
        slideOut(speedIncrease2, "down", 100, 1),
        slideOut(speedIncrease(), "down", 100, 1),
        slideOut(formula(), "down", 100, 1),
    )

    yield* waitUntil("higher")
    const higherNewSpeed = createRef<Layout>()
    view.add(
        <Layout layout ref={higherNewSpeed} direction={"row"} alignItems={"baseline"} gap={20} offset={[-1,0]} middle={[-300,0]} opacity={0}> 
            <Node>
                <Txt text={"higher"} fill={"white"} fontFamily={"JetBrains Mono"}/>
                <Latex tex={["v"]} fill={Colors.PINK} fontSize={70}/>
            </Node>
            <Node opacity={0}>
                <Txt text={"-> higher"} fill={"white"} fontFamily={"JetBrains Mono"}/>
                <Latex tex={["v'"]} fill={Colors.MINT_GREEN} fontSize={70}/>
            </Node>
        </Layout>
    )
    yield* slideIn(higherNewSpeed(), "down", 100, 1)

    yield* waitUntil("outgoing speed")
    yield* slideIn(higherNewSpeed().children()[1], "left", 100, 1)
    const higherSpeedIncrease = createRef<Layout>()
    view.add(
        <Layout layout ref={higherSpeedIncrease} direction={"row"} alignItems={"baseline"} gap={20} offset={[-1,0]} middle={[-45,100]} opacity={0}>
            <Txt text={"-> higher"} fill={"white"} fontFamily={"JetBrains Mono"}/>
            <Latex tex={["v'"]} fill={Colors.MINT_GREEN} fontSize={70}/>
            <Latex tex={["-"]} fill={"white"} fontSize={70}/>
            <Latex tex={["v"]} fill={Colors.PINK} fontSize={70}/>
        </Layout>
    )
    yield* waitUntil("increase")
    yield* slideIn(higherSpeedIncrease(), "left", 100, 1)

    yield* waitFor(10)
})

