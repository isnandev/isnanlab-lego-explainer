import {AbsoluteFill, Composition, registerRoot, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {smooth, unit, type Appearance} from './FilmModels';
import {BrakeShot, CabinShot, RoadShot} from './FilmShots';
import {CastPreview} from './CastPreview';
import {characterProps, type CharacterProps} from './characters';
import castExample from '../character/cast.example.json';

const secondsPerShot = 3;
const backgrounds = {
  road: 'linear-gradient(164deg, #2d4356, #78909a 52%, #1d3340)',
  cabin: 'radial-gradient(ellipse at 18% 46%, #80969a, #324b55 45%, #192a39 82%)',
  brake: 'radial-gradient(ellipse at 45% 45%, #416273, #1d303d 49%, #101b24 83%)',
};

function SampleShot({shot, appearance}: {shot: 'road' | 'cabin' | 'brake'; appearance: Appearance}) {
  const {fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const progress = unit(time / secondsPerShot);

  return <AbsoluteFill style={{background: backgrounds[shot]}}>
    {shot === 'road' && <RoadShot kind="arrival" time={time} progress={progress} brakeAt={0} />}
    {shot === 'cabin' && <CabinShot appearance={appearance} time={time} amount={smooth(progress)} />}
    {shot === 'brake' && <BrakeShot time={time} phase={Math.min(2, Math.floor(progress * 3))}
      reveal={smooth(progress * 2)} wheelAngle={time * 1.55} sensing={false} />}
  </AbsoluteFill>;
}

function Starter({appearance, characters, leadCharacterId}: CharacterProps) {
  const {fps} = useVideoConfig();
  const lead = characters?.find(({id}) => id === leadCharacterId) ?? characters?.[0];
  const driver = lead?.appearance ?? appearance ?? {};
  return <AbsoluteFill>
    <Sequence name="Forest road" durationInFrames={3 * fps}><SampleShot shot="road" appearance={driver} /></Sequence>
    <Sequence name="Character in cockpit" from={3 * fps} durationInFrames={3 * fps}><SampleShot shot="cabin" appearance={driver} /></Sequence>
    <Sequence name="Brake assembly" from={6 * fps} durationInFrames={3 * fps}><SampleShot shot="brake" appearance={driver} /></Sequence>
  </AbsoluteFill>;
}

const sampleCast = characterProps.parse(castExample);

registerRoot(() => <>
  <Composition id="VerticalExplainer" component={Starter} schema={characterProps}
    width={1080} height={1920} fps={30} durationInFrames={270} defaultProps={{appearance: {}}}
    calculateMetadata={({props}) => ({props: characterProps.parse(props)})} />
  <Composition id="CharacterPreview" component={CastPreview} schema={characterProps}
    width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{characters: sampleCast.characters}}
    calculateMetadata={({props}) => {
      const cast = characterProps.parse(props);
      return {props: cast, durationInFrames: cast.characters?.length ?? 1};
    }} />
</>);
