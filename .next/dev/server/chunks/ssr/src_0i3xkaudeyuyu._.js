(()=>{"use strict";module.exports=["[project]/src/config/components.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "INSPECTABLE_COMPONENTS",
    ()=>INSPECTABLE_COMPONENTS,
    "getComponentSpec",
    ()=>getComponentSpec
]);
const INSPECTABLE_COMPONENTS = {
    Can_PullTab: {
        meshName: 'Can_PullTab',
        code: '01 / MECHANISM',
        title: 'Pull Tab',
        description: 'Hinged aluminium stay-on tab with finger-loop cutout and central rivet dome, rigged around its local pivot.',
        focusOffset: [
            0.045,
            0.06,
            0.145
        ]
    },
    Can_TopRim: {
        meshName: 'Can_TopRim',
        code: '02 / CROWN',
        title: 'Top Rim',
        description: 'Double-seamed rolled aluminium top rim and recessed countersink with brushed metallic surface finish.',
        focusOffset: [
            0.068,
            0.055,
            0.152
        ]
    },
    Can_ClawEmblem: {
        meshName: 'Can_ClawEmblem',
        code: '03 / EMBLEM',
        title: 'Claw Emblem',
        description: 'Three-claw metallic relief with chamfered bevels and dark edge definition hugging the front cylinder.',
        focusOffset: [
            0.024,
            0.014,
            0.155
        ]
    },
    Can_Body: {
        meshName: 'Can_Body',
        code: '04 / CHASSIS',
        title: 'Aluminium Body',
        description: '500 ml contoured aluminium body with curved shoulder, narrow neck, concave base, and 2048×2048 spot-varnish label.',
        focusOffset: [
            0.095,
            0.032,
            0.195
        ]
    },
    Can_Condensation: {
        meshName: 'Can_Condensation',
        code: '05 / SURFACE',
        title: 'Condensation',
        description: 'Multi-scale normal-mapped water droplets concentrated along the flanks to preserve front branding legibility.',
        focusOffset: [
            -0.092,
            0.015,
            0.165
        ]
    }
};
function getComponentSpec(meshName) {
    if (!meshName) return null;
    return INSPECTABLE_COMPONENTS[meshName] ?? null;
}
}),"[project]/src/config/flavours/index.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_FLAVOUR_ID",
    ()=>DEFAULT_FLAVOUR_ID,
    "FLAVOURS",
    ()=>FLAVOURS,
    "getAdjacentFlavours",
    ()=>getAdjacentFlavours,
    "getFlavourById",
    ()=>getFlavourById
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$peachy$2d$keen$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/ultra-peachy-keen.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$fantasy$2d$ruby$2d$red$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/ultra-fantasy-ruby-red.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$original$2d$green$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/original-green.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$zero$2d$ultra$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/zero-ultra.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$blue$2d$edition$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/blue-edition.ts [app-ssr] (ecmascript)");
;
;
;
;
;
const FLAVOURS = [
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$peachy$2d$keen$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ultraPeachyKeen"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$fantasy$2d$ruby$2d$red$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ultraFantasyRubyRed"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$original$2d$green$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["originalGreen"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$zero$2d$ultra$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["zeroUltra"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$blue$2d$edition$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["blueEdition"]
];
const DEFAULT_FLAVOUR_ID = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$peachy$2d$keen$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ultraPeachyKeen"].id;
const flavourMap = new Map(FLAVOURS.map((flavour)=>[
        flavour.id,
        flavour
    ]));
function getFlavourById(id) {
    return flavourMap.get(id) ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$peachy$2d$keen$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ultraPeachyKeen"];
}
function getAdjacentFlavours(id) {
    const index = FLAVOURS.findIndex((f)=>f.id === id);
    if (index === -1) return [];
    const prev = FLAVOURS[(index - 1 + FLAVOURS.length) % FLAVOURS.length];
    const next = FLAVOURS[(index + 1) % FLAVOURS.length];
    return [
        prev,
        next
    ];
}
}),"[project]/src/config/flavours/variants/blue-edition.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "blueEdition",
    ()=>blueEdition
]);
const blueEdition = {
    id: 'blue-edition',
    name: 'Blue Edition',
    tagline: 'Blue raspberry & mandarin bioluminescent fusion.',
    edition: 'Azure Concept',
    assets: {
        canGlb: '/models/monster-master-can.glb',
        textures: {
            albedo: '/textures/flavours/blue_edition/label_albedo.webp',
            metallicRoughness: '/textures/flavours/blue_edition/label_metallic_roughness.webp',
            normal: '/textures/flavours/blue_edition/label_normal.webp',
            clawAlbedo: '/textures/flavours/blue_edition/claw_albedo.webp'
        }
    },
    materials: {
        canFinish: 'brushed-metal',
        baseColor: '#071834',
        metalness: 0.48,
        roughness: 0.32,
        clearcoat: 0.45,
        clawAccentColor: '#14c7eb',
        clawEmissiveIntensity: 0.0,
        condensationIntensity: 0.22
    },
    environment: {
        hdriIntensity: 1.0,
        backgroundColor: '#030712',
        fogColor: '#030712',
        fogDensity: 0.065,
        lights: {
            key: {
                color: '#e0f2fe',
                intensity: 2.2,
                position: [
                    2.4,
                    3.0,
                    2.8
                ]
            },
            rimLeft: {
                color: '#06b6d4',
                intensity: 3.0,
                position: [
                    -3.0,
                    1.5,
                    -2.0
                ]
            },
            rimRight: {
                color: '#8b5cf6',
                intensity: 2.4,
                position: [
                    3.0,
                    1.2,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#67e8f9',
                intensity: 0.3
            }
        },
        backdropAccentColor: '#06b6d4'
    },
    motion: {
        idleFloatY: 0.05,
        idleRotationSpeed: 0.2,
        enterDuration: 0.95,
        enterEase: 'power3.out',
        heroRotationOffset: [
            0.06,
            -0.22,
            0.02
        ]
    },
    ui: {
        primaryColor: '#22d3ee',
        secondaryColor: '#a855f7',
        textColor: '#ecfeff',
        badgeText: 'AZURE CONCEPT',
        nutritionHighlights: [
            {
                label: 'Volume',
                value: '500 ml'
            },
            {
                label: 'Finish',
                value: 'Metallic'
            },
            {
                label: 'Series',
                value: 'Blue'
            }
        ]
    }
};
}),"[project]/src/config/flavours/variants/original-green.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "originalGreen",
    ()=>originalGreen
]);
const originalGreen = {
    id: 'original-green',
    name: 'Original Green',
    tagline: 'High-voltage citrus on satin-black aluminium.',
    edition: 'Classic Concept',
    assets: {
        canGlb: '/models/monster-master-can.glb',
        textures: {
            albedo: '/textures/flavours/original_green/label_albedo.webp',
            metallicRoughness: '/textures/flavours/original_green/label_metallic_roughness.webp',
            normal: '/textures/flavours/original_green/label_normal.webp',
            clawAlbedo: '/textures/flavours/original_green/claw_albedo.webp'
        }
    },
    materials: {
        canFinish: 'brushed-metal',
        baseColor: '#090c0a',
        metalness: 0.45,
        roughness: 0.32,
        clearcoat: 0.35,
        clawAccentColor: '#0eb813',
        clawEmissiveIntensity: 0.0,
        condensationIntensity: 0.22
    },
    environment: {
        hdriIntensity: 1.0,
        backgroundColor: '#050806',
        fogColor: '#050806',
        fogDensity: 0.055,
        lights: {
            key: {
                color: '#f0fdf4',
                intensity: 2.3,
                position: [
                    2.4,
                    3.0,
                    3.0
                ]
            },
            rimLeft: {
                color: '#22c55e',
                intensity: 3.0,
                position: [
                    -3.0,
                    1.5,
                    -2.0
                ]
            },
            rimRight: {
                color: '#86efac',
                intensity: 1.9,
                position: [
                    3.0,
                    1.0,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#bbf7d0',
                intensity: 0.3
            }
        },
        backdropAccentColor: '#22c55e'
    },
    motion: {
        idleFloatY: 0.045,
        idleRotationSpeed: 0.22,
        enterDuration: 0.9,
        enterEase: 'power3.out',
        heroRotationOffset: [
            0.05,
            -0.22,
            0.02
        ]
    },
    ui: {
        primaryColor: '#22c55e',
        secondaryColor: '#4ade80',
        textColor: '#f0fdf4',
        badgeText: 'CLASSIC CONCEPT',
        nutritionHighlights: [
            {
                label: 'Volume',
                value: '500 ml'
            },
            {
                label: 'Finish',
                value: 'Satin'
            },
            {
                label: 'Series',
                value: 'Green'
            }
        ]
    }
};
}),"[project]/src/config/flavours/variants/ultra-fantasy-ruby-red.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ultraFantasyRubyRed",
    ()=>ultraFantasyRubyRed
]);
const ultraFantasyRubyRed = {
    id: 'ultra-fantasy-ruby-red',
    name: 'Ultra Fantasy Ruby Red',
    tagline: 'Ruby grapefruit & electric citrus in a satin finish.',
    edition: 'Concept Edition',
    assets: {
        canGlb: '/models/monster-master-can.glb',
        textures: {
            albedo: '/textures/flavours/ultra_fantasy_ruby_red/label_albedo.webp',
            metallicRoughness: '/textures/flavours/ultra_fantasy_ruby_red/label_metallic_roughness.webp',
            normal: '/textures/flavours/ultra_fantasy_ruby_red/label_normal.webp',
            clawAlbedo: '/textures/flavours/ultra_fantasy_ruby_red/claw_albedo.webp'
        }
    },
    materials: {
        canFinish: 'satin-gloss',
        baseColor: '#ce2266',
        metalness: 0.48,
        roughness: 0.34,
        clearcoat: 0.45,
        clawAccentColor: '#f5d6e6',
        clawEmissiveIntensity: 0.0,
        condensationIntensity: 0.25
    },
    environment: {
        hdriIntensity: 1.0,
        backgroundColor: '#14060d',
        fogColor: '#14060d',
        fogDensity: 0.055,
        lights: {
            key: {
                color: '#fce7f3',
                intensity: 2.2,
                position: [
                    2.2,
                    3.0,
                    3.2
                ]
            },
            rimLeft: {
                color: '#f43f5e',
                intensity: 2.8,
                position: [
                    -3.0,
                    1.6,
                    -2.0
                ]
            },
            rimRight: {
                color: '#38bdf8',
                intensity: 1.8,
                position: [
                    3.0,
                    1.0,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#fbcfe8',
                intensity: 0.35
            }
        },
        backdropAccentColor: '#ec4899'
    },
    motion: {
        idleFloatY: 0.045,
        idleRotationSpeed: 0.22,
        enterDuration: 0.9,
        enterEase: 'power4.out',
        heroRotationOffset: [
            0.04,
            -0.25,
            0.03
        ]
    },
    ui: {
        primaryColor: '#ec4899',
        secondaryColor: '#f43f5e',
        textColor: '#fdf2f8',
        badgeText: 'CONCEPT EDITION',
        nutritionHighlights: [
            {
                label: 'Volume',
                value: '500 ml'
            },
            {
                label: 'Finish',
                value: 'Satin'
            },
            {
                label: 'Series',
                value: 'Ruby'
            }
        ]
    }
};
}),"[project]/src/config/flavours/variants/ultra-peachy-keen.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ultraPeachyKeen",
    ()=>ultraPeachyKeen
]);
const ultraPeachyKeen = {
    id: 'ultra-peachy-keen',
    name: 'Ultra Peachy Keen',
    tagline: 'Sun-ripened peach energy with crisp finish.',
    edition: 'Concept Edition',
    assets: {
        canGlb: '/models/monster-master-can.glb',
        textures: {
            albedo: '/textures/flavours/ultra_peachy_keen/label_albedo.webp',
            metallicRoughness: '/textures/flavours/ultra_peachy_keen/label_metallic_roughness.webp',
            normal: '/textures/flavours/ultra_peachy_keen/label_normal.webp',
            clawAlbedo: '/textures/flavours/ultra_peachy_keen/claw_albedo.webp'
        }
    },
    materials: {
        canFinish: 'matte-textured',
        baseColor: '#e47e4c',
        metalness: 0.45,
        roughness: 0.45,
        clearcoat: 0.2,
        clawAccentColor: '#f5c78e',
        clawEmissiveIntensity: 0.0,
        condensationIntensity: 0.25
    },
    environment: {
        hdriIntensity: 1.0,
        backgroundColor: '#120906',
        fogColor: '#120906',
        fogDensity: 0.055,
        lights: {
            key: {
                color: '#ffedd5',
                intensity: 2.2,
                position: [
                    2.6,
                    2.8,
                    3.0
                ]
            },
            rimLeft: {
                color: '#fb923c',
                intensity: 2.8,
                position: [
                    -3.0,
                    1.4,
                    -2.0
                ]
            },
            rimRight: {
                color: '#fda4af',
                intensity: 1.8,
                position: [
                    2.8,
                    1.2,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#fed7aa',
                intensity: 0.35
            }
        },
        backdropAccentColor: '#f97316'
    },
    motion: {
        idleFloatY: 0.05,
        idleRotationSpeed: 0.22,
        enterDuration: 0.9,
        enterEase: 'power3.out',
        heroRotationOffset: [
            0.06,
            -0.2,
            -0.04
        ]
    },
    ui: {
        primaryColor: '#fb923c',
        secondaryColor: '#fdba74',
        textColor: '#fff7ed',
        badgeText: 'CONCEPT EDITION',
        nutritionHighlights: [
            {
                label: 'Volume',
                value: '500 ml'
            },
            {
                label: 'Finish',
                value: 'Matte'
            },
            {
                label: 'Series',
                value: 'Peach'
            }
        ]
    }
};
}),"[project]/src/config/flavours/variants/zero-ultra.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "zeroUltra",
    ()=>zeroUltra
]);
const zeroUltra = {
    id: 'ultra-white',
    name: 'Ultra White',
    tagline: 'Crisp citrus in a brushed silver-white finish.',
    edition: 'Concept Edition',
    assets: {
        canGlb: '/models/monster-master-can.glb',
        textures: {
            albedo: '/textures/flavours/ultra_white/label_albedo.webp',
            metallicRoughness: '/textures/flavours/ultra_white/label_metallic_roughness.webp',
            normal: '/textures/flavours/ultra_white/label_normal.webp',
            clawAlbedo: '/textures/flavours/ultra_white/claw_albedo.webp'
        }
    },
    materials: {
        canFinish: 'condensation-heavy',
        baseColor: '#ced6e0',
        metalness: 0.52,
        roughness: 0.38,
        clearcoat: 0.35,
        clawAccentColor: '#a3aebc',
        clawEmissiveIntensity: 0.0,
        condensationIntensity: 0.25
    },
    environment: {
        hdriIntensity: 1.0,
        backgroundColor: '#07090d',
        fogColor: '#07090d',
        fogDensity: 0.06,
        lights: {
            key: {
                color: '#f8fafc',
                intensity: 2.1,
                position: [
                    2.4,
                    3.2,
                    3.0
                ]
            },
            rimLeft: {
                color: '#7dd3fc',
                intensity: 2.6,
                position: [
                    -3.0,
                    1.5,
                    -2.0
                ]
            },
            rimRight: {
                color: '#e2e8f0',
                intensity: 1.9,
                position: [
                    3.0,
                    1.0,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#cbd5e1',
                intensity: 0.32
            }
        },
        backdropAccentColor: '#38bdf8'
    },
    motion: {
        idleFloatY: 0.04,
        idleRotationSpeed: 0.22,
        enterDuration: 0.9,
        enterEase: 'power3.out',
        heroRotationOffset: [
            0.05,
            -0.22,
            0.03
        ]
    },
    ui: {
        primaryColor: '#e2e8f0',
        secondaryColor: '#38bdf8',
        textColor: '#f8fafc',
        badgeText: 'CONCEPT EDITION',
        nutritionHighlights: [
            {
                label: 'Volume',
                value: '500 ml'
            },
            {
                label: 'Finish',
                value: 'Silver'
            },
            {
                label: 'Series',
                value: 'Ultra'
            }
        ]
    }
};
}),"[project]/src/config/hotspots.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PRODUCT_HOTSPOTS",
    ()=>PRODUCT_HOTSPOTS,
    "getHotspotById",
    ()=>getHotspotById
]);
const PRODUCT_HOTSPOTS = [
    {
        id: 'claw-emblem',
        label: 'Claw Emblem',
        componentName: 'Can_ClawEmblem',
        position: [
            0,
            0.014,
            0.0345
        ],
        cameraPosition: [
            0.025,
            0.022,
            0.165
        ],
        cameraTarget: [
            0,
            0.012,
            0
        ],
        targetRotationY: 0,
        summary: 'Contoured three-claw metallic relief with chamfered bevel edges and dark anodized border definition.',
        specDetail: '0.62 mm radial relief • SDF edge map'
    },
    {
        id: 'aluminium-body',
        label: 'Aluminium Body',
        componentName: 'Can_Body',
        position: [
            0.033,
            0.056,
            0.012
        ],
        cameraPosition: [
            0.095,
            0.052,
            0.175
        ],
        cameraTarget: [
            0.008,
            0.038,
            0
        ],
        targetRotationY: -0.35,
        summary: '500 ml drawn-and-ironed aluminium silhouette featuring a curved shoulder, narrow neck, and spot-varnish label finish.',
        specDetail: '66 mm diameter • 2048×2048 WebP PBR'
    },
    {
        id: 'condensation',
        label: 'Condensation',
        componentName: 'Can_Condensation',
        position: [
            -0.033,
            -0.01,
            0.012
        ],
        cameraPosition: [
            -0.095,
            0.0,
            0.175
        ],
        cameraTarget: [
            -0.008,
            -0.01,
            0
        ],
        targetRotationY: 0.35,
        summary: 'Multi-scale normal-mapped water droplets concentrated along the outer flanks to preserve front typography legibility.',
        specDetail: 'IOR 1.333 • Non-overlapping outer shell'
    },
    {
        id: 'pull-tab',
        label: 'Pull Tab',
        componentName: 'Can_PullTab',
        position: [
            0,
            0.082,
            0.002
        ],
        cameraPosition: [
            0.045,
            0.135,
            0.145
        ],
        cameraTarget: [
            0,
            0.078,
            0
        ],
        targetRotationY: -0.15,
        summary: 'Hinged aluminium stay-on tab with finger-loop cutout and central rivet dome, rigged for interactive lift.',
        specDetail: 'Click tab or press Pull Tab to actuate'
    },
    {
        id: 'can-top',
        label: 'Can Top',
        componentName: 'Can_TopRim',
        position: [
            0.024,
            0.084,
            0.016
        ],
        cameraPosition: [
            0.068,
            0.128,
            0.155
        ],
        cameraTarget: [
            0,
            0.078,
            0
        ],
        targetRotationY: -0.25,
        summary: 'Double-seamed rolled top rim and recessed countersink engineered for crisp brushed-metal rim highlights.',
        specDetail: 'Brushed aluminium • 512×512 anisotropic maps'
    },
    {
        id: 'can-base',
        label: 'Can Base',
        componentName: 'Can_Body',
        position: [
            0.022,
            -0.078,
            0.022
        ],
        cameraPosition: [
            0.078,
            -0.092,
            0.168
        ],
        cameraTarget: [
            0,
            -0.062,
            0
        ],
        targetRotationY: -0.3,
        summary: 'Pressurized concave bottom dome and rolled chime profile grounded on a studio contact-shadow floor.',
        specDetail: '168 mm total height • Z ∈ [-84, +84] mm'
    }
];
function getHotspotById(id) {
    if (!id) return null;
    return PRODUCT_HOTSPOTS.find((h)=>h.id === id) ?? null;
}
}),"[project]/src/state/experienceStore.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useExperienceStore",
    ()=>useExperienceStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-ssr] (ecmascript)");
