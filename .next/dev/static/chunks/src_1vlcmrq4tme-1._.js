(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/cinematic/SpecialityAnnotation.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SpecialityAnnotation",
    ()=>SpecialityAnnotation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
'use client';
;
function SpecialityAnnotation({ spec, editionId, isMobile, setRefs }) {
    const lp = isMobile ? spec.mobileLabelPos : spec.labelPos;
    const elbowX = lp.x < spec.targetPos.x ? lp.x + 12 : lp.x - 4;
    const points = `${spec.targetPos.x},${spec.targetPos.y} ${elbowX},${lp.y + 4} ${lp.x + 4},${lp.y + 4}`;
    let rootEl = null;
    let lineEl = null;
    let markerEl = null;
    let labelEl = null;
    const sync = ()=>{
        setRefs({
            root: rootEl,
            line: lineEl,
            marker: markerEl,
            label: labelEl
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: (el)=>{
            rootEl = el;
            sync();
        },
        className: `speciality-annotation is-${editionId}`,
        "data-speciality-id": spec.id,
        style: {
            opacity: 0,
            ...spec.accentColor ? {
                '--spec-accent': spec.accentColor
            } : {}
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "speciality-svg-layer",
                viewBox: "0 0 100 100",
                preserveAspectRatio: "none",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                    ref: (el)=>{
                        lineEl = el;
                        sync();
                    },
                    className: "speciality-pointer-line",
                    points: points,
                    pathLength: 100,
                    strokeDasharray: "100",
                    strokeDashoffset: "100"
                }, void 0, false, {
                    fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: (el)=>{
                    markerEl = el;
                    sync();
                },
                className: `speciality-marker ${spec.showFocusRing ? 'has-focus-ring' : ''}`,
                style: {
                    left: `${spec.targetPos.x}%`,
                    top: `${spec.targetPos.y}%`
                },
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "speciality-marker-dot"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    spec.showFocusRing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "speciality-focus-ring"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                        lineNumber: 88,
                        columnNumber: 31
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: (el)=>{
                    labelEl = el;
                    sync();
                },
                className: "speciality-label-box",
                style: {
                    left: `${lp.x}%`,
                    top: `${lp.y}%`
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "speciality-eyebrow",
                        children: spec.indexLabel
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "speciality-title",
                        children: spec.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "speciality-summary",
                        children: spec.summary
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                        lineNumber: 104,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "speciality-desc",
                        children: spec.description
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/cinematic/SpecialityAnnotation.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_c = SpecialityAnnotation;
var _c;
__turbopack_context__.k.register(_c, "SpecialityAnnotation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/cinematic/ZyntraHero.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ZyntraHero",
    ()=>ZyntraHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$zyntraEditions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/zyntraEditions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$SpecialityTimeline$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/timelines/SpecialityTimeline.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$ZyntraVideoStage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cinematic/ZyntraVideoStage.tsx [app-client] (ecmascript)");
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
if ("TURBOPACK compile-time truthy", 1) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
}
function ZyntraEditionSection({ edition, allEditions, activeEditionId, isMobile, reducedMotion, onEnterEdition, onSelectEdition, onExploreClick }) {
    _s();
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const finalHeroRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressBarRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const annotationRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const setAnnotationRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ZyntraEditionSection.useCallback[setAnnotationRefs]": (index)=>({
                "ZyntraEditionSection.useCallback[setAnnotationRefs]": (refs)=>{
                    annotationRefs.current[index] = refs;
                }
            })["ZyntraEditionSection.useCallback[setAnnotationRefs]"]
    }["ZyntraEditionSection.useCallback[setAnnotationRefs]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ZyntraEditionSection.useEffect": ()=>{
            const trackEl = trackRef.current;
            const video = videoRef.current;
            if (!trackEl || !video) return;
            let destroyed = false;
            let rafId = 0;
            let duration = 0;
            let targetProgress = 0;
            let needsSeek = false;
            const ensurePaused = {
                "ZyntraEditionSection.useEffect.ensurePaused": ()=>{
                    if (!video.paused) video.pause();
                }
            }["ZyntraEditionSection.useEffect.ensurePaused"];
            const clampToSeekable = {
                "ZyntraEditionSection.useEffect.clampToSeekable": (t)=>{
                    if (video.seekable && video.seekable.length > 0) {
                        const minT = video.seekable.start(0);
                        const maxT = Math.max(minT, video.seekable.end(video.seekable.length - 1) - 0.001);
                        return Math.min(maxT, Math.max(minT, t));
                    }
                    return Math.min(Math.max(0, duration - 0.001), Math.max(0, t));
                }
            }["ZyntraEditionSection.useEffect.clampToSeekable"];
            const applySeekIfReady = {
                "ZyntraEditionSection.useEffect.applySeekIfReady": ()=>{
                    if (destroyed || reducedMotion) return;
                    if (duration <= 0 || video.readyState < 1) return;
                    const desiredTime = clampToSeekable(targetProgress * duration);
                    if (!video.seeking && Math.abs(video.currentTime - desiredTime) > 0.012) {
                        video.currentTime = desiredTime;
                        needsSeek = false;
                    }
                }
            }["ZyntraEditionSection.useEffect.applySeekIfReady"];
            const scheduleSeek = {
                "ZyntraEditionSection.useEffect.scheduleSeek": ()=>{
                    if (rafId || destroyed || reducedMotion) return;
                    rafId = window.requestAnimationFrame({
                        "ZyntraEditionSection.useEffect.scheduleSeek": ()=>{
                            rafId = 0;
                            applySeekIfReady();
                            if (needsSeek && !destroyed) scheduleSeek();
                        }
                    }["ZyntraEditionSection.useEffect.scheduleSeek"]);
                }
            }["ZyntraEditionSection.useEffect.scheduleSeek"];
            const updateOverlays = {
                "ZyntraEditionSection.useEffect.updateOverlays": (p)=>{
                    if (progressBarRef.current) {
                        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
                    }
                    edition.specialities.forEach({
                        "ZyntraEditionSection.useEffect.updateOverlays": (spec, idx)=>{
                            const refs = annotationRefs.current[idx];
                            if (!refs?.root) return;
                            const st = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$timelines$2f$SpecialityTimeline$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["evaluateSpecialityState"])(p, spec.progressRange[0], spec.progressRange[1], reducedMotion);
                            refs.root.style.opacity = st.opacity.toFixed(3);
                            if (refs.line) {
                                refs.line.style.strokeDashoffset = (100 * (1 - st.drawProgress)).toFixed(2);
                            }
                            if (refs.marker) {
                                refs.marker.style.transform = `translate(-50%, -50%) scale(${st.markerScale.toFixed(3)})`;
                            }
                            if (refs.label) {
                                refs.label.style.transform = `translate3d(0, ${st.translateY.toFixed(2)}px, 0)`;
                            }
                        }
                    }["ZyntraEditionSection.useEffect.updateOverlays"]);
                    if (finalHeroRef.current) {
                        const start = edition.finalHero.progressStart;
                        const heroOpacity = p < start ? 0 : Math.min(1, (p - start) / Math.max(0.01, 1 - start));
                        finalHeroRef.current.style.opacity = heroOpacity.toFixed(3);
                        finalHeroRef.current.style.pointerEvents = heroOpacity > 0.2 ? 'auto' : 'none';
                    }
                }
            }["ZyntraEditionSection.useEffect.updateOverlays"];
            const onLoadedMetadata = {
                "ZyntraEditionSection.useEffect.onLoadedMetadata": ()=>{
                    if (destroyed) return;
                    duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
                    ensurePaused();
                    needsSeek = true;
                    scheduleSeek();
                }
            }["ZyntraEditionSection.useEffect.onLoadedMetadata"];
            const onSeeked = {
                "ZyntraEditionSection.useEffect.onSeeked": ()=>{
                    if (destroyed) return;
                    ensurePaused();
                    if (needsSeek) scheduleSeek();
                }
            }["ZyntraEditionSection.useEffect.onSeeked"];
            const onVisibilityChange = {
                "ZyntraEditionSection.useEffect.onVisibilityChange": ()=>{
                    if (destroyed) return;
                    ensurePaused();
                    if (document.hidden && rafId) {
                        window.cancelAnimationFrame(rafId);
                        rafId = 0;
                    } else if (!document.hidden && needsSeek) {
                        scheduleSeek();
                    }
                }
            }["ZyntraEditionSection.useEffect.onVisibilityChange"];
            video.addEventListener('loadedmetadata', onLoadedMetadata);
            video.addEventListener('seeked', onSeeked);
            video.addEventListener('play', ensurePaused);
            document.addEventListener('visibilitychange', onVisibilityChange);
            if (video.readyState >= 1) onLoadedMetadata();
            updateOverlays(0);
            const st = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                trigger: trackEl,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                onEnter: {
                    "ZyntraEditionSection.useEffect.st": ()=>onEnterEdition(edition.id)
                }["ZyntraEditionSection.useEffect.st"],
                onEnterBack: {
                    "ZyntraEditionSection.useEffect.st": ()=>onEnterEdition(edition.id)
                }["ZyntraEditionSection.useEffect.st"],
                onUpdate: {
                    "ZyntraEditionSection.useEffect.st": (self)=>{
                        const p = Math.min(1, Math.max(0, self.progress));
                        targetProgress = p;
                        if (!reducedMotion) {
                            needsSeek = true;
                            applySeekIfReady();
                            if (needsSeek) scheduleSeek();
                        }
                        updateOverlays(p);
                    }
                }["ZyntraEditionSection.useEffect.st"]
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
            return ({
                "ZyntraEditionSection.useEffect": ()=>{
                    destroyed = true;
                    st.kill();
                    if (rafId) window.cancelAnimationFrame(rafId);
                    video.removeEventListener('loadedmetadata', onLoadedMetadata);
                    video.removeEventListener('seeked', onSeeked);
                    video.removeEventListener('play', ensurePaused);
                    document.removeEventListener('visibilitychange', onVisibilityChange);
                    ensurePaused();
                }
            })["ZyntraEditionSection.useEffect"];
        }
    }["ZyntraEditionSection.useEffect"], [
        edition,
        reducedMotion,
        onEnterEdition
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: `zyntra-edition-${edition.id}`,
        ref: trackRef,
        className: `zyntra-hero-track is-${edition.id}`,
        style: {
            '--ed-accent': edition.theme.accent,
            '--ed-secondary': edition.theme.secondary,
            '--ed-glow': edition.theme.glow,
            '--ed-surface': edition.theme.surface,
            '--ed-border': edition.theme.border,
            '--ed-text': edition.theme.text,
            '--ed-summary': edition.theme.summaryText,
            '--ed-pointer': edition.theme.pointerStroke
        },
        "aria-label": `${edition.productName} ${edition.editionName} cinematic experience`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$ZyntraVideoStage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ZyntraVideoStage"], {
            edition: edition,
            allEditions: allEditions,
            activeEditionId: activeEditionId,
            videoRef: videoRef,
            finalHeroRef: finalHeroRef,
            progressBarRef: progressBarRef,
            isMobile: isMobile,
            setAnnotationRefs: setAnnotationRefs,
            onExploreClick: onExploreClick,
            onSelectEdition: onSelectEdition
        }, void 0, false, {
            fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
            lineNumber: 214,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
        lineNumber: 196,
        columnNumber: 5
    }, this);
}
_s(ZyntraEditionSection, "U3DcLNQ6zihCLaCvAROfYOmLXeI=");
_c = ZyntraEditionSection;
function ZyntraHero() {
    _s1();
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ZyntraHero.useExperienceStore[reducedMotion]": (s)=>s.reducedMotion
    }["ZyntraHero.useExperienceStore[reducedMotion]"]);
    const [activeEditionId, setActiveEditionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('original');
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ZyntraHero.useEffect": ()=>{
            const check = {
                "ZyntraHero.useEffect.check": ()=>setIsMobile(window.innerWidth <= 768)
            }["ZyntraHero.useEffect.check"];
            check();
            window.addEventListener('resize', check);
            return ({
                "ZyntraHero.useEffect": ()=>window.removeEventListener('resize', check)
            })["ZyntraHero.useEffect"];
        }
    }["ZyntraHero.useEffect"], []);
    const handleExploreClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ZyntraHero.useCallback[handleExploreClick]": (targetId)=>{
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }["ZyntraHero.useCallback[handleExploreClick]"], []);
    const handleSelectEdition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ZyntraHero.useCallback[handleSelectEdition]": (editionId)=>{
            setActiveEditionId(editionId);
            const el = document.getElementById(`zyntra-edition-${editionId}`);
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top,
                    behavior: 'smooth'
                });
            }
        }
    }["ZyntraHero.useCallback[handleSelectEdition]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "zyntra-hero",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ZyntraEditionSection, {
                edition: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$zyntraEditions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ZYNTRA_EDITIONS"][0],
                allEditions: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$zyntraEditions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ZYNTRA_EDITIONS"],
                activeEditionId: activeEditionId,
                isMobile: isMobile,
                reducedMotion: reducedMotion,
                onEnterEdition: setActiveEditionId,
                onSelectEdition: handleSelectEdition,
                onExploreClick: handleExploreClick
            }, void 0, false, {
                fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
                lineNumber: 260,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "zyntra-edition-transition",
                className: "zyntra-edition-bridge",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "zyntra-bridge-inner",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "zyntra-bridge-kicker",
                            children: "EDITION 02 / FLAVOUR TRANSITION"
                        }, void 0, false, {
                            fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
                            lineNumber: 273,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "zyntra-bridge-title",
                            children: "BLACKOUT"
                        }, void 0, false, {
                            fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
                            lineNumber: 274,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "zyntra-bridge-sub",
                            children: "BLACKCURRANT · DARK GRAPE · MATTE GRAPHITE"
                        }, void 0, false, {
                            fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
                            lineNumber: 275,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
                    lineNumber: 272,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
                lineNumber: 271,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ZyntraEditionSection, {
                edition: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$zyntraEditions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ZYNTRA_EDITIONS"][1],
                allEditions: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$zyntraEditions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ZYNTRA_EDITIONS"],
                activeEditionId: activeEditionId,
                isMobile: isMobile,
                reducedMotion: reducedMotion,
                onEnterEdition: setActiveEditionId,
                onSelectEdition: handleSelectEdition,
                onExploreClick: handleExploreClick
            }, void 0, false, {
                fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
                lineNumber: 279,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/cinematic/ZyntraHero.tsx",
        lineNumber: 259,
        columnNumber: 5
    }, this);
}
_s1(ZyntraHero, "NLQ4SOUbeyx78epDFnT0nD5Gie8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"]
    ];
});
_c1 = ZyntraHero;
var _c, _c1;
__turbopack_context__.k.register(_c, "ZyntraEditionSection");
__turbopack_context__.k.register(_c1, "ZyntraHero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/cinematic/ZyntraVideoStage.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ZyntraVideoStage",
    ()=>ZyntraVideoStage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$SpecialityAnnotation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cinematic/SpecialityAnnotation.tsx [app-client] (ecmascript)");
'use client';
;
;
function ZyntraVideoStage({ edition, allEditions, activeEditionId, videoRef, finalHeroRef, progressBarRef, isMobile, setAnnotationRefs, onExploreClick, onSelectEdition }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `zyntra-hero-sticky is-${edition.id}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "zyntra-ambient-backdrop",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "zyntra-edition-indicator",
                role: "navigation",
                "aria-label": "Zyntra Editions",
                children: allEditions.map((ed)=>{
                    const isActive = ed.id === activeEditionId;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: `zyntra-edition-btn ${isActive ? 'is-active' : ''}`,
                        onClick: ()=>onSelectEdition(ed.id),
                        children: ed.numberLabel
                    }, ed.id, false, {
                        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                        lineNumber: 40,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "zyntra-video-stage-box",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        ref: videoRef,
                        src: edition.videoSrc,
                        poster: edition.posterSrc,
                        muted: true,
                        playsInline: true,
                        preload: "auto",
                        disablePictureInPicture: true,
                        className: "zyntra-video-el"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "zyntra-annotations-layer",
                        children: edition.specialities.map((spec, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$SpecialityAnnotation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpecialityAnnotation"], {
                                spec: spec,
                                editionId: edition.id,
                                isMobile: isMobile,
                                setRefs: setAnnotationRefs(idx)
                            }, spec.id, false, {
                                fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                                lineNumber: 66,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "zyntra-vignette",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: finalHeroRef,
                className: "zyntra-final-hero",
                style: {
                    opacity: 0
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "zyntra-final-kicker",
                        children: edition.finalHero.kicker
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "zyntra-final-heading",
                        children: edition.finalHero.heading
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "zyntra-final-sub",
                        children: edition.finalHero.subhead
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "zyntra-explore-cta",
                        onClick: ()=>onExploreClick(edition.finalHero.ctaTargetId),
                        children: edition.finalHero.ctaLabel
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "zyntra-scroll-hint",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "zyntra-scroll-hint-text",
                        children: [
                            edition.numberLabel,
                            " — SCROLL TO FRACTURE"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                        lineNumber: 93,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "zyntra-progress-track",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: progressBarRef,
                            className: "zyntra-progress-fill"
                        }, void 0, false, {
                            fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                            lineNumber: 97,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/cinematic/ZyntraVideoStage.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_c = ZyntraVideoStage;
var _c;
__turbopack_context__.k.register(_c, "ZyntraVideoStage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/config/flavours/index.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$peachy$2d$keen$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/ultra-peachy-keen.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$fantasy$2d$ruby$2d$red$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/ultra-fantasy-ruby-red.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$original$2d$green$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/original-green.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$zero$2d$ultra$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/zero-ultra.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$blue$2d$edition$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/variants/blue-edition.ts [app-client] (ecmascript)");
;
;
;
;
;
const FLAVOURS = [
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$peachy$2d$keen$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ultraPeachyKeen"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$fantasy$2d$ruby$2d$red$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ultraFantasyRubyRed"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$original$2d$green$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["originalGreen"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$zero$2d$ultra$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zeroUltra"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$blue$2d$edition$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blueEdition"]
];
const DEFAULT_FLAVOUR_ID = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$peachy$2d$keen$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ultraPeachyKeen"].id;
const flavourMap = new Map(FLAVOURS.map((flavour)=>[
        flavour.id,
        flavour
    ]));
function getFlavourById(id) {
    return flavourMap.get(id) ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$variants$2f$ultra$2d$peachy$2d$keen$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ultraPeachyKeen"];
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/config/flavours/variants/blue-edition.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "blueEdition",
    ()=>blueEdition
]);
const blueEdition = {
    id: 'blue-edition',
    name: 'Blue Edition',
    tagline: 'Blue raspberry & mandarin bioluminescent fusion.',
    edition: 'Blue Series',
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
        hdriIntensity: 0.92,
        backgroundColor: '#040914',
        fogColor: '#040914',
        fogDensity: 0.062,
        floorColor: '#081124',
        floorRoughness: 0.52,
        particleColor: '#38bdf8',
        particleOpacity: 0.35,
        lights: {
            key: {
                color: '#e0f2fe',
                intensity: 2.15,
                position: [
                    2.4,
                    3.0,
                    2.8
                ]
            },
            fill: {
                color: '#bae6fd',
                intensity: 0.46
            },
            rimLeft: {
                color: '#0284c7',
                intensity: 2.85,
                position: [
                    -3.0,
                    1.5,
                    -2.0
                ]
            },
            rimRight: {
                color: '#38bdf8',
                intensity: 2.2,
                position: [
                    3.0,
                    1.2,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#7dd3fc',
                intensity: 0.28
            }
        },
        backdropAccentColor: '#0284c7'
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
        badgeText: 'BLUE EDITION',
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/config/flavours/variants/original-green.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "originalGreen",
    ()=>originalGreen
]);
const originalGreen = {
    id: 'original-green',
    name: 'Original Green',
    tagline: 'High-voltage citrus on satin-black aluminium.',
    edition: 'Original Series',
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
        hdriIntensity: 0.9,
        backgroundColor: '#050705',
        fogColor: '#050705',
        fogDensity: 0.06,
        floorColor: '#0b0e0b',
        floorRoughness: 0.6,
        particleColor: '#95ff00',
        particleOpacity: 0.38,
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
            fill: {
                color: '#d1fae5',
                intensity: 0.45
            },
            rimLeft: {
                color: '#95ff00',
                intensity: 2.85,
                position: [
                    -3.0,
                    1.5,
                    -2.0
                ]
            },
            rimRight: {
                color: '#4ade80',
                intensity: 1.85,
                position: [
                    3.0,
                    1.0,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#bbf7d0',
                intensity: 0.28
            }
        },
        backdropAccentColor: '#4d7c0f'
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
        badgeText: 'ORIGINAL',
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/config/flavours/variants/ultra-fantasy-ruby-red.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ultraFantasyRubyRed",
    ()=>ultraFantasyRubyRed
]);
const ultraFantasyRubyRed = {
    id: 'ultra-fantasy-ruby-red',
    name: 'Ultra Fantasy Ruby Red',
    tagline: 'Ruby grapefruit & electric citrus in a satin finish.',
    edition: 'Ultra Series',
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
        hdriIntensity: 0.95,
        backgroundColor: '#13050c',
        fogColor: '#13050c',
        fogDensity: 0.058,
        floorColor: '#190810',
        floorRoughness: 0.52,
        particleColor: '#f472b6',
        particleOpacity: 0.36,
        lights: {
            key: {
                color: '#fce7f3',
                intensity: 2.15,
                position: [
                    2.2,
                    3.0,
                    3.2
                ]
            },
            fill: {
                color: '#fbcfe8',
                intensity: 0.48
            },
            rimLeft: {
                color: '#e11d48',
                intensity: 2.75,
                position: [
                    -3.0,
                    1.6,
                    -2.0
                ]
            },
            rimRight: {
                color: '#ec4899',
                intensity: 2.0,
                position: [
                    3.0,
                    1.0,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#fbcfe8',
                intensity: 0.32
            }
        },
        backdropAccentColor: '#be185d'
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
        badgeText: 'ULTRA SERIES',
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/config/flavours/variants/ultra-peachy-keen.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ultraPeachyKeen",
    ()=>ultraPeachyKeen
]);
const ultraPeachyKeen = {
    id: 'ultra-peachy-keen',
    name: 'Ultra Peachy Keen',
    tagline: 'Sun-ripened peach energy with crisp finish.',
    edition: 'Ultra Series',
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
        hdriIntensity: 0.95,
        backgroundColor: '#120805',
        fogColor: '#120805',
        fogDensity: 0.055,
        floorColor: '#170c08',
        floorRoughness: 0.56,
        particleColor: '#fb923c',
        particleOpacity: 0.34,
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
            fill: {
                color: '#fed7aa',
                intensity: 0.52
            },
            rimLeft: {
                color: '#fb923c',
                intensity: 2.9,
                position: [
                    -3.0,
                    1.4,
                    -2.0
                ]
            },
            rimRight: {
                color: '#fdba74',
                intensity: 1.9,
                position: [
                    2.8,
                    1.2,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#fed7aa',
                intensity: 0.34
            }
        },
        backdropAccentColor: '#ea580c'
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
        badgeText: 'ULTRA SERIES',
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/config/flavours/variants/zero-ultra.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "zeroUltra",
    ()=>zeroUltra
]);
const zeroUltra = {
    id: 'ultra-white',
    name: 'Ultra White',
    tagline: 'Crisp citrus in a brushed silver-white finish.',
    edition: 'Ultra Series',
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
        hdriIntensity: 0.88,
        backgroundColor: '#090b0f',
        fogColor: '#090b0f',
        fogDensity: 0.055,
        floorColor: '#12151c',
        floorRoughness: 0.54,
        particleColor: '#cbd5e1',
        particleOpacity: 0.3,
        lights: {
            key: {
                color: '#f8fafc',
                intensity: 1.95,
                position: [
                    2.4,
                    3.2,
                    3.0
                ]
            },
            fill: {
                color: '#e2e8f0',
                intensity: 0.5
            },
            rimLeft: {
                color: '#94a3b8',
                intensity: 2.4,
                position: [
                    -3.0,
                    1.5,
                    -2.0
                ]
            },
            rimRight: {
                color: '#e2e8f0',
                intensity: 1.85,
                position: [
                    3.0,
                    1.0,
                    -2.2
                ]
            },
            ambientFill: {
                color: '#cbd5e1',
                intensity: 0.3
            }
        },
        backdropAccentColor: '#64748b'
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
        badgeText: 'ULTRA SERIES',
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/config/zyntraEditions.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ZYNTRA_EDITIONS",
    ()=>ZYNTRA_EDITIONS
]);
const ZYNTRA_EDITIONS = [
    {
        id: 'original',
        numberLabel: '01 / ORIGINAL',
        productName: 'ZYNTRA',
        editionName: 'ORIGINAL',
        flavourConcept: 'Electric Violet Cyber Energy',
        videoSrc: '/cinematic-videos/zyntra-hero.mp4',
        posterSrc: '/cinematic-videos/zyntra-hero-poster.jpg',
        durationSeconds: 15.0,
        theme: {
            accent: '#a78bfa',
            secondary: '#60a5fa',
            glow: 'rgba(139, 92, 246, 0.16)',
            surface: 'rgba(8, 7, 16, 0.78)',
            border: 'rgba(167, 139, 250, 0.35)',
            text: '#ffffff',
            summaryText: '#c4b5fd',
            pointerStroke: '#a78bfa'
        },
        specialities: [
            {
                id: 'caffeine',
                indexLabel: '01 / STIMULANT',
                title: 'CAFFEINE',
                summary: 'Caffeine — [verified caffeine amount]',
                description: 'Suspended core energy calibrated for high-focus intensity.',
                targetPos: {
                    x: 50,
                    y: 50
                },
                labelPos: {
                    x: 16,
                    y: 26
                },
                mobileLabelPos: {
                    x: 8,
                    y: 18
                },
                progressRange: [
                    0.58,
                    0.70
                ],
                showFocusRing: false
            },
            {
                id: 'taurine',
                indexLabel: '02 / AMINO MATRIX',
                title: 'TAURINE',
                summary: 'Taurine — [verified taurine information]',
                description: 'Branched amino structure integrated within the violet surge.',
                targetPos: {
                    x: 34,
                    y: 52
                },
                labelPos: {
                    x: 14,
                    y: 72
                },
                mobileLabelPos: {
                    x: 8,
                    y: 74
                },
                progressRange: [
                    0.70,
                    0.79
                ],
                showFocusRing: false
            },
            {
                id: 'b-vitamins',
                indexLabel: '03 / MICRONUTRIENTS',
                title: 'B VITAMINS',
                summary: 'B Vitamins — [verified vitamin information]',
                description: 'Circular micronutrient formation surrounding the central orb.',
                targetPos: {
                    x: 46,
                    y: 54
                },
                labelPos: {
                    x: 72,
                    y: 24
                },
                mobileLabelPos: {
                    x: 52,
                    y: 20
                },
                progressRange: [
                    0.79,
                    0.87
                ],
                showFocusRing: true
            },
            {
                id: 'sugar-calories',
                indexLabel: '04 / NUTRITION',
                title: 'SUGAR & CALORIES',
                summary: 'Sugar & Calories — [verified nutritional information]',
                description: 'Clean energy balance anchored to the lower liquid stream.',
                targetPos: {
                    x: 26,
                    y: 78
                },
                labelPos: {
                    x: 64,
                    y: 72
                },
                mobileLabelPos: {
                    x: 48,
                    y: 76
                },
                progressRange: [
                    0.87,
                    0.935
                ],
                showFocusRing: false
            }
        ],
        finalHero: {
            progressStart: 0.935,
            kicker: 'EDITION 01 / ORIGINAL',
            heading: 'ZYNTRA',
            subhead: 'FRACTURE THE ORDINARY',
            ctaLabel: 'NEXT: BLACKOUT',
            ctaTargetId: 'zyntra-edition-blackout'
        }
    },
    {
        id: 'blackout',
        numberLabel: '02 / BLACKOUT',
        productName: 'ZYNTRA',
        editionName: 'BLACKOUT',
        flavourConcept: 'Blackcurrant + Dark Grape',
        videoSrc: '/cinematic-videos/zyntra-blackout.mp4',
        posterSrc: '/cinematic-videos/zyntra-blackout-poster.jpg',
        durationSeconds: 15.0,
        theme: {
            accent: '#d4d4d8',
            secondary: '#9333ea',
            glow: 'rgba(161, 161, 170, 0.11)',
            surface: 'rgba(12, 12, 15, 0.84)',
            border: 'rgba(147, 51, 234, 0.34)',
            text: '#e4e4e7',
            summaryText: '#d8b4fe',
            pointerStroke: '#a855f7'
        },
        specialities: [
            {
                id: 'blackcurrant',
                indexLabel: '01 / FLAVOUR PROFILE',
                title: 'BLACKCURRANT',
                summary: 'Blackcurrant — [verified flavour extract]',
                description: 'Deep dark-berry character suspended in the metallic surge.',
                targetPos: {
                    x: 72,
                    y: 55
                },
                labelPos: {
                    x: 66,
                    y: 20
                },
                mobileLabelPos: {
                    x: 48,
                    y: 18
                },
                progressRange: [
                    0.60,
                    0.69
                ],
                showFocusRing: false
            },
            {
                id: 'dark-grape',
                indexLabel: '02 / SECONDARY NOTE',
                title: 'DARK GRAPE',
                summary: 'Dark Grape — [verified flavour profile]',
                description: 'Rich dark-grape ribbon arcing across the matte-black shell.',
                targetPos: {
                    x: 24,
                    y: 64
                },
                labelPos: {
                    x: 10,
                    y: 24
                },
                mobileLabelPos: {
                    x: 8,
                    y: 18
                },
                progressRange: [
                    0.69,
                    0.78
                ],
                showFocusRing: false
            },
            {
                id: 'caffeine',
                indexLabel: '03 / STIMULANT',
                title: 'CAFFEINE',
                summary: 'Caffeine — [verified caffeine amount]',
                description: 'Precision energy crest suspended in the upper liquid arc.',
                targetPos: {
                    x: 68,
                    y: 24
                },
                labelPos: {
                    x: 66,
                    y: 52
                },
                mobileLabelPos: {
                    x: 48,
                    y: 74
                },
                progressRange: [
                    0.78,
                    0.85
                ],
                showFocusRing: false
            },
            {
                id: 'b-vitamins',
                indexLabel: '04 / MICRONUTRIENTS',
                title: 'B VITAMINS',
                summary: 'B Vitamins — [verified vitamin information]',
                description: 'Coordinated micronutrient spiral orbiting the gunmetal base.',
                targetPos: {
                    x: 22,
                    y: 76
                },
                labelPos: {
                    x: 10,
                    y: 42
                },
                mobileLabelPos: {
                    x: 8,
                    y: 70
                },
                progressRange: [
                    0.85,
                    0.92
                ],
                showFocusRing: true
            }
        ],
        finalHero: {
            progressStart: 0.92,
            kicker: 'EDITION 02 / BLACKCURRANT + DARK GRAPE',
            heading: 'BLACKOUT',
            subhead: 'MATTE BLACK · SILVER · DARK GRAPE',
            ctaLabel: 'NEXT: THREADRUSH',
            ctaTargetId: 'zyntra-edition-threadrush'
        }
    },
    {
        id: 'threadrush',
        numberLabel: '03 / THREADRUSH',
        productName: 'ZYNTRA',
        editionName: 'THREADRUSH',
        flavourConcept: 'Wild Cherry + Blue Raspberry',
        videoSrc: '/cinematic-videos/zyntra-threadrush.mp4',
        posterSrc: '/cinematic-videos/zyntra-threadrush-poster.jpg',
        durationSeconds: 15.0,
        theme: {
            accent: '#3b82f6',
            secondary: '#ef4444',
            glow: 'rgba(59, 130, 246, 0.16)',
            surface: 'rgba(8, 10, 18, 0.82)',
            border: 'rgba(59, 130, 246, 0.38)',
            text: '#f8fafc',
            summaryText: '#93c5fd',
            pointerStroke: '#ef4444'
        },
        specialities: [
            {
                id: 'wild-cherry',
                indexLabel: '01 / PRIMARY FRUIT',
                title: 'WILD CHERRY',
                summary: 'Wild Cherry — [verified cherry flavour profile]',
                description: 'Bold racing-red cherry essence suspended in the primary splash.',
                targetPos: {
                    x: 54,
                    y: 52
                },
                labelPos: {
                    x: 10,
                    y: 22
                },
                mobileLabelPos: {
                    x: 6,
                    y: 18
                },
                progressRange: [
                    0.65,
                    0.76
                ],
                showFocusRing: false,
                accentColor: '#ef4444'
            },
            {
                id: 'blue-raspberry',
                indexLabel: '02 / ELECTRIC COUNTERPOINT',
                title: 'BLUE RASPBERRY',
                summary: 'Blue Raspberry — [verified raspberry flavour profile]',
                description: 'Electric-blue raspberry burst balanced against metallic silver.',
                targetPos: {
                    x: 50,
                    y: 52
                },
                labelPos: {
                    x: 10,
                    y: 24
                },
                mobileLabelPos: {
                    x: 6,
                    y: 20
                },
                progressRange: [
                    0.76,
                    0.85
                ],
                showFocusRing: true,
                accentColor: '#3b82f6'
            },
            {
                id: 'caffeine',
                indexLabel: '03 / STIMULANT',
                title: 'CAFFEINE',
                summary: 'Caffeine — [verified caffeine amount]',
                description: 'High-velocity stimulant formulated for sustained focus.',
                targetPos: {
                    x: 22,
                    y: 34
                },
                labelPos: {
                    x: 10,
                    y: 64
                },
                mobileLabelPos: {
                    x: 6,
                    y: 70
                },
                progressRange: [
                    0.85,
                    0.90
                ],
                showFocusRing: false,
                accentColor: '#e4e4e7'
            },
            {
                id: 'b-vitamins',
                indexLabel: '04 / MICRONUTRIENTS',
                title: 'B VITAMINS',
                summary: 'B Vitamins — [verified vitamin information]',
                description: 'Dual red-blue micronutrient wave surrounding the Threadrush core.',
                targetPos: {
                    x: 34,
                    y: 62
                },
                labelPos: {
                    x: 10,
                    y: 24
                },
                mobileLabelPos: {
                    x: 6,
                    y: 18
                },
                progressRange: [
                    0.90,
                    0.94
                ],
                showFocusRing: false,
                accentColor: '#f43f5e'
            }
        ],
        finalHero: {
            progressStart: 0.94,
            kicker: 'EDITION 03 / WILD CHERRY + BLUE RASPBERRY',
            heading: 'THREADRUSH',
            subhead: 'RACING RED · ELECTRIC BLUE · SILVER',
            ctaLabel: 'RETURN TO ORIGINAL',
            ctaTargetId: 'zyntra-edition-original'
        }
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/state/experienceStore.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useExperienceStore",
    ()=>useExperienceStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-client] (ecmascript)");
;
;
const useExperienceStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        activeFlavourId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_FLAVOUR_ID"],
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
            const idx = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"].findIndex((f)=>f.id === activeFlavourId);
            const next = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"][(idx + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"].length];
            if (next) selectFlavour(next.id);
        },
        prevFlavour: ()=>{
            const { activeFlavourId, selectFlavour } = get();
            const idx = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"].findIndex((f)=>f.id === activeFlavourId);
            const prev = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"][(idx - 1 + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"].length];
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
        getActiveFlavour: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFlavourById"])(get().activeFlavourId)
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/timelines/SpecialityTimeline.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "evaluateSpecialityState",
    ()=>evaluateSpecialityState
]);
function evaluateSpecialityState(progress, start, end, reducedMotion) {
    if (progress < start || progress > end) {
        return {
            opacity: 0,
            drawProgress: 0,
            translateY: 10,
            markerScale: 0.6
        };
    }
    const span = Math.max(0.001, end - start);
    const t = Math.min(1, Math.max(0, (progress - start) / span));
    const fadeIn = Math.min(1, t / 0.2);
    const fadeOut = Math.min(1, (1 - t) / 0.18);
    const opacity = Math.min(fadeIn, fadeOut);
    const drawProgress = reducedMotion ? 1 : Math.min(1, t / 0.35);
    const translateY = reducedMotion ? 0 : (1 - fadeIn) * 12 - (1 - fadeOut) * 8;
    const markerScale = reducedMotion ? 1 : 0.75 + 0.25 * fadeIn;
    return {
        opacity,
        drawProgress,
        translateY,
        markerScale
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/ui/BrandNav.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BrandNav",
    ()=>BrandNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const NAV_ITEMS = [
    {
        id: 'zyntra-edition-original',
        label: 'Original'
    },
    {
        id: 'zyntra-edition-blackout',
        label: 'Blackout'
    }
];
function BrandNav() {
    _s();
    const [mobileOpen, setMobileOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "brand-nav",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "brand-nav-inner",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "#zyntra-hero",
                        className: "brand-logo",
                        onClick: (e)=>{
                            e.preventDefault();
                            scrollToSection('zyntra-hero');
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-claw-bar",
                                style: {
                                    background: '#8b5cf6',
                                    boxShadow: '0 0 10px rgba(139, 92, 246, 0.45)'
                                },
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-wordmark",
                                children: "ZYNTRA"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-submark",
                                children: "CYBER ENERGY"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 38,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/BrandNav.tsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "brand-links",
                        "aria-label": "Primary navigation",
                        children: NAV_ITEMS.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `#${item.id}`,
                                className: `brand-link ${idx === 0 ? 'is-active' : ''}`,
                                onClick: (e)=>{
                                    e.preventDefault();
                                    scrollToSection(item.id);
                                },
                                children: item.label
                            }, item.id, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 43,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/ui/BrandNav.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "brand-mobile-toggle",
                        "aria-label": "Toggle navigation menu",
                        "aria-expanded": mobileOpen,
                        onClick: ()=>setMobileOpen((v)=>!v),
                        children: mobileOpen ? 'Close' : 'Menu'
                    }, void 0, false, {
                        fileName: "[project]/src/ui/BrandNav.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/BrandNav.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            mobileOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "brand-mobile-drawer",
                "aria-label": "Mobile navigation",
                children: NAV_ITEMS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: `#${item.id}`,
                        className: "brand-mobile-link",
                        onClick: (e)=>{
                            e.preventDefault();
                            scrollToSection(item.id);
                        },
                        children: item.label
                    }, item.id, false, {
                        fileName: "[project]/src/ui/BrandNav.tsx",
                        lineNumber: 71,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/ui/BrandNav.tsx",
                lineNumber: 69,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/BrandNav.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(BrandNav, "33pz4tKGxA4/1e2zOoGo8gBQzP0=");
_c = BrandNav;
var _c;
__turbopack_context__.k.register(_c, "BrandNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/ui/ExperienceStage.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceStage",
    ()=>ExperienceStage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$ZyntraHero$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cinematic/ZyntraHero.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$BrandNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/BrandNav.tsx [app-client] (ecmascript)");
'use client';
;
;
;
function ExperienceStage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$BrandNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandNav"], {}, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$ZyntraHero$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ZyntraHero"], {}, void 0, false, {
                    fileName: "[project]/src/ui/ExperienceStage.tsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/ExperienceStage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = ExperienceStage;
var _c;
__turbopack_context__.k.register(_c, "ExperienceStage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_1vlcmrq4tme-1._.js.map