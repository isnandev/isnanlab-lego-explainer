import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import {type ReactNode, useLayoutEffect, useMemo} from 'react';
import {useVideoConfig} from 'remotion';
import {CatmullRomCurve3, TubeGeometry, Vector3} from 'three';
import {Box, Branch, cyan, Disc, Driver, FilmCar, Landscape, mix, Rain, Ring, smooth, unit, warm, type Appearance, type Vec} from './FilmModels';

function Camera({eye, aim}: {eye: Vec; aim: Vec}) {
  const camera = useThree((state) => state.camera);
  useLayoutEffect(() => {
    camera.position.set(...eye);
    camera.lookAt(...aim);
  }, [camera, eye, aim]);
  return null;
}

export function World({eye, aim, lens, mode, children}: {
  eye: Vec; aim: Vec; lens: number; mode: 'road' | 'cab' | 'mechanical'; children: ReactNode;
}) {
  const {width, height} = useVideoConfig();
  const portraitScale = width < height ? {road: 2.03, cab: 1.49, mechanical: 2.42}[mode] : 1;
  const verticalFov = 2 * Math.atan(Math.tan(lens * Math.PI / 360) * portraitScale) * 180 / Math.PI;
  return <ThreeCanvas width={width} height={height} dpr={1} camera={{position: eye, fov: verticalFov, near: .07, far: 180}}>
    <Camera eye={eye} aim={aim} />
    {mode === 'road' && <fog attach="fog" args={['#607280', 14, 81]} />}
    <hemisphereLight args={['#c7ecff','#636b65', mode === 'cab' ? 1.11 : 1.85]} />
    <directionalLight position={[-2,8,-8]} color="#ffd6af" intensity={mode === 'mechanical' ? 2.5 : 2.2} />
    <directionalLight position={[1,3,9]} color="#a9ddff" intensity={mode === 'cab' ? 1.7 : 1.34} />
    {children}
  </ThreeCanvas>;
}

const branch: Vec = [1.7,0,-1.7];

export function RoadShot({kind, time, progress, brakeAt}: {
  kind: 'arrival' | 'hazard' | 'lock' | 'avoid' | 'settle'; time: number; progress: number; brakeAt: number;
}) {
  const {width, height} = useVideoConfig();
  const portrait = width < height;
  let x: number;
  let z = -1.51;
  let eye: Vec;
  let aim: Vec;
  let lens = 40;
  let spin: number;
  let brake = 0;
  let head = 0;
  let steer = 0;
  let locked = false;

  if (kind === 'arrival') {
    x = mix(-36, -17.8, progress);
    spin = time * 6.3;
    eye = [x + mix(-5.3,-2.8,progress), mix(2.8,1.53,progress), mix(7.9,5.37,progress)];
    aim = [x + (portrait ? .55 : 1.95), 1.22, z - .33];
    lens = 43;
  } else if (kind === 'hazard') {
    x = mix(-17.8, -9.7, progress);
    spin = x * 2.22;
    brake = brakeAt;
    eye = [x - 2.75, 2.35, z + 3.0];
    aim = [x + 10.0, .52, -1.37];
    lens = 39;
  } else if (kind === 'lock') {
    x = mix(-9.7, -2.6, progress);
    spin = -9.7 * 2.22;
    brake = .83;
    locked = true;
    steer = -.18;
    eye = [x + .31, mix(.73,.60,progress), z + mix(3.55,2.65,progress)];
    aim = [x + .83, .61, z];
    lens = 38;
  } else if (kind === 'avoid') {
    x = mix(-9.7, 9.4, progress);
    const swerve = smooth((progress - .05) / .38) * (1 - smooth((progress - .76) / .32));
    z += swerve * 2.2;
    head = -.29 * Math.sin(progress * Math.PI * 2);
    spin = x * 2.22;
    steer = head * .7;
    brake = .86 - .23 * progress;
    eye = [x + mix(-1.50,-4.6,progress),mix(4.2,5.8,progress),z + mix(5.9,7.9,progress)];
    aim = [mix(x + 4.25, x + .85, progress), .69, z - .85];
    lens = 48;
  } else {
    x = mix(9.4, 13.2, 1 - (1 - unit(progress * 1.65)) ** 2);
    spin = x * 2.22;
    brake = 1 - smooth((progress - .54) / .13);
    eye = [x + mix(-6.5, -8.4, progress),mix(1.38,2.3,progress),z + 6.7];
    aim = [x + 1.9, 1.29, z - .43];
    lens = 41;
  }

  return <World eye={eye} aim={aim} lens={lens} mode="road">
    <Landscape />
    <Branch at={branch} />
    {locked && <>
      <Box at={[(x - 10.1) / 2,.016,z + .85]} size={[Math.max(.08,x + 10.1),.012,.12]} color="#233438" />
      <Box at={[(x - 10.1) / 2,.016,z - .85]} size={[Math.max(.08,x + 10.1),.012,.12]} color="#233438" />
    </>}
    <FilmCar at={[x,0,z]} heading={head} spin={spin} steer={steer} brake={brake} locked={locked} />
    <Rain time={time} center={[x,0,1]} />
  </World>;
}

