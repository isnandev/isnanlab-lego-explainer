import {AbsoluteFill, Composition, registerRoot, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';
import {smooth, unit} from './FilmModels';
import {BrakeShot, CabinShot, RoadShot} from './FilmShots';

const color = z.string().regex(/^#[0-9a-f]{6}$/i).optional();
const schema = z.object({
  version: z.literal(1).optional(),
  appearance: z.object({
    skin: color,
    hairStyle: z.enum(['sidepart', 'quiff', 'buzz', 'curly', 'bob', 'bun', 'bald']).optional(),
    hairColor: color,
    eyeColor: color,
    eyeShape: z.enum(['classic', 'round', 'narrow']).optional(),
    mouth: z.enum(['smile', 'neutral', 'happy', 'serious']).optional(),
    facialHair: z.enum(['both', 'mustache', 'goatee', 'none']).optional(),
    marks: z.boolean().optional(),
    glasses: z.boolean().optional(),
    top: z.enum(['formal', 'tee', 'hoodie', 'jacket', 'tie']).optional(),
    topColor: color,
    accent: color,
    pantsColor: color,
    shoeColor: color,
    belt: z.boolean().optional(),
  }),
});

const secondsPerShot = 3;
const backgrounds = {
  road: 'linear-gradient(164deg, #2d4356, #78909a 52%, #1d3340)',
  cabin: 'radial-gradient(ellipse at 18% 46%, #80969a, #324b55 45%, #192a39 82%)',
  brake: 'radial-gradient(ellipse at 45% 45%, #416273, #1d303d 49%, #101b24 83%)',
};

function SampleShot({shot, appearance}: {shot: 'road' | 'cabin' | 'brake'; appearance: z.infer<typeof schema>['appearance']}) {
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

function Starter({appearance}: z.infer<typeof schema>) {
  const {fps} = useVideoConfig();
  return <AbsoluteFill>
    <Sequence name="Forest road" durationInFrames={3 * fps}><SampleShot shot="road" appearance={appearance} /></Sequence>
    <Sequence name="Character in cockpit" from={3 * fps} durationInFrames={3 * fps}><SampleShot shot="cabin" appearance={appearance} /></Sequence>
    <Sequence name="Brake assembly" from={6 * fps} durationInFrames={3 * fps}><SampleShot shot="brake" appearance={appearance} /></Sequence>
  </AbsoluteFill>;
}

registerRoot(() => <Composition id="VerticalExplainer" component={Starter} schema={schema}
  width={1080} height={1920} fps={30} durationInFrames={270} defaultProps={{appearance: {}}} />);
