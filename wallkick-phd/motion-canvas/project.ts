import {makeProject} from '@motion-canvas/core';

import {Code, LezerHighlighter} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';

Code.defaultHighlighter = new LezerHighlighter(parser);

import main from './scenes/main?scene';
import ch1a from './scenes/1_a?scene';
import ch1b from './scenes/1_b?scene';
import ch1c from './scenes/1_c?scene';
import ch1params from './scenes/1_params?scene';

import ch2isolate from './scenes/2_isolateVariables?scene';
import ch2cont from './scenes/2_continuousRel?scene';
import ch2confirm from './scenes/2_confirm?scene';

import ch3indivComp from './scenes/3_indivComp?scene';
import ch3commEndResult from './scenes/3_commEndResult?scene';
import ch3impulseCalc from './scenes/3_impulseCalc?scene';
import ch3wallFriction from './scenes/3_wallFriction?scene';
import ch3theorizedLine from './scenes/3_theorizedLine?scene';
import ch3wjImpulse from './scenes/3_wjImpulse?scene';
import ch3squareDotProd from './scenes/3_squareDotProd?scene';
import ch3neverInLine from './scenes/3_neverInLine?scene';
import ch3minimizeSpeedloss from './scenes/3_minimizeSpeedloss?scene';
import ch3notInLine from './scenes/3_notInLine?scene';

import ch4addCKImpulse from './scenes/4_addCKImpulse?scene';
import ch4overallBonus from './scenes/4_overallBonus?scene';
import ch4smallerInRel from './scenes/4_smallerInRel?scene';
import ch4wallAccel from './scenes/4_wallAccel?scene';
import ch4asWeKnow from './scenes/4_asWeKnow?scene';
import ch4addWallNorm from './scenes/4_addWallNorm?scene';

import ach1a from './audio/1_a.mp3';
import ach1b from './audio/1_b.mp3';
import ach1c from './audio/1_c.mp3';
import ach1params from './audio/1_parameters.mp3';

import ach2isolate from './audio/2_isolateVariables.mp3';
import ach2cont from './audio/2_continuousRel.mp3';
import ach2confirm from './audio/2_confirm.mp3';

import ach3indivComp from './audio/3_indivComp.mp3';
import ach3205u from './audio/3_205u.mp3';
import ach3commEndResult from './audio/3_commEndResult.mp3';
import ach3impulseCalc from './audio/3_impulseCalc.mp3';
import ach3wallFriction from './audio/3_wallFriction.mp3';
import ach3theorizedLine from './audio/3_theorizedLine.mp3';
import ach3wjImpulse from './audio/3_wjImpulse.mp3';
import ach3wjImpulse2 from './audio/3_wjImpulse2.mp3';
import ach3neverInLine from './audio/3_neverInLine.mp3';
import ach3minimizeSpeedloss from './audio/3_minimizeSpeedloss.mp3';
import ach3notInLine from './audio/3_notInLine.mp3';

import ach4addCKImpulse from './audio/4_addCKImpulse.mp3';
import ach4overallBonus from './audio/4_overallBonus.mp3';
import ach4smallerInRel from './audio/4_smallerInRel.mp3';
import ach4asWeKnow from './audio/4_asWeKnow.mp3';
import ach4addWallNorm from './audio/4_addWallNorm.mp3';

export default makeProject({
  scenes: [ch3wjImpulse],
  audio: ach3wjImpulse2,
});