;
;
const useExperienceStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        activeFlavourId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_FLAVOUR_ID"],
        pendingFlavourId: null,
        transitionPhase: 'idle',
        interactionMode: 'scroll',
        cameraPreset: 'three-quarter',
        activeHotspotId: null,
        selectedComponentName: null,
        qualityTier: 'high',
        reducedMotion: false,
        openingPlayed: false,
        pullTabSignal: 0,
        resetViewSignal: 0,
        retryLoadSignal: 0,
        assemblySignal: 0,
        isAssemblyActive: false,
        activeChapter: 0,
        loadingProgress: 0,
        assetStatus: 'loading',
        assetErrorMessage: null,
        renderStats: {
            calls: 0,
            triangles: 0,
            textures: 0
        },
        selectFlavour: (id)=>{
            const { activeFlavourId, transitionPhase } = get();
            if (id === activeFlavourId || transitionPhase === 'exiting') return;
            set({
                pendingFlavourId: id,
                transitionPhase: 'exiting',
                interactionMode: 'edition'
            });
        },
        nextFlavour: ()=>{
            const { activeFlavourId, selectFlavour } = get();
            const idx = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"].findIndex((f)=>f.id === activeFlavourId);
            const next = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"][(idx + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"].length];
            if (next) selectFlavour(next.id);
        },
        prevFlavour: ()=>{
            const { activeFlavourId, selectFlavour } = get();
            const idx = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"].findIndex((f)=>f.id === activeFlavourId);
            const prev = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"][(idx - 1 + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"].length];
            if (prev) selectFlavour(prev.id);
        },
        commitPendingFlavour: ()=>{
            const { pendingFlavourId } = get();
            if (!pendingFlavourId) return;
            set({
                activeFlavourId: pendingFlavourId,
                pendingFlavourId: null,
                transitionPhase: 'entering',
                assetStatus: 'loading',
                assetErrorMessage: null
            });
        },
        setTransitionPhase: (phase)=>set({
                transitionPhase: phase
            }),
        setInteractionMode: (interactionMode)=>set({
                interactionMode
            }),
        setCameraPreset: (cameraPreset)=>set({
                cameraPreset,
                activeHotspotId: null,
                selectedComponentName: null,
                interactionMode: 'manual'
            }),
        selectHotspot: (activeHotspotId)=>set({
                activeHotspotId,
                selectedComponentName: null,
                interactionMode: activeHotspotId ? 'manual' : 'scroll'
            }),
        selectComponent: (selectedComponentName)=>set({
                selectedComponentName,
                activeHotspotId: null,
                interactionMode: selectedComponentName ? 'manual' : 'scroll'
            }),
        exitInspection: ()=>set({
                selectedComponentName: null,
                activeHotspotId: null,
                interactionMode: 'scroll'
            }),
        setOpeningPlayed: (openingPlayed)=>set({
                openingPlayed
            }),
        triggerPullTab: ()=>set((s)=>({
                    pullTabSignal: s.pullTabSignal + 1
                })),
        triggerResetView: ()=>set((s)=>({
                    cameraPreset: 'three-quarter',
                    activeHotspotId: null,
                    resetViewSignal: s.resetViewSignal + 1
                })),
        triggerRetryLoad: ()=>set((s)=>({
                    assetStatus: 'loading',
                    assetErrorMessage: null,
                    loadingProgress: 0,
                    retryLoadSignal: s.retryLoadSignal + 1
                })),
        triggerAssembly: ()=>set((s)=>({
                    activeHotspotId: null,
                    assemblySignal: s.assemblySignal + 1
                })),
        setIsAssemblyActive: (isAssemblyActive)=>set({
                isAssemblyActive
            }),
        setActiveChapter: (activeChapter)=>set({
                activeChapter
            }),
        setLoadingProgress: (loadingProgress)=>set({
                loadingProgress
            }),
        setQualityTier: (qualityTier)=>set({
                qualityTier
            }),
        setReducedMotion: (reducedMotion)=>set({
                reducedMotion
            }),
        setAssetStatus: (assetStatus, assetErrorMessage = null)=>set({
                assetStatus,
                assetErrorMessage
            }),
        setRenderStats: (renderStats)=>set({
                renderStats
            }),
        getActiveFlavour: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFlavourById"])(get().activeFlavourId)
    }));
}),"[project]/src/ui/BrandNav.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BrandNav",
    ()=>BrandNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const NAV_ITEMS = [
    {
        id: 'chapter-hero',
        label: 'Showcase',
        chapter: 0
    },
    {
        id: 'chapter-claw',
        label: 'Craft',
        chapter: 1
    },
    {
        id: 'chapter-flavours',
        label: 'Flavours',
        chapter: 4
    },
    {
        id: 'exploded-showcase-track',
        label: 'Exploded',
        chapter: 5
    }
];
function BrandNav() {
    const [mobileOpen, setMobileOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const activeChapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.activeChapter);
    const scrollToSection = (id)=>{
        setMobileOpen(false);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "brand-nav",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "brand-nav-inner",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "#chapter-hero",
                        className: "brand-logo",
                        onClick: (e)=>{
                            e.preventDefault();
                            scrollToSection('chapter-hero');
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-claw-bar",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 36,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-wordmark",
                                children: "MONSTER"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-submark",
                                children: "3D EXPERIENCE"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 38,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/BrandNav.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "brand-links",
                        "aria-label": "Primary navigation",
                        children: NAV_ITEMS.map((item)=>{
                            const isActive = activeChapter === item.chapter || item.chapter === 1 && (activeChapter === 2 || activeChapter === 3);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `#${item.id}`,
                                className: `brand-link ${isActive ? 'is-active' : ''}`,
                                onClick: (e)=>{
                                    e.preventDefault();
                                    scrollToSection(item.id);
                                },
                                children: item.label
                            }, item.id, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 47,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/ui/BrandNav.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "brand-mobile-toggle",
                        "aria-label": "Toggle navigation menu",
                        "aria-expanded": mobileOpen,
                        onClick: ()=>setMobileOpen((v)=>!v),
                        children: mobileOpen ? 'Close' : 'Menu'
                    }, void 0, false, {
                        fileName: "[project]/src/ui/BrandNav.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/BrandNav.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            mobileOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "brand-mobile-drawer",
                "aria-label": "Mobile navigation",
                children: NAV_ITEMS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: `#${item.id}`,
                        className: "brand-mobile-link",
                        onClick: (e)=>{
                            e.preventDefault();
                            scrollToSection(item.id);
                        },
                        children: item.label
                    }, item.id, false, {
                        fileName: "[project]/src/ui/BrandNav.tsx",
                        lineNumber: 76,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/ui/BrandNav.tsx",
                lineNumber: 74,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/BrandNav.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
}),"[project]/src/ui/ExperienceHUD.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceHUD",
    ()=>ExperienceHUD
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$components$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/components.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hotspots.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$MagneticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/MagneticButton.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
const CAMERA_PRESETS = [
    {
        id: 'front',
        label: 'Front'
    },
    {
        id: 'three-quarter',
        label: '3/4'
    },
    {
        id: 'side',
        label: 'Side'
    },
    {
        id: 'back',
        label: 'Back'
    },
    {
        id: 'macro',
        label: 'Macro'
    }
];
const CHAPTER_LABELS = [
    '01 Reveal',
    '02 Claw Detail',
    '03 Aluminium & Mist',
    '04 360° Showcase',
    '05 Flavour World',
    '06 Hero Finish'
];
function ExperienceHUD() {
    const activeFlavourId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.activeFlavourId);
    const transitionPhase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.transitionPhase);
    const interactionMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.interactionMode);
    const cameraPreset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.cameraPreset);
    const activeHotspotId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.activeHotspotId);
    const selectedComponentName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.selectedComponentName);
    const isAssemblyActive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.isAssemblyActive);
    const activeChapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.activeChapter);
    const assetStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.assetStatus);
    const selectFlavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.selectFlavour);
    const nextFlavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.nextFlavour);
    const prevFlavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.prevFlavour);
    const setInteractionMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.setInteractionMode);
    const setCameraPreset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.setCameraPreset);
    const exitInspection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.exitInspection);
    const triggerPullTab = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.triggerPullTab);
    const triggerAssembly = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.triggerAssembly);
    const triggerResetView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.triggerResetView);
    const setReducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.setReducedMotion);
    const flavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFlavourById"])(activeFlavourId);
    const activeHotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getHotspotById"])(activeHotspotId);
    const selectedSpec = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$components$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getComponentSpec"])(selectedComponentName);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(media.matches);
        const onChange = (e)=>setReducedMotion(e.matches);
        media.addEventListener('change', onChange);
        return ()=>media.removeEventListener('change', onChange);
    }, [
        setReducedMotion
    ]);
    const inspectionTitle = selectedSpec?.title ?? activeHotspot?.label;
    const inspectionCode = selectedSpec?.code ?? activeHotspot?.componentName;
    const inspectionDesc = selectedSpec?.description ?? activeHotspot?.summary;
    const isPullTabInspected = selectedComponentName === 'Can_PullTab' || activeHotspotId === 'pull-tab';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "hud-root",
        style: {
            '--accent-primary': flavour.ui.primaryColor,
            '--accent-secondary': flavour.ui.secondaryColor,
            '--text-primary': flavour.ui.textColor
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hud-top-spacer",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "hud-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "active-edition-tag",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "edition-indicator"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: flavour.name
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "edition-sep",
                                children: "/"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "edition-sub",
                                children: flavour.ui.badgeText
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "edition-sep",
                                children: "•"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 86,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mode-badge",
                                children: interactionMode.toUpperCase()
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    assetStatus === 'missing-glb' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "asset-notice",
                        role: "status",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Blender GLB not yet exported:"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this),
                            ' ',
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: flavour.assets.canGlb
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 93,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 91,
                        columnNumber: 11
                    }, this) : null,
                    inspectionTitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "hotspot-card",
                        "aria-label": "Component inspection",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hotspot-card-header",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hotspot-badge",
                                        children: inspectionCode
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 100,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "hotspot-close",
                                        "aria-label": "Exit component inspection",
                                        onClick: exitInspection,
                                        children: "Exit Inspection"
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 101,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 99,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "hotspot-title",
                                children: inspectionTitle
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 110,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hotspot-summary",
                                children: inspectionDesc
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 111,
                                columnNumber: 13
                            }, this),
                            activeHotspot?.specDetail ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hotspot-spec",
                                children: activeHotspot.specDetail
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 113,
                                columnNumber: 15
                            }, this) : null,
                            isPullTabInspected ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$MagneticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MagneticButton"], {
                                type: "button",
                                className: "hotspot-action",
                                onClick: triggerPullTab,
                                children: "Actuate Pull Tab"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 116,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 98,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "hud-footer",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "chapter-indicator",
                        "aria-label": "Story chapter",
                        children: CHAPTER_LABELS[activeChapter] ?? CHAPTER_LABELS[0]
                    }, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "camera-switcher",
                        role: "group",
                        "aria-label": "Product exploration controls",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `camera-pill ${interactionMode === 'manual' ? 'is-active' : ''}`,
                                onClick: ()=>setInteractionMode(interactionMode === 'manual' ? 'scroll' : 'manual'),
                                children: interactionMode === 'manual' ? 'Scroll Mode' : 'Explore Product'
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            CAMERA_PRESETS.map((preset)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: `camera-pill ${cameraPreset === preset.id && interactionMode === 'manual' ? 'is-active' : ''}`,
                                    onClick: ()=>setCameraPreset(preset.id),
                                    children: preset.label
                                }, preset.id, false, {
                                    fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                    lineNumber: 144,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "camera-pill",
                                onClick: triggerPullTab,
                                children: "Pull Tab"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 153,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `camera-pill ${isAssemblyActive ? 'is-active' : ''}`,
                                disabled: isAssemblyActive,
                                onClick: triggerAssembly,
                                children: "Exploded View"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 156,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "camera-pill",
                                onClick: ()=>{
                                    triggerResetView();
                                    setInteractionMode('scroll');
                                },
                                children: "Reset Camera"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "flavour-switcher",
                        "aria-label": "Select edition",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "camera-pill",
                                "aria-label": "Previous edition",
                                disabled: transitionPhase !== 'idle',
                                onClick: prevFlavour,
                                children: "← Prev"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"].map((item)=>{
                                const isActive = item.id === activeFlavourId;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: `flavour-pill ${isActive ? 'is-active' : ''}`,
                                    disabled: transitionPhase !== 'idle',
                                    onClick: ()=>selectFlavour(item.id),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flavour-dot",
                                            style: {
                                                backgroundColor: item.ui.primaryColor
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                            lineNumber: 196,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: item.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                            lineNumber: 200,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, item.id, true, {
                                    fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                    lineNumber: 189,
                                    columnNumber: 15
                                }, this);
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "camera-pill",
                                "aria-label": "Next edition",
                                disabled: transitionPhase !== 'idle',
                                onClick: nextFlavour,
                                children: "Next →"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 204,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 176,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/ExperienceHUD.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
}),"[project]/src/ui/ExperienceStage.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceStage",
    ()=>ExperienceStage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$BrandNav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/BrandNav.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ExperienceHUD$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/ExperienceHUD.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$Preloader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/Preloader.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ScrollStorySections$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/ScrollStorySections.tsx [app-ssr] (ecmascript)");
