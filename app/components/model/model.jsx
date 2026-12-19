import { animate, useReducedMotion, useSpring } from 'framer-motion';
import { useInViewport } from '~/hooks';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AmbientLight,
  Cache,
  Color,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshDepthMaterial,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  SRGBColorSpace,
  Scene,
  Texture,
  ShaderMaterial,
  WebGLRenderTarget,
  WebGLRenderer,
} from 'three';
import {
  DRACOLoader,
  GLTFLoader,
  HorizontalBlurShader,
  VerticalBlurShader,
} from 'three-stdlib';
import { classes, cssProps, numToMs } from '~/utils/style';
import { cleanRenderer, cleanScene, removeLights } from '~/utils/three';
import { ModelAnimationType } from './device-models';
import { throttle } from '~/utils/throttle';
import styles from './model.module.css';

// These are only needed for a device model, never for the intro sphere.
Cache.enabled = true;
const draco = new DRACOLoader().setDecoderPath('/draco/');
const modelLoader = new GLTFLoader().setDRACOLoader(draco);

const MeshType = {
  Frame: 'Frame',
  Logo: 'Logo',
  Screen: 'Screen',
};

const rotationSpringConfig = {
  stiffness: 40,
  damping: 20,
  mass: 1.4,
  restSpeed: 0.001,
};

