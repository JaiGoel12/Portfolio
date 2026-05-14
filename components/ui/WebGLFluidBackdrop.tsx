"use client";

import { useEffect, useRef } from "react";
import { ambientPointer } from "@/lib/ambientPointer";

type Props = {
  /** When true, shader time advances very slowly (accessibility). */
  reduceMotion: boolean | null;
};

const VS = `
attribute vec2 a_pos;
void main(void) {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FS = `
precision mediump float;
uniform vec2 u_res;
uniform float u_t;
uniform vec2 u_mouse;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float n2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

void main(void) {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 m = u_mouse;

  vec2 flow = 0.04 * vec2(
    sin(u_t * 0.55 + uv.y * 14.0 + m.x * 6.28),
    cos(u_t * 0.48 + uv.x * 13.0 + m.y * 6.28)
  );
  flow += 0.07 * (m - uv) / (length(uv - m) + 0.32);

  vec2 p = uv * 3.3 + flow;
  float f = n2(p + u_t * 0.09);
  f += 0.55 * n2(p * 2.4 - u_t * 0.07);
  f += 0.22 * n2(p * 5.1 + u_t * 0.04);

  vec3 deep = vec3(0.05, 0.05, 0.1);
  vec3 mist = vec3(0.08, 0.14, 0.13);
  vec3 col = mix(deep, mist, smoothstep(0.15, 0.95, f));

  col += vec3(0.45, 0.35, 1.0) * 0.11 * n2(uv * 18.0 + u_t * 0.18);
  col += vec3(0.25, 0.9, 0.8) * 0.07 * n2(uv * 24.0 - u_t * 0.12);

  float vign = smoothstep(1.15, 0.28, length(uv - vec2(0.5)));
  float a = 0.42 * vign + 0.06;
  gl_FragColor = vec4(col * a, a);
}
`;

function compile(
  gl: WebGLRenderingContext,
  type: number,
  src: string,
): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    return null;
  }
  return sh;
}

export function WebGLFluidBackdrop({ reduceMotion }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
    });
    if (!gl) return;

    const vsh = compile(gl, gl.VERTEX_SHADER, VS);
    const fsh = compile(gl, gl.FRAGMENT_SHADER, FS);
    if (!vsh || !fsh) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vsh);
    gl.attachShader(prog, fsh);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uT = gl.getUniformLocation(prog, "u_t");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let raf = 0;
    let cancelled = false;
    const start = performance.now();

    const draw = (now: number) => {
      if (cancelled) return;
      const t =
        (now - start) * 0.001 * (reduceMotion ? 0.12 : 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      const w = Math.floor(cw * dpr);
      const h = Math.floor(ch * dpr);
      if (w > 0 && h > 0) {
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(uRes, w, h);
        gl.uniform1f(uT, t);
        gl.uniform2f(uMouse, ambientPointer.x, ambientPointer.y);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(() => {
      /* dimensions read each frame from clientWidth */
    });
    ro.observe(canvas);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.deleteProgram(prog);
      gl.deleteShader(vsh);
      gl.deleteShader(fsh);
      gl.deleteBuffer(buf);
    };
  }, [reduceMotion]);

  return <canvas ref={ref} className="ambient-webgl" aria-hidden />;
}
