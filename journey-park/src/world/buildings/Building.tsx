
import { Html } from '@react-three/drei'

import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import type { Position } from '../../config/parkLayout'

import AboutBuilding from './models/AboutBuilding'
import ExperienceBuilding from './models/ExperienceBuilding'
import ProjectsBuilding from './models/ProjectsBuilding'
import WritingBuilding from './models/WritingBuilding'
import EducationBuilding from './models/EducationBuilding'
import SkillsBuilding from './models/SkillsBuilding'
import ContactBuilding from './models/ContactBuilding'

interface BuildingProps {
  name: string
  position: Position
  color: string
}

function Building({
  name,
  position,
  color,
}: BuildingProps) {
  const isAboutBuilding =
    name.toLowerCase() === 'about me' ||
    name.toLowerCase() === 'about'

  return (
    <RigidBody
      type="fixed"
      position={position}
      colliders={false}
    >
      {/* Building collider */}
      <CuboidCollider
        args={[4.2, 2.7, 3.2]}
        position={[0, 2.7, 0]}
      />

      {/* Building model */}
      {isAboutBuilding ? (
        <group rotation={[0, Math.PI, 0]}>
          <AboutBuilding color={color} />
        </group>
      ) : name.toLowerCase().includes('experience') ? (
        <group rotation={[0, Math.PI, 0]}>
          <ExperienceBuilding color={color} />
        </group>
      ) : name.toLowerCase().includes('project') ? (
        <group rotation={[0, Math.PI, 0]}>
          <ProjectsBuilding color={color} />
        </group>
      ) : name.toLowerCase().includes('writing') ? (
        <group rotation={[0, 0, 0]}>
          <WritingBuilding color={color} />
        </group>
      ) : name.toLowerCase().includes('education') ? (
        <group rotation={[0, Math.PI, 0]}>
          <EducationBuilding color={color} />
        </group>
      ) : name.toLowerCase().includes('skill') ? (
        <group rotation={[0, Math.PI, 0]}>
          <SkillsBuilding color={color} />
        </group>
      ) : name.toLowerCase().includes('contact') ? (
        <group rotation={[0, 0, 0]}>
          <ContactBuilding color={color} />
        </group>
      ) : (
        <group>
          {/* Main building */}
          <mesh
            position={[0, 2.5, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[8, 5, 6]} />

            <meshStandardMaterial
              color={color}
              roughness={0.8}
            />
          </mesh>

          {/* Building roof */}
          <mesh
            position={[0, 5.2, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[8.4, 0.4, 6.4]} />

            <meshStandardMaterial
              color="#343a40"
              roughness={0.9}
            />
          </mesh>
        </group>
      )}

      {/* Building name */}

{!name.toLowerCase().includes('education') && (
  <Html
    position={[0, 6.2, 0]}
    center
    distanceFactor={18}
    style={{ pointerEvents: 'none' }}
  >
    <div className="building-label">{name}</div>
  </Html>
)}


    </RigidBody>
  )
}

export default Building
