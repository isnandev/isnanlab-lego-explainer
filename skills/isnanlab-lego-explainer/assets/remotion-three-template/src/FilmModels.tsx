import {useLayoutEffect, useMemo} from 'react';
import {BufferAttribute, BufferGeometry, Color, ExtrudeGeometry, Shape, type Material, type Mesh} from 'three';
import {createPresenter} from './character-rig.js';

export type Vec = [number, number, number];
export type Appearance = Record<string, string | boolean | undefined>;
export const warm = '#ffb27a';
export const cyan = '#83f5ed';

export const unit = (n: number) => Math.min(1, Math.max(0, n));
export const smooth = (n: number) => unit(n) ** 2 * (3 - 2 * unit(n));
export const mix = (a: number, b: number, n: number) => a + (b - a) * n;
export const random = (n: number) => {
  const x = Math.sin(n * 127.1 + 41.3) * 43758.5453;
  return x - Math.floor(x);
};

export function Box({at, size, color, metal = 0, rough = 0.58, glow = false, rotation}: {
  at: Vec; size: Vec; color: string; metal?: number; rough?: number; glow?: boolean; rotation?: Vec;
}) {
  return <mesh position={at} rotation={rotation}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={rough} metalness={metal} emissive={color} emissiveIntensity={glow ? 2.0 : 0} />
  </mesh>;
}

export function Disc({at, radius, thickness, color, metal = 0.25, roughness = 0.53, glow = 0, segments = 48}: {
  at: Vec; radius: number; thickness: number; color: string; metal?: number; roughness?: number; glow?: number; segments?: number;
}) {
  return <mesh position={at} rotation={[Math.PI / 2, 0, 0]}>
    <cylinderGeometry args={[radius, radius, thickness, segments]} />
    <meshStandardMaterial color={color} metalness={metal} roughness={roughness} emissive={color} emissiveIntensity={glow} />
  </mesh>;
}

export function Ring({at, radius, tube, color, glow = 0}: {at: Vec; radius: number; tube: number; color: string; glow?: number}) {
  return <mesh position={at}>
    <torusGeometry args={[radius, tube, 10, 52]} />
    <meshStandardMaterial color={color} metalness={0.23} roughness={0.55} emissive={color} emissiveIntensity={glow} />
  </mesh>;
}

function profile(points: [number, number][], depth: number, bevel: number) {
  const shape = new Shape();
  shape.moveTo(...points[0]);
  points.slice(1).forEach((point) => shape.lineTo(...point));
  shape.closePath();
  return new ExtrudeGeometry(shape, {depth, bevelEnabled: bevel > 0, bevelThickness: bevel,
    bevelSize: bevel, bevelSegments: 3, steps: 1, curveSegments: 3}).translate(0, 0, -depth / 2);
}

export function Pool({at, size, color, strength}: {at: Vec; size: [number, number]; color: string; strength: number}) {
  const tint = useMemo(() => new Color(color), [color]);
  return <mesh position={at} rotation={[-Math.PI / 2, 0, 0]}>
    <planeGeometry args={size} />
    <shaderMaterial transparent depthWrite={false} uniforms={{tint: {value: tint}, strength: {value: strength}}}
      vertexShader="varying vec2 pos; void main(){pos=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }"
      fragmentShader={`varying vec2 pos; uniform vec3 tint; uniform float strength;
        void main(){float d=length((pos-.5)*2.);float a=1.-smoothstep(0.,1.,d);gl_FragColor=vec4(tint,a*a*strength);
        #include <colorspace_fragment>
        }`} />
  </mesh>;
}

export function AlloyWheel({rim, locked = false}: {rim: number; locked?: boolean}) {
  return <>
    <Disc at={[0, 0, 0]} radius={rim} thickness={rim * 0.57} color="#192126" metal={0} roughness={0.89} />
    <Ring at={[0, 0, rim * 0.27]} radius={rim * 0.89} tube={rim * 0.075} color="#27353c" />
    <Disc at={[0, 0, rim * 0.295]} radius={rim * 0.68} thickness={rim * 0.064} color="#738894" roughness={0.38} />
    <Disc at={[0, 0, rim * 0.34]} radius={rim * 0.52} thickness={rim * 0.032} color="#213039" />
    {[0, 1, 2, 3, 4].map((i) => <group key={i} rotation={[0, 0, i * Math.PI * 0.4]}>
      <Box at={[0, rim * 0.367, rim * 0.358]} size={[rim * 0.115, rim * 0.49, rim * 0.055]} color="#9fb4b8" metal={0.48} rotation={[0, 0, -.12]} />
    </group>)}
    <Disc at={[0, 0, rim * 0.383]} radius={rim * 0.15} thickness={rim * 0.05} color="#afc3c4" />
    <Box at={[rim * 0.61, 0, rim * 0.346]} size={[rim * .105, rim * .085, rim * .02]} color={locked ? warm : '#80ddcd'} glow />
  </>;
}

