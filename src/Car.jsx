import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import useCarControls from './Controls'
import * as THREE from 'three'
import { RigidBody } from '@react-three/rapier'

export default function Car({ startPoint }) {
  const bodyRef = useRef()       // Physics body
  const cameraTargetRef = useRef()
  const cameraPositionRef = useRef()

  const cameraWorldPosition = useRef(new THREE.Vector3())
  const cameraLookAtWorldPosition = useRef(new THREE.Vector3())
  const cameraLookAt = useRef(new THREE.Vector3())

  const { scene } = useGLTF('/models/car.glb')
  const controls = useCarControls()

  const speed = 20
  const turnSpeed = 1.5
  let velocity = 0

  // Initialize physics body at startPoint
  useEffect(() => {
    if (startPoint && bodyRef.current) {
      const pos = startPoint.getWorldPosition(new THREE.Vector3())
      const quat = startPoint.getWorldQuaternion(new THREE.Quaternion())
      bodyRef.current.setTranslation(pos, true)
      bodyRef.current.setRotation(quat, true)
    }
  }, [startPoint])

  useFrame((state, delta) => {
    if (!bodyRef.current) return

    // Acceleration / braking
    if (controls.forward) velocity += delta * speed
    if (controls.backward) velocity -= delta * speed
    velocity *= 0.97 // friction

    // Current orientation
    const rotation = bodyRef.current.rotation()
    const quat = new THREE.Quaternion(rotation.x, rotation.y, rotation.z, rotation.w)
    const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(quat)

    // Apply linear velocity in forward direction
    const currentVel = bodyRef.current.linvel();
    bodyRef.current.setLinvel(
      { x: forward.x * velocity,
        y: currentVel.y, //keep gravity's effect
        z: forward.z * velocity
      },
      true
    )

    // Turning (angular velocity around Y axis)
    if (controls.left) {
      bodyRef.current.setAngvel({ x: 0, y: turnSpeed, z: 0 }, true)
    } else if (controls.right) {
      bodyRef.current.setAngvel({ x: 0, y: -turnSpeed, z: 0 }, true)
    } else {
      bodyRef.current.setAngvel({ x: 0, y: 0, z: 0 }, true)
    }

    // Camera follow
    if (cameraPositionRef.current) {
      cameraPositionRef.current.getWorldPosition(cameraWorldPosition.current)
      state.camera.position.lerp(cameraWorldPosition.current, 0.1)
    }

    if (cameraTargetRef.current) {
      cameraTargetRef.current.getWorldPosition(cameraLookAtWorldPosition.current)
      cameraLookAt.current.lerp(cameraLookAtWorldPosition.current, 0.1)
      state.camera.lookAt(cameraLookAt.current)
    }
  })

  return (
    <RigidBody ref={bodyRef} colliders="hull" mass={50}>
      <group>
        {/* Camera target: where the camera should look */}
        <group ref={cameraTargetRef} position={[0, 0, 2]} />

        {/* Camera position: where the camera should move */}
        <group ref={cameraPositionRef} position={[0, 2, -3]} />

        <primitive
          object={scene}
          scale={0.2}
          position={[0, 0.1, 0]}
          castShadow
        />
      </group>
    </RigidBody>
  )
}