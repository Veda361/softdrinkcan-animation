# Phase 2.4 GLB Compatibility Report

- **glTF Format**: Binary glTF 2.0 (`.glb`), `+Y Up`, metric scale.
- **Compression**: Uncompressed geometry (zero Draco/KTX2 decoder dependency for `useGLTF` / `GLTFLoader`).
- **Materials**: `Mat_Can_Label`, `Mat_Can_Metal`, `Mat_Can_Claw`, `Mat_Condensation` all preserved.
- **Blender Re-Import**: PASS (all 6 nodes, pivots, UVs, and materials intact).