export function CabinShot({time, amount, appearance}: {time: number; amount: number; appearance: Appearance}) {
  const glance = smooth(amount);
  return <World eye={[1.51 - glance * .17,1.83,2.55]} aim={[-.37,1.48,-.59]} lens={43} mode="cab">
    <Box at={[0,-.41,.05]} size={[3.35,.10,2.7]} color="#21353d" />
    <Box at={[0,.84,-1.28]} size={[3.35,1.97,.13]} color="#253b44" />
    <Box at={[0,2.42,-.52]} size={[3.4,.14,2.6]} color="#2c4247" />
    <Box at={[-1.63,.86,.16]} size={[.13,1.34,2.95]} color="#263c43" />
    <Box at={[-1.57,1.85,-.73]} size={[.12,1.33,.1]} color="#3f565b" rotation={[.18,0,-.24]} />
    <Box at={[-1.58,1.55,.55]} size={[.12,1.39,.11]} color="#30474d" rotation={[-.31,0,-.19]} />
    <Box at={[-.55,1.05,-.94]} size={[.71,1.24,.22]} color="#354c53" rotation={[-.12,0,0]} />
    <Box at={[-.61,.86,.65]} size={[2.78,.32,.46]} color="#1b3038" rotation={[-.06,0,0]} />
    <Box at={[-.61,.34,.60]} size={[2.78,.84,.30]} color="#213840" />
    <Box at={[-.67,1.01,.89]} size={[2.85,.08,.27]} color="#405962" />
    <Box at={[.49,1.026,.766]} size={[.53,.034,.08]} color="#92e2dc" glow />
    <Driver appearance={appearance} amount={glance} />
    <group position={[-.57,1.15,.10]} rotation={[.34,0,amount * -.16]}>
      <Ring at={[0,0,0]} radius={.35} tube={.052} color="#152a32" />
      <Box at={[0,-.06,0]} size={[.47,.088,.076]} color="#1b353d" />
      <Disc at={[0,-.06,.044]} radius={.093} thickness={.035} color="#557179" />
    </group>
    <pointLight position={[-1,1.7,1.2]} color={warm} intensity={1.2 + .65 * Math.sin(time * 2.6)} distance={4} />
    <Rain center={[-5,0,-2]} time={time} count={165} opacity={.36} />
  </World>;
}

export function PedalShot({push}: {push: number}) {
  return <World eye={[1.0,.76,1.46]} aim={[.02,.41,-.14]} lens={39} mode="cab">
    <Box at={[0,-.07,0]} size={[3,.19,3.6]} color="#283c44" />
    <Box at={[0,.43,-.84]} size={[2.5,.86,.14]} color="#314754" />
    <Box at={[0,1.02,-.32]} size={[2.5,.29,1.05]} color="#20363f" />
    <group position={[-.21,.83,-.53]} rotation={[-.20 + push*.44,0,0]}>
      <Box at={[0,-.23,0]} size={[.064,.47,.072]} color="#6b8190" />
      <Box at={[0,-.43,.068]} size={[.44,.22,.083]} color="#566f7b" rotation={[.24,0,0]} />
      {[-.057,0,.057].map((mark) => <Box key={mark} at={[0,-.43 + mark,.113 + mark*.23]} size={[.36,.013,.016]} color="#adbec0" />)}
    </group>
    <Box at={[.39,.45,-.53]} size={[.172,.39,.061]} color="#465c66" rotation={[.23,0,0]} />
    <group position={[-.23,.245 + push*.11,.48 - push*.72]} rotation={[.38 - push*.38,0,-.02]}>
      <Box at={[0,0,-.045]} size={[.31,.24,.49]} color="#262b30" />
      <Box at={[0,-.1,-.065]} size={[.32,.06,.54]} color="#536267" />
      <Box at={[0,.14,.12]} size={[.24,.20,.26]} color="#293238" />
      <Box at={[0,.4,.24]} size={[.23,.52,.26]} color="#39424c" rotation={[.45,0,0]} />
      {[0,.061,.122].map((stripe) => <Box key={stripe} at={[0,.125,-stripe]} size={[.20,.02,.018]} color="#a5a4a1" />)}
    </group>
    <pointLight position={[-1.2,.65,.5]} color={warm} intensity={2.8} distance={4.5} />
  </World>;
}

