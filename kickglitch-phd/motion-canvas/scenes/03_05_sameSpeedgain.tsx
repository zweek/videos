import {createRef, createSignal, Vector2} from '@motion-canvas/core'
import {sequence, all, chain, waitUntil, waitFor, DEFAULT} from '@motion-canvas/core'
import {easeOutCubic} from '@motion-canvas/core'

import {makeScene2D, Node, Rect, Layout, Circle, Line, Txt, Latex} from '@motion-canvas/2d';

import {Colors} from '../presets/consts'
import {slideIn, slideOut, wiggleSine} from '../presets/anims'


export default makeScene2D(function* (view) {
    const formula = createRef<Latex>()
    const lock = createRef<Rect>()

    view.add(<>
        <Latex ref={formula} tex={["\\color{#3cfca2}v'", "\\color{white}=", "1.2(", "\\color{#fc3c96}v", "\\color{white}+ 3.78 \\tfrac{\\text{km}}{\\text{h}}", ")", "+ 3.78 \\tfrac{\\text{km}}{\\text{h}}\\ "]} fill="white" fontSize={70}/>
        <Rect ref={lock} size={200} fill={"white"} radius={30} y={300} scale={0.73} opacity={0}>
            <Circle size={100} stroke={"white"} lineWidth={30} offset={Vector2.up.scale(2)}/>
        </Rect>
    </>)

    yield* slideIn(formula(), "down", 100, 1)

    yield* all(
        lock().opacity(1,0),
        lock().rotation(20, 0.4, wiggleSine),
        lock().scale(0.7, 0.2, easeOutCubic),
    )
    yield* lock().rotation(0, 0)

    yield* waitFor(10)
})


