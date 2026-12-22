import {
  useEffect,
  useRef,
  useState,
  useImperativeHandle,
  forwardRef,
} from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCw, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import {
  FABRIC_CATALOG,
  type BlouseDesignConfig,
  type CameraPreset,
} from '../blouse3d/types';
import {
  generateBorderTexture,
  generateContactShadowTexture,
  generateFabricTextures,
  generateSheerNetTexture,
} from '../blouse3d/fabricTextures';
import {
  buildBoutiqueMannequinGroup,
  buildCompleteBlouseGroup,
} from '../blouse3d/blouseGeometry';
import { useLanguage } from '../i18n/LanguageContext';
import { COLORS_TE, FABRICS_TE } from '../i18n/catalogTranslations';

export interface BlouseScene3DHandle {
  setCameraPreset: (preset: CameraPreset) => void;
  zoomBy: (factor: number) => void;
  captureSnapshot: () => string | null;
}

interface BlouseScene3DProps {
  config: BlouseDesignConfig;
  activeCameraPreset?: CameraPreset;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  onCameraAction?: (preset: CameraPreset) => void;
  compact?: boolean;
}

const FLOOR_Y = -1.18;
const TARGET_Y = 0.44;

const CAMERA_PRESETS: Record<CameraPreset, THREE.Vector3> = {
  front: new THREE.Vector3(0.0, 0.56, 3.05),
  back: new THREE.Vector3(0.0, 0.56, -3.05),
  left: new THREE.Vector3(-2.95, 0.56, 0.3),
  right: new THREE.Vector3(2.95, 0.56, 0.3),
  reset: new THREE.Vector3(0.62, 0.62, 2.95),
};

// Pre-allocated math helpers (zero GC inside render loop)
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3(0, TARGET_Y, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function disposeObjectTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
      obj.geometry.dispose();
    }
  });
}

