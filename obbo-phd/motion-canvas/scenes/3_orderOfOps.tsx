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
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors, mocha} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'
import {radians, degrees, dynamicWidth, tipOf} from '../utils/math'

const jbm = 'JetBrains Mono'

export default makeScene2D(function* (view) {

    const steps: Node[] = []
    view.add(
        <Rect layout direction={"column"} gap={50} x={-100}>
        {range(6).map(i => (
            <Rect 
                height={90}
            >
            <Node ref={makeRef(steps, i)} layout={false} opacity={0}>
                <Txt
                    text={() => {
                        switch(i) {
                            case 0: return "PlayerUse Speed Reduction"
                            case 1: return "Player Ground Friction"
                            case 2: return "Player Ground Accel"
                            case 3: return "Player Position Update"
                            case 4: return "Pushable Move"
                            case 5: return "Pushable Position Update"
                        }
                    }}
                    fontFamily={jbm}
                    fill={mocha.Text}
                />
                <Code layout={false}
                    language={"cpp"}
                    fontFamily={jbm}
                    scale={0.45}
                    offset={[-1,0]}
                    position={[-360,35]}
                    code={() => {
                        switch(i) {
                            case 0: return "void CBasePlayer::PlayerUse ( void )"
                            case 1: return "void PM_Friction ( void )"
                            case 2: return "void PM_Accelerate ( vec3_t wishdir, float wishspeed, float accel )"
                            case 3: return "int PM_FlyMove ( void )"
                            case 4: return "void CPushable :: Move( CBaseEntity *pOther, int push )"
                            case 5: return "void CL_DLLEXPORT HUD_ProcessPlayerState( struct entity_state_s *dst, const struct entity_state_s *src )"
                        }
                    }}
                    opacity={0}
                />
                </Node>
            </Rect>
        ))}
        </Rect>
    )

    yield* waitUntil("1")
    yield* sequence(
        0.05,
        slideIn(steps[0], "l", 100, 1),
        slideIn(steps[0].children()[1], "l", 100, 1),
    )
    yield* waitUntil("2")
    yield* sequence(
        0.05,
        slideIn(steps[1], "l", 100, 1),
        slideIn(steps[1].children()[1], "l", 100, 1),
    )
    yield* waitUntil("3")
    yield* sequence(
        0.05,
        slideIn(steps[2], "l", 100, 1),
        slideIn(steps[2].children()[1], "l", 100, 1),
    )
    yield* waitUntil("4")
    yield* sequence(
        0.05,
        slideIn(steps[3], "l", 100, 1),
        slideIn(steps[3].children()[1], "l", 100, 1),
    )
    yield* waitUntil("5")
    yield* sequence(
        0.05,
        slideIn(steps[4], "l", 100, 1),
        slideIn(steps[4].children()[1], "l", 100, 1),
    )
    yield* waitUntil("6")
    yield* sequence(
        0.05,
        slideIn(steps[5], "l", 100, 1),
        slideIn(steps[5].children()[1], "l", 100, 1),
    )
    yield* waitFor(15)
})
