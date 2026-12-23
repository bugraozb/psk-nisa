'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { hasWebGLSupport } from './webglSupport';

interface LiquidAuraCanvasProps {
  variant?: 'hero' | 'closing';
  className?: string;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uIntensity;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (uv - 0.5) * aspect;
    vec2 pointer = (uPointer - 0.5) * aspect;

    float t = uTime * 0.14;

    // Gentle magnetic distortion toward pointer
    float pointerDist = length(p - pointer);
    float pointerPull = exp(-pointerDist * 2.1) * 0.28;
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.7, -t * 0.4) + pointerPull * 0.4),
      fbm(p * 1.45 + vec2(-t * 0.5, t * 0.6) + vec2(3.1, 1.4))
    );

    float silk = fbm(p * 1.65 + q * 1.9 + vec2(t * 0.35, -t * 0.25));
    float ridge = smoothstep(0.32, 0.82, silk);
    float ribbon = smoothstep(0.54, 0.92, fbm(p * 2.2 - q * 1.4 + t * 0.22));

    // Botanical obsidian palette
    vec3 deepObsidian = vec3(0.035, 0.075, 0.063);   // #091310
    vec3 forest       = vec3(0.059, 0.114, 0.094);   // #0F1D18
    vec3 eucalyptus   = vec3(0.176, 0.353, 0.278);   // #2D5A47
    vec3 champagne    = vec3(0.839, 0.698, 0.369);   // #D6B25E
    vec3 terracotta   = vec3(0.710, 0.282, 0.106);   // #B5481B

    vec3 col = mix(deepObsidian, forest, smoothstep(0.1, 0.85, silk));
    col = mix(col, eucalyptus, ridge * 0.62 * uIntensity);

    // Sunlit silk caustics (champagne gold & soft warm terracotta)
    float goldGlow = pow(ribbon, 2.2) * (0.28 + pointerPull * 0.95) * uIntensity;
    float emberGlow = pow(smoothstep(0.45, 0.9, q.x * q.y * 1.9), 2.0) * 0.22 * uIntensity;

    // Arch-side ambient backlight behind portrait
    float archHalo = exp(-length((uv - vec2(0.74, 0.46)) * aspect) * 1.65) * 0.24 * uIntensity;

    col += champagne * (goldGlow + archHalo * 0.55);
    col += terracotta * emberGlow;
    col += eucalyptus * pointerPull * 0.45;

    // Gentle edge vignette so foreground typography stays razor-legible
    float vig = smoothstep(1.32, 0.18, length(p * vec2(0.82, 1.05)));
    col = mix(deepObsidian * 0.92, col, 0.45 + 0.55 * vig);

    // Subtle film dither to prevent gradient banding
    float grain = (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.018;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const PARTICLE_VERTEX = `
  uniform float uTime;
  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y = mod(pos.y + uTime * aSpeed + 1.2, 2.4) - 1.2;
    pos.x += sin(uTime * 0.45 + aPhase) * 0.06;

    float edgeFade = smoothstep(-1.15, -0.45, pos.y) * smoothstep(1.15, 0.45, pos.y);
    vAlpha = edgeFade * (0.22 + 0.22 * sin(uTime * 0.9 + aPhase));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (180.0 / max(-mvPosition.z, 0.6));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAGMENT = `
  precision mediump float;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 2.2);
    vec3 gold = vec3(0.88, 0.76, 0.46);
    gl_FragColor = vec4(gold, glow * vAlpha);
  }
`;

export function LiquidAuraCanvas({
  variant = 'hero',
  className = '',
}: LiquidAuraCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      if (!hasWebGLSupport()) {
        setFallback(true);
        return;
      }
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      setFallback(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const maxDpr = isMobile ? 1.25 : 1.75;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));

    // Shader background scene
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.68, 0.46) },
      uIntensity: { value: variant === 'hero' ? 1.0 : 0.76 },
    };

    const planeGeo = new THREE.PlaneGeometry(2, 2);
    const planeMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });
    const planeMesh = new THREE.Mesh(planeGeo, planeMat);
    bgScene.add(planeMesh);

    // Floating sunlit bokeh motes scene
    const moteScene = new THREE.Scene();
    const moteCamera = new THREE.PerspectiveCamera(45, 1, 0.1, 10);
    moteCamera.position.z = 2.6;

    const count = isMobile ? 28 : 64;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4.2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2.4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
      scales[i] = 0.08 + Math.random() * 0.14;
      speeds[i] = 0.025 + Math.random() * 0.045;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    moteGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    moteGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    moteGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const moteUniforms = { uTime: { value: 0 } };
    const moteMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      uniforms: moteUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    moteScene.add(motes);

    const resize = () => {
      if (!renderer || !container) return;
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
      moteCamera.aspect = width / height;
      moteCamera.updateProjectionMatrix();
    };
    resize();

    const targetPointer = new THREE.Vector2(0.68, 0.46);
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPointer.x = THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1);
      targetPointer.y = THREE.MathUtils.clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1);
    };

    if (!isMobile) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    let isVisible = true;
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.02 }
          )
        : null;
    io?.observe(container);

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(container);

    renderer.autoClear = false;
    const renderFrame = (elapsed: number) => {
      if (!renderer) return;
      uniforms.uTime.value = elapsed;
      moteUniforms.uTime.value = elapsed;
      uniforms.uPointer.value.lerp(targetPointer, 0.045);
      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.render(moteScene, moteCamera);
    };

    let rafId = 0;
    const startTime = performance.now();

    if (reducedMotion) {
      renderFrame(2.4);
    } else {
      const tick = (now: number) => {
        rafId = window.requestAnimationFrame(tick);
        if (!isVisible) return;
        const elapsed = (now - startTime) * 0.001;
        renderFrame(elapsed);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      if (!isMobile) {
        window.removeEventListener('pointermove', onPointerMove);
      }
      io?.disconnect();
      ro?.disconnect();
      planeGeo.dispose();
      planeMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      renderer?.dispose();
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`webgl-fallback-aura pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {!fallback && (
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
        />
      )}
    </div>
  );
}
