(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/config/components.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/engine/CameraRig.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CameraRig",
    ()=>CameraRig,
    "sharedCameraGoal",
    ()=>sharedCameraGoal,
    "sharedZoomState",
    ()=>sharedZoomState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$components$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/components.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hotspots.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/timelines/productTimelines.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
const sharedCameraGoal = {
    x: 0.14,
    y: 0.045,
    z: 0.31,
    lookX: -0.042,
    lookY: 0
};
const sharedZoomState = {
    factor: 1.0
};
function CameraRig() {
    _s();
    const { size, scene } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CameraRig.useExperienceStore[reducedMotion]": (s)=>s.reducedMotion
    }["CameraRig.useExperienceStore[reducedMotion]"]);
    const cameraPreset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CameraRig.useExperienceStore[cameraPreset]": (s)=>s.cameraPreset
    }["CameraRig.useExperienceStore[cameraPreset]"]);
    const activeHotspotId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CameraRig.useExperienceStore[activeHotspotId]": (s)=>s.activeHotspotId
    }["CameraRig.useExperienceStore[activeHotspotId]"]);
    const selectedComponentName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CameraRig.useExperienceStore[selectedComponentName]": (s)=>s.selectedComponentName
    }["CameraRig.useExperienceStore[selectedComponentName]"]);
    const openingPlayed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CameraRig.useExperienceStore[openingPlayed]": (s)=>s.openingPlayed
    }["CameraRig.useExperienceStore[openingPlayed]"]);
    const lookTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0, 0));
    const activeTweenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const savedGoalRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scratchBox = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Box3"]());
    const scratchCenter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
    // 1. Camera preset & hotspot transitions
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CameraRig.useEffect": ()=>{
            if (!openingPlayed || selectedComponentName) return;
            activeTweenRef.current?.kill();
            const hotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHotspotById"])(activeHotspotId);
            const target = hotspot ? {
                x: hotspot.cameraPosition[0],
                y: hotspot.cameraPosition[1],
                z: hotspot.cameraPosition[2],
                lookX: hotspot.cameraTarget[0],
                lookY: hotspot.cameraTarget[1]
            } : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCameraPresetGoal"])(cameraPreset, size.width, size.height);
            sharedZoomState.factor = 1.0;
            activeTweenRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playCameraPresetTimeline"])(sharedCameraGoal, target, reducedMotion);
            return ({
                "CameraRig.useEffect": ()=>{
                    activeTweenRef.current?.kill();
                }
            })["CameraRig.useEffect"];
        }
    }["CameraRig.useEffect"], [
        cameraPreset,
        activeHotspotId,
        selectedComponentName,
        size.width,
        size.height,
        reducedMotion,
        openingPlayed
    ]);
    // 2. World-space component-focused camera choreography
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CameraRig.useEffect": ()=>{
            if (!openingPlayed) return;
            if (selectedComponentName) {
                const spec = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$components$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getComponentSpec"])(selectedComponentName);
                const targetObj = scene.getObjectByName(selectedComponentName);
                if (!spec || !targetObj) return;
                // Save pre-inspection camera goal so exiting restores composition without resetting transforms
                if (!savedGoalRef.current) {
                    savedGoalRef.current = {
                        ...sharedCameraGoal
                    };
                }
                scratchBox.current.setFromObject(targetObj);
                scratchBox.current.getCenter(scratchCenter.current);
                const c = scratchCenter.current;
                sharedZoomState.factor = 1.0;
                activeTweenRef.current?.kill();
                activeTweenRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playCameraPresetTimeline"])(sharedCameraGoal, {
                    x: c.x + spec.focusOffset[0],
                    y: c.y + spec.focusOffset[1],
                    z: c.z + spec.focusOffset[2],
                    lookX: c.x,
                    lookY: c.y
                }, reducedMotion);
            } else if (savedGoalRef.current) {
                const restore = savedGoalRef.current;
                savedGoalRef.current = null;
                activeTweenRef.current?.kill();
                activeTweenRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playCameraPresetTimeline"])(sharedCameraGoal, restore, reducedMotion);
            }
        }
    }["CameraRig.useEffect"], [
        selectedComponentName,
        openingPlayed,
        scene,
        reducedMotion
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "CameraRig.useFrame": (state, delta)=>{
            const isMacro = cameraPreset === 'macro' || activeHotspotId !== null || selectedComponentName !== null;
            const parallaxScale = isMacro ? 0.005 : 0.015;
            const parallaxX = reducedMotion ? 0 : state.pointer.x * parallaxScale;
            const parallaxY = reducedMotion ? 0 : state.pointer.y * (parallaxScale * 0.75);
            const zf = sharedZoomState.factor;
            const dx = sharedCameraGoal.x - sharedCameraGoal.lookX;
            const dy = sharedCameraGoal.y - sharedCameraGoal.lookY;
            const dz = sharedCameraGoal.z;
            const goalX = sharedCameraGoal.lookX + dx * zf + parallaxX;
            const goalY = sharedCameraGoal.lookY + dy * zf + parallaxY;
            const goalZ = dz * zf;
            const smoothing = 1 - Math.exp(-delta * 7);
            state.camera.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(state.camera.position.x, goalX, smoothing);
            state.camera.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(state.camera.position.y, goalY, smoothing);
            state.camera.position.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(state.camera.position.z, goalZ, smoothing);
            lookTarget.current.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(lookTarget.current.x, sharedCameraGoal.lookX, smoothing);
            lookTarget.current.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(lookTarget.current.y, sharedCameraGoal.lookY, smoothing);
            state.camera.lookAt(lookTarget.current);
        }
    }["CameraRig.useFrame"]);
    return null;
}
_s(CameraRig, "veBj/G+q1j0uAzQ2//LiDAanRko=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = CameraRig;
var _c;
__turbopack_context__.k.register(_c, "CameraRig");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/engine/ExperienceCanvas.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceCanvas",
    ()=>ExperienceCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/engine/CameraRig.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$QualityManager$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/engine/QualityManager.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$StageDirector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/engine/StageDirector.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
class CanvasErrorBoundary extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Component"] {
    state = {
        hasError: false,
        message: ''
    };
    static getDerivedStateFromError(error) {
        return {
            hasError: true,
            message: error.message
        };
    }
    render() {
        if (this.state.hasError) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "webgl-fallback",
                role: "alert",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "3D stage encountered a rendering error."
                        }, void 0, false, {
                            fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                            lineNumber: 26,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "fallback-detail",
                            children: this.state.message
                        }, void 0, false, {
                            fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                            lineNumber: 27,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                    lineNumber: 25,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                lineNumber: 24,
                columnNumber: 9
            }, this);
        }
        return this.props.children;
    }
}
function ExperienceCanvas() {
    _s();
    const [contextLost, setContextLost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [webglSupported, setWebglSupported] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const qualityTier = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceCanvas.useExperienceStore[qualityTier]": (s)=>s.qualityTier
    }["ExperienceCanvas.useExperienceStore[qualityTier]"]);
    const retryLoadSignal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceCanvas.useExperienceStore[retryLoadSignal]": (s)=>s.retryLoadSignal
    }["ExperienceCanvas.useExperienceStore[retryLoadSignal]"]);
    const setLoadingProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceCanvas.useExperienceStore[setLoadingProgress]": (s)=>s.setLoadingProgress
    }["ExperienceCanvas.useExperienceStore[setLoadingProgress]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExperienceCanvas.useEffect": ()=>{
            try {
                const testCanvas = document.createElement('canvas');
                const ctx = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
                if (!ctx) setWebglSupported(false);
            } catch  {
                setWebglSupported(false);
            }
        }
    }["ExperienceCanvas.useEffect"], []);
    // Track real GLB & texture loading progress via Three.js DefaultLoadingManager
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExperienceCanvas.useEffect": ()=>{
            const manager = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DefaultLoadingManager"];
            const prevProgress = manager.onProgress;
            const prevLoad = manager.onLoad;
            const prevError = manager.onError;
            manager.onProgress = ({
                "ExperienceCanvas.useEffect": (_url, loaded, total)=>{
                    if (total > 0) {
                        setLoadingProgress(Math.min(99, loaded / total * 100));
                    }
                    prevProgress?.(_url, loaded, total);
                }
            })["ExperienceCanvas.useEffect"];
            manager.onLoad = ({
                "ExperienceCanvas.useEffect": ()=>{
                    setLoadingProgress(100);
                    prevLoad?.();
                }
            })["ExperienceCanvas.useEffect"];
            manager.onError = ({
                "ExperienceCanvas.useEffect": (url)=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState().setAssetStatus('error', `Failed to load asset: ${url}`);
                    prevError?.(url);
                }
            })["ExperienceCanvas.useEffect"];
            return ({
                "ExperienceCanvas.useEffect": ()=>{
                    manager.onProgress = prevProgress;
                    manager.onLoad = prevLoad;
                    manager.onError = prevError;
                }
            })["ExperienceCanvas.useEffect"];
        }
    }["ExperienceCanvas.useEffect"], [
        setLoadingProgress,
        retryLoadSignal
    ]);
    if (!webglSupported) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "webgl-fallback",
            role: "status",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "WebGL is unavailable on this device. Viewing product overview mode."
            }, void 0, false, {
                fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                lineNumber: 90,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/engine/ExperienceCanvas.tsx",
            lineNumber: 89,
            columnNumber: 7
        }, this);
    }
    if (contextLost) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "webgl-fallback",
            role: "status",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "WebGL rendering context was interrupted."
                    }, void 0, false, {
                        fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "preloader-retry",
                        onClick: ()=>window.location.reload(),
                        children: "Restore 3D Stage"
                    }, void 0, false, {
                        fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                lineNumber: 98,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/engine/ExperienceCanvas.tsx",
            lineNumber: 97,
            columnNumber: 7
        }, this);
    }
    const dpr = qualityTier === 'high' ? [
        1,
        2
    ] : qualityTier === 'medium' ? [
        1,
        1.5
    ] : [
        1,
        1
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CanvasErrorBoundary, {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
            shadows: qualityTier !== 'low',
            dpr: dpr,
            camera: {
                fov: 35,
                near: 0.02,
                far: 25,
                position: [
                    0,
                    0.015,
                    0.35
                ]
            },
            gl: {
                antialias: true,
                powerPreference: 'high-performance',
                toneMapping: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACESFilmicToneMapping"],
                toneMappingExposure: 1.0
            },
            onCreated: ({ gl })=>{
                gl.domElement.addEventListener('webglcontextlost', (e)=>{
                    e.preventDefault();
                    setContextLost(true);
                });
                gl.domElement.addEventListener('webglcontextrestored', ()=>{
                    setContextLost(false);
                });
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$QualityManager$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QualityManager"], {}, void 0, false, {
                    fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                    lineNumber: 138,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CameraRig"], {}, void 0, false, {
                    fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                    lineNumber: 139,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$StageDirector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StageDirector"], {}, void 0, false, {
                    fileName: "[project]/src/engine/ExperienceCanvas.tsx",
                    lineNumber: 140,
                    columnNumber: 9
                }, this)
            ]
        }, retryLoadSignal, true, {
            fileName: "[project]/src/engine/ExperienceCanvas.tsx",
            lineNumber: 117,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/engine/ExperienceCanvas.tsx",
        lineNumber: 116,
        columnNumber: 5
    }, this);
}
_s(ExperienceCanvas, "S8FL0fgXDDqo9GssRItlrBMmZsM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"]
    ];
});
_c = ExperienceCanvas;
var _c;
__turbopack_context__.k.register(_c, "ExperienceCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/engine/QualityManager.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QualityManager",
    ()=>QualityManager
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function QualityManager() {
    _s();
    const qualityTier = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "QualityManager.useExperienceStore[qualityTier]": (s)=>s.qualityTier
    }["QualityManager.useExperienceStore[qualityTier]"]);
    const setQualityTier = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "QualityManager.useExperienceStore[setQualityTier]": (s)=>s.setQualityTier
    }["QualityManager.useExperienceStore[setQualityTier]"]);
    const setRenderStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "QualityManager.useExperienceStore[setRenderStats]": (s)=>s.setRenderStats
    }["QualityManager.useExperienceStore[setRenderStats]"]);
    const slowFrames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const frameCounter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "QualityManager.useFrame": (state, delta)=>{
            frameCounter.current += 1;
            if (frameCounter.current % 30 === 0) {
                const { calls, triangles } = state.gl.info.render;
                const { textures } = state.gl.info.memory;
                setRenderStats({
                    calls,
                    triangles,
                    textures
                });
            }
            if (qualityTier === 'low') return;
            if (delta > 0.045) {
                slowFrames.current += 1;
                if (slowFrames.current > 45) {
                    slowFrames.current = 0;
                    setQualityTier(qualityTier === 'high' ? 'medium' : 'low');
                }
            } else {
                slowFrames.current = Math.max(0, slowFrames.current - 1);
            }
        }
    }["QualityManager.useFrame"]);
    return null;
}
_s(QualityManager, "OtdHQWruDqGlxe9qtI42Onerg9o=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = QualityManager;
var _c;
__turbopack_context__.k.register(_c, "QualityManager");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/engine/StageDirector.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "StageDirector",
    ()=>StageDirector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$components$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/components.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hotspots.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$models$2f$ProductAssembly$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/models/ProductAssembly.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$environments$2f$EnvironmentScene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/environments/EnvironmentScene.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$HotspotMarkers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/HotspotMarkers.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$ExplodedAnnotations$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/ExplodedAnnotations.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$materials$2f$canMaterials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/materials/canMaterials.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/engine/CameraRig.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$soundHooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/engine/soundHooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$explodedProductTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/timelines/explodedProductTimelines.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/timelines/productTimelines.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const SELECTABLE_MESHES = new Set([
    'Can_Body',
    'Can_TopRim',
    'Can_PullTab',
    'Can_ClawEmblem',
    'Can_Condensation'
]);
function StageDirector() {
    _s();
    const { size, gl } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    const activeFlavourId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[activeFlavourId]": (s)=>s.activeFlavourId
    }["StageDirector.useExperienceStore[activeFlavourId]"]);
    const transitionPhase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[transitionPhase]": (s)=>s.transitionPhase
    }["StageDirector.useExperienceStore[transitionPhase]"]);
    const interactionMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[interactionMode]": (s)=>s.interactionMode
    }["StageDirector.useExperienceStore[interactionMode]"]);
    const activeHotspotId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[activeHotspotId]": (s)=>s.activeHotspotId
    }["StageDirector.useExperienceStore[activeHotspotId]"]);
    const selectedComponentName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[selectedComponentName]": (s)=>s.selectedComponentName
    }["StageDirector.useExperienceStore[selectedComponentName]"]);
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[reducedMotion]": (s)=>s.reducedMotion
    }["StageDirector.useExperienceStore[reducedMotion]"]);
    const assetStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[assetStatus]": (s)=>s.assetStatus
    }["StageDirector.useExperienceStore[assetStatus]"]);
    const openingPlayed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[openingPlayed]": (s)=>s.openingPlayed
    }["StageDirector.useExperienceStore[openingPlayed]"]);
    const pullTabSignal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[pullTabSignal]": (s)=>s.pullTabSignal
    }["StageDirector.useExperienceStore[pullTabSignal]"]);
    const resetViewSignal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[resetViewSignal]": (s)=>s.resetViewSignal
    }["StageDirector.useExperienceStore[resetViewSignal]"]);
    const assemblySignal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[assemblySignal]": (s)=>s.assemblySignal
    }["StageDirector.useExperienceStore[assemblySignal]"]);
    const isAssemblyActive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[isAssemblyActive]": (s)=>s.isAssemblyActive
    }["StageDirector.useExperienceStore[isAssemblyActive]"]);
    const commitPendingFlavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[commitPendingFlavour]": (s)=>s.commitPendingFlavour
    }["StageDirector.useExperienceStore[commitPendingFlavour]"]);
    const setTransitionPhase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[setTransitionPhase]": (s)=>s.setTransitionPhase
    }["StageDirector.useExperienceStore[setTransitionPhase]"]);
    const setOpeningPlayed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[setOpeningPlayed]": (s)=>s.setOpeningPlayed
    }["StageDirector.useExperienceStore[setOpeningPlayed]"]);
    const setIsAssemblyActive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[setIsAssemblyActive]": (s)=>s.setIsAssemblyActive
    }["StageDirector.useExperienceStore[setIsAssemblyActive]"]);
    const setActiveChapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[setActiveChapter]": (s)=>s.setActiveChapter
    }["StageDirector.useExperienceStore[setActiveChapter]"]);
    const selectComponent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[selectComponent]": (s)=>s.selectComponent
    }["StageDirector.useExperienceStore[selectComponent]"]);
    const flavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFlavourById"])(activeFlavourId);
    const productRootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rigHandlesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const activeTimelineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pullTabTimelineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const assemblyTimelineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isPullTabBusyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const explodedScrollActiveRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const hoveredComponentRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dragRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        isDragging: false,
        startX: 0,
        startY: 0,
        lastX: 0,
        lastY: 0,
        movedPx: 0,
        velocityY: 0,
        velocityX: 0,
        activePointers: new Map(),
        lastPinchDist: 0
    });
    const handleRigReady = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StageDirector.useCallback[handleRigReady]": (handles)=>{
            rigHandlesRef.current = handles;
        }
    }["StageDirector.useCallback[handleRigReady]"], []);
    // 1. 4-Scene Cinematic Opening Reveal
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            if (!group || assetStatus !== 'ready' || openingPlayed) return;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$soundHooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["emitSoundCue"])('reveal-impact');
            activeTimelineRef.current?.kill();
            activeTimelineRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playOpeningSequenceTimeline"])(group, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedCameraGoal"], size.width, size.height, reducedMotion, {
                "StageDirector.useEffect": ()=>{
                    setOpeningPlayed(true);
                }
            }["StageDirector.useEffect"]);
        }
    }["StageDirector.useEffect"], [
        assetStatus,
        openingPlayed,
        size.width,
        size.height,
        reducedMotion,
        setOpeningPlayed
    ]);
    // 2. Flavour exit -> swap -> enter choreography
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            if (!group || !openingPlayed) return;
            if (transitionPhase === 'exiting') {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$soundHooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["emitSoundCue"])('flavour-switch');
                activeTimelineRef.current?.kill();
                activeTimelineRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playFlavourExitTimeline"])({
                    rootGroup: group
                }, reducedMotion, {
                    "StageDirector.useEffect": ()=>{
                        commitPendingFlavour();
                    }
                }["StageDirector.useEffect"]);
            } else if (transitionPhase === 'entering') {
                activeTimelineRef.current?.kill();
                activeTimelineRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playFlavourEnterTimeline"])({
                    rootGroup: group
                }, flavour.motion, reducedMotion, {
                    "StageDirector.useEffect": ()=>{
                        setTransitionPhase('idle');
                    }
                }["StageDirector.useEffect"]);
            }
        }
    }["StageDirector.useEffect"], [
        openingPlayed,
        transitionPhase,
        flavour.motion,
        reducedMotion,
        commitPendingFlavour,
        setTransitionPhase
    ]);
    // 3. Pull-tab interaction
    const triggerPullTabAnimation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StageDirector.useCallback[triggerPullTabAnimation]": ()=>{
            const pullTab = rigHandlesRef.current?.canPullTab;
            if (!pullTab || isPullTabBusyRef.current) return;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$soundHooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["emitSoundCue"])('pull-tab');
            isPullTabBusyRef.current = true;
            pullTabTimelineRef.current?.kill();
            pullTabTimelineRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playPullTabInteractionTimeline"])(pullTab, reducedMotion, {
                "StageDirector.useCallback[triggerPullTabAnimation]": ()=>{
                    isPullTabBusyRef.current = false;
                }
            }["StageDirector.useCallback[triggerPullTabAnimation]"]);
        }
    }["StageDirector.useCallback[triggerPullTabAnimation]"], [
        reducedMotion
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            if (pullTabSignal > 0) {
                triggerPullTabAnimation();
            }
        }
    }["StageDirector.useEffect"], [
        pullTabSignal,
        triggerPullTabAnimation
    ]);
    // 4. Exploded / Assembly Cinematography
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            const handles = rigHandlesRef.current;
            if (!group || !handles || assemblySignal === 0 || !openingPlayed) return;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$soundHooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["emitSoundCue"])('assembly-toggle');
            setIsAssemblyActive(true);
            assemblyTimelineRef.current?.kill();
            assemblyTimelineRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playAssemblyShowcaseTimeline"])(handles, group, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedCameraGoal"], size.width, size.height, reducedMotion, {
                "StageDirector.useEffect": ()=>{
                    setIsAssemblyActive(false);
                }
            }["StageDirector.useEffect"]);
        }
    }["StageDirector.useEffect"], [
        assemblySignal,
        openingPlayed,
        size.width,
        size.height,
        reducedMotion,
        setIsAssemblyActive
    ]);
    // 5. Hotspot activation
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            if (!group || !openingPlayed) return;
            const hotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHotspotById"])(activeHotspotId);
            if (!hotspot) return;
            dragRef.current.velocityY = 0;
            dragRef.current.velocityX = 0;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(group.rotation, {
                x: 0.02,
                y: hotspot.targetRotationY,
                z: 0,
                duration: reducedMotion ? 0.2 : 0.85,
                ease: 'power3.inOut'
            });
        }
    }["StageDirector.useEffect"], [
        activeHotspotId,
        openingPlayed,
        reducedMotion
    ]);
    // 6. Reset View
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            if (!group || resetViewSignal === 0) return;
            dragRef.current.velocityY = 0;
            dragRef.current.velocityX = 0;
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedZoomState"].factor = 1.0;
            const [rx, ry, rz] = flavour.motion.heroRotationOffset;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(group.rotation, {
                x: rx,
                y: ry,
                z: rz,
                duration: reducedMotion ? 0.2 : 0.85,
                ease: 'power3.inOut'
            });
            const heroGoal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCameraPresetGoal"])('three-quarter', size.width, size.height);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playCameraPresetTimeline"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedCameraGoal"], heroGoal, reducedMotion);
        }
    }["StageDirector.useEffect"], [
        resetViewSignal,
        flavour.motion.heroRotationOffset,
        size.width,
        size.height,
        reducedMotion
    ]);
    // 7. 360° Pointer Drag + 2-Finger Pinch Zoom + Manual Wheel Zoom
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const dom = gl.domElement;
            dom.style.touchAction = 'pan-y';
            const getPinchDist = {
                "StageDirector.useEffect.getPinchDist": ()=>{
                    const pts = Array.from(dragRef.current.activePointers.values());
                    if (pts.length < 2) return 0;
                    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                }
            }["StageDirector.useEffect.getPinchDist"];
            const onPointerDown = {
                "StageDirector.useEffect.onPointerDown": (e)=>{
                    dragRef.current.activePointers.set(e.pointerId, {
                        x: e.clientX,
                        y: e.clientY
                    });
                    if (dragRef.current.activePointers.size === 2) {
                        dragRef.current.isDragging = false;
                        dragRef.current.lastPinchDist = getPinchDist();
                        return;
                    }
                    if (!openingPlayed || transitionPhase !== 'idle' || isAssemblyActive) return;
                    dragRef.current.isDragging = true;
                    dragRef.current.startX = e.clientX;
                    dragRef.current.startY = e.clientY;
                    dragRef.current.lastX = e.clientX;
                    dragRef.current.lastY = e.clientY;
                    dragRef.current.movedPx = 0;
                    dragRef.current.velocityY = 0;
                    dragRef.current.velocityX = 0;
                }
            }["StageDirector.useEffect.onPointerDown"];
            const onPointerMove = {
                "StageDirector.useEffect.onPointerMove": (e)=>{
                    if (dragRef.current.activePointers.has(e.pointerId)) {
                        dragRef.current.activePointers.set(e.pointerId, {
                            x: e.clientX,
                            y: e.clientY
                        });
                    }
                    if (dragRef.current.activePointers.size === 2) {
                        const dist = getPinchDist();
                        if (dragRef.current.lastPinchDist > 0 && dist > 0) {
                            const ratio = dragRef.current.lastPinchDist / dist;
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedZoomState"].factor = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedZoomState"].factor * ratio, 0.58, 1.55);
                        }
                        dragRef.current.lastPinchDist = dist;
                        return;
                    }
                    if (!dragRef.current.isDragging) return;
                    const dx = e.clientX - dragRef.current.lastX;
                    const dy = e.clientY - dragRef.current.lastY;
                    dragRef.current.lastX = e.clientX;
                    dragRef.current.lastY = e.clientY;
                    dragRef.current.movedPx += Math.abs(dx) + Math.abs(dy);
                    dragRef.current.velocityY = dx * 0.0085;
                    dragRef.current.velocityX = dy * 0.004;
                    const group = productRootRef.current;
                    if (group) {
                        group.rotation.y += dragRef.current.velocityY;
                        group.rotation.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(group.rotation.x + dragRef.current.velocityX, -0.22, 0.22);
                    }
                }
            }["StageDirector.useEffect.onPointerMove"];
            const onPointerUp = {
                "StageDirector.useEffect.onPointerUp": (e)=>{
                    dragRef.current.activePointers.delete(e.pointerId);
                    if (dragRef.current.activePointers.size < 2) {
                        dragRef.current.lastPinchDist = 0;
                    }
                    dragRef.current.isDragging = false;
                }
            }["StageDirector.useEffect.onPointerUp"];
            const onWheel = {
                "StageDirector.useEffect.onWheel": (e)=>{
                    const mode = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState().interactionMode;
                    if (mode !== 'manual' && !e.ctrlKey) return;
                    e.preventDefault();
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedZoomState"].factor = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedZoomState"].factor + e.deltaY * 0.0008, 0.58, 1.55);
                }
            }["StageDirector.useEffect.onWheel"];
            dom.addEventListener('pointerdown', onPointerDown);
            dom.addEventListener('wheel', onWheel, {
                passive: false
            });
            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerup', onPointerUp);
            window.addEventListener('pointercancel', onPointerUp);
            return ({
                "StageDirector.useEffect": ()=>{
                    dom.removeEventListener('pointerdown', onPointerDown);
                    dom.removeEventListener('wheel', onWheel);
                    window.removeEventListener('pointermove', onPointerMove);
                    window.removeEventListener('pointerup', onPointerUp);
                    window.removeEventListener('pointercancel', onPointerUp);
                }
            })["StageDirector.useEffect"];
        }
    }["StageDirector.useEffect"], [
        gl.domElement,
        openingPlayed,
        transitionPhase,
        isAssemblyActive
    ]);
    // 8. 6-Chapter Scroll Storytelling
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            if (!group || !openingPlayed || reducedMotion || typeof document === 'undefined') {
                return;
            }
            const triggerEl = document.getElementById('scroll-story-track');
            if (!triggerEl) return;
            const st = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createScrollStoryTrigger"])(triggerEl, group, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedCameraGoal"], size.width, size.height, {
                "StageDirector.useEffect.st": ()=>{
                    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState();
                    return !explodedScrollActiveRef.current && !dragRef.current.isDragging && s.interactionMode !== 'manual' && !s.activeHotspotId && !s.selectedComponentName && !s.isAssemblyActive;
                }
            }["StageDirector.useEffect.st"], {
                "StageDirector.useEffect.st": (chapter)=>{
                    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState();
                    if (!explodedScrollActiveRef.current && !dragRef.current.isDragging && s.interactionMode !== 'manual' && !s.activeHotspotId && !s.selectedComponentName) {
                        setActiveChapter(chapter);
                    }
                }
            }["StageDirector.useEffect.st"]);
            return ({
                "StageDirector.useEffect": ()=>{
                    st.kill();
                }
            })["StageDirector.useEffect"];
        }
    }["StageDirector.useEffect"], [
        openingPlayed,
        reducedMotion,
        size.width,
        size.height,
        setActiveChapter
    ]);
    // 9. Dedicated 5-Edition Scroll-Driven Exploded Showcase
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            const handles = rigHandlesRef.current;
            if (!group || !handles || !openingPlayed || typeof document === 'undefined') {
                return;
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$materials$2f$canMaterials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["preloadAllFlavourTextures"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"]);
            const explodedEl = document.getElementById('exploded-showcase-track');
            if (!explodedEl) return;
            const st = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$explodedProductTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFiveEditionExplodedTrigger"])(explodedEl, handles, group, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedCameraGoal"], size.width, size.height, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"].length, reducedMotion, {
                "StageDirector.useEffect.st": ()=>{
                    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState();
                    return !dragRef.current.isDragging && s.interactionMode !== 'manual' && !s.activeHotspotId && !s.selectedComponentName && !s.isAssemblyActive;
                }
            }["StageDirector.useEffect.st"], {
                "StageDirector.useEffect.st": (editionIdx)=>{
                    const targetFlavour = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"][editionIdx];
                    if (!targetFlavour) return;
                    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState();
                    if (s.interactionMode === 'manual' || s.selectedComponentName) return;
                    if (s.activeFlavourId !== targetFlavour.id) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].setState({
                            activeFlavourId: targetFlavour.id,
                            pendingFlavourId: null,
                            transitionPhase: 'idle'
                        });
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$soundHooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["emitSoundCue"])('flavour-switch');
                    }
                }
            }["StageDirector.useEffect.st"], {
                "StageDirector.useEffect.st": (active)=>{
                    explodedScrollActiveRef.current = active;
                }
            }["StageDirector.useEffect.st"]);
            return ({
                "StageDirector.useEffect": ()=>{
                    st.kill();
                }
            })["StageDirector.useEffect"];
        }
    }["StageDirector.useEffect"], [
        openingPlayed,
        reducedMotion,
        size.width,
        size.height
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            return ({
                "StageDirector.useEffect": ()=>{
                    activeTimelineRef.current?.kill();
                    pullTabTimelineRef.current?.kill();
                    assemblyTimelineRef.current?.kill();
                }
            })["StageDirector.useEffect"];
        }
    }["StageDirector.useEffect"], []);
    // Inertial damping, subtle turntable drift, and smooth hover/selection highlighting
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "StageDirector.useFrame": (state, delta)=>{
            const group = productRootRef.current;
            const handles = rigHandlesRef.current;
            // Subtle component hover/selection emissive emphasis without excessive glow
            if (handles) {
                const targetMeshMap = [
                    [
                        handles.canBody,
                        'Can_Body'
                    ],
                    [
                        handles.canTopRim,
                        'Can_TopRim'
                    ],
                    [
                        handles.canPullTab,
                        'Can_PullTab'
                    ],
                    [
                        handles.canClawEmblem,
                        'Can_ClawEmblem'
                    ],
                    [
                        handles.canCondensation,
                        'Can_Condensation'
                    ]
                ];
                const highlightSpeed = 1 - Math.exp(-delta * 10);
                for (const [obj, name] of targetMeshMap){
                    const mesh = obj;
                    if (!mesh || !mesh.material) continue;
                    const mats = Array.isArray(mesh.material) ? mesh.material : [
                        mesh.material
                    ];
                    const isSelected = selectedComponentName === name;
                    const isHovered = hoveredComponentRef.current === name;
                    const targetBoost = isSelected ? 0.22 : isHovered ? 0.12 : 0.0;
                    const baseClaw = name === 'Can_ClawEmblem' ? flavour.materials.clawEmissiveIntensity : 0.0;
                    for (const m of mats){
                        if (m instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]) {
                            if (!isSelected && !isHovered && m.emissiveIntensity === baseClaw) continue;
                            if (name !== 'Can_ClawEmblem') {
                                m.emissive.set('#95ff00');
                            }
                            m.emissiveIntensity = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(m.emissiveIntensity, baseClaw + targetBoost, highlightSpeed);
                        }
                    }
                }
            }
            if (!group || !openingPlayed || transitionPhase !== 'idle' || isAssemblyActive) {
                return;
            }
            if (!dragRef.current.isDragging) {
                if (Math.abs(dragRef.current.velocityY) > 0.0001) {
                    group.rotation.y += dragRef.current.velocityY;
                    dragRef.current.velocityY *= Math.exp(-delta * 6.0);
                } else if (!reducedMotion && !activeHotspotId && !selectedComponentName && interactionMode !== 'manual') {
                    group.rotation.y += delta * 0.04;
                }
                if (Math.abs(dragRef.current.velocityX) > 0.0001) {
                    group.rotation.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(group.rotation.x + dragRef.current.velocityX, -0.22, 0.22);
                    dragRef.current.velocityX *= Math.exp(-delta * 6.0);
                }
            }
            if (!reducedMotion && !selectedComponentName) {
                const elapsed = state.clock.getElapsedTime();
                group.position.y = Math.sin(elapsed * 1.4) * flavour.motion.idleFloatY * 0.18;
            }
        }
    }["StageDirector.useFrame"]);
    const handlePointerOver = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StageDirector.useCallback[handlePointerOver]": (e)=>{
            if (!openingPlayed) return;
            if (SELECTABLE_MESHES.has(e.object.name)) {
                e.stopPropagation();
                hoveredComponentRef.current = e.object.name;
                gl.domElement.style.cursor = 'pointer';
            }
        }
    }["StageDirector.useCallback[handlePointerOver]"], [
        openingPlayed,
        gl.domElement
    ]);
    const handlePointerOut = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StageDirector.useCallback[handlePointerOut]": ()=>{
            hoveredComponentRef.current = null;
            gl.domElement.style.cursor = dragRef.current.isDragging ? 'grabbing' : 'grab';
        }
    }["StageDirector.useCallback[handlePointerOut]"], [
        gl.domElement
    ]);
    const handlePointerClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StageDirector.useCallback[handlePointerClick]": (e)=>{
            if (dragRef.current.movedPx > 6) return; // Ignore drag-release clicks
            if (e.object.name === 'Can_PullTab') {
                e.stopPropagation();
                triggerPullTabAnimation();
                selectComponent('Can_PullTab');
                return;
            }
            if (SELECTABLE_MESHES.has(e.object.name) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$components$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getComponentSpec"])(e.object.name)) {
                e.stopPropagation();
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$soundHooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["emitSoundCue"])('hotspot-select');
                selectComponent(selectedComponentName === e.object.name ? null : e.object.name);
            }
        }
    }["StageDirector.useCallback[handlePointerClick]"], [
        triggerPullTabAnimation,
        selectComponent,
        selectedComponentName
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$environments$2f$EnvironmentScene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnvironmentScene"], {
                environment: flavour.environment
            }, void 0, false, {
                fileName: "[project]/src/engine/StageDirector.tsx",
                lineNumber: 549,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: productRootRef,
                onPointerOver: handlePointerOver,
                onPointerOut: handlePointerOut,
                onClick: handlePointerClick,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                    fallback: null,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$models$2f$ProductAssembly$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductAssembly"], {
                            flavour: flavour,
                            onRigReady: handleRigReady
                        }, void 0, false, {
                            fileName: "[project]/src/engine/StageDirector.tsx",
                            lineNumber: 558,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$HotspotMarkers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HotspotMarkers"], {}, void 0, false, {
                            fileName: "[project]/src/engine/StageDirector.tsx",
                            lineNumber: 559,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$ExplodedAnnotations$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExplodedAnnotations"], {}, void 0, false, {
                            fileName: "[project]/src/engine/StageDirector.tsx",
                            lineNumber: 560,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/engine/StageDirector.tsx",
                    lineNumber: 557,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/engine/StageDirector.tsx",
                lineNumber: 551,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/engine/StageDirector.tsx",
        lineNumber: 548,
        columnNumber: 5
    }, this);
}
_s(StageDirector, "OTgOddj/BJNU93R0KCrcQDd7Jx0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = StageDirector;
var _c;
__turbopack_context__.k.register(_c, "StageDirector");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/engine/soundHooks.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/**
 * Optional, zero-dependency sound cue bus prepared for future user-initiated
 * Web Audio / sound design integration. Respects browser autoplay rules by
 * never creating an AudioContext or playing sound unless explicitly subscribed.
 */ __turbopack_context__.s([
    "emitSoundCue",
    ()=>emitSoundCue,
    "subscribeSoundCues",
    ()=>subscribeSoundCues
]);
const listeners = new Set();
function subscribeSoundCues(listener) {
    listeners.add(listener);
    return ()=>{
        listeners.delete(listener);
    };
}
function emitSoundCue(cue) {
    if (listeners.size === 0) return;
    listeners.forEach((fn)=>fn(cue));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/scene/ExplodedAnnotations.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExplodedAnnotations",
    ()=>ExplodedAnnotations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$Html$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/web/Html.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$explodedProductTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/timelines/explodedProductTimelines.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const ANNOTATIONS = [
    {
        id: 'ann-pull-tab',
        code: '01',
        label: 'PULL TAB',
        basePos: [
            0.012,
            0.082,
            0.0
        ],
        explodeOffset: [
            0,
            0.078,
            -0.008
        ],
        align: 'right'
    },
    {
        id: 'ann-top-rim',
        code: '02',
        label: 'TOP RIM',
        basePos: [
            -0.028,
            0.082,
            0.0
        ],
        explodeOffset: [
            0,
            0.048,
            0
        ],
        align: 'left'
    },
    {
        id: 'ann-claw',
        code: '03',
        label: 'CLAW EMBLEM',
        basePos: [
            0.018,
            0.016,
            0.034
        ],
        explodeOffset: [
            0,
            0.006,
            0.032
        ],
        align: 'right'
    },
    {
        id: 'ann-body',
        code: '04',
        label: 'ALUMINIUM BODY',
        basePos: [
            -0.034,
            -0.025,
            0.0
        ],
        explodeOffset: [
            0,
            -0.015,
            0
        ],
        align: 'left'
    }
];
function ExplodedAnnotations() {
    _s();
    const refs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    // Smoothly reveal annotations only during exploded state without React re-renders
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "ExplodedAnnotations.useFrame": ()=>{
            const e = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$explodedProductTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedExplosionState"].factor;
            const visible = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$explodedProductTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedExplosionState"].active && e > 0.4;
            const opacity = visible ? Math.min(1, (e - 0.4) / 0.35) : 0;
            for (const item of ANNOTATIONS){
                const el = refs.current[item.id];
                if (!el) continue;
                el.style.opacity = opacity.toFixed(2);
                el.style.transform = `translate3d(0, ${(1 - opacity) * 6}px, 0)`;
            }
        }
    }["ExplodedAnnotations.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        name: "Exploded_Annotations",
        children: ANNOTATIONS.map((item)=>{
            const pos = [
                item.basePos[0] + item.explodeOffset[0],
                item.basePos[1] + item.explodeOffset[1],
                item.basePos[2] + item.explodeOffset[2]
            ];
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$Html$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Html"], {
                position: pos,
                center: true,
                distanceFactor: 0.42,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: (el)=>{
                        refs.current[item.id] = el;
                    },
                    className: `exploded-callout is-${item.align}`,
                    style: {
                        opacity: 0
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "callout-line",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/scene/ExplodedAnnotations.tsx",
                            lineNumber: 86,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "callout-text",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "callout-code",
                                    children: item.code
                                }, void 0, false, {
                                    fileName: "[project]/src/scene/ExplodedAnnotations.tsx",
                                    lineNumber: 88,
                                    columnNumber: 17
                                }, this),
                                item.label
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/scene/ExplodedAnnotations.tsx",
                            lineNumber: 87,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/scene/ExplodedAnnotations.tsx",
                    lineNumber: 79,
                    columnNumber: 13
                }, this)
            }, item.id, false, {
                fileName: "[project]/src/scene/ExplodedAnnotations.tsx",
                lineNumber: 78,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/scene/ExplodedAnnotations.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_s(ExplodedAnnotations, "/HUsbemikPuyqe0UJdVVGNxMiZo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = ExplodedAnnotations;
var _c;
__turbopack_context__.k.register(_c, "ExplodedAnnotations");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/scene/HotspotMarkers.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HotspotMarkers",
    ()=>HotspotMarkers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$Html$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/web/Html.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hotspots.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$soundHooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/engine/soundHooks.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function HotspotMarkers() {
    _s();
    const activeHotspotId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "HotspotMarkers.useExperienceStore[activeHotspotId]": (s)=>s.activeHotspotId
    }["HotspotMarkers.useExperienceStore[activeHotspotId]"]);
    const openingPlayed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "HotspotMarkers.useExperienceStore[openingPlayed]": (s)=>s.openingPlayed
    }["HotspotMarkers.useExperienceStore[openingPlayed]"]);
    const selectHotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "HotspotMarkers.useExperienceStore[selectHotspot]": (s)=>s.selectHotspot
    }["HotspotMarkers.useExperienceStore[selectHotspot]"]);
    if (!openingPlayed) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        name: "Hotspot_Markers",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PRODUCT_HOTSPOTS"].map((spot, idx)=>{
            const isActive = spot.id === activeHotspotId;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$Html$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Html"], {
                position: spot.position,
                center: true,
                distanceFactor: 0.42,
                zIndexRange: [
                    10,
                    0
                ],
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: `hotspot-pin ${isActive ? 'is-active' : ''}`,
                    "aria-label": `Inspect ${spot.label}`,
                    "aria-pressed": isActive,
                    onClick: (e)=>{
                        e.stopPropagation();
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$soundHooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["emitSoundCue"])('hotspot-select');
                        selectHotspot(isActive ? null : spot.id);
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "hotspot-pulse",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/scene/HotspotMarkers.tsx",
                            lineNumber: 38,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "hotspot-index",
                            children: idx + 1
                        }, void 0, false, {
                            fileName: "[project]/src/scene/HotspotMarkers.tsx",
                            lineNumber: 39,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/scene/HotspotMarkers.tsx",
                    lineNumber: 27,
                    columnNumber: 13
                }, this)
            }, spot.id, false, {
                fileName: "[project]/src/scene/HotspotMarkers.tsx",
                lineNumber: 20,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/scene/HotspotMarkers.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_s(HotspotMarkers, "Myn8nXofoRfMD2DyUPVpxtR/b6o=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"]
    ];
});
_c = HotspotMarkers;
var _c;
__turbopack_context__.k.register(_c, "HotspotMarkers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/scene/environments/AtmosphericParticles.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AtmosphericParticles",
    ()=>AtmosphericParticles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function AtmosphericParticles({ accentColor }) {
    _s();
    const qualityTier = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "AtmosphericParticles.useExperienceStore[qualityTier]": (s)=>s.qualityTier
    }["AtmosphericParticles.useExperienceStore[qualityTier]"]);
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "AtmosphericParticles.useExperienceStore[reducedMotion]": (s)=>s.reducedMotion
    }["AtmosphericParticles.useExperienceStore[reducedMotion]"]);
    const pointsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const count = qualityTier === 'high' ? 60 : qualityTier === 'medium' ? 28 : 0;
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AtmosphericParticles.useMemo[geometry]": ()=>{
            if (count === 0) return null;
            const positions = new Float32Array(count * 3);
            for(let i = 0; i < count; i++){
                // Deterministic pseudo-random distribution around the studio volume
                const s1 = Math.sin(i * 12.9898) * 43758.5453;
                const s2 = Math.sin(i * 78.233) * 43758.5453;
                const s3 = Math.sin(i * 39.346) * 43758.5453;
                const r1 = s1 - Math.floor(s1);
                const r2 = s2 - Math.floor(s2);
                const r3 = s3 - Math.floor(s3);
                positions[i * 3] = (r1 - 0.5) * 0.65;
                positions[i * 3 + 1] = (r2 - 0.5) * 0.45;
                positions[i * 3 + 2] = (r3 - 0.5) * 0.5 - 0.08;
            }
            const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            geo.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](positions, 3));
            return geo;
        }
    }["AtmosphericParticles.useMemo[geometry]"], [
        count
    ]);
    const material = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AtmosphericParticles.useMemo[material]": ()=>{
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointsMaterial"]({
                size: 0.0022,
                color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](accentColor),
                transparent: true,
                opacity: 0.38,
                depthWrite: false,
                blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"]
            });
        }
    }["AtmosphericParticles.useMemo[material]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AtmosphericParticles.useEffect": ()=>{
            material.color.set(accentColor);
        }
    }["AtmosphericParticles.useEffect"], [
        accentColor,
        material
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AtmosphericParticles.useEffect": ()=>{
            return ({
                "AtmosphericParticles.useEffect": ()=>{
                    geometry?.dispose();
                }
            })["AtmosphericParticles.useEffect"];
        }
    }["AtmosphericParticles.useEffect"], [
        geometry
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AtmosphericParticles.useEffect": ()=>{
            return ({
                "AtmosphericParticles.useEffect": ()=>{
                    material.dispose();
                }
            })["AtmosphericParticles.useEffect"];
        }
    }["AtmosphericParticles.useEffect"], [
        material
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "AtmosphericParticles.useFrame": (state, delta)=>{
            if (!pointsRef.current || reducedMotion || count === 0) return;
            pointsRef.current.rotation.y += delta * 0.025;
            // Subtle camera-relative atmospheric drift
            pointsRef.current.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(pointsRef.current.position.x, state.pointer.x * 0.015, 1 - Math.exp(-delta * 2.5));
        }
    }["AtmosphericParticles.useFrame"]);
    if (!geometry || count === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("points", {
        ref: pointsRef,
        geometry: geometry,
        material: material
    }, void 0, false, {
        fileName: "[project]/src/scene/environments/AtmosphericParticles.tsx",
        lineNumber: 79,
        columnNumber: 10
    }, this);
}
_s(AtmosphericParticles, "ciG6NSVlyNxONLjvnhlXn1vfPCk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = AtmosphericParticles;
var _c;
__turbopack_context__.k.register(_c, "AtmosphericParticles");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/scene/environments/EnvironmentScene.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "EnvironmentScene",
    ()=>EnvironmentScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$ContactShadows$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/ContactShadows.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Environment.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Lightformer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/timelines/productTimelines.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$environments$2f$AtmosphericParticles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/environments/AtmosphericParticles.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
/**
 * Lightweight radial studio backdrop gradient (single draw call, zero postprocessing).
 */ function StudioBackdrop({ accentColor }) {
    _s();
    const matRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const uniforms = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StudioBackdrop.useMemo[uniforms]": ()=>({
                uAccent: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](accentColor)
                },
                uBase: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]('#050505')
                }
            })
    }["StudioBackdrop.useMemo[uniforms]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StudioBackdrop.useEffect": ()=>{
            if (!matRef.current) return;
            const target = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](accentColor);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(matRef.current.uniforms.uAccent.value, {
                r: target.r,
                g: target.g,
                b: target.b,
                duration: 0.85
            });
        }
    }["StudioBackdrop.useEffect"], [
        accentColor
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        position: [
            0,
            0.02,
            -0.55
        ],
        renderOrder: -10,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                args: [
                    3.2,
                    2.2
                ]
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("shaderMaterial", {
                ref: matRef,
                depthWrite: false,
                uniforms: uniforms,
                vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
                fragmentShader: `
          uniform vec3 uAccent;
          uniform vec3 uBase;
          varying vec2 vUv;
          void main() {
            float d = distance(vUv, vec2(0.52, 0.48));
            float glow = smoothstep(0.65, 0.0, d) * 0.14;
            vec3 col = mix(uBase, uAccent, glow);
            gl_FragColor = vec4(col, 1.0);
          }
        `
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(StudioBackdrop, "IG4mIedpqVfl/aAOwzkOIqfhamw=");
_c = StudioBackdrop;
function EnvironmentScene({ environment }) {
    _s1();
    const qualityTier = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "EnvironmentScene.useExperienceStore[qualityTier]": (s)=>s.qualityTier
    }["EnvironmentScene.useExperienceStore[qualityTier]"]);
    const keyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fillRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rimLeftRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rimRightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ambientRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bgRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fogRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const floorMatRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Base intensities smoothly interpolated on flavour change
    const baseIntensities = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        key: environment.lights.key.intensity * 0.85,
        rimLeft: environment.lights.rimLeft.intensity * 0.85,
        rimRight: environment.lights.rimRight.intensity * 0.85,
        ambient: environment.lights.ambientFill.intensity * 0.85,
        rimLeftColor: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](environment.lights.rimLeft.color)
    });
    const electricGreen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "EnvironmentScene.useMemo[electricGreen]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]('#95ff00')
    }["EnvironmentScene.useMemo[electricGreen]"], []);
    const scratchColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "EnvironmentScene.useMemo[scratchColor]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]()
    }["EnvironmentScene.useMemo[scratchColor]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnvironmentScene.useEffect": ()=>{
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "EnvironmentScene.useEffect.ctx": ()=>{
                    // Smoothly transition background, fog, and studio floor toward edition atmosphere
                    const bgTarget = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](environment.backgroundColor);
                    if (bgRef.current) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(bgRef.current, {
                            r: bgTarget.r,
                            g: bgTarget.g,
                            b: bgTarget.b,
                            duration: 0.85
                        });
                    }
                    if (fogRef.current) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(fogRef.current.color, {
                            r: bgTarget.r,
                            g: bgTarget.g,
                            b: bgTarget.b,
                            duration: 0.85
                        });
                    }
                    if (floorMatRef.current) {
                        const floorTarget = bgTarget.clone().offsetHSL(0, 0, 0.04);
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(floorMatRef.current.color, {
                            r: floorTarget.r,
                            g: floorTarget.g,
                            b: floorTarget.b,
                            duration: 0.85
                        });
                    }
                    if (keyRef.current) {
                        const targetColor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](environment.lights.key.color);
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(keyRef.current.color, {
                            r: targetColor.r,
                            g: targetColor.g,
                            b: targetColor.b,
                            duration: 0.8
                        });
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(baseIntensities.current, {
                            key: environment.lights.key.intensity * 0.85,
                            duration: 0.8
                        });
                    }
                    if (rimLeftRef.current) {
                        const targetColor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](environment.lights.rimLeft.color);
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(baseIntensities.current.rimLeftColor, {
                            r: targetColor.r,
                            g: targetColor.g,
                            b: targetColor.b,
                            duration: 0.8
                        });
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(baseIntensities.current, {
                            rimLeft: environment.lights.rimLeft.intensity * 0.85,
                            duration: 0.8
                        });
                    }
                    if (rimRightRef.current) {
                        const targetColor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](environment.lights.rimRight.color);
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(rimRightRef.current.color, {
                            r: targetColor.r,
                            g: targetColor.g,
                            b: targetColor.b,
                            duration: 0.8
                        });
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(baseIntensities.current, {
                            rimRight: environment.lights.rimRight.intensity * 0.85,
                            duration: 0.8
                        });
                    }
                    if (ambientRef.current) {
                        const targetColor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](environment.lights.ambientFill.color);
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(ambientRef.current.color, {
                            r: targetColor.r,
                            g: targetColor.g,
                            b: targetColor.b,
                            duration: 0.8
                        });
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(baseIntensities.current, {
                            ambient: environment.lights.ambientFill.intensity * 0.85,
                            duration: 0.8
                        });
                    }
                }
            }["EnvironmentScene.useEffect.ctx"]);
            return ({
                "EnvironmentScene.useEffect": ()=>ctx.revert()
            })["EnvironmentScene.useEffect"];
        }
    }["EnvironmentScene.useEffect"], [
        environment
    ]);
    // Apply GSAP lighting choreography scales & green energy pulse without React re-renders
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "EnvironmentScene.useFrame": ()=>{
            if (keyRef.current) {
                keyRef.current.intensity = baseIntensities.current.key * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedLightingRig"].keyScale;
            }
            if (fillRef.current) {
                fillRef.current.intensity = 0.5 * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedLightingRig"].fillScale;
            }
            if (ambientRef.current) {
                ambientRef.current.intensity = baseIntensities.current.ambient * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedLightingRig"].ambientScale;
            }
            if (rimLeftRef.current) {
                rimLeftRef.current.intensity = baseIntensities.current.rimLeft * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedLightingRig"].rimScale;
                scratchColor.copy(baseIntensities.current.rimLeftColor).lerp(electricGreen, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedLightingRig"].greenEnergyPulse);
                rimLeftRef.current.color.copy(scratchColor);
            }
            if (rimRightRef.current) {
                rimRightRef.current.intensity = baseIntensities.current.rimRight * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedLightingRig"].rimScale;
            }
        }
    }["EnvironmentScene.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("color", {
                ref: bgRef,
                attach: "background",
                args: [
                    '#050505'
                ]
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fogExp2", {
                ref: fogRef,
                attach: "fog",
                args: [
                    '#050505',
                    environment.fogDensity
                ]
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 209,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StudioBackdrop, {
                accentColor: environment.backdropAccentColor
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 211,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$environments$2f$AtmosphericParticles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AtmosphericParticles"], {
                accentColor: environment.backdropAccentColor
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 212,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                rotation: [
                    -Math.PI / 2,
                    0,
                    0
                ],
                position: [
                    0,
                    -0.085,
                    0
                ],
                receiveShadow: qualityTier !== 'low',
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                        args: [
                            1.4,
                            48
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                        lineNumber: 220,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        ref: floorMatRef,
                        color: "#101010",
                        roughness: 0.58,
                        metalness: 0.18
                    }, void 0, false, {
                        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                        lineNumber: 221,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                ref: ambientRef,
                color: environment.lights.ambientFill.color,
                intensity: environment.lights.ambientFill.intensity * 0.85
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                ref: keyRef,
                position: [
                    0.35,
                    0.42,
                    0.45
                ],
                color: environment.lights.key.color,
                intensity: environment.lights.key.intensity * 0.85,
                castShadow: qualityTier !== 'low',
                "shadow-mapSize-width": qualityTier === 'high' ? 1024 : 512,
                "shadow-mapSize-height": qualityTier === 'high' ? 1024 : 512,
                "shadow-bias": -0.0004,
                "shadow-normalBias": 0.01
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                ref: fillRef,
                position: [
                    -0.4,
                    0.15,
                    0.35
                ],
                color: "#cbd5e1",
                intensity: 0.5
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 249,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("spotLight", {
                ref: rimLeftRef,
                position: environment.lights.rimLeft.position,
                color: environment.lights.rimLeft.color,
                intensity: environment.lights.rimLeft.intensity * 0.85,
                angle: 0.55,
                penumbra: 0.85
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 257,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("spotLight", {
                ref: rimRightRef,
                position: environment.lights.rimRight.position,
                color: environment.lights.rimRight.color,
                intensity: environment.lights.rimRight.intensity * 0.85,
                angle: 0.55,
                penumbra: 0.85
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Environment"], {
                resolution: qualityTier === 'high' ? 256 : 128,
                environmentIntensity: Math.min(environment.hdriIntensity, 0.85),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 1.6,
                        color: "#ffffff",
                        position: [
                            0,
                            3.5,
                            1.5
                        ],
                        scale: [
                            5,
                            1.8,
                            1
                        ],
                        rotation: [
                            Math.PI / 3,
                            0,
                            0
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                        lineNumber: 280,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 1.85,
                        color: environment.lights.rimLeft.color,
                        position: [
                            -3.2,
                            0.4,
                            0.8
                        ],
                        scale: [
                            1.4,
                            6,
                            1
                        ],
                        rotation: [
                            0,
                            Math.PI / 2.3,
                            0
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                        lineNumber: 288,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 1.75,
                        color: environment.lights.rimRight.color,
                        position: [
                            3.2,
                            0.4,
                            0.8
                        ],
                        scale: [
                            1.4,
                            6,
                            1
                        ],
                        rotation: [
                            0,
                            -Math.PI / 2.3,
                            0
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                        lineNumber: 296,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 0.45,
                        color: "#e2e8f0",
                        position: [
                            0,
                            -2.5,
                            2.0
                        ],
                        scale: [
                            4,
                            2,
                            1
                        ],
                        rotation: [
                            -Math.PI / 3,
                            0,
                            0
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                        lineNumber: 304,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 276,
                columnNumber: 7
            }, this),
            qualityTier !== 'low' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$ContactShadows$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContactShadows"], {
                position: [
                    0,
                    -0.0842,
                    0
                ],
                opacity: 0.65,
                scale: 0.6,
                blur: 2.2,
                far: 0.25,
                resolution: qualityTier === 'high' ? 512 : 256
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 315,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
        lineNumber: 207,
        columnNumber: 5
    }, this);
}
_s1(EnvironmentScene, "covHUOfwMBQyj5YIgPntzta9nfk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c1 = EnvironmentScene;
var _c, _c1;
__turbopack_context__.k.register(_c, "StudioBackdrop");
__turbopack_context__.k.register(_c1, "EnvironmentScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/scene/materials/canMaterials.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "applyFlavourMaterialOverrides",
    ()=>applyFlavourMaterialOverrides,
    "disposeCachedTextures",
    ()=>disposeCachedTextures,
    "preloadAllFlavourTextures",
    ()=>preloadAllFlavourTextures,
    "preloadFlavourTextures",
    ()=>preloadFlavourTextures
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
const textureLoader = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TextureLoader"]();
const texturePromiseCache = new Map();
const resolvedTextures = new Set();
function loadGltfTexture(url, colorSpace, options) {
    const repeatKey = options?.repeat ? options.repeat.join(',') : '1,1';
    const key = `${url}|${colorSpace}|${repeatKey}`;
    const existing = texturePromiseCache.get(key);
    if (existing) return existing;
    const promise = new Promise((resolve, reject)=>{
        textureLoader.load(url, (tex)=>{
            // glTF 2.0 UVs use top-left origin (flipY = false)
            tex.flipY = false;
            tex.colorSpace = colorSpace;
            if (options?.anisotropy) {
                tex.anisotropy = options.anisotropy;
            }
            if (options?.repeat) {
                tex.wrapS = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
                tex.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
                tex.repeat.set(options.repeat[0], options.repeat[1]);
            }
            tex.needsUpdate = true;
            resolvedTextures.add(tex);
            resolve(tex);
        }, undefined, (err)=>{
            texturePromiseCache.delete(key);
            reject(err);
        });
    });
    texturePromiseCache.set(key, promise);
    return promise;
}
function preloadFlavourTextures(assets) {
    if (!assets?.textures) return;
    const { albedo, metallicRoughness, normal, clawAlbedo } = assets.textures;
    if (albedo) void loadGltfTexture(albedo, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"], {
        anisotropy: 4
    });
    if (metallicRoughness) void loadGltfTexture(metallicRoughness, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"]);
    if (normal) void loadGltfTexture(normal, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"], {
        anisotropy: 4
    });
    if (clawAlbedo) void loadGltfTexture(clawAlbedo, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"], {
        anisotropy: 4
    });
}
function preloadAllFlavourTextures(flavours) {
    flavours.forEach((f)=>preloadFlavourTextures(f.assets));
}
function disposeCachedTextures() {
    resolvedTextures.forEach((tex)=>tex.dispose());
    resolvedTextures.clear();
    texturePromiseCache.clear();
}
async function applyFlavourMaterialOverrides(materials, spec, assets, isCancelled) {
    const cancelled = ()=>Boolean(isCancelled?.());
    // 1. Apply shared static textures once per material instance
    const metalMat = materials['Mat_Can_Metal'];
    if (metalMat && metalMat instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"] && !metalMat.userData.sharedInitialized) {
        const [alb, rgh, nrm] = await Promise.all([
            loadGltfTexture('/textures/shared/metal_brushed_albedo.webp', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"], {
                repeat: [
                    4,
                    4
                ]
            }),
            loadGltfTexture('/textures/shared/metal_brushed_roughness.webp', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"], {
                repeat: [
                    4,
                    4
                ]
            }),
            loadGltfTexture('/textures/shared/metal_brushed_normal.webp', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"], {
                repeat: [
                    4,
                    4
                ]
            })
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
    if (condensationMat && condensationMat instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"] && !condensationMat.userData.sharedInitialized) {
        const [cAlb, cRgh, cNrm] = await Promise.all([
            loadGltfTexture('/textures/shared/condensation_albedo_v2.webp', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"], {
                repeat: [
                    2,
                    1.5
                ]
            }),
            loadGltfTexture('/textures/shared/condensation_roughness_v2.webp', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"], {
                repeat: [
                    2,
                    1.5
                ]
            }),
            loadGltfTexture('/textures/shared/condensation_normal_v2.webp', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"], {
                repeat: [
                    2,
                    1.5
                ]
            })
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
    if (labelMat && labelMat instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]) {
        const [alb, mr, nrm] = await Promise.all([
            assets?.textures?.albedo ? loadGltfTexture(assets.textures.albedo, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"], {
                anisotropy: 4
            }) : Promise.resolve(null),
            assets?.textures?.metallicRoughness ? loadGltfTexture(assets.textures.metallicRoughness, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"]) : Promise.resolve(null),
            assets?.textures?.normal ? loadGltfTexture(assets.textures.normal, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"], {
                anisotropy: 4
            }) : Promise.resolve(null)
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
    if (clawMat && clawMat instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]) {
        const [clawRgh, clawNrm, clawAlb] = await Promise.all([
            loadGltfTexture('/textures/shared/claw_roughness.webp', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"]),
            loadGltfTexture('/textures/shared/claw_normal.webp', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoColorSpace"]),
            assets?.textures?.clawAlbedo ? loadGltfTexture(assets.textures.clawAlbedo, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"], {
                anisotropy: 4
            }) : Promise.resolve(null)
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/scene/models/ProductAssembly.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProductAssembly",
    ()=>ProductAssembly
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Gltf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Gltf.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$materials$2f$canMaterials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/materials/canMaterials.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
class ModelErrorBoundary extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Component"] {
    state = {
        hasError: false
    };
    static getDerivedStateFromError() {
        return {
            hasError: true
        };
    }
    componentDidCatch(error) {
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState().setAssetStatus('missing-glb', `Missing Blender asset (${this.props.canGlb}): ${error.message}`);
    }
    render() {
        if (this.state.hasError) {
            return null;
        }
        return this.props.children;
    }
}
function LoadedCanModel({ flavour, onRigReady }) {
    _s();
    const gltf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Gltf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGLTF"])(flavour.assets.canGlb);
    const setAssetStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "LoadedCanModel.useExperienceStore[setAssetStatus]": (s)=>s.setAssetStatus
    }["LoadedCanModel.useExperienceStore[setAssetStatus]"]);
    const handles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LoadedCanModel.useMemo[handles]": ()=>{
            const scene = gltf.scene;
            const canCondensation = scene.getObjectByName('Can_Condensation') ?? null;
            scene.traverse({
                "LoadedCanModel.useMemo[handles]": (obj)=>{
                    if (obj.isMesh) {
                        const isCondensation = obj.name === 'Can_Condensation';
                        obj.castShadow = !isCondensation;
                        obj.receiveShadow = !isCondensation;
                    }
                }
            }["LoadedCanModel.useMemo[handles]"]);
            const canRoot = scene.getObjectByName('Can_Root') ?? scene;
            const canBody = scene.getObjectByName('Can_Body') ?? null;
            const canTopRim = scene.getObjectByName('Can_TopRim') ?? null;
            const canPullTab = scene.getObjectByName('Can_PullTab') ?? null;
            const canClawEmblem = scene.getObjectByName('Can_ClawEmblem') ?? null;
            const initialTransforms = {};
            [
                canBody,
                canTopRim,
                canPullTab,
                canCondensation,
                canClawEmblem
            ].forEach({
                "LoadedCanModel.useMemo[handles]": (obj)=>{
                    if (obj) {
                        initialTransforms[obj.name] = {
                            position: [
                                obj.position.x,
                                obj.position.y,
                                obj.position.z
                            ],
                            rotation: [
                                obj.rotation.x,
                                obj.rotation.y,
                                obj.rotation.z
                            ]
                        };
                    }
                }
            }["LoadedCanModel.useMemo[handles]"]);
            return {
                canRoot,
                canBody,
                canTopRim,
                canPullTab,
                canCondensation,
                canClawEmblem,
                initialTransforms
            };
        }
    }["LoadedCanModel.useMemo[handles]"], [
        gltf.scene
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LoadedCanModel.useEffect": ()=>{
            onRigReady?.(handles);
        }
    }["LoadedCanModel.useEffect"], [
        handles,
        onRigReady
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LoadedCanModel.useEffect": ()=>{
            let cancelled = false;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$materials$2f$canMaterials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyFlavourMaterialOverrides"])(gltf.materials, flavour.materials, flavour.assets, {
                "LoadedCanModel.useEffect": ()=>cancelled
            }["LoadedCanModel.useEffect"]).then({
                "LoadedCanModel.useEffect": ()=>{
                    if (!cancelled) setAssetStatus('ready', null);
                }
            }["LoadedCanModel.useEffect"]).catch({
                "LoadedCanModel.useEffect": (err)=>{
                    if (!cancelled) setAssetStatus('error', err.message);
                }
            }["LoadedCanModel.useEffect"]);
            return ({
                "LoadedCanModel.useEffect": ()=>{
                    cancelled = true;
                }
            })["LoadedCanModel.useEffect"];
        }
    }["LoadedCanModel.useEffect"], [
        gltf.materials,
        flavour.materials,
        flavour.assets,
        setAssetStatus
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("primitive", {
        object: gltf.scene
    }, void 0, false, {
        fileName: "[project]/src/scene/models/ProductAssembly.tsx",
        lineNumber: 142,
        columnNumber: 10
    }, this);
}
_s(LoadedCanModel, "WaYTPK5wI/Ot2FKh4MwE2pJPKW4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Gltf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGLTF"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"]
    ];
});
_c = LoadedCanModel;
function ProductAssembly({ flavour, onRigReady }) {
    _s1();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductAssembly.useEffect": ()=>{
            return ({
                "ProductAssembly.useEffect": ()=>{
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$materials$2f$canMaterials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["disposeCachedTextures"])();
                }
            })["ProductAssembly.useEffect"];
        }
    }["ProductAssembly.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductAssembly.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            const adjacent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAdjacentFlavours"])(flavour.id);
            const preload = {
                "ProductAssembly.useEffect.preload": ()=>{
                    adjacent.forEach({
                        "ProductAssembly.useEffect.preload": (f)=>{
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$materials$2f$canMaterials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["preloadFlavourTextures"])(f.assets);
                        }
                    }["ProductAssembly.useEffect.preload"]);
                }
            }["ProductAssembly.useEffect.preload"];
            if ('requestIdleCallback' in window) {
                const id = window.requestIdleCallback(preload);
                return ({
                    "ProductAssembly.useEffect": ()=>window.cancelIdleCallback(id)
                })["ProductAssembly.useEffect"];
            }
            const timer = setTimeout(preload, 350);
            return ({
                "ProductAssembly.useEffect": ()=>clearTimeout(timer)
            })["ProductAssembly.useEffect"];
        }
    }["ProductAssembly.useEffect"], [
        flavour.id
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ModelErrorBoundary, {
        flavourId: flavour.id,
        canGlb: flavour.assets.canGlb,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LoadedCanModel, {
            flavour: flavour,
            onRigReady: onRigReady
        }, void 0, false, {
            fileName: "[project]/src/scene/models/ProductAssembly.tsx",
            lineNumber: 181,
            columnNumber: 7
        }, this)
    }, flavour.assets.canGlb, false, {
        fileName: "[project]/src/scene/models/ProductAssembly.tsx",
        lineNumber: 176,
        columnNumber: 5
    }, this);
}
_s1(ProductAssembly, "3ubReDTFssvu4DHeldAg55cW/CI=");
_c1 = ProductAssembly;
var _c, _c1;
__turbopack_context__.k.register(_c, "LoadedCanModel");
__turbopack_context__.k.register(_c1, "ProductAssembly");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/timelines/explodedProductTimelines.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "applyExplodedTransforms",
    ()=>applyExplodedTransforms,
    "createFiveEditionExplodedTrigger",
    ()=>createFiveEditionExplodedTrigger,
    "restoreAssembledTransforms",
    ()=>restoreAssembledTransforms,
    "sharedExplosionState",
    ()=>sharedExplosionState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/timelines/productTimelines.ts [app-client] (ecmascript)");
