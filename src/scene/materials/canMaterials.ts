import * as THREE from 'three';
import type { FlavourAssets, FlavourConfig, FlavourMaterials } from '@/config/flavours/schema';

const textureLoader = new THREE.TextureLoader();
const texturePromiseCache = new Map<string, Promise<THREE.Texture>>();
const resolvedTextures = new Set<THREE.Texture>();

function loadGltfTexture(
  url: string,
  colorSpace: THREE.ColorSpace,
  options?: { repeat?: [number, number]; anisotropy?: number }
): Promise<THREE.Texture> {
  const repeatKey = options?.repeat ? options.repeat.join(',') : '1,1';
  const key = `${url}|${colorSpace}|${repeatKey}`;
  const existing = texturePromiseCache.get(key);
  if (existing) return existing;

  const promise = new Promise<THREE.Texture>((resolve, reject) => {
    textureLoader.load(
      url,
      (tex) => {
        // glTF 2.0 UVs use top-left origin (flipY = false)
        tex.flipY = false;
        tex.colorSpace = colorSpace;
        if (options?.anisotropy) {
          tex.anisotropy = options.anisotropy;
        }
        if (options?.repeat) {
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.repeat.set(options.repeat[0], options.repeat[1]);
        }
        tex.needsUpdate = true;
        resolvedTextures.add(tex);
        resolve(tex);
      },
      undefined,
      (err) => {
        texturePromiseCache.delete(key);
        reject(err);
      }
    );
  });

  texturePromiseCache.set(key, promise);
  return promise;
}

/**
 * Warms external WebP textures for adjacent flavours during browser idle time.
 */
export function preloadFlavourTextures(assets?: FlavourAssets): void {
  if (!assets?.textures) return;
  const { albedo, metallicRoughness, normal, clawAlbedo } = assets.textures;
  if (albedo) void loadGltfTexture(albedo, THREE.SRGBColorSpace, { anisotropy: 4 });
  if (metallicRoughness) void loadGltfTexture(metallicRoughness, THREE.NoColorSpace);
  if (normal) void loadGltfTexture(normal, THREE.NoColorSpace, { anisotropy: 4 });
  if (clawAlbedo) void loadGltfTexture(clawAlbedo, THREE.SRGBColorSpace, { anisotropy: 4 });
}

export function preloadAllFlavourTextures(flavours: FlavourConfig[]): void {
  flavours.forEach((f) => preloadFlavourTextures(f.assets));
}

/**
 * Disposes all cached GPU textures when the WebGL stage unmounts.
 */
export function disposeCachedTextures(): void {
  resolvedTextures.forEach((tex) => tex.dispose());
  resolvedTextures.clear();
  texturePromiseCache.clear();
}

/**
 * Patches shared master GLB materials in-place using external WebP textures
 * and FlavourConfig parameters without reloading geometry.
 */
