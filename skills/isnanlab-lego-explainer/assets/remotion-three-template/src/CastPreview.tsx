import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {CharacterModel} from './FilmModels';
import {World} from './FilmShots';
import type {CharacterProps} from './characters';

export function CastPreview({characters}: CharacterProps) {
  const character = characters?.[useCurrentFrame()];
  if (!character) return <AbsoluteFill style={{background: '#14292d'}} />;

  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #4b7775, #14292d 78%)', color: '#f7f0dd', fontFamily: 'system-ui, sans-serif'}}>
    <World mode="cab" eye={[1.9, 1.92, 6.55]} aim={[0, 1.53, 0]} lens={23}>
      <hemisphereLight args={['#fff4e1', '#a7b8ae', 1.1]} />
      <mesh position={[0, -.11, 0]}>
        <cylinderGeometry args={[1.15, 1.22, .19, 48]} />
        <meshStandardMaterial color="#759690" />
      </mesh>
      <CharacterModel key={character.id} appearance={character.appearance} />
    </World>
    <div style={{position: 'absolute', bottom: 48, left: 65, right: 65, display: 'grid', gap: 8, textAlign: 'center'}}>
      <div style={{fontSize: 54, fontWeight: 780, lineHeight: 1.05}}>{character.name}</div>
      <div style={{fontSize: 28, lineHeight: 1.2, color: '#cbdcd4'}}>{[character.role, character.style].filter(Boolean).join(' · ')}</div>
    </div>
  </AbsoluteFill>;
}
