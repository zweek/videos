import {
    createRef, makeRef, createSignal, waitFor, waitUntil, Vector2, Color, range, DEFAULT,
    all, sequence, chain,
    easeOutCubic, easeInOutCubic
} from '@motion-canvas/core'
import {
    makeScene2D,
    Circle, Node, Line, Layout, Rect, Code, Txt, Latex, Video, Img,
    Code, LezerHighlighter, lines, word, replace, remove,
} from '@motion-canvas/2d'

import {parser} from '@lezer/cpp';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccinLight);

import {catppuccin, catppuccinLight, Colors, mocha, latte} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

import {MoveFunc, MoveFuncAdjusted, pevStruct} from '../presets/scripts.tsx'

const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    view.add(
        <>
            <Code
                code={MoveFunc}
                fill={latte.Text}
                language={"cpp"}
                fontFamily={"JetBrains Mono"}
                offset={[-1,0.4]}
                x={-600/2}
                scale={0.38}
            />
        </>
    )
})
