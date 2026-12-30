export interface HotspotSpec {
  id: string;
  label: string;
  componentName: string;
  /** Local position in Can_Root space (metres, Y-up in Three.js glTF) */
  position: [number, number, number];
  /** Camera inspection position in world space (safe distance >= 0.145m) */
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  /** Optional target Y rotation for Can_Root to face the camera cleanly */
  targetRotationY: number;
  summary: string;
  specDetail: string;
}

export const PRODUCT_HOTSPOTS: HotspotSpec[] = [
  {
    id: 'claw-emblem',
    label: 'Claw Emblem',
    componentName: 'Can_ClawEmblem',
    position: [0, 0.014, 0.0345],
    cameraPosition: [0.025, 0.022, 0.165],
    cameraTarget: [0, 0.012, 0],
    targetRotationY: 0,
    summary:
      'Contoured three-claw metallic relief with chamfered bevel edges and dark anodized border definition.',
    specDetail: '0.62 mm radial relief • SDF edge map',
  },
  {
    id: 'aluminium-body',
    label: 'Aluminium Body',
    componentName: 'Can_Body',
    position: [0.033, 0.056, 0.012],
    cameraPosition: [0.095, 0.052, 0.175],
    cameraTarget: [0.008, 0.038, 0],
    targetRotationY: -0.35,
    summary:
      '500 ml drawn-and-ironed aluminium silhouette featuring a curved shoulder, narrow neck, and spot-varnish label finish.',
    specDetail: '66 mm diameter • 2048×2048 WebP PBR',
  },
  {
    id: 'condensation',
    label: 'Condensation',
    componentName: 'Can_Condensation',
    position: [-0.033, -0.01, 0.012],
    cameraPosition: [-0.095, 0.0, 0.175],
    cameraTarget: [-0.008, -0.01, 0],
    targetRotationY: 0.35,
    summary:
      'Multi-scale normal-mapped water droplets concentrated along the outer flanks to preserve front typography legibility.',
    specDetail: 'IOR 1.333 • Non-overlapping outer shell',
  },
  {
    id: 'pull-tab',
    label: 'Pull Tab',
    componentName: 'Can_PullTab',
    position: [0, 0.082, 0.002],
    cameraPosition: [0.045, 0.135, 0.145],
    cameraTarget: [0, 0.078, 0],
    targetRotationY: -0.15,
    summary:
      'Hinged aluminium stay-on tab with finger-loop cutout and central rivet dome, rigged for interactive lift.',
    specDetail: 'Click tab or press Pull Tab to actuate',
  },
  {
    id: 'can-top',
    label: 'Can Top',
    componentName: 'Can_TopRim',
    position: [0.024, 0.084, 0.016],
    cameraPosition: [0.068, 0.128, 0.155],
    cameraTarget: [0, 0.078, 0],
    targetRotationY: -0.25,
    summary:
      'Double-seamed rolled top rim and recessed countersink engineered for crisp brushed-metal rim highlights.',
    specDetail: 'Brushed aluminium • 512×512 anisotropic maps',
  },
  {
    id: 'can-base',
    label: 'Can Base',
    componentName: 'Can_Body',
    position: [0.022, -0.078, 0.022],
    cameraPosition: [0.078, -0.092, 0.168],
    cameraTarget: [0, -0.062, 0],
    targetRotationY: -0.3,
    summary:
      'Pressurized concave bottom dome and rolled chime profile grounded on a studio contact-shadow floor.',
    specDetail: '168 mm total height • Z ∈ [-84, +84] mm',
  },
];

export function getHotspotById(id: string | null): HotspotSpec | null {
  if (!id) return null;
  return PRODUCT_HOTSPOTS.find((h) => h.id === id) ?? null;
}

