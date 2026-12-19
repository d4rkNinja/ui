"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

const vertex = `
attribute vec2 point;
void main() { gl_Position = vec4(point, 0., 1.); }
`

// Project a stack of tilted rings onto the image plane. Vary the width of
// each reflection across the focal plane to keep the far edges soft.
const fragment = `
precision highp float;
uniform vec2 size;
uniform float time;

float beam(float x, float width) {
  float d = x / width;
  return exp(-d*d);
}

vec3 ring(vec3 bg, vec2 p, float i, float t) {
  float turn = .71 + .18*sin(t + .28*i) + .042*i;
  vec2 q = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p;
  q.y += i * .185 + .04*sin(t*2. + i);
  q.x += .07*cos(t + i*.64);
  vec2 uv = q / vec2(.88, .27 + .05*cos(t + i*.32));
  float a = atan(uv.y, uv.x);
  float r = length(uv) - 1.;
  float focus = .003 + .046*pow(.5+.5*cos(a*2.+.6*i+t), 4.);
  float edge = abs(r) - .275;
  float mask = 1.-smoothstep(-focus, focus, edge);
  float u = r + .053*sin(3.*a+t+i);
  float strip = .5+.5*cos(a*3. + .71*i + t*1.4);
  float light = .015 + .95*pow(strip, 3.);
  vec3 lime = vec3(.65, .94, .19);
  vec3 silver = vec3(.89, .96, .83);
  vec3 paint = vec3(.012,.018,.009);
  paint += lime * (.08+light)*beam(u+.09,.135);
  paint += vec3(.42,.68,.12)*beam(u-.14,.07)*(.1+.8*(1.-strip));
  paint += silver * beam(u+.16, .024+focus)*light*.56;
  paint += silver * beam(u-.21, .015+focus)*pow(1.-strip,4.)*.94;
  paint += mix(lime,silver,strip)*beam(edge+.018,.009+focus)*(.36+.56*cos(a*5.+t+i));
  paint *= .85+.15*cos(a*2.+i);
  bg *= 1.-.82*beam(max(edge,0.),.11);
  return mix(bg,max(paint,vec3(.004)),mask);
}

void main() {
  vec2 screen = gl_FragCoord.xy / size;
  float aspect = size.x/size.y;
  float mobile = 1.-smoothstep(.68,1.25,aspect);
  vec2 p = screen - mix(vec2(.805,.53),vec2(.75,.80),mobile);
  p.x *= aspect;
  p /= mix(1.,.66,mobile);
  float t = time*.24;
  vec3 ink = vec3(.012,.017,.011);
  ink = ring(ink,p,-1.,t);
  ink = ring(ink,p,0.,t);
  ink = ring(ink,p,1.,t);
  float shade = mix(smoothstep(.43,.72,screen.x), smoothstep(.44,.71,screen.y),mobile);
  ink *= (.10+.90*shade)*(1.-.87*smoothstep(.83,1.,screen.y));
  float grain = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  gl_FragColor = vec4(ink+(grain-.5)*.035,1.);
}
`

export function InkRings({ reducedMotion, speed }: { reducedMotion: boolean; speed: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [available, setAvailable] = useState(false)
  const syncPlayback = useRef<() => void>(() => {})
  const pausedRef = useRef(false)
  const rate = useRef(speed / 100)

  useEffect(() => {
    rate.current = speed / 100
    pausedRef.current = paused || reducedMotion
    syncPlayback.current()
  }, [paused, reducedMotion, speed])

  useEffect(() => {
    const el = canvas.current!
    const gl = el.getContext("webgl", { alpha: false, antialias: false })
    if (!gl) return
    const program = gl.createProgram()!
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      return
    }
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    )
    const loc = gl.getAttribLocation(program, "point")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const size = gl.getUniformLocation(program, "size")
    const time = gl.getUniformLocation(program, "time")
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0,
      last = 0,
      elapsed = 0,
      visible = false
    function draw() {
      gl!.uniform1f(time, elapsed)
      gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    }
    function tick(now: number) {
      if (now - last >= 32) {
        elapsed += (Math.min(now - last, 64) * rate.current) / 1000
        last = now
        draw()
      }
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(frame)
      last = performance.now()
      if (visible && !document.hidden && !pausedRef.current && !reduced.matches)
        frame = requestAnimationFrame(tick)
    }
    function resize() {
      if (!el.clientWidth || !el.clientHeight) return
      const ratio = Math.min(devicePixelRatio, 1.5, 1920 / el.clientWidth)
      el.width = Math.round(el.clientWidth * ratio)
      el.height = Math.round(el.clientHeight * ratio)
      gl!.viewport(0, 0, el.width, el.height)
      gl!.uniform2f(size, el.width, el.height)
      draw()
    }
    resize()
    setAvailable(true)
    const bounds = new ResizeObserver(resize)
    bounds.observe(el)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(el)
    reduced.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    syncPlayback.current = sync
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      bounds.disconnect()
      reduced.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
      syncPlayback.current = () => {}
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvas}
        className="mp-rings"
        aria-hidden="true"
        hidden={!available}
      />
      {available && !reducedMotion && (
        <button
          type="button"
          className="mp-playback"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </>
  )
}
