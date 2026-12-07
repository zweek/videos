import {makeScene2D} from '@motion-canvas/2d'
    
import {Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img} from '@motion-canvas/2d'
import {createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range} from '@motion-canvas/core'
import {all, sequence, chain} from '@motion-canvas/core'

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const cdsnippet = `
int main() {
    int fortniteBalls;
    printf(fortniteBalls);
}
`
const chars = "0123456789ABCDEF"

export default makeScene2D(function* (view) {

    const cd = createRef<Code>()
    const memadr = createRef<Txt>()
    const output = createRef<Txt>()

    const memview: Txt[] = []
    const memhl: Rect[] = []

    view.add(
        <>
            <Code ref={cd} language={"cpp"} code={cdsnippet} fontFamily={"JetBrains Mono"}/>
            <Rect layout direction={"column"} x={170}>
                {range(20).map(i => (
                    <Rect height={70}> <Rect layout={false}>
                        <Txt ref={makeRef(memview, i)} text={() => {
                            let mem = ""
                            for (let i = 0; i < 3*9; i++) {
                                if (i % 3 == 0)
                                    mem += ' '
                                else
                                    mem += chars.charAt(Math.floor(Math.random() * chars.length))
                            }
                            return mem
                        }}
                            fill={mocha.Subtext0} fontFamily={"JetBrains Mono"}
                            offset={[-1,0]}
                            opacity={0}
                        />
                        <Rect ref={makeRef(memhl, i)}
                            size={[350,70]} x={445}
                            stroke={mocha.Mauve}
                            lineWidth={() => dynamicWidth(5, memhl[i])} radius={20} lineCap={"round"}
                            end={0}
                        />
                    </Rect> </Rect>
                ))}
            </Rect>
            <Txt ref={memadr} fill={mocha.Mauve}
                fontFamily={"JetBrains Mono"}
                text={"0x7FF0967A87BD"}
                position={[-180,-350]}
                opacity={0}
            />
            <Code ref={output}
                fontFamily={"JetBrains Mono"}
                code={`fortniteBalls = ${parseInt("0x" + memview[5].text().replace(/\s+|/g,'').slice(6,6+8))-2^16}`}
                position={[-400, 250]}
                opacity={0}
            />
        </>
    )

    yield* waitUntil("whatever")
    yield* all(
        cd().x(-400, 1),
        sequence(
            0.05,
            ...memview.map(mem => slideIn(mem, "left", 400, 1)),
        ),
        chain(
            waitUntil("memory adress"),
            sequence(
                0.3,
                slideIn(memadr(), "up", 100, 1),
                memhl[5].end(1,0.7),
            ),
            slideIn(output(), "down", 100, 1),
        ),
    )
    yield* waitFor(10)
})