const signalRoute: Vec[] = [[-1.27,.54,.13],[-1.78,.54,.05],[-2.18,.73,.01],[-2.38,1.18,0],[-2.79,1.18,0]];
const hydraulicRoute: Vec[] = [[1.29,.46,.19],[1.88,.61,.11],[2.16,.93,.02],[2.53,.96,0],[2.91,.96,0]];

function FlowLine({points, color, flow, strength}: {points: Vec[]; color: string; flow: number; strength: number}) {
  const curve = useMemo(() => new CatmullRomCurve3(points.map((point) => new Vector3(...point))), [points]);
  const geometry = useMemo(() => new TubeGeometry(curve, 32, .043, 7, false), [curve]);
  return <>
    <mesh geometry={geometry}><meshStandardMaterial color={color} emissive={color} emissiveIntensity={strength * .55} roughness={.43} /></mesh>
    {[0,.27,.55,.78].map((offset) => <mesh key={offset} position={curve.getPointAt(((flow + offset) % 1 + 1) % 1)}>
      <sphereGeometry args={[.041 + strength * .024,10,7]} /><meshBasicMaterial color={color} transparent opacity={strength} />
    </mesh>)}
  </>;
}

export function BrakeShot({time, reveal, phase, wheelAngle, sensing}: {
  time: number; reveal: number; phase: number; wheelAngle: number; sensing: boolean;
}) {
  const eye: Vec = [mix(.34,.18,reveal),mix(.15,.41,reveal),mix(6.2,7.3,reveal)];
  const aim: Vec = [sensing ? mix(.35,-.67,reveal) : .62, .17, 0];
  const caliperColor = sensing ? '#b97959' : [cyan,'#e5c488',warm][phase];
  const pressure = [0.25,0.36,0.78][phase];
  return <World eye={eye} aim={aim} lens={35} mode="mechanical">
    <group position={[.05,-.07,0]} rotation={[.04,-.21,-.04]}>
      <Ring at={[0,0,-.22]} radius={1.56} tube={.275} color="#23353f" />
      <group rotation={[0,0,-wheelAngle]}>
        <Ring at={[0,0,-.17]} radius={1.40} tube={.042} color="#657c86" />
        <Disc at={[0,0,0]} radius={1.27} thickness={.19} color="#8fa6af" metal={.55} roughness={.36} />
        <Ring at={[0,0,.097]} radius={1.15} tube={.022} color="#a6bac2" />
        <Ring at={[0,0,.106]} radius={.71} tube={.024} color="#c0cbd0" />
        <Disc at={[0,0,.156]} radius={.49} thickness={.20} color="#445f6c" />
        {Array.from({length: 20}, (_, i) => <group key={i} rotation={[0,0,i * Math.PI / 10]}>
          <Box at={[1.34,0,.014]} size={[.09,.085,.07]} color={i === 0 ? cyan : '#aabbbe'} glow={i === 0} />
          <Disc at={[1.03,0,.101]} radius={.037} thickness={.013} color="#2f4b58" segments={10} />
          {i % 4 === 0 && <Disc at={[.33,0,.269]} radius={.067} thickness={.065} color="#a4b8bd" segments={6} />}
        </group>)}
      </group>
      <group rotation={[0,0,.38]}>
        <Box at={[1.205,0,.22]} size={[.42,.73,.53]} color={caliperColor} />
        <Box at={[1.28,0,.505]} size={[.30,.46,.064]} color="#354d54" />
        <Box at={[1.26,0,.547]} size={[.205,.28,.037]} color={caliperColor} glow={!sensing} />
        {!sensing && <Box at={[.94,0,.389 - pressure * .106]} size={[.12,.48,.13]} color="#d4d7c4" />}
      </group>

      {sensing ? <>
        <Box at={[-1.31,.54,.11]} size={[.25,.25,.32]} color={cyan} glow />
        <FlowLine points={signalRoute} flow={time * .57} color={cyan} strength={reveal} />
        <Box at={[-2.79,1.18,0]} size={[.70,.54,.28]} color="#334f58" />
        <Box at={[-2.73,1.22,.164]} size={[.36,.075,.03]} color={cyan} glow />
      </> : <>
        <FlowLine points={hydraulicRoute} flow={phase === 1 ? .1 : time * (phase === 0 ? .6 : -.75)} strength={phase === 1 ? .30 : .88} color={caliperColor} />
        <Box at={[2.78,.95,0]} size={[.58,.64,.38]} color="#657f88" />
        <Box at={[2.78,.95,.20]} size={[.38,.43,.04]} color="#253c47" />
        <Box at={[2.78,.80 + .25 * pressure,.231]} size={[.26,.12,.04]} color={caliperColor} glow />
      </>}
    </group>
  </World>;
}