export const Model = ({
  models,
  show = true,
  showDelay = 0,
  cameraPosition = { x: 0, y: 0, z: 8 },
  style,
  className,
  onLoad,
  alt,
  ...rest
}) => {
  const [loaded, setLoaded] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const container = useRef();
  const canvas = useRef();
  const camera = useRef();
  const modelGroup = useRef();
  const scene = useRef();
  const renderer = useRef();
  const shadowGroup = useRef();
  const renderTarget = useRef();
  const renderTargetBlur = useRef();
  const shadowCamera = useRef();
  const depthMaterial = useRef();
  const horizontalBlurMaterial = useRef();
  const verticalBlurMaterial = useRef();
  const plane = useRef();
  const lights = useRef();
  const blurPlane = useRef();
  const fillPlane = useRef();
  const isInViewport = useInViewport(container, false, { threshold: 0.2 });
  const reduceMotion = useReducedMotion();
  const rotationX = useSpring(0, rotationSpringConfig);
  const rotationY = useSpring(0, rotationSpringConfig);

  useEffect(() => {
    const { clientWidth, clientHeight } = container.current;

    try {
      renderer.current = new WebGLRenderer({
        canvas: canvas.current,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
        failIfMajorPerformanceCaveat: true,
      });
    } catch {
      setLoaded(true);
      setWebglFailed(true);
      onLoad?.();
      return undefined;
    }

    const surface = canvas.current;
    const onContextLost = () => setWebglFailed(true);
    surface.addEventListener('webglcontextlost', onContextLost);
    // Supersample the screen details even on a 1x display.
    renderer.current.setPixelRatio(2);
    renderer.current.setSize(clientWidth, clientHeight);
    renderer.current.outputColorSpace = SRGBColorSpace;

    camera.current = new PerspectiveCamera(36, clientWidth / clientHeight, 0.1, 100);
    camera.current.position.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);
    scene.current = new Scene();

    modelGroup.current = new Group();
    scene.current.add(modelGroup.current);

    // Lighting
    const ambientLight = new AmbientLight(0xffffff, 1.2);
    const keyLight = new DirectionalLight(0xffffff, 1.1);
    const fillLight = new DirectionalLight(0xffffff, 0.8);

    fillLight.position.set(-6, 2, 2);
    keyLight.position.set(0.5, 0, 0.866);
    lights.current = [ambientLight, keyLight, fillLight];
    lights.current.forEach(light => scene.current.add(light));

    // The shadow container, if you need to move the plane just move this
    shadowGroup.current = new Group();
    scene.current.add(shadowGroup.current);
    shadowGroup.current.position.set(0, 0, -0.8);
    shadowGroup.current.rotateX(Math.PI / 2);

    const renderTargetSize = 512;
    const planeWidth = 8;
    const planeHeight = 8;
    const cameraHeight = 1.5;
    const shadowOpacity = 0.8;
    const shadowDarkness = 3;

    // The render target that will show the shadows in the plane texture
    renderTarget.current = new WebGLRenderTarget(renderTargetSize, renderTargetSize);
    renderTarget.current.texture.generateMipmaps = false;

    // The render target that we will use to blur the first render target
    renderTargetBlur.current = new WebGLRenderTarget(renderTargetSize, renderTargetSize);
    renderTargetBlur.current.texture.generateMipmaps = false;

    // Make a plane and make it face up
    const planeGeometry = new PlaneGeometry(planeWidth, planeHeight).rotateX(Math.PI / 2);

    const planeMaterial = new MeshBasicMaterial({
      map: renderTarget.current.texture,
      opacity: shadowOpacity,
      transparent: true,
    });

    plane.current = new Mesh(planeGeometry, planeMaterial);
    // The y from the texture is flipped!
    plane.current.scale.y = -1;
    shadowGroup.current.add(plane.current);

    // The plane onto which to blur the texture
    blurPlane.current = new Mesh(planeGeometry);
    blurPlane.current.visible = false;
    shadowGroup.current.add(blurPlane.current);

    // The plane with the color of the ground
    const fillMaterial = new MeshBasicMaterial({
      color: 0xffffff,
      opacity: 0,
      transparent: true,
    });

    fillPlane.current = new Mesh(planeGeometry, fillMaterial);
    fillPlane.current.rotateX(Math.PI);
    fillPlane.current.position.y -= 0.00001;
    shadowGroup.current.add(fillPlane.current);

    // The camera to render the depth material from
    shadowCamera.current = new OrthographicCamera(
      -planeWidth / 2,
      planeWidth / 2,
      planeHeight / 2,
      -planeHeight / 2,
      0,
      cameraHeight
    );
    // Get the camera to look up
    shadowCamera.current.rotation.x = Math.PI / 2;
    shadowGroup.current.add(shadowCamera.current);

    // Like MeshDepthMaterial, but goes from black to transparent
    depthMaterial.current = new MeshDepthMaterial();
    depthMaterial.current.userData.darkness = { value: shadowDarkness };
    depthMaterial.current.onBeforeCompile = shader => {
      shader.uniforms.darkness = depthMaterial.current.userData.darkness;
      shader.fragmentShader = `
        uniform float darkness;
        ${shader.fragmentShader.replace(
          'gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );',
          'gl_FragColor = vec4( vec3( 0.0 ), ( 1.0 - fragCoordZ ) * darkness );'
        )}
      `;
    };
    depthMaterial.current.depthTest = false;
    depthMaterial.current.depthWrite = false;

    horizontalBlurMaterial.current = new ShaderMaterial(HorizontalBlurShader);
    horizontalBlurMaterial.current.depthTest = false;

    verticalBlurMaterial.current = new ShaderMaterial(VerticalBlurShader);
    verticalBlurMaterial.current.depthTest = false;

    const unsubscribeX = rotationX.on('change', renderFrame);
    const unsubscribeY = rotationY.on('change', renderFrame);

    setWebglReady(true);

    return () => {
      surface.removeEventListener('webglcontextlost', onContextLost);
      renderTarget.current?.dispose();
      renderTargetBlur.current?.dispose();
      removeLights(lights.current);
      cleanScene(scene.current);
      cleanRenderer(renderer.current);
      unsubscribeX();
      unsubscribeY();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const blurShadow = useCallback(amount => {
    if (!blurPlane.current || !renderer.current) return;

    blurPlane.current.visible = true;

    // Blur horizontally and draw in the renderTargetBlur
    blurPlane.current.material = horizontalBlurMaterial.current;
    blurPlane.current.material.uniforms.tDiffuse.value = renderTarget.current.texture;
    horizontalBlurMaterial.current.uniforms.h.value = amount * (1 / 256);

    renderer.current.setRenderTarget(renderTargetBlur.current);
    renderer.current.render(blurPlane.current, shadowCamera.current);

    // Blur vertically and draw in the main renderTarget
    blurPlane.current.material = verticalBlurMaterial.current;
    blurPlane.current.material.uniforms.tDiffuse.value = renderTargetBlur.current.texture;
    verticalBlurMaterial.current.uniforms.v.value = amount * (1 / 256);

    renderer.current.setRenderTarget(renderTarget.current);
    renderer.current.render(blurPlane.current, shadowCamera.current);

    blurPlane.current.visible = false;
  }, []);

  // Handle render passes for a single frame
  const renderFrame = useCallback(() => {
    if (
      !camera.current ||
      !depthMaterial.current ||
      !modelGroup.current ||
      !renderer.current ||
      !scene.current ||
      !shadowCamera.current
    ) {
      return;
    }

    const blurAmount = 5;

    // Remove the background
    const initialBackground = scene.current.background;
    scene.current.background = null;

    // Force the depthMaterial to everything
    // cameraHelper.visible = false;
    scene.current.overrideMaterial = depthMaterial.current;

    // Render to the render target to get the depths
    renderer.current.setRenderTarget(renderTarget.current);
    renderer.current.render(scene.current, shadowCamera.current);

    // And reset the override material
    scene.current.overrideMaterial = null;

    blurShadow(blurAmount);

    // A second pass to reduce the artifacts
    // (0.4 is the minimum blur amout so that the artifacts are gone)
    blurShadow(blurAmount * 0.4);

    // Reset and render the normal scene
    renderer.current.setRenderTarget(null);
    scene.current.background = initialBackground;

    modelGroup.current.rotation.x = rotationX.get();
    modelGroup.current.rotation.y = rotationY.get();

    renderer.current.render(scene.current, camera.current);
  }, [blurShadow, rotationX, rotationY]);

  // The open keyboard swings farther out than the phones. Keep its
  // leading edge clear of the adjacent case link.
  const tilt = models[0]?.animation === ModelAnimationType.LaptopOpen ? 0.3 : 0.5;
  useEffect(() => {
    const onMouseMove = throttle(event => {
      const { innerWidth, innerHeight } = window;

      const position = {
        x: (event.clientX - innerWidth / 2) / innerWidth,
        y: (event.clientY - innerHeight / 2) / innerHeight,
      };

      rotationY.set(position.x * tilt);
      rotationX.set(position.y * tilt);
    }, 100);

    if (isInViewport && !reduceMotion) {
      window.addEventListener('mousemove', onMouseMove);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [isInViewport, reduceMotion, rotationX, rotationY, tilt]);

  // Handle window resize
  useEffect(() => {
    if (!webglReady) return undefined;

    const handleResize = () => {
      if (!container.current) return;

      const { clientWidth, clientHeight } = container.current;

      renderer.current.setSize(clientWidth, clientHeight);
      camera.current.aspect = clientWidth / clientHeight;
      camera.current.updateProjectionMatrix();

      renderFrame();
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [renderFrame, webglReady]);

  return (
    <div
      className={classes(styles.model, className)}
      data-loaded={loaded}
      style={cssProps({ delay: numToMs(showDelay) }, style)}
      ref={container}
      role="img"
      aria-label={alt}
      {...rest}
    >
      {!webglFailed && <canvas className={styles.canvas} ref={canvas} />}
      {webglReady &&
        !webglFailed &&
        models.map((model, index) => (
          <Device
            key={JSON.stringify(model.position)}
            renderer={renderer}
            modelGroup={modelGroup}
            show={show}
            showDelay={showDelay}
            renderFrame={renderFrame}
            index={index}
            setLoaded={setLoaded}
            setWebglFailed={setWebglFailed}
            onLoad={onLoad}
            model={model}
          />
        ))}
    </div>
  );
};

const Device = ({
  renderer,
  model,
  modelGroup,
  renderFrame,
  index,
  showDelay,
  setLoaded,
  setWebglFailed,
  onLoad,
  show,
}) => {
  const reduceMotion = useReducedMotion();
  const { url, position, texture, animation } = model;
  const { x, y, z } = position;

  useEffect(() => {
    if (!show) return;
    let cancelled = false;
    let device;
    let motion;

    async function load() {
      const image = new Image();
      if (texture.sizes) image.sizes = texture.sizes;
      if (texture.srcSet) image.srcset = texture.srcSet;
      if (texture.src) image.src = texture.src;
      const [gltf] = await Promise.all([modelLoader.loadAsync(url), image.decode()]);
      if (cancelled) {
        cleanScene(gltf.scene);
        return;
      }

      device = gltf.scene;
      const screen = device.getObjectByName(MeshType.Screen);
      if (!screen) throw new Error('Missing device screen');
      device.traverse(node => {
        if (node.material) node.material.color = new Color(0x1f2025);
      });
      const map = new Texture(image);
      map.colorSpace = SRGBColorSpace;
      map.flipY = false;
      map.anisotropy = renderer.current.capabilities.getMaxAnisotropy();
      map.generateMipmaps = false;
      map.needsUpdate = true;
      screen.material.color = new Color(0xffffff);
      screen.material.transparent = true;
      screen.material.map = map;
      renderer.current.initTexture(map);

      device.position.set(x, y, z);
      modelGroup.current.add(device);
      if (!reduceMotion && animation === ModelAnimationType.SpringUp) {
        device.position.y = y - 1;
        motion = animate(y - 1, y, {
          type: 'spring',
          delay: (300 * index + showDelay) / 1000,
          stiffness: 60,
          damping: 20,
          mass: 1,
          onUpdate: value => {
            device.position.y = value;
            renderFrame();
          },
        });
      } else if (!reduceMotion && animation === ModelAnimationType.LaptopOpen) {
        const frame = device.getObjectByName(MeshType.Frame);
        frame.rotation.x = MathUtils.degToRad(90);
        motion = animate(frame.rotation.x, 0, {
          type: 'spring',
          delay: (300 * index + showDelay + 300) / 1000,
          stiffness: 80,
          damping: 20,
          onUpdate: value => {
            frame.rotation.x = value;
            renderFrame();
          },
        });
      }
      renderFrame();
      setLoaded(true);
      onLoad?.();
    }

    load().catch(() => {
      if (!cancelled) setWebglFailed(true);
    });

    return () => {
      cancelled = true;
      motion?.stop();
      if (device) {
        device.removeFromParent();
        cleanScene(device);
      }
    };
  }, [
    animation,
    index,
    modelGroup,
    onLoad,
    reduceMotion,
    renderFrame,
    renderer,
    setLoaded,
    setWebglFailed,
    show,
    showDelay,
    texture.sizes,
    texture.src,
    texture.srcSet,
    url,
    x,
    y,
    z,
  ]);

  return null;
};

export default Model;
