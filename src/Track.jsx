import { useGLTF } from '@react-three/drei'
import { RigidBody } from '@react-three/rapier'
import { useEffect, useRef } from 'react'

export default function Track({ onStartPointFound }) {
  const { scene } = useGLTF('/models/track.glb')
  const startRef = useRef()

  useEffect(() => {
    const start = scene.getObjectByName('StartPoint')
    if (start && onStartPointFound) {
      onStartPointFound(start)
    }
  }, [scene])

  return(
    <RigidBody type="fixed" colliders="trimesh">
      <primitive object={scene} castShadow receiveShadow />
    </RigidBody>
  ) 
}