export function FilmCar({at, heading, spin, steer, brake, locked = false}: {
  at: Vec; heading: number; spin: number; steer: number; brake: number; locked?: boolean;
}) {
  const body = useMemo(() => profile([[-2.04,.38],[-2.12,.60],[-2,.83],[-1.75,.95],[-.65,1.01],
    [.3,1.0],[1.1,.91],[1.85,.79],[2.07,.69],[2.15,.51],[2.0,.37]], 1.64, .09), []);
  const cabin = useMemo(() => profile([[-1.71,.92],[-1.42,1.39],[-1.10,1.55],[.05,1.54],[.43,1.41],[1.09,.91]], 1.44, .075), []);
  const glass = useMemo(() => profile([[-1.57,1.01],[-1.28,1.42],[-.99,1.47],[.13,1.47],[.45,1.35],[.93,1.0]], 1.59, .021), []);
  const paint = '#387b82';
  return <group position={at} rotation={[0, heading, 0]}>
    <Pool at={[0,.012,0]} size={[5.9,3.3]} color="#03090d" strength={.84} />
    <Pool at={[4.2,.018,1.02]} size={[8.4,2.55]} color="#8ae7e7" strength={.26} />
    <Pool at={[4.2,.019,-1.02]} size={[8.4,2.55]} color="#8ae7e7" strength={.26} />
    <Pool at={[-2.75,.021,0]} size={[5.5,2.1]} color="#ff4d43" strength={.17 + brake * .37} />
    <pointLight position={[3.1,.49,0]} color="#a3e1df" intensity={5.1} distance={6.8} />
    <group rotation={[0,0,-.035 * brake]}>
      <mesh geometry={body}><meshStandardMaterial color={paint} metalness={.42} roughness={.27} /></mesh>
      <mesh geometry={cabin}><meshStandardMaterial color={paint} metalness={.46} roughness={.29} /></mesh>
      <mesh geometry={glass}><meshStandardMaterial color="#243f49" metalness={.5} roughness={.23} /></mesh>
      <Box at={[-.39,1.221,0]} size={[.068,.462,1.68]} color="#36545b" />
      <Box at={[2.074,.565,0]} size={[.14,.12,1.53]} color="#1a303a" />
      <Box at={[2.17,.552,0]} size={[.04,.11,.44]} color="#222f33" />
      <Box at={[-2.101,.511,0]} size={[.055,.11,.33]} color="#d0d4c7" />
      {[-1,1].map((side) => <group key={side}>
        <Box at={[1.985,.725,.64 * side]} size={[.29,.06,.37]} color="#bbfaff" glow />
        <Box at={[-2.091,.747,.65 * side]} size={[.10,.077,.34]} color={brake > .45 ? '#ff6651' : '#bd4c44'} glow />
        <Box at={[.48,1.104,.92 * side]} size={[.19,.093,.19]} color="#628d8f" />
        <Box at={[-.4,.578,.884 * side]} size={[2.3,.047,.03]} color="#254e58" />
        <Box at={[-.97,.882,.874 * side]} size={[.23,.032,.025]} color="#9ebcc1" />
      </group>)}
    </group>
    {[-1,1].flatMap((side) => [-1.28,1.24].map((x) =>
      <group key={`${side},${x}`} position={[x,.447,side * .81]} rotation={[0, (side < 0 ? Math.PI : 0) + (x > 0 ? steer : 0), 0]}>
        <group rotation={[0, 0, -side * spin]}><AlloyWheel rim={.435} locked={locked} /></group>
      </group>))}
  </group>;
}

