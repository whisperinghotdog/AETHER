import * as THREE from "three";

/**
 * Zone 1 Shaders for AETHER:
 * 1. Röntgen/Ghost-Shader (Fresnel, additive blending, vertical fade downwards)
 * 2. Target Solid Shader (Opaque luminous ivory-white with subtle anatomical relief)
 * 3. Target Glow-Shell Shader (BackSide/FrontSide dilated Fresnel halo)
 */

export function createGhostMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xcbd5e1) },
      uOpacity: { value: 0.34 },
      uFadeBottom: { value: -0.48 },
      uFadeTop: { value: 0.15 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying float vLocalY;

      void main() {
        vLocalY = position.y;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uFadeBottom;
      uniform float uFadeTop;

      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying float vLocalY;

      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewDir);
        float ndotv = abs(dot(n, v));
        float fresnel = pow(1.0 - clamp(ndotv, 0.0, 1.0), 2.15);

        // Smooth downward fade per AETHER spec ("Fade nach unten")
        float verticalFade = smoothstep(uFadeBottom, uFadeTop, vLocalY);
        verticalFade = mix(0.18, 1.0, verticalFade);

        float alpha = (0.045 + fresnel * uOpacity) * verticalFade;
        gl_FragColor = vec4(uColor * (0.75 + 0.45 * fresnel), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

export function createTargetOpaqueMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uBaseColor: { value: new THREE.Color(0xf8fafc) },
      uRimColor: { value: new THREE.Color(0xffffff) },
      uPulse: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBaseColor;
      uniform vec3 uRimColor;
      uniform float uPulse;

      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewDir);
        float ndotv = abs(dot(n, v));
        float keyLight = max(0.0, dot(n, normalize(vec3(0.35, 0.65, 0.75))));
        float fillLight = max(0.0, dot(n, normalize(vec3(-0.5, -0.2, 0.6))));
        float fresnel = pow(1.0 - clamp(ndotv, 0.0, 1.0), 1.8);

        float shade = 0.66 + 0.28 * keyLight + 0.12 * fillLight;
        vec3 col = mix(uBaseColor * shade, uRimColor, fresnel * 0.65 + uPulse * 0.25);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    transparent: false,
    depthWrite: true,
    depthTest: true,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
}

export function createTargetGlowShellMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uGlowColor: { value: new THREE.Color(0xffffff) },
      uInflate: { value: 0.011 },
      uIntensity: { value: 0.52 },
    },
    vertexShader: /* glsl */ `
      uniform float uInflate;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vec3 displaced = position + normal * uInflate;
        vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uGlowColor;
      uniform float uIntensity;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewDir);
        float ndotv = abs(dot(n, v));
        float rim = pow(1.0 - clamp(ndotv, 0.0, 1.0), 1.45);
        float alpha = (0.14 + rim * 0.72) * uIntensity;
        gl_FragColor = vec4(uGlowColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}
