import React from 'react';
import {Composition} from 'remotion';
import {TestVideo} from './TestVideo';
import {ThreeTest} from './ThreeTest';
import {SkillCheck} from './SkillCheck';
import {GrokBuildVideo} from './GrokBuildVideo';
import {GrokBuildV2} from './GrokBuildV2';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="TestVideo"
        component={TestVideo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThreeTest"
        component={ThreeTest}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SkillCheck"
        component={SkillCheck}
        durationInFrames={90}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GrokBuildVideo"
        component={GrokBuildVideo}
        durationInFrames={1470}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GrokBuildV2"
        component={GrokBuildV2}
        durationInFrames={1470}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