function Ridge({base, scale, seed, color}: {base: Vec; scale: number; seed: number; color: string}) {
  const geometry = useMemo(() => {
    const points: number[] = [];
    const colors: number[] = [];
    const peaks = Array.from({length: 36}, (_, i) => 3 + Math.sin(i * .36 + seed) * 2.2 + random(seed + i) * 4.7);
    for (let i = 0; i < peaks.length - 1; i++) {
      const x = (i - 17) * 3.6;
      points.push(x, -3, 0, x + 3.6, -3, 0, x, peaks[i], -1.8,
        x, peaks[i], -1.8, x + 3.6, -3, 0, x + 3.6, peaks[i+1], -1.8);
      const tint = new Color(color).multiplyScalar(.88 + .18 * random(seed * 5 + i));
      for (let j = 0; j < 6; j++) colors.push(tint.r, tint.g, tint.b);
    }
    const result = new BufferGeometry();
    result.setAttribute('position', new BufferAttribute(new Float32Array(points), 3));
    result.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3));
    return result;
  }, [color, seed]);
  return <mesh geometry={geometry} position={base} scale={scale}><meshBasicMaterial vertexColors side={2} /></mesh>;
}

function Pines() {
  return <>{Array.from({length: 53}, (_, i) => {
    const x = -53 + i * 2.24;
    const z = -5.2 - random(i * 4.5) * 16.5;
    const height = 2.2 + random(i * 3.8) * 5.7;
    const color = i % 3 === 0 ? '#243c43' : i % 3 === 1 ? '#1d393b' : '#2c4a48';
    return <group key={i} position={[x, -.22, z]} rotation={[0, i, (random(i + 6) - .5) * .13]}>
      <Box at={[0,height * .23,0]} size={[.17,height * .48,.17]} color="#373a32" />
      {[0,1,2].map((layer) => <mesh key={layer} position={[0,height * (.46 + layer * .18),0]}>
        <coneGeometry args={[height * (.23 - layer * .043), height * .54, 6]} />
        <meshStandardMaterial color={color} flatShading />
      </mesh>)}
    </group>;
  })}</>;
}

function Lamp({x}: {x: number}) {
  return <group position={[x,0,-4.25]}>
    <Box at={[0,2.42,0]} size={[.09,4.86,.09]} color="#4e5755" />
    <Box at={[0,4.85,.52]} size={[.1,.075,1.18]} color="#687975" />
    <Box at={[0,4.79,1.07]} size={[.38,.12,.52]} color={warm} glow />
    <Pool at={[0,.017,2.36]} size={[5.8,5.25]} color={warm} strength={.44} />
  </group>;
}

export function Branch({at}: {at: Vec}) {
  return <group position={at} rotation={[-.05,.21,.02]}>
    <mesh position={[0,.2,0]} rotation={[Math.PI / 2,0,0]}>
      <cylinderGeometry args={[.105,.22,2.85,8]} /><meshStandardMaterial color="#654b37" roughness={.91} />
    </mesh>
    <mesh position={[0,.2,1.43]}><circleGeometry args={[.105,8]} /><meshStandardMaterial color="#bb8b62" /></mesh>
    {[[-.31,.77,-.61],[.32,.51,.49],[-.33,.44,.36]].map(([x,y,z], i) => <mesh key={x} position={[x,y,z]} rotation={[1.13,0,i % 2 ? -.76 : .85]}>
      <cylinderGeometry args={[.035,.093,1.05,7]} /><meshStandardMaterial color="#7c6246" />
    </mesh>)}
    {Array.from({length: 7}, (_, i) => <mesh key={i} position={[-.57 + .12 * random(i), .31 + random(i + 1) * .23, -.94 + i * .15]} scale={[.48,.19,.24]}>
      <dodecahedronGeometry args={[1,0]} /><meshStandardMaterial color={i % 2 ? '#53664d' : '#334f42'} flatShading />
    </mesh>)}
  </group>;
}