export async function applyFlavourMaterialOverrides(
  materials: Record<string, THREE.Material>,
  spec: FlavourMaterials,
  assets?: FlavourAssets,
  isCancelled?: () => boolean
): Promise<void> {
  const cancelled = () => Boolean(isCancelled?.());

  // 1. Apply shared static textures once per material instance
  const metalMat = materials['Mat_Can_Metal'];
  if (
    metalMat &&
    metalMat instanceof THREE.MeshStandardMaterial &&
    !metalMat.userData.sharedInitialized
  ) {
    const [alb, rgh, nrm] = await Promise.all([
      loadGltfTexture('/textures/shared/metal_brushed_albedo.webp', THREE.SRGBColorSpace, { repeat: [4, 4] }),
      loadGltfTexture('/textures/shared/metal_brushed_roughness.webp', THREE.NoColorSpace, { repeat: [4, 4] }),
      loadGltfTexture('/textures/shared/metal_brushed_normal.webp', THREE.NoColorSpace, { repeat: [4, 4] }),
    ]);
    if (cancelled()) return;
    metalMat.color.set('#ffffff');
    metalMat.metalness = 0.9;
    metalMat.roughness = 1.0;
    metalMat.envMapIntensity = 1.15;
    metalMat.map = alb;
    metalMat.roughnessMap = rgh;
    metalMat.normalMap = nrm;
    metalMat.normalScale.set(0.3, 0.3);
    metalMat.userData.sharedInitialized = true;
    metalMat.needsUpdate = true;
  }

  const condensationMat = materials['Mat_Condensation'];
  if (
    condensationMat &&
    condensationMat instanceof THREE.MeshStandardMaterial &&
    !condensationMat.userData.sharedInitialized
  ) {
    const [cAlb, cRgh, cNrm] = await Promise.all([
      loadGltfTexture('/textures/shared/condensation_albedo_v2.webp', THREE.SRGBColorSpace, { repeat: [2, 1.5] }),
      loadGltfTexture('/textures/shared/condensation_roughness_v2.webp', THREE.NoColorSpace, { repeat: [2, 1.5] }),
      loadGltfTexture('/textures/shared/condensation_normal_v2.webp', THREE.NoColorSpace, { repeat: [2, 1.5] }),
    ]);
    if (cancelled()) return;
    condensationMat.color.set('#ffffff');
    condensationMat.transparent = true;
    condensationMat.opacity = 1.0;
    condensationMat.depthWrite = false;
    condensationMat.metalness = 0.0;
    condensationMat.roughness = 1.0;
    condensationMat.map = cAlb;
    condensationMat.roughnessMap = cRgh;
    condensationMat.normalMap = cNrm;
    condensationMat.normalScale.set(0.85, 0.85);
    condensationMat.userData.sharedInitialized = true;
    condensationMat.needsUpdate = true;
  }

  // 2. Patch flavour-specific label textures
  const labelMat = materials['Mat_Can_Label'];
  if (labelMat && labelMat instanceof THREE.MeshStandardMaterial) {
    const [alb, mr, nrm] = await Promise.all([
      assets?.textures?.albedo
        ? loadGltfTexture(assets.textures.albedo, THREE.SRGBColorSpace, { anisotropy: 4 })
        : Promise.resolve(null),
      assets?.textures?.metallicRoughness
        ? loadGltfTexture(assets.textures.metallicRoughness, THREE.NoColorSpace)
        : Promise.resolve(null),
      assets?.textures?.normal
        ? loadGltfTexture(assets.textures.normal, THREE.NoColorSpace, { anisotropy: 4 })
        : Promise.resolve(null),
    ]);
    if (cancelled()) return;

    labelMat.color.set('#ffffff');
    labelMat.envMapIntensity = 0.95;
    labelMat.map = alb;
    if (mr) {
      labelMat.metalness = 1.0;
      labelMat.roughness = 1.0;
      labelMat.metalnessMap = mr;
      labelMat.roughnessMap = mr;
    } else {
      labelMat.metalness = spec.metalness;
      labelMat.roughness = spec.roughness;
    }
    labelMat.normalMap = nrm;
    labelMat.normalScale.set(0.3, 0.3);
    labelMat.needsUpdate = true;
  }

  // 3. Patch flavour-specific claw emblem material
  const clawMat = materials['Mat_Can_Claw'];
  if (clawMat && clawMat instanceof THREE.MeshStandardMaterial) {
    const [clawRgh, clawNrm, clawAlb] = await Promise.all([
      loadGltfTexture('/textures/shared/claw_roughness.webp', THREE.NoColorSpace),
      loadGltfTexture('/textures/shared/claw_normal.webp', THREE.NoColorSpace),
      assets?.textures?.clawAlbedo
        ? loadGltfTexture(assets.textures.clawAlbedo, THREE.SRGBColorSpace, { anisotropy: 4 })
        : Promise.resolve(null),
    ]);
    if (cancelled()) return;

    clawMat.metalness = Math.min(spec.metalness, 0.55);
    clawMat.roughness = 1.0;
    clawMat.envMapIntensity = 1.05;
    clawMat.emissive.set(spec.clawAccentColor);
    clawMat.emissiveIntensity = spec.clawEmissiveIntensity;
    clawMat.roughnessMap = clawRgh;
    clawMat.normalMap = clawNrm;
    clawMat.normalScale.set(0.3, 0.3);
    if (clawAlb) {
      clawMat.color.set('#ffffff');
      clawMat.map = clawAlb;
    } else {
      clawMat.color.set(spec.clawAccentColor);
      clawMat.map = null;
    }
    clawMat.needsUpdate = true;
  }
}