;
'use client';
;
;
;
;
;
;
const ExperienceCanvas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(async ()=>{}, {
    loadableGenerated: {
        modules: [
            "[project]/src/engine/ExperienceCanvas.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false,
    loading: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "canvas-loading",
            "aria-busy": "true",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "Initializing 3D Stage…"
            }, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 15,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/ui/ExperienceStage.tsx",
            lineNumber: 14,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
});
function ExperienceStage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$BrandNav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BrandNav"], {}, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stage-shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "canvas-layer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ExperienceCanvas, {}, void 0, false, {
                            fileName: "[project]/src/ui/ExperienceStage.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ExperienceHUD$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ExperienceHUD"], {}, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$Preloader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Preloader"], {}, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ScrollStorySections$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollStorySections"], {}, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/ExperienceStage.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),"[project]/src/ui/MagneticButton.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MagneticButton",
    ()=>MagneticButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function MagneticButton({ children, className = '', strength = 0.22, onMouseMove, onMouseLeave, ...rest }) {
    const btnRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.reducedMotion);
    const handleMove = (e)=>{
        if (!reducedMotion && btnRef.current) {
            const rect = btnRef.current.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
            const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
            btnRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }
        onMouseMove?.(e);
    };
    const handleLeave = (e)=>{
        if (btnRef.current) {
            btnRef.current.style.transform = 'translate3d(0, 0, 0)';
        }
        onMouseLeave?.(e);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ref: btnRef,
        className: `magnetic-btn ${className}`,
        onMouseMove: handleMove,
        onMouseLeave: handleLeave,
        ...rest,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/ui/MagneticButton.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
}),"[project]/src/ui/Preloader.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Preloader",
    ()=>Preloader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function Preloader() {
    const activeFlavourId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.activeFlavourId);
    const assetStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.assetStatus);
    const assetErrorMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.assetErrorMessage);
    const loadingProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.loadingProgress);
    const triggerRetryLoad = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.triggerRetryLoad);
    const [dismissed, setDismissed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const flavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFlavourById"])(activeFlavourId);
    // Smooth fade-out once assets are ready; reset if retry is triggered
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (assetStatus === 'ready') {
            const timer = setTimeout(()=>setDismissed(true), 420);
            return ()=>clearTimeout(timer);
        }
        setDismissed(false);
    }, [
        assetStatus
    ]);
    // Safety timeout to prevent indefinite loading states on stalled networks
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (assetStatus !== 'loading') return;
        const stallTimer = setTimeout(()=>{
            if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"].getState().assetStatus === 'loading') {
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"].getState().setAssetStatus('error', 'Asset loading timed out. Check network connection and retry.');
            }
        }, 20000);
        return ()=>clearTimeout(stallTimer);
    }, [
        assetStatus
    ]);
    if (dismissed) return null;
    const isError = assetStatus === 'error' || assetStatus === 'missing-glb';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `preloader-overlay ${assetStatus === 'ready' ? 'is-fading' : ''}`,
        role: "status",
        "aria-live": "polite",
        style: {
            '--accent-primary': flavour.ui.primaryColor
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "preloader-card",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "preloader-brand",
                    children: "MONSTER ENERGY • 3D EXPERIENCE"
                }, void 0, false, {
                    fileName: "[project]/src/ui/Preloader.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                isError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "preloader-status",
                            children: "Unable to load 3D product assets"
                        }, void 0, false, {
                            fileName: "[project]/src/ui/Preloader.tsx",
                            lineNumber: 58,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "preloader-detail",
                            children: assetErrorMessage
                        }, void 0, false, {
                            fileName: "[project]/src/ui/Preloader.tsx",
                            lineNumber: 59,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "preloader-retry",
                            onClick: triggerRetryLoad,
                            children: "Retry Loading"
                        }, void 0, false, {
                            fileName: "[project]/src/ui/Preloader.tsx",
                            lineNumber: 60,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/ui/Preloader.tsx",
                    lineNumber: 57,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "preloader-bar-track",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "preloader-bar-fill",
                                style: {
                                    width: `${Math.max(6, Math.round(loadingProgress))}%`
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/ui/Preloader.tsx",
                                lineNumber: 71,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/ui/Preloader.tsx",
                            lineNumber: 70,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "preloader-meta",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Loading 3D Geometry & PBR Maps"
                                }, void 0, false, {
                                    fileName: "[project]/src/ui/Preloader.tsx",
                                    lineNumber: 77,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        Math.round(loadingProgress),
                                        "%"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/ui/Preloader.tsx",
                                    lineNumber: 78,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/ui/Preloader.tsx",
                            lineNumber: 76,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/ui/Preloader.tsx",
                    lineNumber: 69,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/ui/Preloader.tsx",
            lineNumber: 53,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/ui/Preloader.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
}),"[project]/src/ui/ScrollStorySections.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ScrollStorySections",
    ()=>ScrollStorySections
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$MagneticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/MagneticButton.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
function ScrollStorySections() {
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.reducedMotion);
    const selectHotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.selectHotspot);
    const setCameraPreset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.setCameraPreset);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = containerRef.current;
        if (!el || reducedMotion) return;
        const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context(()=>{
            const blocks = el.querySelectorAll('.story-content');
            blocks.forEach((block)=>{
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(block, {
                    opacity: 0.15,
                    y: 28
                }, {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: block,
                        start: 'top 80%',
                        end: 'top 35%',
                        scrub: true
                    }
                });
            });
        }, el);
        return ()=>ctx.revert();
    }, [
        reducedMotion
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "scroll-story-track",
        ref: containerRef,
        className: "scroll-story-track",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "chapter-hero",
                className: "story-chapter",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "story-content",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-kicker",
                            children: "01 / CINEMATIC PRODUCT STUDY"
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "story-headline",
                            children: "UNLEASH THE METAL."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-body",
                            children: "Precision-engineered 500 ml aluminium silhouette rendered in real-time WebGL with physically based reflections and studio rim lighting."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "story-cta-row",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$MagneticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MagneticButton"], {
                                type: "button",
                                className: "editorial-cta",
                                onClick: ()=>setCameraPreset('three-quarter'),
                                children: "Hero Angle"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ScrollStorySections.tsx",
                                lineNumber: 60,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/ui/ScrollStorySections.tsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/ui/ScrollStorySections.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "chapter-claw",
                className: "story-chapter",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "story-content",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-kicker",
                            children: "02 / EMBOSSED RELIEF"
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "story-headline",
                            children: "RAZOR-SHARP EMBLEM."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-body",
                            children: "Contoured three-claw metallic relief with chamfered bevel edges and dark anodized border contrast hugging the cylindrical surface."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "story-cta-row",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$MagneticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MagneticButton"], {
                                type: "button",
                                className: "editorial-cta",
                                onClick: ()=>selectHotspot('claw-emblem'),
                                children: "Inspect Emblem"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ScrollStorySections.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/ui/ScrollStorySections.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/ui/ScrollStorySections.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "chapter-surface",
                className: "story-chapter",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "story-content",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-kicker",
                            children: "03 / TACTILE FINISH"
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "story-headline",
                            children: "BRUSHED & CHILLED."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 94,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-body",
                            children: "Anisotropic brushed aluminium top rim paired with multi-scale condensation droplets concentrated along the outer flanks."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/ui/ScrollStorySections.tsx",
                    lineNumber: 92,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/ui/ScrollStorySections.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "chapter-rotation",
                className: "story-chapter",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "story-content",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-kicker",
                            children: "04 / 360° ARCHITECTURE"
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "story-headline",
                            children: "EVERY ANGLE ENGINEERED."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-body",
                            children: "Drag horizontally at any time for inertial 360-degree inspection or actuate the hinged pull-tab mechanism directly on the lid."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/ui/ScrollStorySections.tsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/ui/ScrollStorySections.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "chapter-flavours",
                className: "story-chapter",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "story-content",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-kicker",
                            children: "05 / FIVE EDITIONS"
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "story-headline",
                            children: "SWAP THE IDENTITY."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-body",
                            children: "Shared master geometry paired with 2048×2048 WebP PBR texture sets and flavour-calibrated studio rim lighting."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/ui/ScrollStorySections.tsx",
                    lineNumber: 114,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/ui/ScrollStorySections.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "chapter-explore",
                className: "story-chapter",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "story-content",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-kicker",
                            children: "06 / INTERACTIVE EXPLORER"
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 126,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "story-headline",
                            children: "COMMAND THE STAGE."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 127,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "story-body",
                            children: "Select any numbered hotspot pin on the can or continue scrolling through all five exploded product editions below."
                        }, void 0, false, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 128,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/ui/ScrollStorySections.tsx",
                    lineNumber: 125,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/ui/ScrollStorySections.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "exploded-showcase-track",
                className: "exploded-showcase-track",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"].map((flavour, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: `exploded-edition-${flavour.id}`,
                        className: "exploded-edition-chapter",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "story-content",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "story-kicker",
                                    children: [
                                        "EDITION 0",
                                        index + 1,
                                        " / ",
                                        flavour.ui.badgeText
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/ui/ScrollStorySections.tsx",
                                    lineNumber: 143,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "story-headline",
                                    children: flavour.name
                                }, void 0, false, {
                                    fileName: "[project]/src/ui/ScrollStorySections.tsx",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "story-body",
                                    children: flavour.tagline
                                }, void 0, false, {
                                    fileName: "[project]/src/ui/ScrollStorySections.tsx",
                                    lineNumber: 147,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/ui/ScrollStorySections.tsx",
                            lineNumber: 142,
                            columnNumber: 13
                        }, this)
                    }, flavour.id, false, {
                        fileName: "[project]/src/ui/ScrollStorySections.tsx",
                        lineNumber: 137,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/ui/ScrollStorySections.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/ScrollStorySections.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
})];})()

//# sourceMappingURL=src_0i3xkaudeyuyu._.js.map