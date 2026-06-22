import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import * as THREE from 'three'

const vert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const frag = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uMouse;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
               mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    vec2 p = uv;
    p.x += uMouse.x * 0.05;
    p.y += uMouse.y * 0.02;
    float t = uTime * 0.045;

    float n1 = fbm(vec2(p.x * 3.0, p.y * 2.2 - t * 3.0));
    float n2 = fbm(vec2(p.x * 1.5 + 5.0, p.y * 1.4 - t * 1.4));
    float heat = pow(n1 * 0.6 + n2 * 0.6, 1.7);

    // concentrate the embers toward the lower edge
    float band = smoothstep(0.0, 0.9, 1.0 - uv.y);
    heat *= band;

    vec3 col = mix(vec3(0.0), vec3(0.55, 0.06, 0.05), heat);
    col += vec3(0.62, 0.20, 0.06) * pow(heat, 2.3) * 0.55;

    gl_FragColor = vec4(col * 0.24, 1.0);
  }
`

function Embers() {
  const mat = useRef()
  const { size } = useThree()
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  )

  useFrame((state) => {
    if (!mat.current) return
    mat.current.uniforms.uTime.value = state.clock.elapsedTime
    // pointer is -1..1; ease toward it for a gentle parallax
    const m = mat.current.uniforms.uMouse.value
    m.x += (state.pointer.x - m.x) * 0.04
    m.y += (state.pointer.y - m.y) * 0.04
  })

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  )
}

export default function HeroBackground() {
  const reduce = useReducedMotion()
  if (reduce) return null

  return (
    <Canvas
      className="hero-canvas"
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      dpr={[1, 1.5]}
      frameloop="always"
      style={{ pointerEvents: 'none' }}
    >
      <Embers />
    </Canvas>
  )
}