export function Landscape() {
  return <>
    <Ridge base={[2,-1.4,-52]} scale={1.42} seed={32} color="#52626e" />
    <Ridge base={[6,-1,-38]} scale={1.12} seed={18} color="#465861" />
    <Ridge base={[1,-1,-24]} scale={.8} seed={9} color="#3b5055" />
    <Pines />
    <Box at={[0,-.25,-9]} size={[178,.36,48]} color="#293e44" />
    <Box at={[0,-.084,0]} size={[139,.16,7.8]} color="#405460" rough={.39} metal={.12} />
    {[-3.19,3.19].map((z) => <Box key={z} at={[0,.003,z]} size={[138,.01,.051]} color="#aeb9aa" />)}
    {Array.from({length: 35}, (_, i) => <Box key={i} at={[-66 + i*3.91,.004,0]} size={[1.65,.01,.078]} color="#b39868" />)}
    {Array.from({length: 25}, (_, i) => <Pool key={i} at={[-55 + i*4.5,.013, -2.7 + random(i*2) * 5.47]}
      size={[1.4 + random(i) * 4.4,.22 + random(i + 11) * .68]} color={i % 4 === 0 ? '#c9ad94' : '#adcdd2'} strength={.16 + .18*random(i*5.2)} />)}
    <Box at={[0,.61,-3.85]} size={[138,.13,.14]} color="#5b7175" metal={.27} />
    {Array.from({length: 30}, (_, i) => <Box key={i} at={[-65+i*4.5,.33,-3.85]} size={[.087,.66,.087]} color="#577177" />)}
    {[-41,-23,-5,13,31,49].map((x) => <Lamp key={x} x={x} />)}
    {Array.from({length: 29}, (_, i) => <mesh key={i}
      position={[-59 + i * 4.5,.035,-4.5 - 2.3 * random(i + 79)]}
      scale={[.52 + random(i+4) * .9,.21 + random(i+15) * .36,.45 + random(i+2) * .7]} rotation={[0,i*.7,0]}>
      <dodecahedronGeometry args={[1,0]} /><meshStandardMaterial color={i % 3 ? '#36504d' : '#526368'} flatShading />
    </mesh>)}
  </>;
}

export function Rain({time, center, count = 260, opacity = .25}: {time: number; center: Vec; count?: number; opacity?: number}) {
  const geometry = useMemo(() => {
    const result = new BufferGeometry();
    result.setAttribute('position', new BufferAttribute(new Float32Array(count * 6), 3));
    return result;
  }, [count]);
  const attribute = geometry.getAttribute('position');
  for (let i = 0; i < count; i++) {
    const x = center[0] + (random(i + 6.4) - .5) * 34;
    const z = center[2] + (random(i + 455) - .5) * 23;
    const speed = 8.4 + random(i + 76) * 3.5;
    const y = center[1] - 2 + ((35 + random(i + 133) * 15 - (time * speed % 15)) % 15);
    const length = .17 + random(i + 5.3) * .39;
    attribute.setXYZ(i * 2, x, y, z);
    attribute.setXYZ(i * 2 + 1, x + .095, y + length, z + .06);
  }
  attribute.needsUpdate = true;
  return <lineSegments geometry={geometry} frustumCulled={false}><lineBasicMaterial color="#c2e3ea" transparent opacity={opacity} depthWrite={false} /></lineSegments>;
}

function useCharacterRig(appearance: Appearance) {
  const rig = useMemo(() => createPresenter(appearance), [appearance]);
  useLayoutEffect(() => () => {
    const materials = new Set<Material>();
    const geometries = new Set<BufferGeometry>();
    rig.object.traverse((object) => {
      const mesh = object as Mesh;
      if (!mesh.isMesh) return;
      geometries.add(mesh.geometry);
      for (const material of [mesh.material].flat()) materials.add(material);
    });
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
  }, [rig]);
  return rig;
}

export function CharacterModel({appearance}: {appearance: Appearance}) {
  const rig = useCharacterRig(appearance);
  useLayoutEffect(() => {rig.setFrame(0, 30, 'reference');}, [rig]);
  return <primitive object={rig.object} />;
}

export function Driver({appearance, amount}: {appearance: Appearance; amount: number}) {
  const drivingAppearance = useMemo(() => ({...appearance, mouth: appearance.mouth ?? 'serious'}), [appearance]);
  const rig = useCharacterRig(drivingAppearance);
  useLayoutEffect(() => {
    rig.setFrame(amount * 5, 30, 'idle');
    rig.head.rotation.set(-.055 * amount, -.18 - amount * .09, -.027 * amount);
    rig.arms.forEach((arm, i) => {
      const side = i === 0 ? -1 : 1;
      arm.shoulder.rotation.set(-1.21 + amount * .08, 0, -side * .12);
      arm.elbow.rotation.set(-.42, side * .11, 0);
      arm.wrist.rotation.set(.25, .16 * side, 0);
    });
    rig.mouth.scale.y = 1 - amount * .15;
  }, [rig, amount]);
  return <group position={[-.59,-.37,-.57]} rotation={[0,.09 + amount * .08,-.045 * amount]} scale={.83}>
    <primitive object={rig.object} />
  </group>;
}
