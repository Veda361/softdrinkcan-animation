import * as THREE from 'three';
import type { FlavourMaterials } from '@/config/flavours/schema';

/**
 * Patches Blender-exported materials in-place using the active FlavourConfig
 * without duplicating geometry or unmounting the WebGL scene.
 */
export function applyFlavourMaterialOverrides(
  materials: Record<string, THREE.Material>,
  spec: FlavourMaterials
): void {
  const labelMat = materials['Mat_Can_Label'];
  if (labelMat && labelMat instanceof THREE.MeshStandardMaterial) {
    labelMat.metalness = spec.metalness;
    labelMat.roughness = spec.roughness;
    if (labelMat instanceof THREE.MeshPhysicalMaterial) {
      labelMat.clearcoat = spec.clearcoat;
    }
    // Preserve baked label texture if present; tint only if no albedo map is bound
    if (!labelMat.map) {
      labelMat.color.set(spec.baseColor);
    }
    labelMat.needsUpdate = true;
  }

  const clawMat = materials['Mat_Can_Claw'];
  if (clawMat && clawMat instanceof THREE.MeshStandardMaterial) {
    clawMat.color.set(spec.clawAccentColor);
    clawMat.emissive.set(spec.clawAccentColor);
    clawMat.emissiveIntensity = spec.clawEmissiveIntensity;
    clawMat.needsUpdate = true;
  }

  const condensationMat = materials['Mat_Condensation'];
  if (condensationMat && condensationMat instanceof THREE.MeshStandardMaterial) {
    condensationMat.transparent = true;
    condensationMat.opacity = spec.condensationIntensity;
    condensationMat.roughness = 0.08;
    condensationMat.metalness = 0.05;
    condensationMat.needsUpdate = true;
  }
}
