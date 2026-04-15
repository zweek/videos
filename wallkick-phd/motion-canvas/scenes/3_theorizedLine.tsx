import {Gradient, Code, Circle, Layout, Rect, Line, Node, Txt, makeScene2D, blur, Camera, Latex} from '@motion-canvas/2d';

import {createRef, createSignal, waitFor, waitUntil, Vector2, Color, range, makeRef} from '@motion-canvas/core';
import {sequence, all, DEFAULT, easeOutCubic, easeOutQuart} from '@motion-canvas/core';
import {deepLerp} from "@motion-canvas/core/lib/tweening";

import {Code, LezerHighlighter, lines, word} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';
Code.defaultHighlighter = new LezerHighlighter(parser, catppuccin);

import {catppuccin, Colors} from '../presets/consts'
import {slideIn, slideOut} from '../presets/anims'

export default makeScene2D(function* (view) {

    const cd = createRef<Code>()

    view.add(
        <>
            <Code ref={cd}
                language={"cpp"} fontFamily={"JetBrains Mono"}
                code={"vel -= 0.066667 * vel"}
                scale={1.2}
            />
        </>
    )

    yield* waitUntil("60")
    yield* cd().code("vel -= 0.066667 * 60 * vel", 0.7)
    yield* cd().code("vel -= 0.066667 * 60 * frametime * vel", 0.7)
    yield* waitFor(0.2)
    yield* cd().code("vel -= 4 * frametime * vel", 0.7)

    yield* waitUntil("that")
    yield* all(
        cd().code(`                    }
                }
            }
        }
    } return balls;
}

while(isWallrunning) {
    if(posessesInfiniteSwag) {
        vel -= 4 * frametime * vel;
    } else {
        AcquireInfiniteSwag();
    }
}

int main() {
    std::cout << "haiii!!! :3333";
}`, 1),
        cd().selection(lines(9,9),1),
    )

    yield* waitFor(20)
});


