import {makeProject} from '@motion-canvas/core';

import goofyRotation from './scenes/goofyRotation?scene';
import threeLines from './scenes/threeLines?scene';

import s02_01_threeParts from './scenes/02_01_threeParts?scene';
import s02_02_largestNumber from './scenes/02_02_largestNumber?scene';
import s02_03_6000mapsTo33deg from './scenes/02_03_6000mapsTo33deg?scene';
import s02_04_rotAppliedToPlayerVel from './scenes/02_04_rotAppliedToPlayerVel?scene';
import s02_05_vecToItsLeft from './scenes/02_05_vecToItsLeft?scene';
import s02_06_multiplyVel from './scenes/02_06_multiplyVel?scene';

import a02_01_threeParts from '../audio/02_01_threeParts.mp3'
import a02_02_largestNumber from '../audio/02_02_largestNumber.mp3'
import a02_03_6000mapsTo33deg from '../audio/02_03_6000mapsTo33deg.mp3'
import a02_04_rotAppliedToPlayerVel from '../audio/02_04_rotAppliedToPlayerVel.mp3'
import a02_05_vecToItsLeft from '../audio/02_05_vecToItsLeft.mp3'
import a02_06_multiplyVel from '../audio/02_06_multiplyVel.mp3'

import s03_01_exactSpeedgain from './scenes/03_01_exactSpeedgain?scene';
import s03_02_mostOtherGames from './scenes/03_02_mostOtherGames?scene';
import s03_03_lessSpeedOverall from './scenes/03_03_lessSpeedOverall?scene';
import s03_04_thresholdAngle from './scenes/03_04_thresholdAngle?scene';
import s03_05_sameSpeedgain from './scenes/03_05_sameSpeedgain?scene';

import a03_01_exactSpeedgain from '../audio/03_01_exactSpeedgain.mp3'
import a03_02_mostOtherGames from '../audio/03_02_mostOtherGames.mp3'
import a03_03_lessSpeedOverall from '../audio/03_03_lessSpeedOverall.mp3'
import a03_04_thresholdAngle from '../audio/03_04_thresholdAngle.mp3'

export default makeProject({
  scenes: [s03_05_sameSpeedgain],
  audio: a03_04_thresholdAngle,
});