export const BlouseScene3D = forwardRef<BlouseScene3DHandle, BlouseScene3DProps>(
  function BlouseScene3D(
    {
      config,
      autoRotate,
      onToggleAutoRotate,
      onCameraAction,
      compact = false,
    },
    ref
  ) {
    const { language, t } = useLanguage();
    const mountRef = useRef<HTMLDivElement>(null);
    const [webglSupported, setWebglSupported] = useState(true);
    const [contextLost, setContextLost] = useState(false);

    // Mutable refs keeping Three.js engine alive across React UI state updates
    const stateRef = useRef<{
      renderer: THREE.WebGLRenderer | null;
      scene: THREE.Scene | null;
      camera: THREE.PerspectiveCamera | null;
      controls: OrbitControls | null;
      blouseAnchor: THREE.Group | null;
      autoRotate: boolean;
      isSoftwareGl: boolean;
      transitionActive: boolean;
      requestRender: () => void;
      disposeCurrentBlouse: () => void;
    }>({
      renderer: null,
      scene: null,
      camera: null,
      controls: null,
      blouseAnchor: null,
      autoRotate: false,
      isSoftwareGl: false,
      transitionActive: false,
      requestRender: () => {},
      disposeCurrentBlouse: () => {},
    });

    const configRef = useRef(config);
    configRef.current = config;

    useEffect(() => {
      stateRef.current.autoRotate = autoRotate;
      if (stateRef.current.controls && !stateRef.current.isSoftwareGl) {
        stateRef.current.controls.autoRotate = autoRotate;
      }
      stateRef.current.requestRender();
    }, [autoRotate]);

    const applyCameraPreset = (preset: CameraPreset) => {
      const s = stateRef.current;
      if (!s.camera || !s.controls) return;
      _camGoal.copy(CAMERA_PRESETS[preset]);
      if (s.isSoftwareGl) {
        s.camera.position.copy(_camGoal);
        s.controls.target.copy(_targetGoal);
        s.controls.update();
      } else {
        s.transitionActive = true;
      }
      s.requestRender();
      onCameraAction?.(preset);
    };

    const applyZoom = (factor: number) => {
      const s = stateRef.current;
      if (!s.camera || !s.controls) return;
      const offset = s.camera.position.clone().sub(s.controls.target);
      const nextLen = THREE.MathUtils.clamp(offset.length() * factor, 1.55, 5.2);
      offset.setLength(nextLen);
      _camGoal.copy(s.controls.target).add(offset);
      if (s.isSoftwareGl) {
        s.camera.position.copy(_camGoal);
        s.controls.update();
      } else {
        s.transitionActive = true;
      }
      s.requestRender();
    };

    useImperativeHandle(ref, () => ({
      setCameraPreset: applyCameraPreset,
      zoomBy: applyZoom,
      captureSnapshot: () => {
        const s = stateRef.current;
        if (!s.renderer || !s.scene || !s.camera) return null;
        try {
          s.renderer.render(s.scene, s.camera);
          return s.renderer.domElement.toDataURL('image/png');
        } catch {
          return null;
        }
      },
    }));

    // Mount WebGL scene once
    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;

      const testCanvas = document.createElement('canvas');
      if (!testCanvas.getContext('webgl2') && !testCanvas.getContext('webgl')) {
        setWebglSupported(false);
        return;
      }

      const isSoftwareGl = detectSoftwareWebGL();
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: false,
        });
      } catch {
        setWebglSupported(false);
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      );
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setSize(container.clientWidth || 500, container.clientHeight || 520);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.setAttribute(
        'aria-label',
        'Interactive 3D saree blouse preview. Drag to rotate 360 degrees and scroll or pinch to zoom.'
      );
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
      };
      const handleContextRestored = () => {
        setContextLost(false);
        requestRender();
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

      // Scene & luxury warm ivory studio backdrop
      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#FCEEF3');
      scene.fog = new THREE.Fog('#FCEEF3', 6.5, 14);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmrem.dispose();

      // Camera
      const aspect = (container.clientWidth || 500) / Math.max(1, container.clientHeight || 520);
      const camera = new THREE.PerspectiveCamera(34, aspect, 0.1, 30);
      camera.position.copy(CAMERA_PRESETS.reset);

      // Three-point warm/cool boutique lighting rig
      const hemi = new THREE.HemisphereLight('#FFF8F0', '#B9A699', 0.85);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight('#FFF1DE', 2.0);
      keyLight.position.set(2.8, 3.8, 3.2);
      keyLight.castShadow = !isSoftwareGl;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 12;
      keyLight.shadow.camera.left = -2.2;
      keyLight.shadow.camera.right = 2.2;
      keyLight.shadow.camera.top = 2.5;
      keyLight.shadow.camera.bottom = -1.8;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.025;
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight('#E5ECF8', 0.72);
      fillLight.position.set(-3.2, 2.1, 1.8);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight('#FCE5C0', 1.15);
      rimLight.position.set(-0.6, 2.4, -3.5);
      scene.add(rimLight);

      // Subtle showroom floor disc & contact shadow grounding
      const shadowTex = generateContactShadowTexture();
      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 2.6),
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.75,
        })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = FLOOR_Y + 0.004;
      scene.add(shadowPlane);

      const floorDisc = new THREE.Mesh(
        new THREE.CircleGeometry(5.5, 64),
        new THREE.MeshStandardMaterial({
          color: '#E6DBD0',
          roughness: 0.92,
          metalness: 0.0,
        })
      );
      floorDisc.rotation.x = -Math.PI / 2;
      floorDisc.position.y = FLOOR_Y;
      floorDisc.receiveShadow = true;
      scene.add(floorDisc);

      // Boutique mannequin stand
      const mannequinGroup = buildBoutiqueMannequinGroup(FLOOR_Y);
      scene.add(mannequinGroup);

      // Anchor group for dynamic customized blouse geometry
      const blouseAnchor = new THREE.Group();
      scene.add(blouseAnchor);

      // OrbitControls
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(0, TARGET_Y, 0);
      controls.enablePan = false;
      controls.minDistance = 1.55;
      controls.maxDistance = 5.2;
      controls.minPolarAngle = Math.PI * 0.22;
      controls.maxPolarAngle = Math.PI * 0.66;
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.08;
      controls.autoRotate = !isSoftwareGl && stateRef.current.autoRotate;
      controls.autoRotateSpeed = 1.6;
      controls.update();

      let frameId = 0;
      let renderBusy = false;
      let renderDirty = false;
      let lastTime = performance.now();
      let disposed = false;

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      };

      const requestRender = () => {
        if (disposed) return;
        if (renderBusy) {
          renderDirty = true;
          return;
        }
        renderBusy = true;
        frameId = requestAnimationFrame(() => {
          if (disposed) return;
          renderDirty = false;
          const now = performance.now();
          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;

          let keepAnimating = false;

          if (stateRef.current.transitionActive) {
            camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 7.5, dt);
            camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 7.5, dt);
            camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 7.5, dt);
            controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetGoal.y, 7.5, dt);
            if (camera.position.distanceTo(_camGoal) < 0.015) {
              camera.position.copy(_camGoal);
              stateRef.current.transitionActive = false;
            } else {
              keepAnimating = true;
            }
          }

          if (controls.autoRotate && !isSoftwareGl) {
            keepAnimating = true;
          }

          controls.update();
          renderer.render(scene, camera);

          const finish = () => {
            renderBusy = false;
            if (!disposed && (renderDirty || keepAnimating)) {
              requestRender();
            }
          };
          if (isSoftwareGl) afterDraw(finish);
          else finish();
        });
      };

      controls.addEventListener('start', () => {
        stateRef.current.transitionActive = false;
      });
      controls.addEventListener('change', () => {
        requestRender();
      });

      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = Math.max(200, Math.floor(entry.contentRect.width));
          const h = Math.max(260, Math.floor(entry.contentRect.height));
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          requestRender();
        }
      });
      resizeObserver.observe(container);

      stateRef.current = {
        renderer,
        scene,
        camera,
        controls,
        blouseAnchor,
        autoRotate: stateRef.current.autoRotate,
        isSoftwareGl,
        transitionActive: false,
        requestRender,
        disposeCurrentBlouse: () => {},
      };

      // Build initial blouse right away
      rebuildBlouse(configRef.current);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }
      requestRender();

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        resizeObserver.disconnect();
        controls.dispose();
        stateRef.current.disposeCurrentBlouse();
        disposeObjectTree(mannequinGroup);
        shadowTex.dispose();
        envTex.dispose();
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
        renderer.dispose();
      };
    }, []);

    const rebuildBlouse = (cfg: BlouseDesignConfig) => {
      const s = stateRef.current;
      if (!s.renderer || !s.blouseAnchor) return;

      // Dispose previous dynamic blouse meshes & textures cleanly
      s.disposeCurrentBlouse();

      const maxAniso = s.renderer.capabilities.getMaxAnisotropy();
      const fabricMeta =
        FABRIC_CATALOG.find((f) => f.id === cfg.fabric) ?? FABRIC_CATALOG[0];

      const texSet = generateFabricTextures(cfg.fabric, cfg.colorHex, maxAniso);
      const borderTex = generateBorderTexture(
        cfg.border === 'none' ? 'gold' : cfg.border,
        cfg.sleeveBorderPattern,
        maxAniso
      );
      const sheerAlpha = generateSheerNetTexture(maxAniso);

      // Physically-based fabric material tuned distinctly per Indian fabric type
      const isTranslucent = Boolean(fabricMeta.isTranslucent);
      const fabricMat = new THREE.MeshPhysicalMaterial({
        map: texSet.map,
        bumpMap: texSet.bumpMap,
        bumpScale: fabricMeta.bumpScale,
        roughnessMap: texSet.roughnessMap,
        roughness: fabricMeta.roughness,
        metalnessMap: texSet.metalnessMap,
        metalness: fabricMeta.metalness > 0 ? 1.0 : 0.0,
        alphaMap: texSet.alphaMap ?? undefined,
        transparent: isTranslucent,
        opacity: isTranslucent ? (fabricMeta.opacity ?? 0.58) : 1.0,
        depthWrite: !isTranslucent,
        sheen: fabricMeta.sheen,
        sheenRoughness: fabricMeta.sheenRoughness,
        sheenColor: new THREE.Color(cfg.colorHex).lerp(
          new THREE.Color('#FFF4DF'),
          fabricMeta.sheenTintAmount
        ),
        clearcoat: fabricMeta.clearcoat,
        clearcoatRoughness: fabricMeta.clearcoatRoughness,
        side: THREE.DoubleSide,
      });

      const liningMat = new THREE.MeshStandardMaterial({
        color: '#EBDCCB',
        roughness: 0.92,
        metalness: 0.0,
        side: THREE.DoubleSide,
      });

      const trimColor =
        cfg.border === 'silver'
          ? '#D1D7DF'
          : cfg.border === 'temple-gold'
            ? '#C49635'
            : cfg.border === 'gold'
              ? '#DFB962'
              : cfg.colorHex;

      const trimMat = new THREE.MeshStandardMaterial({
        color: trimColor,
        roughness: cfg.border === 'none' ? fabricMeta.roughness : 0.24,
        metalness: cfg.border === 'none' ? 0.04 : 0.88,
      });

      const borderBandMat = new THREE.MeshStandardMaterial({
        map: borderTex,
        roughness: 0.30,
        metalness: cfg.border === 'silver' ? 0.74 : 0.72,
        side: THREE.DoubleSide,
      });

      const beadMat = new THREE.MeshStandardMaterial({
        color: cfg.border === 'silver' ? '#ECEFF4' : '#F3D68B',
        roughness: 0.16,
        metalness: 0.92,
      });

      const sheerMat = new THREE.MeshPhysicalMaterial({
        color: cfg.colorHex,
        alphaMap: sheerAlpha,
        transparent: true,
        opacity: 0.52,
        roughness: 0.45,
        metalness: 0.04,
        sheen: 0.78,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const blouseGroup = buildCompleteBlouseGroup(
        cfg,
        fabricMat,
        liningMat,
        trimMat,
        borderBandMat,
        sheerMat,
        beadMat,
        fabricMeta.foldAmplitude,
        isTranslucent
      );

      s.blouseAnchor.clear();
      s.blouseAnchor.add(blouseGroup);

      s.disposeCurrentBlouse = () => {
        disposeObjectTree(blouseGroup);
        texSet.dispose();
        borderTex.dispose();
        sheerAlpha.dispose();
        fabricMat.dispose();
        liningMat.dispose();
        trimMat.dispose();
        borderBandMat.dispose();
        beadMat.dispose();
        sheerMat.dispose();
      };

      s.requestRender();
    };

    // Rebuild 3D blouse smoothly whenever customization changes
    useEffect(() => {
      rebuildBlouse(config);
    }, [config]);

    if (!webglSupported || contextLost) {
      const fabricMeta = FABRIC_CATALOG.find((f) => f.id === config.fabric);
      const displayFabric =
        language === 'te'
          ? (FABRICS_TE[config.fabric]?.name ?? fabricMeta?.name ?? '')
          : (fabricMeta?.name ?? '');
      const displayColor =
        language === 'te'
          ? (COLORS_TE[config.colorName] ?? config.colorName)
          : config.colorName;
      return (
        <div
          className={`w-full ${
            compact ? 'h-[360px]' : 'h-[440px] sm:h-[540px]'
          } flex flex-col items-center justify-center p-6 text-center bg-[#FCEEF3] border border-[#E8C6D3] rounded-xl`}
        >
          <div
            className="w-24 h-24 rounded-full mb-4 border-2 border-[#D8B477]"
            style={{ backgroundColor: config.colorHex }}
            aria-hidden="true"
          />
          <p className="font-display text-2xl font-semibold text-[#C94F7C]">
            {t.scene3d.unavailableTitle}
          </p>
          <p className="text-xs text-[#7D5366] mt-2 max-w-xs leading-relaxed">
            {t.scene3d.unavailableDesc(displayFabric, displayColor)}
          </p>
        </div>
      );
    }

    return (
      <div className="relative w-full h-full flex flex-col bg-[#FCEEF3] border border-[#E8C6D3] rounded-xl overflow-hidden">
        {/* Isolated WebGL canvas mount */}
        <div
          ref={mountRef}
          className={`relative w-full ${
            compact
              ? 'h-[360px] sm:h-[420px]'
              : 'h-[420px] sm:h-[500px] lg:h-[560px]'
          } cursor-grab active:cursor-grabbing touch-none`}
        />

        {/* Subtle non-blurred solid bottom control strip (never occludes blouse center) */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 bg-[#FFF5F8] border-t border-[#E8C6D3]">
          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                { id: 'front', label: t.scene3d.front },
                { id: 'back', label: t.scene3d.back },
                { id: 'left', label: t.scene3d.left },
                { id: 'right', label: t.scene3d.right },
              ] as { id: CameraPreset; label: string }[]
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => applyCameraPreset(btn.id)}
                className="px-2.5 py-1.5 text-xs font-medium text-[#633A4C] hover:bg-[#B53F6A] hover:text-white rounded-xl transition-colors whitespace-nowrap"
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => applyZoom(0.84)}
              aria-label={t.scene3d.zoomIn}
              title={t.scene3d.zoomIn}
              className="inline-flex items-center justify-center w-8 h-8 text-[#633A4C] hover:bg-[#FCE8EF] hover:text-[#C94F7C] rounded-xl transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => applyZoom(1.18)}
              aria-label={t.scene3d.zoomOut}
              title={t.scene3d.zoomOut}
              className="inline-flex items-center justify-center w-8 h-8 text-[#633A4C] hover:bg-[#FCE8EF] hover:text-[#C94F7C] rounded-xl transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onToggleAutoRotate}
              aria-pressed={autoRotate}
              aria-label={autoRotate ? t.scene3d.stopRotate : t.scene3d.autoRotate}
              title={autoRotate ? t.scene3d.stopRotate : t.scene3d.autoRotate}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-xl transition-colors whitespace-nowrap ${
                autoRotate
                  ? 'bg-[#B53F6A] text-white'
                  : 'text-[#633A4C] hover:bg-[#FCE8EF] hover:text-[#C94F7C]'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              360°
            </button>
            <button
              type="button"
              onClick={() => applyCameraPreset('reset')}
              aria-label={t.scene3d.resetCamera}
              title={t.scene3d.resetViewTitle}
              className="inline-flex items-center justify-center w-8 h-8 text-[#633A4C] hover:bg-[#FCE8EF] hover:text-[#C94F7C] rounded-xl transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }
);
