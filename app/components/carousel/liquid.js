import { animate } from 'framer-motion';
import {
  LinearFilter,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  CanvasTexture,
  WebGLRenderer,
} from 'three';
import vertexShader from './carousel-vertex.glsl?raw';
import fragmentShader from './carousel-fragment.glsl?raw';

// The scroll strip owns the slide and its accessible description. Draw the
// original transition over it only while two decoded frames are available.
export function createLiquid(canvas, strip) {
  const context = canvas.getContext('webgl2', {
    alpha: true,
    failIfMajorPerformanceCaveat: true,
  });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
  camera.position.z = 1;
  const scene = new Scene();
  const uniforms = {
    currentImage: { value: null },
    nextImage: { value: null },
    reduceMotion: { value: false },
    direction: { value: 1 },
    dispFactor: { value: 0 },
  };
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader });
  const geometry = new PlaneGeometry(2, 2);
  scene.add(new Mesh(geometry, material));
  let spring;
  let pair;
  let failed = false;

  function stop() {
    spring?.stop();
    spring = undefined;
    delete canvas.dataset.active;
    pair = undefined;
    uniforms.currentImage.value?.dispose();
    uniforms.nextImage.value?.dispose();
    uniforms.currentImage.value = uniforms.nextImage.value = null;
  }

  function disable() {
    failed = true;
    stop();
  }
  canvas.addEventListener('webglcontextlost', disable);

  function prepare(from, to, direction) {
    try {
      return setFrames(from, to, direction);
    } catch {
      disable();
      return false;
    }
  }

  function setFrames(from, to, direction) {
    if (failed || from === to || !strip.clientWidth || !strip.clientHeight) return false;
    const images = [strip.children[from], strip.children[to]];
    if (!images.every(img => img?.complete && img.naturalWidth)) return false;
    const key = [from, to, direction, strip.clientWidth, strip.clientHeight].join(':');
    if (key === pair) return true;
    stop();
    renderer.setSize(strip.clientWidth, strip.clientHeight, false);
    // A responsive img's layout size and its decoded pixels can differ.
    // Rasterize only the two visible frames, using the strip's contain fit.
    for (const [i, name] of ['currentImage', 'nextImage'].entries()) {
      const img = images[i];
      const frame = document.createElement('canvas');
      frame.width = canvas.width;
      frame.height = canvas.height;
      const scale = Math.min(
        frame.width / img.naturalWidth,
        frame.height / img.naturalHeight
      );
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      const ctx = frame.getContext('2d');
      if (!ctx) return false;
      ctx.drawImage(img, (frame.width - w) / 2, (frame.height - h) / 2, w, h);
      const map = new CanvasTexture(frame);
      map.generateMipmaps = false;
      map.minFilter = map.magFilter = LinearFilter;
      uniforms[name].value = map;
    }
    uniforms.direction.value = direction;
    pair = key;
    return true;
  }

  function draw(progress) {
    try {
      uniforms.dispFactor.value = progress;
      renderer.render(scene, camera);
      canvas.dataset.active = 'true';
    } catch {
      disable();
    }
  }

  return {
    stop,
    jump(from, to, direction) {
      stop();
      if (!prepare(from, to, direction)) return false;
      draw(0);
      if (failed) return false;
      spring = animate(0, 1, {
        type: 'spring',
        stiffness: 100,
        damping: 20,
        restSpeed: 0.001,
        restDelta: 0.001,
        onUpdate: draw,
        onComplete: stop,
      });
      return true;
    },
    scroll(position) {
      const left = Math.floor(position);
      const fraction = position - left;
      if (
        Math.abs(position - Math.round(position)) * strip.clientWidth < 1 ||
        position < 0 ||
        position >= strip.children.length - 1
      ) {
        if (!spring && pair) stop();
        return;
      }
      if (spring) stop();
      if (prepare(left, left + 1, 1)) draw(fraction);
      else stop();
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost', disable);
      stop();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
