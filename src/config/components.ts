export interface ComponentInspectionSpec {
  meshName:
    | 'Can_PullTab'
    | 'Can_TopRim'
    | 'Can_ClawEmblem'
    | 'Can_Body'
    | 'Can_Condensation';
  code: string;
  title: string;
  description: string;
  /** Safe camera offset in world space relative to the component's world center */
  focusOffset: [number, number, number];
}

export const INSPECTABLE_COMPONENTS: Record<string, ComponentInspectionSpec> = {
  Can_PullTab: {
    meshName: 'Can_PullTab',
    code: '01 / MECHANISM',
    title: 'Pull Tab',
    description:
      'Hinged aluminium stay-on tab with finger-loop cutout and central rivet dome, rigged around its local pivot.',
    focusOffset: [0.045, 0.06, 0.145],
  },
  Can_TopRim: {
    meshName: 'Can_TopRim',
    code: '02 / CROWN',
    title: 'Top Rim',
    description:
      'Double-seamed rolled aluminium top rim and recessed countersink with brushed metallic surface finish.',
    focusOffset: [0.068, 0.055, 0.152],
  },
  Can_ClawEmblem: {
    meshName: 'Can_ClawEmblem',
    code: '03 / EMBLEM',
    title: 'Claw Emblem',
    description:
      'Three-claw metallic relief with chamfered bevels and dark edge definition hugging the front cylinder.',
    focusOffset: [0.024, 0.014, 0.155],
  },
  Can_Body: {
    meshName: 'Can_Body',
    code: '04 / CHASSIS',
    title: 'Aluminium Body',
    description:
      '500 ml contoured aluminium body with curved shoulder, narrow neck, concave base, and 2048×2048 spot-varnish label.',
    focusOffset: [0.095, 0.032, 0.195],
  },
  Can_Condensation: {
    meshName: 'Can_Condensation',
    code: '05 / SURFACE',
    title: 'Condensation',
    description:
      'Multi-scale normal-mapped water droplets concentrated along the flanks to preserve front branding legibility.',
    focusOffset: [-0.092, 0.015, 0.165],
  },
};

export function getComponentSpec(
  meshName: string | null
): ComponentInspectionSpec | null {
  if (!meshName) return null;
  return INSPECTABLE_COMPONENTS[meshName] ?? null;
}

