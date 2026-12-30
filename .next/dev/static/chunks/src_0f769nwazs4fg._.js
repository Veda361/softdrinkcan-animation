(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/engine/CameraRig.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CameraRig",
    ()=>CameraRig,
    "sharedCameraGoal",
    ()=>sharedCameraGoal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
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
const sharedCameraGoal = {
    x: 0.14,
    y: 0.045,
    z: 0.31,
    lookX: -0.042,
    lookY: 0
};
function CameraRig() {
    _s();
    const { size } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CameraRig.useExperienceStore[reducedMotion]": (s)=>s.reducedMotion
    }["CameraRig.useExperienceStore[reducedMotion]"]);
    const cameraPreset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CameraRig.useExperienceStore[cameraPreset]": (s)=>s.cameraPreset
    }["CameraRig.useExperienceStore[cameraPreset]"]);
    const activeHotspotId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CameraRig.useExperienceStore[activeHotspotId]": (s)=>s.activeHotspotId
    }["CameraRig.useExperienceStore[activeHotspotId]"]);
    const openingPlayed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CameraRig.useExperienceStore[openingPlayed]": (s)=>s.openingPlayed
    }["CameraRig.useExperienceStore[openingPlayed]"]);
    const lookTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0, 0));
    const activeTweenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CameraRig.useEffect": ()=>{
            if (!openingPlayed) return;
            activeTweenRef.current?.kill();
            const hotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHotspotById"])(activeHotspotId);
            const target = hotspot ? {
                x: hotspot.cameraPosition[0],
                y: hotspot.cameraPosition[1],
                z: hotspot.cameraPosition[2],
                lookX: hotspot.cameraTarget[0],
                lookY: hotspot.cameraTarget[1]
            } : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCameraPresetGoal"])(cameraPreset, size.width, size.height);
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
        size.width,
        size.height,
        reducedMotion,
        openingPlayed
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "CameraRig.useFrame": (state, delta)=>{
            const isMacro = cameraPreset === 'macro' || activeHotspotId !== null;
            const parallaxScale = isMacro ? 0.006 : 0.016;
            const parallaxX = reducedMotion ? 0 : state.pointer.x * parallaxScale;
            const parallaxY = reducedMotion ? 0 : state.pointer.y * (parallaxScale * 0.75);
            const smoothing = 1 - Math.exp(-delta * 7);
            state.camera.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(state.camera.position.x, sharedCameraGoal.x + parallaxX, smoothing);
            state.camera.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(state.camera.position.y, sharedCameraGoal.y + parallaxY, smoothing);
            state.camera.position.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(state.camera.position.z, sharedCameraGoal.z, smoothing);
            lookTarget.current.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(lookTarget.current.x, sharedCameraGoal.lookX, smoothing);
            lookTarget.current.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(lookTarget.current.y, sharedCameraGoal.lookY, smoothing);
            state.camera.lookAt(lookTarget.current);
        }
    }["CameraRig.useFrame"]);
    return null;
}
_s(CameraRig, "LVTG4OSztpd4s5gXVbmaCvk9/uA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hotspots.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$models$2f$ProductAssembly$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/models/ProductAssembly.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$environments$2f$EnvironmentScene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/environments/EnvironmentScene.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$HotspotMarkers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/scene/HotspotMarkers.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/engine/CameraRig.tsx [app-client] (ecmascript)");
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
function StageDirector() {
    _s();
    const { size, gl } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    const activeFlavourId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[activeFlavourId]": (s)=>s.activeFlavourId
    }["StageDirector.useExperienceStore[activeFlavourId]"]);
    const transitionPhase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[transitionPhase]": (s)=>s.transitionPhase
    }["StageDirector.useExperienceStore[transitionPhase]"]);
    const activeHotspotId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[activeHotspotId]": (s)=>s.activeHotspotId
    }["StageDirector.useExperienceStore[activeHotspotId]"]);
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
    const commitPendingFlavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[commitPendingFlavour]": (s)=>s.commitPendingFlavour
    }["StageDirector.useExperienceStore[commitPendingFlavour]"]);
    const setTransitionPhase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[setTransitionPhase]": (s)=>s.setTransitionPhase
    }["StageDirector.useExperienceStore[setTransitionPhase]"]);
    const setOpeningPlayed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[setOpeningPlayed]": (s)=>s.setOpeningPlayed
    }["StageDirector.useExperienceStore[setOpeningPlayed]"]);
    const setActiveChapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "StageDirector.useExperienceStore[setActiveChapter]": (s)=>s.setActiveChapter
    }["StageDirector.useExperienceStore[setActiveChapter]"]);
    const flavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFlavourById"])(activeFlavourId);
    const productRootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rigHandlesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const activeTimelineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pullTabTimelineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isPullTabBusyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Mutable 360° drag & inertia state (never stored in React state)
    const dragRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        isDragging: false,
        lastX: 0,
        lastY: 0,
        velocityY: 0,
        velocityX: 0
    });
    const handleRigReady = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StageDirector.useCallback[handleRigReady]": (handles)=>{
            rigHandlesRef.current = handles;
        }
    }["StageDirector.useCallback[handleRigReady]"], []);
    // 1. Cinematic 3-Scene Opening Reveal
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            if (!group || assetStatus !== 'ready' || openingPlayed) return;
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
    // 2. Flavour exit -> swap -> enter GSAP choreography
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            if (!group || !openingPlayed) return;
            if (transitionPhase === 'exiting') {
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
    // 4. Hotspot activation: orient Can_Root cleanly toward the inspection camera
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
    // 5. Explicit Reset View action
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            if (!group || resetViewSignal === 0) return;
            dragRef.current.velocityY = 0;
            dragRef.current.velocityX = 0;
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
    // 6. 360° Pointer Drag (Mouse & Touch) on WebGL canvas
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const dom = gl.domElement;
            dom.style.touchAction = 'pan-y';
            const onPointerDown = {
                "StageDirector.useEffect.onPointerDown": (e)=>{
                    if (!openingPlayed || transitionPhase !== 'idle') return;
                    dragRef.current.isDragging = true;
                    dragRef.current.lastX = e.clientX;
                    dragRef.current.lastY = e.clientY;
                    dragRef.current.velocityY = 0;
                    dragRef.current.velocityX = 0;
                }
            }["StageDirector.useEffect.onPointerDown"];
            const onPointerMove = {
                "StageDirector.useEffect.onPointerMove": (e)=>{
                    if (!dragRef.current.isDragging) return;
                    const dx = e.clientX - dragRef.current.lastX;
                    const dy = e.clientY - dragRef.current.lastY;
                    dragRef.current.lastX = e.clientX;
                    dragRef.current.lastY = e.clientY;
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
                "StageDirector.useEffect.onPointerUp": ()=>{
                    dragRef.current.isDragging = false;
                }
            }["StageDirector.useEffect.onPointerUp"];
            dom.addEventListener('pointerdown', onPointerDown);
            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerup', onPointerUp);
            window.addEventListener('pointercancel', onPointerUp);
            return ({
                "StageDirector.useEffect": ()=>{
                    dom.removeEventListener('pointerdown', onPointerDown);
                    window.removeEventListener('pointermove', onPointerMove);
                    window.removeEventListener('pointerup', onPointerUp);
                    window.removeEventListener('pointercancel', onPointerUp);
                }
            })["StageDirector.useEffect"];
        }
    }["StageDirector.useEffect"], [
        gl.domElement,
        openingPlayed,
        transitionPhase
    ]);
    // 7. Scroll-driven 6-chapter storytelling (paused while dragging or inspecting hotspot)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            const group = productRootRef.current;
            if (!group || !openingPlayed || reducedMotion || typeof document === 'undefined') {
                return;
            }
            const triggerEl = document.getElementById('scroll-story-track');
            if (!triggerEl) return;
            const st = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$productTimelines$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createScrollStoryTrigger"])(triggerEl, group, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$engine$2f$CameraRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sharedCameraGoal"], size.width, size.height, {
                "StageDirector.useEffect.st": (chapter)=>{
                    if (!dragRef.current.isDragging && !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState().activeHotspotId) {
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
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageDirector.useEffect": ()=>{
            return ({
                "StageDirector.useEffect": ()=>{
                    activeTimelineRef.current?.kill();
                    pullTabTimelineRef.current?.kill();
                }
            })["StageDirector.useEffect"];
        }
    }["StageDirector.useEffect"], []);
    // Inertial damping & subtle idle float
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "StageDirector.useFrame": (state, delta)=>{
            const group = productRootRef.current;
            if (!group || !openingPlayed || transitionPhase !== 'idle') return;
            if (!dragRef.current.isDragging) {
                if (Math.abs(dragRef.current.velocityY) > 0.0001) {
                    group.rotation.y += dragRef.current.velocityY;
                    dragRef.current.velocityY *= Math.exp(-delta * 6.0);
                }
                if (Math.abs(dragRef.current.velocityX) > 0.0001) {
                    group.rotation.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp(group.rotation.x + dragRef.current.velocityX, -0.22, 0.22);
                    dragRef.current.velocityX *= Math.exp(-delta * 6.0);
                }
            }
            if (!reducedMotion) {
                const elapsed = state.clock.getElapsedTime();
                group.position.y = Math.sin(elapsed * 1.4) * flavour.motion.idleFloatY * 0.18;
            }
        }
    }["StageDirector.useFrame"]);
    const handlePointerClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StageDirector.useCallback[handlePointerClick]": (e)=>{
            if (e.object.name === 'Can_PullTab') {
                e.stopPropagation();
                triggerPullTabAnimation();
            }
        }
    }["StageDirector.useCallback[handlePointerClick]"], [
        triggerPullTabAnimation
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$environments$2f$EnvironmentScene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EnvironmentScene"], {
                environment: flavour.environment
            }, void 0, false, {
                fileName: "[project]/src/engine/StageDirector.tsx",
                lineNumber: 295,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: productRootRef,
                onClick: handlePointerClick,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                    fallback: null,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$models$2f$ProductAssembly$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductAssembly"], {
                            flavour: flavour,
                            onRigReady: handleRigReady
                        }, void 0, false, {
                            fileName: "[project]/src/engine/StageDirector.tsx",
                            lineNumber: 299,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$scene$2f$HotspotMarkers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HotspotMarkers"], {}, void 0, false, {
                            fileName: "[project]/src/engine/StageDirector.tsx",
                            lineNumber: 300,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/engine/StageDirector.tsx",
                    lineNumber: 298,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/engine/StageDirector.tsx",
                lineNumber: 297,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/engine/StageDirector.tsx",
        lineNumber: 294,
        columnNumber: 5
    }, this);
}
_s(StageDirector, "dfdTKUJp/vBoksER+bGB2UrLcaA=", false, function() {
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
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = StageDirector;
var _c;
__turbopack_context__.k.register(_c, "StageDirector");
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
;
var _s = __turbopack_context__.k.signature();
'use client';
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
                        selectHotspot(isActive ? null : spot.id);
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hotspot-index",
                        children: idx + 1
                    }, void 0, false, {
                        fileName: "[project]/src/scene/HotspotMarkers.tsx",
                        lineNumber: 36,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/scene/HotspotMarkers.tsx",
                    lineNumber: 26,
                    columnNumber: 13
                }, this)
            }, spot.id, false, {
                fileName: "[project]/src/scene/HotspotMarkers.tsx",
                lineNumber: 19,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/scene/HotspotMarkers.tsx",
        lineNumber: 15,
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
}),"[project]/src/scene/environments/EnvironmentScene.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "EnvironmentScene",
    ()=>EnvironmentScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$ContactShadows$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/ContactShadows.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Environment.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Lightformer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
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
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]('#07080b')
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
                lineNumber: 37,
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
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
        lineNumber: 36,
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
    const rimLeftRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rimRightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ambientRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnvironmentScene.useEffect": ()=>{
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "EnvironmentScene.useEffect.ctx": ()=>{
                    if (keyRef.current) {
                        const targetColor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](environment.lights.key.color);
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(keyRef.current.color, {
                            r: targetColor.r,
                            g: targetColor.g,
                            b: targetColor.b,
                            duration: 0.8
                        });
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(keyRef.current, {
                            intensity: environment.lights.key.intensity * 0.85,
                            duration: 0.8
                        });
                    }
                    if (rimLeftRef.current) {
                        const targetColor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](environment.lights.rimLeft.color);
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(rimLeftRef.current.color, {
                            r: targetColor.r,
                            g: targetColor.g,
                            b: targetColor.b,
                            duration: 0.8
                        });
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(rimLeftRef.current, {
                            intensity: environment.lights.rimLeft.intensity * 0.85,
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
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(rimRightRef.current, {
                            intensity: environment.lights.rimRight.intensity * 0.85,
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
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(ambientRef.current, {
                            intensity: environment.lights.ambientFill.intensity * 0.85,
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("color", {
                attach: "background",
                args: [
                    '#07080b'
                ]
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fogExp2", {
                attach: "fog",
                args: [
                    '#07080b',
                    environment.fogDensity
                ]
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StudioBackdrop, {
                accentColor: environment.backdropAccentColor
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 143,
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
                        lineNumber: 151,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#0b0d12",
                        roughness: 0.58,
                        metalness: 0.18
                    }, void 0, false, {
                        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                ref: ambientRef,
                color: environment.lights.ambientFill.color,
                intensity: environment.lights.ambientFill.intensity * 0.85
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 159,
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
                lineNumber: 166,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    -0.4,
                    0.15,
                    0.35
                ],
                color: "#cbd5e1",
                intensity: 0.5
            }, void 0, false, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 179,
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
                lineNumber: 186,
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
                lineNumber: 195,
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
                        lineNumber: 209,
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
                        lineNumber: 217,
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
                        lineNumber: 225,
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
                        lineNumber: 233,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
                lineNumber: 205,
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
                lineNumber: 244,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/scene/environments/EnvironmentScene.tsx",
        lineNumber: 139,
        columnNumber: 5
    }, this);
}
_s1(EnvironmentScene, "KTQKkub44Anje2VkQ6WOHbRLCVc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"]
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
        metalMat.metalness = 0.94;
        metalMat.roughness = 1.0;
        metalMat.map = alb;
        metalMat.roughnessMap = rgh;
        metalMat.normalMap = nrm;
        metalMat.normalScale.set(0.25, 0.25);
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
        labelMat.normalScale.set(0.25, 0.25);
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
        clawMat.metalness = spec.metalness;
        clawMat.roughness = 1.0;
        clawMat.emissive.set(spec.clawAccentColor);
        clawMat.emissiveIntensity = spec.clawEmissiveIntensity;
        clawMat.roughnessMap = clawRgh;
        clawMat.normalMap = clawNrm;
        clawMat.normalScale.set(0.25, 0.25);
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
            return {
                canRoot: scene.getObjectByName('Can_Root') ?? scene,
                canBody: scene.getObjectByName('Can_Body') ?? null,
                canTopRim: scene.getObjectByName('Can_TopRim') ?? null,
                canPullTab: scene.getObjectByName('Can_PullTab') ?? null,
                canCondensation,
                canClawEmblem: scene.getObjectByName('Can_ClawEmblem') ?? null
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
        lineNumber: 117,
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
            lineNumber: 156,
            columnNumber: 7
        }, this)
    }, flavour.assets.canGlb, false, {
        fileName: "[project]/src/scene/models/ProductAssembly.tsx",
        lineNumber: 151,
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
}),"[project]/src/timelines/productTimelines.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createScrollStoryTrigger",
    ()=>createScrollStoryTrigger,
    "getCameraPresetGoal",
    ()=>getCameraPresetGoal,
    "playCameraPresetTimeline",
    ()=>playCameraPresetTimeline,
    "playFlavourEnterTimeline",
    ()=>playFlavourEnterTimeline,
    "playFlavourExitTimeline",
    ()=>playFlavourExitTimeline,
    "playOpeningSequenceTimeline",
    ()=>playOpeningSequenceTimeline,
    "playPullTabInteractionTimeline",
    ()=>playPullTabInteractionTimeline
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
;
;
if ("TURBOPACK compile-time truthy", 1) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
}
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
        case 'macro':
            return {
                x: 0.032,
                y: 0.042,
                z: 0.165,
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
        return tl;
    }
    // Initial dark-reveal pose
    rootGroup.position.set(0, -0.04, 0);
    rootGroup.rotation.set(0.08, -Math.PI * 0.65, 0.04);
    rootGroup.scale.set(0.92, 0.92, 0.92);
    cameraGoal.x = frontGoal.x - 0.08;
    cameraGoal.y = 0.08;
    cameraGoal.z = frontGoal.z * 1.28;
    cameraGoal.lookX = frontGoal.lookX;
    cameraGoal.lookY = 0.0;
    // Scene A: Dark Reveal -> rim silhouette rise
    tl.to(rootGroup.position, {
        y: 0,
        duration: 1.0,
        ease: 'power2.out'
    }).to(rootGroup.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.0,
        ease: 'power2.out'
    }, '<').to(cameraGoal, {
        z: frontGoal.z * 1.08,
        y: 0.025,
        duration: 1.0,
        ease: 'power2.out'
    }, '<')// Scene B: Product Introduction -> front claw & label reveal
    .to(rootGroup.rotation, {
        x: 0.04,
        y: -0.06,
        z: 0.01,
        duration: 1.15,
        ease: 'power3.inOut'
    }).to(cameraGoal, {
        x: frontGoal.x,
        y: frontGoal.y,
        z: frontGoal.z,
        duration: 1.15,
        ease: 'power3.inOut'
    }, '<')// Scene C: Hero Presentation -> three-quarter settle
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
        duration: 0.26,
        ease: 'power2.out'
    }).to(pullTab.rotation, {
        x: -0.24,
        duration: 0.32,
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
            duration: 0.22,
            ease: 'power2.in'
        });
        return tl;
    }
    tl.to(targets.rootGroup.position, {
        y: -0.06,
        duration: 0.34,
        ease: 'power2.in'
    }).to(targets.rootGroup.rotation, {
        y: targets.rootGroup.rotation.y + Math.PI * 0.55,
        duration: 0.38,
        ease: 'power2.in'
    }, '<').to(targets.rootGroup.scale, {
        x: 0.85,
        y: 0.85,
        z: 0.85,
        duration: 0.34,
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
    targets.rootGroup.position.set(0, 0.08, 0);
    targets.rootGroup.rotation.set(rx, ry - Math.PI * 0.65, rz);
    targets.rootGroup.scale.set(0.85, 0.85, 0.85);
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
    }, '<');
    return tl;
}
function createScrollStoryTrigger(triggerElement, rootGroup, cameraGoal, viewportWidth, viewportHeight, onChapterChange) {
    const front = getCameraPresetGoal('front', viewportWidth, viewportHeight);
    const macro = getCameraPresetGoal('macro', viewportWidth, viewportHeight);
    const side = getCameraPresetGoal('side', viewportWidth, viewportHeight);
    const hero = getCameraPresetGoal('three-quarter', viewportWidth, viewportHeight);
    let lastChapter = -1;
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
        trigger: triggerElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
        onUpdate: (self)=>{
            const p = self.progress;
            const chapter = Math.min(5, Math.floor(p * 6));
            if (chapter !== lastChapter) {
                lastChapter = chapter;
                onChapterChange(chapter);
            }
            // Smoothly interpolate rotation and camera across 6 chapters
            if (p < 0.2) {
                // 1. Hero reveal -> 2. Claw close-up
                const t = p / 0.2;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.x, macro.x, t);
                cameraGoal.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.y, macro.y, t);
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.z, macro.z, t);
                cameraGoal.lookX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.lookX, macro.lookX, t);
                cameraGoal.lookY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.lookY, macro.lookY, t);
                rootGroup.rotation.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(-0.1, 0.0, t);
            } else if (p < 0.4) {
                // 3. Aluminium & condensation side detail
                const t = (p - 0.2) / 0.2;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.x, side.x, t);
                cameraGoal.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.y, side.y, t);
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.z, side.z, t);
                cameraGoal.lookX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.lookX, side.lookX, t);
                cameraGoal.lookY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(macro.lookY, side.lookY, t);
            } else if (p < 0.7) {
                // 4. Full product rotation showcase
                const t = (p - 0.4) / 0.3;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(side.x, front.x, t);
                cameraGoal.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(side.y, front.y, t);
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(side.z, front.z, t);
                rootGroup.rotation.y = t * Math.PI * 2.0;
            } else {
                // 5. Flavour exploration -> 6. Final hero presentation
                const t = (p - 0.7) / 0.3;
                cameraGoal.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.x, hero.x, t);
                cameraGoal.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.y, hero.y, t);
                cameraGoal.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.z, hero.z, t);
                cameraGoal.lookX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.lookX, hero.lookX, t);
                cameraGoal.lookY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(front.lookY, hero.lookY, t);
                rootGroup.rotation.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(0.0, -0.22, t);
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

//# sourceMappingURL=src_0f769nwazs4fg._.js.map