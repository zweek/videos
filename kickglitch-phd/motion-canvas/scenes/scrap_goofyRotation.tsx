import {createRef} from '@motion-canvas/core';
import {Circle, Code, LezerHighlighter, makeScene2D} from '@motion-canvas/2d';
import {parser} from '@lezer/javascript';

Code.defaultHighlighter = new LezerHighlighter(parser);

export default makeScene2D(function* (view) {
    const circle = createRef<Circle>();
    const kickCode = createRef<Code>();

    view.add(
        <Code ref={kickCode} language={"javascript"} fontFamily={"JetBrains Mono"} fontSize={25} code={`
SetPreciseRotation(((bLeft) ? PawnOwner.Rotation + rot(0, 6000, 0) : PawnOwner.Rotation - rot(0, 6000, 0)), 0.1000000);  
PawnOwner.Velocity = ((bLeft) ? PawnOwner.Velocity << rot(0, -6000, 0) : PawnOwner.Velocity << rot(0, 6000, 0));  
PawnOwner.Velocity *= 1.2000000;
            `}
        />
    );
});