;
;
;
if ("TURBOPACK compile-time truthy", 1) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
}
const sharedExplosionState = {
    factor: 0,
    active: false
};
function restoreAssembledTransforms(handles) {
    sharedExplosionState.factor = 0;
    const map = [
        [
            handles.canBody,
            'Can_Body'
        ],
        [
            handles.canTopRim,
            'Can_TopRim'
        ],
        [
            handles.canPullTab,
            'Can_PullTab'
        ],
        [
            handles.canCondensation,
            'Can_Condensation'
        ],
        [
            handles.canClawEmblem,
            'Can_ClawEmblem'
        ]
    ];
    for (const [obj, name] of map){
        const init = handles.initialTransforms[name];
        if (!obj || !init) continue;
        obj.position.set(init.position[0], init.position[1], init.position[2]);
        obj.rotation.set(init.rotation[0], init.rotation[1], init.rotation[2]);
        obj.scale.set(1, 1, 1);
    }
}
function applyExplodedTransforms(handles, explosionFactor, isMobile, reducedMotion) {
    const clamped = Math.max(0, Math.min(1, explosionFactor));
    sharedExplosionState.factor = clamped;
    const scale = reducedMotion ? 0.25 : isMobile ? 0.72 : 1.0;
    const e = clamped * scale;
    const bodyInit = handles.initialTransforms['Can_Body'];
    const topRimInit = handles.initialTransforms['Can_TopRim'];
    const pullTabInit = handles.initialTransforms['Can_PullTab'];
    const condInit = handles.initialTransforms['Can_Condensation'];
    const clawInit = handles.initialTransforms['Can_ClawEmblem'];
    if (handles.canBody && bodyInit) {
        handles.canBody.position.set(bodyInit.position[0], bodyInit.position[1] - 0.015 * e, bodyInit.position[2]);
        handles.canBody.rotation.set(bodyInit.rotation[0], bodyInit.rotation[1] - 0.08 * e, bodyInit.rotation[2]);
    }
    if (handles.canTopRim && topRimInit) {
        handles.canTopRim.position.set(topRimInit.position[0], topRimInit.position[1] + 0.048 * e, topRimInit.position[2]);
        handles.canTopRim.rotation.set(topRimInit.rotation[0], topRimInit.rotation[1] + 0.18 * e, topRimInit.rotation[2]);
    }
    if (handles.canPullTab && pullTabInit) {
        handles.canPullTab.position.set(pullTabInit.position[0], pullTabInit.position[1] + 0.078 * e, pullTabInit.position[2] - 0.008 * e);
        handles.canPullTab.rotation.set(pullTabInit.rotation[0] - 0.26 * e, pullTabInit.rotation[1] + 0.12 * e, pullTabInit.rotation[2]);
    }
    if (handles.canClawEmblem && clawInit) {
        handles.canClawEmblem.position.set(clawInit.position[0], clawInit.position[1] + 0.006 * e, clawInit.position[2] + 0.032 * e);
    }
    if (handles.canCondensation && condInit) {
        const s = 1 + 0.05 * e;
        handles.canCondensation.position.set(condInit.position[0], condInit.position[1] + 0.008 * e, condInit.position[2] - 0.016 * e);
        handles.canCondensation.scale.set(s, 1 + 0.015 * e, s);
    }
}
function createFiveEditionExplodedTrigger(triggerElement, handles, rootGroup, cameraGoal, viewportWidth, viewportHeight, editionCount, reducedMotion, canDriveScene, onEditionChange, onActiveChange) {
    const isMobile = viewportWidth < 640;
    const heroGoal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCameraPresetGoal"])('three-quarter', viewportWidth, viewportHeight);
    let lastEdition = -1;
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
        trigger: triggerElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.85,
        onEnter: ()=>{
            sharedExplosionState.active = true;
            onActiveChange(true);
        },
        onEnterBack: ()=>{
            sharedExplosionState.active = true;
            onActiveChange(true);
        },
        onLeave: ()=>{
            sharedExplosionState.active = false;
            restoreAssembledTransforms(handles);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedLightingRig"].rimScale = 1.0;
            onActiveChange(false);
        },
        onLeaveBack: ()=>{
            sharedExplosionState.active = false;
            restoreAssembledTransforms(handles);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedLightingRig"].rimScale = 1.0;
            onActiveChange(false);
        },
        onUpdate: (self)=>{
            if (!canDriveScene()) return;
            const p = Math.min(0.9999, Math.max(0, self.progress));
            const scaled = p * editionCount;
            const editionIndex = Math.min(editionCount - 1, Math.floor(scaled));
            const localT = scaled - editionIndex;
            if (editionIndex !== lastEdition) {
                lastEdition = editionIndex;
                onEditionChange(editionIndex);
            }
            let e = 0;
            let orbitY = -0.22;
            let camZScale = 1.0;
            let camYOffset = 0.0;
            let lookY = 0.0;
            let rimBoost = 1.0;
            if (localT < 0.12) {
                // A. Product Introduction (three-quarter hero)
                e = 0;
                orbitY = -0.22;
            } else if (localT < 0.26) {
                // B. Product Detail (push toward branding)
                const t = (localT - 0.12) / 0.14;
                e = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].parseEase('power2.out')(t) * 0.15;
                orbitY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(-0.22, -0.06, t);
                camZScale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.0, 0.84, t);
                rimBoost = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.0, 1.15, t);
            } else if (localT < 0.42) {
                // C. Macro Presentation (claw emblem & metallic details)
                const t = (localT - 0.26) / 0.16;
                e = 0.15 + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].parseEase('power2.inOut')(t) * 0.3;
                orbitY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(-0.06, -0.14, t);
                camZScale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.84, isMobile ? 0.86 : 0.74, t);
                camYOffset = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.0, 0.025, t);
                lookY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.0, 0.02, t);
                rimBoost = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.15, 1.28, t);
            } else if (localT < 0.62) {
                // D. Engineering Presentation (separated component relationships)
                const t = (localT - 0.42) / 0.2;
                e = 0.45 + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].parseEase('power3.out')(t) * 0.55;
                orbitY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(-0.14, -0.52, t);
                camZScale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(isMobile ? 0.86 : 0.74, 0.96, t);
                camYOffset = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.025, 0.045, t);
                lookY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.02, 0.015, t);
                rimBoost = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.28, 1.45, t);
            } else if (localT < 0.80) {
                // E. Exploded Hero (wide composition + annotations visible)
                const t = (localT - 0.62) / 0.18;
                e = 1.0;
                orbitY = reducedMotion ? -0.32 : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(-0.52, 0.38, t);
                camZScale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.96, 1.06, t);
                camYOffset = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.045, 0.03, t);
                lookY = 0.012;
                rimBoost = 1.4;
            } else {
                // F. Reassembly (exact return to original transforms)
                const t = (localT - 0.8) / 0.2;
                e = 1.0 - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].parseEase('power3.inOut')(t);
                orbitY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(reducedMotion ? -0.32 : 0.38, -0.22, t);
                camZScale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.06, 1.0, t);
                camYOffset = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.03, 0.0, t);
                lookY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.012, 0.0, t);
                rimBoost = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.4, 1.0, t);
            }
            applyExplodedTransforms(handles, e, isMobile, reducedMotion);
            rootGroup.rotation.y = orbitY;
            rootGroup.rotation.x = 0.05;
            cameraGoal.x = heroGoal.x * (isMobile ? 0.6 : 0.9);
            cameraGoal.y = heroGoal.y + camYOffset;
            cameraGoal.z = heroGoal.z * camZScale;
            cameraGoal.lookX = heroGoal.lookX;
            cameraGoal.lookY = lookY;
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedLightingRig"].rimScale = rimBoost;
        }
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/timelines/productTimelines.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createScrollStoryTrigger",
    ()=>createScrollStoryTrigger,
    "getCameraPresetGoal",
    ()=>getCameraPresetGoal,
    "playAssemblyShowcaseTimeline",
    ()=>playAssemblyShowcaseTimeline,
    "playCameraPresetTimeline",
    ()=>playCameraPresetTimeline,
    "playFlavourEnterTimeline",
    ()=>playFlavourEnterTimeline,
    "playFlavourExitTimeline",
    ()=>playFlavourExitTimeline,
    "playOpeningSequenceTimeline",
    ()=>playOpeningSequenceTimeline,
    "playPullTabInteractionTimeline",
    ()=>playPullTabInteractionTimeline,
    "sharedLightingRig",
    ()=>sharedLightingRig
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
;
;
if ("TURBOPACK compile-time truthy", 1) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
}
const sharedLightingRig = {
    keyScale: 1,
    fillScale: 1,
    rimScale: 1,
    ambientScale: 1,
    greenEnergyPulse: 0
};
function getCameraPresetGoal(preset, viewportWidth, viewportHeight) {
    const aspect = viewportWidth / Math.max(viewportHeight, 1);
    const baseDist = viewportWidth < 640 ? 0.52 : viewportWidth < 1024 ? 0.43 : viewportWidth < 1440 ? 0.36 : 0.33;
    const editorialOffsetX = aspect >= 1.2 && preset !== 'macro' ? -0.042 : 0;
    switch(preset){
        case 'three-quarter':
            return {
                x: editorialOffsetX + baseDist * 0.42,
                y: 0.045,
                z: baseDist * 0.88,
                lookX: editorialOffsetX,
                lookY: 0.0
            };
        case 'side':
            return {
                x: baseDist * 0.92,
                y: 0.02,
                z: baseDist * 0.22,
                lookX: editorialOffsetX,
                lookY: 0.0
            };
        case 'back':
            return {
                x: editorialOffsetX,
                y: 0.02,
                z: -baseDist,
                lookX: editorialOffsetX,
                lookY: 0.0
            };
        case 'macro':
            return {
                x: 0.032,
                y: 0.042,
                z: viewportWidth < 640 ? 0.21 : 0.165,
                lookX: 0.0,
                lookY: 0.028
            };
        case 'front':
        default:
            return {
                x: editorialOffsetX,
                y: 0.015,
                z: baseDist,
                lookX: editorialOffsetX,
                lookY: 0.0
            };
    }
}
function playOpeningSequenceTimeline(rootGroup, cameraGoal, viewportWidth, viewportHeight, reducedMotion, onComplete) {
    const frontGoal = getCameraPresetGoal('front', viewportWidth, viewportHeight);
    const heroGoal = getCameraPresetGoal('three-quarter', viewportWidth, viewportHeight);
    const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
        onComplete
    });
    if (reducedMotion) {
        rootGroup.position.set(0, 0, 0);
        rootGroup.rotation.set(0.04, -0.2, 0.02);
        rootGroup.scale.set(1, 1, 1);
        Object.assign(cameraGoal, heroGoal);
        sharedLightingRig.keyScale = 1;
        sharedLightingRig.fillScale = 1;
        sharedLightingRig.rimScale = 1;
        sharedLightingRig.ambientScale = 1;
        sharedLightingRig.greenEnergyPulse = 0;
        return tl;
    }
    // Scene A: Darkness
    rootGroup.position.set(0, -0.045, 0);
    rootGroup.rotation.set(0.08, -Math.PI * 0.72, 0.04);
    rootGroup.scale.set(0.9, 0.9, 0.9);
    cameraGoal.x = frontGoal.x - 0.1;
    cameraGoal.y = 0.09;
    cameraGoal.z = frontGoal.z * 1.32;
    cameraGoal.lookX = frontGoal.lookX;
    cameraGoal.lookY = 0.0;
    sharedLightingRig.keyScale = 0.04;
    sharedLightingRig.fillScale = 0.05;
    sharedLightingRig.rimScale = 0.25;
    sharedLightingRig.ambientScale = 0.08;
    sharedLightingRig.greenEnergyPulse = 0.0;
    // Scene A -> Scene B: Energy Introduction
    tl.to(rootGroup.position, {
        y: -0.01,
        duration: 0.85,
        ease: 'power2.out'
    }).to(rootGroup.scale, {
        x: 0.97,
        y: 0.97,
        z: 0.97,
        duration: 0.85,
        ease: 'power2.out'
    }, '<').to(sharedLightingRig, {
        rimScale: 1.65,
        greenEnergyPulse: 1.0,
        duration: 0.9,
        ease: 'power2.inOut'
    }, '<').to(cameraGoal, {
        z: frontGoal.z * 1.12,
        y: 0.035,
        duration: 0.9,
        ease: 'power2.out'
    }, '<')// Scene C: Product Reveal -> camera push-in & front claw/branding illumination
    .to(rootGroup.position, {
        y: 0,
        duration: 1.1,
        ease: 'power3.inOut'
    }).to(rootGroup.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.1,
        ease: 'power3.inOut'
    }, '<').to(rootGroup.rotation, {
        x: 0.04,
        y: -0.04,
        z: 0.01,
        duration: 1.15,
        ease: 'power3.inOut'
    }, '<').to(cameraGoal, {
        x: frontGoal.x,
        y: frontGoal.y,
        z: frontGoal.z,
        duration: 1.15,
        ease: 'power3.inOut'
    }, '<').to(sharedLightingRig, {
        keyScale: 1.0,
        fillScale: 1.0,
        ambientScale: 1.0,
        duration: 1.0,
        ease: 'power2.out'
    }, '<')// Scene D: Hero Presentation -> settle into three-quarter hero composition
    .to(rootGroup.rotation, {
        x: 0.05,
        y: -0.22,
        z: 0.02,
        duration: 1.0,
        ease: 'power2.inOut'
    }).to(cameraGoal, {
        x: heroGoal.x,
        y: heroGoal.y,
        z: heroGoal.z,
        lookX: heroGoal.lookX,
        lookY: heroGoal.lookY,
        duration: 1.0,
        ease: 'power2.inOut'
    }, '<').to(sharedLightingRig, {
        rimScale: 1.0,
        greenEnergyPulse: 0.0,
        duration: 0.9,
        ease: 'power2.out'
    }, '<');
    return tl;
}
function playAssemblyShowcaseTimeline(handles, rootGroup, cameraGoal, viewportWidth, viewportHeight, reducedMotion, onComplete) {
    const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
        onComplete
    });
    const heroGoal = getCameraPresetGoal('three-quarter', viewportWidth, viewportHeight);
    if (reducedMotion) {
        return tl;
    }
    const topRimInit = handles.initialTransforms['Can_TopRim'];
    const pullTabInit = handles.initialTransforms['Can_PullTab'];
    const clawInit = handles.initialTransforms['Can_ClawEmblem'];
    // 1. Move camera closer & orient for 3/4 assembly inspection
    tl.to(cameraGoal, {
        x: heroGoal.x * 0.85,
        y: 0.065,
        z: heroGoal.z * 0.92,
        lookX: heroGoal.lookX,
        lookY: 0.015,
        duration: 0.7,
        ease: 'power3.inOut'
    }).to(rootGroup.rotation, {
        x: 0.06,
        y: -0.35,
        z: 0.0,
        duration: 0.7,
        ease: 'power3.inOut'
    }, '<');
    // 2. Separate components along controlled axes without intersecting
    if (handles.canTopRim && topRimInit) {
        tl.to(handles.canTopRim.position, {
            y: topRimInit.position[1] + 0.032,
            duration: 0.85,
            ease: 'power3.out'
        }, '<');
    }
    if (handles.canPullTab && pullTabInit) {
        tl.to(handles.canPullTab.position, {
            y: pullTabInit.position[1] + 0.052,
            duration: 0.85,
            ease: 'power3.out'
        }, '<').to(handles.canPullTab.rotation, {
            x: pullTabInit.rotation[0] - 0.18,
            duration: 0.85,
            ease: 'power3.out'
        }, '<');
    }
    if (handles.canClawEmblem && clawInit) {
        tl.to(handles.canClawEmblem.position, {
            z: clawInit.position[2] + 0.022,
            duration: 0.85,
            ease: 'power3.out'
        }, '<');
    }
    // 3. Subtle inspection orbit & rim boost
    tl.to(sharedLightingRig, {
        rimScale: 1.35,
        greenEnergyPulse: 0.45,
        duration: 0.8,
        ease: 'sine.inOut'
    }, '<').to(rootGroup.rotation, {
        y: 0.25,
        duration: 1.4,
        ease: 'sine.inOut'
    });
    // 4. Reassemble cleanly back to exact stored initialTransforms
    if (handles.canTopRim && topRimInit) {
        tl.to(handles.canTopRim.position, {
            x: topRimInit.position[0],
            y: topRimInit.position[1],
            z: topRimInit.position[2],
            duration: 0.75,
            ease: 'power3.inOut'
        });
    }
    if (handles.canPullTab && pullTabInit) {
        tl.to(handles.canPullTab.position, {
            x: pullTabInit.position[0],
            y: pullTabInit.position[1],
            z: pullTabInit.position[2],
            duration: 0.75,
            ease: 'power3.inOut'
        }, '<').to(handles.canPullTab.rotation, {
            x: pullTabInit.rotation[0],
            y: pullTabInit.rotation[1],
            z: pullTabInit.rotation[2],
            duration: 0.75,
            ease: 'power3.inOut'
        }, '<');
    }
    if (handles.canClawEmblem && clawInit) {
        tl.to(handles.canClawEmblem.position, {
            x: clawInit.position[0],
            y: clawInit.position[1],
            z: clawInit.position[2],
            duration: 0.75,
            ease: 'power3.inOut'
        }, '<');
    }
    tl.to(cameraGoal, {
        x: heroGoal.x,
        y: heroGoal.y,
        z: heroGoal.z,
        lookX: heroGoal.lookX,
        lookY: heroGoal.lookY,
        duration: 0.8,
        ease: 'power3.inOut'
    }, '<').to(rootGroup.rotation, {
        x: 0.05,
        y: -0.22,
        z: 0.02,
        duration: 0.8,
        ease: 'power3.inOut'
    }, '<').to(sharedLightingRig, {
        rimScale: 1.0,
        greenEnergyPulse: 0.0,
        duration: 0.7,
        ease: 'power2.out'
    }, '<');
    return tl;
}
function playCameraPresetTimeline(cameraGoal, target, reducedMotion) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(cameraGoal, {
        x: target.x,
        y: target.y,
        z: target.z,
        lookX: target.lookX,
        lookY: target.lookY,
        duration: reducedMotion ? 0.2 : 0.95,
        ease: 'power3.inOut'
    });
}
function playPullTabInteractionTimeline(pullTab, reducedMotion, onComplete) {
    const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
        onComplete
    });
    if (reducedMotion) {
        tl.to(pullTab.rotation, {
            x: -0.14,
            duration: 0.15,
            ease: 'power2.out'
        }).to(pullTab.rotation, {
            x: 0,
            duration: 0.2,
            ease: 'power2.inOut'
        });
        return tl;
    }
    tl.to(pullTab.rotation, {
        x: -0.28,
        duration: 0.24,
        ease: 'power2.out'
    }).to(pullTab.rotation, {
        x: -0.23,
        duration: 0.3,
        ease: 'sine.inOut'
    }).to(pullTab.rotation, {
        x: 0,
        duration: 0.42,
        ease: 'power2.inOut'
    });
    return tl;
}
function playFlavourExitTimeline(targets, reducedMotion, onComplete) {
    const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
        onComplete
    });
    if (reducedMotion) {
        tl.to(targets.rootGroup.scale, {
            x: 0.94,
            y: 0.94,
            z: 0.94,
            duration: 0.2,
            ease: 'power2.in'
        });
        return tl;
    }
    tl.to(targets.rootGroup.position, {
        y: -0.05,
        duration: 0.32,
        ease: 'power2.in'
    }).to(targets.rootGroup.rotation, {
        y: targets.rootGroup.rotation.y + Math.PI * 0.5,
        duration: 0.35,
        ease: 'power2.in'
    }, '<').to(targets.rootGroup.scale, {
        x: 0.86,
        y: 0.86,
        z: 0.86,
        duration: 0.32,
        ease: 'power2.in'
    }, '<').to(sharedLightingRig, {
        rimScale: 1.4,
        duration: 0.32,
        ease: 'power2.in'
    }, '<');
    return tl;
}
function playFlavourEnterTimeline(targets, motion, reducedMotion, onComplete) {
    const [rx, ry, rz] = motion.heroRotationOffset;
    const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
        onComplete
    });
    if (reducedMotion) {
        targets.rootGroup.position.set(0, 0, 0);
        targets.rootGroup.rotation.set(rx, ry, rz);
        tl.fromTo(targets.rootGroup.scale, {
            x: 0.94,
            y: 0.94,
            z: 0.94
        }, {
            x: 1,
            y: 1,
            z: 1,
            duration: 0.25,
            ease: 'power2.out'
        });
        return tl;
    }
    targets.rootGroup.position.set(0, 0.07, 0);
    targets.rootGroup.rotation.set(rx, ry - Math.PI * 0.6, rz);
    targets.rootGroup.scale.set(0.86, 0.86, 0.86);
    tl.to(targets.rootGroup.position, {
        y: 0,
        duration: motion.enterDuration,
        ease: motion.enterEase
    }).to(targets.rootGroup.rotation, {
        x: rx,
        y: ry,
        z: rz,
        duration: motion.enterDuration,
        ease: motion.enterEase
    }, '<').to(targets.rootGroup.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: motion.enterDuration * 0.85,
        ease: motion.enterEase
    }, '<').to(sharedLightingRig, {
        rimScale: 1.0,
        duration: motion.enterDuration * 0.8,
        ease: 'power2.out'
    }, '<');
    return tl;
}
function createScrollStoryTrigger(triggerElement, rootGroup, cameraGoal, viewportWidth, viewportHeight, canUpdateCamera, onChapterChange) {
    const front = getCameraPresetGoal('front', viewportWidth, viewportHeight);
    const macro = getCameraPresetGoal('macro', viewportWidth, viewportHeight);
    const side = getCameraPresetGoal('side', viewportWidth, viewportHeight);
    const hero = getCameraPresetGoal('three-quarter', viewportWidth, viewportHeight);
    const isMobile = viewportWidth < 640;
    let lastChapter = -1;
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
        trigger: triggerElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.85,
        onUpdate: (self)=>{
            const p = self.progress;
            const chapter = Math.min(5, Math.floor(p * 6));
            if (chapter !== lastChapter) {
                lastChapter = chapter;
                onChapterChange(chapter);
            }
            if (!canUpdateCamera()) return;
            if (p < 0.16) {
                // Chapter 1: Showcase — dramatic push-in
                const t = p / 0.16;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(hero.x, front.x, t);
                cameraGoal.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(hero.y, front.y, t);
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(hero.z, front.z, t);
                cameraGoal.lookX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(hero.lookX, front.lookX, t);
                cameraGoal.lookY = 0;
                rootGroup.rotation.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(-0.22, -0.05, t);
                sharedLightingRig.rimScale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.0, 1.15, t);
            } else if (p < 0.32) {
                // Chapter 2: Craft — approach claw emblem & upper rim
                const t = (p - 0.16) / 0.16;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.x, macro.x, t);
                cameraGoal.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.y, macro.y, t);
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.z, isMobile ? macro.z * 1.12 : macro.z, t);
                cameraGoal.lookX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.lookX, macro.lookX, t);
                cameraGoal.lookY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0, macro.lookY, t);
                rootGroup.rotation.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(-0.05, 0.04, t);
            } else if (p < 0.48) {
                // Chapter 3: Tactile Finish — side macro pass across shoulder & condensation
                const t = (p - 0.32) / 0.16;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.x, side.x, t);
                cameraGoal.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.y, side.y, t);
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.z, side.z, t);
                cameraGoal.lookX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.lookX, side.lookX, t);
                cameraGoal.lookY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.lookY, 0, t);
                sharedLightingRig.rimScale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.15, 1.35, t);
            } else if (p < 0.68) {
                // Chapter 4: 360° Architecture — full controlled 360° product rotation
                const t = (p - 0.48) / 0.2;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(side.x, front.x, t);
                cameraGoal.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(side.y, front.y + 0.02, t);
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(side.z, front.z, t);
                rootGroup.rotation.y = t * Math.PI * 2.0;
            } else if (p < 0.84) {
                // Chapter 5: Five Editions — product-centered presentation
                const t = (p - 0.68) / 0.16;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.x, hero.x * 0.75, t);
                cameraGoal.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.y + 0.02, hero.y, t);
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.z, front.z * 0.96, t);
                rootGroup.rotation.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.0, -0.18, t);
                sharedLightingRig.rimScale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.35, 1.1, t);
            } else {
                // Chapter 6: Interactive Explorer — settle into hero composition
                const t = (p - 0.84) / 0.16;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(hero.x * 0.75, hero.x, t);
                cameraGoal.y = hero.y;
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.z * 0.96, hero.z, t);
                cameraGoal.lookX = hero.lookX;
                cameraGoal.lookY = 0;
                rootGroup.rotation.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(-0.18, -0.22, t);
                sharedLightingRig.rimScale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(1.1, 1.0, t);
            }
        }
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/src/engine/ExperienceCanvas.tsx [app-client] (ecmascript, next/dynamic entry)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/engine/ExperienceCanvas.tsx [app-client] (ecmascript)"));
})]);

//# sourceMappingURL=src_1m5lra0y7kb0g._.js.map