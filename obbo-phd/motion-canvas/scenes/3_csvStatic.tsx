import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic,
    deepLerp,
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {sim3} from "/data/obbosim_data.ts?url"
import {parseCsv} from "../utils/csv"

const csv = parseCsv(sim3, ",")

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha, c} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {TxtBox} from '../components/TxtBox'

const jbmnf = 'JetBrainsMono Nerd Font'
const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const edgePadding = 200
    const graphMaxXValue = createSignal(csv.length-1)
    const graphMaxYValue = createSignal(230)
    const graphXScale = createSignal(() => (1920 - 2*edgePadding) / graphMaxXValue())
    const graphYScale = createSignal(() => -(1080 - 2*edgePadding) / graphMaxYValue())
    const dataBoxDist = csv.slice(1).map(p => {
        return [
            p[0] * graphXScale(),
            p[3] * graphYScale(),
        ]
    })
    const dataPlayerDist = csv.slice(1).map(p => {
        return [
            p[0] * graphXScale(),
            p[2] * graphYScale(),
        ]
    })

    const graphMask = createRef<Rect>()
    const lPlayerDist = createRef<Line>()
    const lBoxDist = createRef<Line>()
    const lyAxis = createRef<Line>()
    const lxAxis = createRef<Line>()

    const tDist = createRef<Txt>()
    const tFrame = createRef<Txt>()

    const drawGraph = createSignal(0)

    const lines: Rect[] = []
    const hl = createRef<Rect>()
    const table = createRef<Node>()

    // view.add(
    //     <Node ref={table} y={150} scale={0.9}>
    //         <Rect layout direction={'column'} shadowColor={'black'} shadowBlur={15}>
    //             {range(csv.length).map(i => (
    //                 <Rect ref={makeRef(lines, i)} padding={[8,0]}>
    //                     <Rect width={200} justifyContent={"right"} padding={[0,50]}>
    //                         <Txt // frame
    //                             text={csv[i][0]}
    //                             fontFamily={jbmnf}
    //                             fill={i == 0 ? c.t : 'white'}
    //                         />
    //                     </Rect>
    //                     <Rect width={360} justifyContent={"right"} padding={[0,50]}>
    //                         <Txt // box velocity
    //                             text={csv[i][1]}
    //                             fontFamily={jbmnf}
    //                             fill={i == 0 ? c.bVel : 'white'}
    //                         />
    //                     </Rect>
    //                 </Rect>
    //             ))}
    //         </Rect>
    //     </Node>
    // )
    
    // view.add(
    //     <Rect layout alignItems={"center"} gap={10} scale={10}>
    //         <Latex
    //             tex={"r"}
    //             fill={c.dt}
    //         />
    //         <Latex
    //             tex={"\\downarrow"}
    //             fill={'white'}
    //         />
    //     </Rect>
    // )

    const cd = createRef<Code>()
    view.add(
        <TxtBox size={() => cd().size().add(70)} scale={2}>
            <Code ref={cd} code={'MaxSpeed() = 400'} fontFamily={jbm}/>
        </TxtBox>
    )
})

