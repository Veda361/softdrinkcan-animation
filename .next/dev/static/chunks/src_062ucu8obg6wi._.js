(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/cinematic/CinematicVideoShowcase.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CinematicVideoShowcase",
    ()=>CinematicVideoShowcase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$cinematicVideos$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/cinematicVideos.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$ScrollScrubVideo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cinematic/ScrollScrubVideo.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function CinematicVideoShowcase() {
    _s();
    const [activeId, setActiveId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$cinematicVideos$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CINEMATIC_VIDEOS"][0].id);
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "CinematicVideoShowcase.useExperienceStore[reducedMotion]": (s)=>s.reducedMotion
    }["CinematicVideoShowcase.useExperienceStore[reducedMotion]"]);
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressBarRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const activeVideo = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$cinematicVideos$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CINEMATIC_VIDEOS"].find((v)=>v.id === activeId) ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$cinematicVideos$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CINEMATIC_VIDEOS"][0];
    const handleSelectVideo = (id)=>{
        setActiveId(id);
        if (progressBarRef.current) {
            progressBarRef.current.style.transform = 'scaleX(0)';
        }
        if (trackRef.current) {
            const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top,
                behavior: 'instant'
            });
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "cinematic-video-showcase",
        ref: trackRef,
        className: "cinematic-video-track",
        style: {
            height: `${activeVideo.scrollTrackVh}vh`,
            '--video-accent': activeVideo.accentColor
        },
        "aria-label": "Scroll-controlled cinematic product explosion",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "cinematic-video-sticky",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$ScrollScrubVideo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollScrubVideo"], {
                    videoId: activeVideo.id,
                    src: activeVideo.videoSrc,
                    poster: activeVideo.posterSrc,
                    triggerRef: trackRef,
                    reducedMotion: reducedMotion,
                    progressBarRef: progressBarRef
                }, void 0, false, {
                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "cinematic-video-vignette",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                    lineNumber: 51,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "cinematic-video-overlay",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "cinematic-video-header",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "story-kicker",
                                    style: {
                                        color: activeVideo.accentColor
                                    },
                                    children: activeVideo.indexLabel
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                                    lineNumber: 55,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "cinematic-video-title",
                                    children: activeVideo.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                                    lineNumber: 58,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "cinematic-video-subtitle",
                                    children: activeVideo.subtitle
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                                    lineNumber: 59,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "cinematic-video-bottom",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "cinematic-progress-track",
                                    "aria-hidden": "true",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: progressBarRef,
                                        className: "cinematic-progress-fill"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                                        lineNumber: 64,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "cinematic-video-switcher",
                                    "aria-label": "Select cinematic explosion sequence",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$cinematicVideos$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CINEMATIC_VIDEOS"].map((item, idx)=>{
                                        const isActive = item.id === activeVideo.id;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: `cinematic-video-pill ${isActive ? 'is-active' : ''}`,
                                            onClick: ()=>handleSelectVideo(item.id),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flavour-dot",
                                                    style: {
                                                        backgroundColor: item.accentColor
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        "0",
                                                        idx + 1,
                                                        ". ",
                                                        item.title
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                                                    lineNumber: 84,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, item.id, true, {
                                            fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                                            lineNumber: 74,
                                            columnNumber: 19
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                                    lineNumber: 67,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                            lineNumber: 62,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
            lineNumber: 41,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/cinematic/CinematicVideoShowcase.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(CinematicVideoShowcase, "ZAqMfDGwcKsQXTLMyFQxdgO/j1s=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"]
    ];
});
_c = CinematicVideoShowcase;
var _c;
__turbopack_context__.k.register(_c, "CinematicVideoShowcase");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/cinematic/ScrollScrubVideo.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ScrollScrubVideo",
    ()=>ScrollScrubVideo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
if ("TURBOPACK compile-time truthy", 1) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
}
function ScrollScrubVideo({ videoId, src, poster, triggerRef, reducedMotion, progressBarRef }) {
    _s();
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('loading');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollScrubVideo.useEffect": ()=>{
            const video = videoRef.current;
            const triggerEl = triggerRef.current;
            if (!video || !triggerEl) return;
            setStatus('loading');
            let destroyed = false;
            let rafId = 0;
            let duration = 0;
            let targetProgress = 0;
            let needsSeek = false;
            const ensurePaused = {
                "ScrollScrubVideo.useEffect.ensurePaused": ()=>{
                    if (!video.paused) {
                        video.pause();
                    }
                }
            }["ScrollScrubVideo.useEffect.ensurePaused"];
            const clampToSeekable = {
                "ScrollScrubVideo.useEffect.clampToSeekable": (t)=>{
                    if (video.seekable && video.seekable.length > 0) {
                        const minT = video.seekable.start(0);
                        const maxT = Math.max(minT, video.seekable.end(video.seekable.length - 1) - 0.001);
                        return Math.min(maxT, Math.max(minT, t));
                    }
                    return Math.min(Math.max(0, duration - 0.001), Math.max(0, t));
                }
            }["ScrollScrubVideo.useEffect.clampToSeekable"];
            const applySeekIfReady = {
                "ScrollScrubVideo.useEffect.applySeekIfReady": ()=>{
                    if (destroyed || reducedMotion) return;
                    if (duration <= 0 || video.readyState < 1) return;
                    const desiredTime = clampToSeekable(targetProgress * duration);
                    if (!video.seeking && Math.abs(video.currentTime - desiredTime) > 0.012) {
                        video.currentTime = desiredTime;
                        needsSeek = false;
                    }
                }
            }["ScrollScrubVideo.useEffect.applySeekIfReady"];
            const scheduleSeek = {
                "ScrollScrubVideo.useEffect.scheduleSeek": ()=>{
                    if (rafId || destroyed || reducedMotion) return;
                    rafId = window.requestAnimationFrame({
                        "ScrollScrubVideo.useEffect.scheduleSeek": ()=>{
                            rafId = 0;
                            applySeekIfReady();
                            if (needsSeek && !destroyed) {
                                scheduleSeek();
                            }
                        }
                    }["ScrollScrubVideo.useEffect.scheduleSeek"]);
                }
            }["ScrollScrubVideo.useEffect.scheduleSeek"];
            const onLoadedMetadata = {
                "ScrollScrubVideo.useEffect.onLoadedMetadata": ()=>{
                    if (destroyed) return;
                    duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
                    ensurePaused();
                    setStatus('ready');
                    needsSeek = true;
                    scheduleSeek();
                }
            }["ScrollScrubVideo.useEffect.onLoadedMetadata"];
            const onCanPlay = {
                "ScrollScrubVideo.useEffect.onCanPlay": ()=>{
                    if (destroyed) return;
                    ensurePaused();
                    setStatus('ready');
                    applySeekIfReady();
                }
            }["ScrollScrubVideo.useEffect.onCanPlay"];
            const onSeeked = {
                "ScrollScrubVideo.useEffect.onSeeked": ()=>{
                    if (destroyed) return;
                    ensurePaused();
                    if (needsSeek) {
                        scheduleSeek();
                    }
                }
            }["ScrollScrubVideo.useEffect.onSeeked"];
            const onError = {
                "ScrollScrubVideo.useEffect.onError": ()=>{
                    if (destroyed) return;
                    setStatus('error');
                }
            }["ScrollScrubVideo.useEffect.onError"];
            const onVisibilityChange = {
                "ScrollScrubVideo.useEffect.onVisibilityChange": ()=>{
                    if (destroyed) return;
                    ensurePaused();
                    if (document.hidden && rafId) {
                        window.cancelAnimationFrame(rafId);
                        rafId = 0;
                    } else if (!document.hidden && needsSeek) {
                        scheduleSeek();
                    }
                }
            }["ScrollScrubVideo.useEffect.onVisibilityChange"];
            video.addEventListener('loadedmetadata', onLoadedMetadata);
            video.addEventListener('canplay', onCanPlay);
            video.addEventListener('seeked', onSeeked);
            video.addEventListener('play', ensurePaused);
            video.addEventListener('error', onError);
            document.addEventListener('visibilitychange', onVisibilityChange);
            if (video.readyState >= 1) {
                onLoadedMetadata();
            }
            const st = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                trigger: triggerEl,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                onUpdate: {
                    "ScrollScrubVideo.useEffect.st": (self)=>{
                        targetProgress = Math.min(1, Math.max(0, self.progress));
                        if (progressBarRef?.current) {
                            progressBarRef.current.style.transform = `scaleX(${targetProgress.toFixed(4)})`;
                        }
                        if (reducedMotion) return;
                        needsSeek = true;
                        applySeekIfReady();
                        if (needsSeek) {
                            scheduleSeek();
                        }
                    }
                }["ScrollScrubVideo.useEffect.st"]
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
            return ({
                "ScrollScrubVideo.useEffect": ()=>{
                    destroyed = true;
                    st.kill();
                    if (rafId) window.cancelAnimationFrame(rafId);
                    video.removeEventListener('loadedmetadata', onLoadedMetadata);
                    video.removeEventListener('canplay', onCanPlay);
                    video.removeEventListener('seeked', onSeeked);
                    video.removeEventListener('play', ensurePaused);
                    video.removeEventListener('error', onError);
                    document.removeEventListener('visibilitychange', onVisibilityChange);
                    ensurePaused();
                }
            })["ScrollScrubVideo.useEffect"];
        }
    }["ScrollScrubVideo.useEffect"], [
        videoId,
        src,
        triggerRef,
        reducedMotion,
        progressBarRef
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "scrub-video-frame",
        "data-video-id": videoId,
        "data-status": status,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                ref: videoRef,
                src: src,
                poster: poster,
                muted: true,
                playsInline: true,
                preload: "auto",
                disablePictureInPicture: true,
                className: "scrub-video-el"
            }, videoId, false, {
                fileName: "[project]/src/components/cinematic/ScrollScrubVideo.tsx",
                lineNumber: 173,
                columnNumber: 7
            }, this),
            status === 'loading' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scrub-video-loading",
                "aria-live": "polite",
                children: "Loading sequence…"
            }, void 0, false, {
                fileName: "[project]/src/components/cinematic/ScrollScrubVideo.tsx",
                lineNumber: 185,
                columnNumber: 9
            }, this) : null,
            status === 'error' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scrub-video-error",
                role: "status",
                children: "Unable to load video sequence."
            }, void 0, false, {
                fileName: "[project]/src/components/cinematic/ScrollScrubVideo.tsx",
                lineNumber: 190,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/cinematic/ScrollScrubVideo.tsx",
        lineNumber: 172,
        columnNumber: 5
    }, this);
}
_s(ScrollScrubVideo, "0mRNgPHRX/4NUkPCMXVYH+d8Ksg=");
_c = ScrollScrubVideo;
var _c;
__turbopack_context__.k.register(_c, "ScrollScrubVideo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/config/cinematicVideos.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CINEMATIC_VIDEOS",
    ()=>CINEMATIC_VIDEOS
]);
const CINEMATIC_VIDEOS = [
    {
        id: 'violet-fracture-explosion',
        indexLabel: '01 / FRACTURE & CROWN',
        title: 'Violet Fracture Eruption',
        subtitle: 'Orbital violet energy ignites a central Y-fracture before an organic splash crown erupts from the split aluminium.',
        accentColor: '#a855f7',
        videoSrc: '/cinematic-videos/violet-fracture-explosion.mp4',
        posterSrc: '/cinematic-videos/violet-fracture-explosion-poster.jpg',
        originalFilename: 'Beverage_can_fracture_liquid_exp…_1df6d15e.mp4',
        durationSeconds: 4.0,
        resolution: '1280×720',
        fps: 24,
        scrollTrackVh: 380
    },
    {
        id: 'zero-ultra-amber-burst',
        indexLabel: '02 / ULTRA AMBER SURGE',
        title: 'Zero Ultra Amber Burst',
        subtitle: 'Swirling golden energy ribbons fracture the brushed silver shell into a luminous V-split liquid core.',
        accentColor: '#f59e0b',
        videoSrc: '/cinematic-videos/zero-ultra-amber-burst.mp4',
        posterSrc: '/cinematic-videos/zero-ultra-amber-burst-poster.jpg',
        originalFilename: 'Beverage_commercial_with_energy_…_312ba0d2.mp4',
        durationSeconds: 4.0,
        resolution: '1280×720',
        fps: 24,
        scrollTrackVh: 380
    },
    {
        id: 'pandora-can-split',
        indexLabel: '03 / DEEP TORN SPLIT',
        title: 'Pandora Can Split',
        subtitle: 'Deliberate 8-second slow-motion aluminium tearing, exposing inner metal thickness and a suspended splash crown.',
        accentColor: '#818cf8',
        videoSrc: '/cinematic-videos/pandora-can-split.mp4',
        posterSrc: '/cinematic-videos/pandora-can-split-poster.jpg',
        originalFilename: 'Energy_drink_can_splitting_open_91ae63b5.mp4',
        durationSeconds: 8.0,
        resolution: '1280×720',
        fps: 24,
        scrollTrackVh: 520
    },
    {
        id: 'gojo-violet-eruption',
        indexLabel: '04 / SHOCKWAVE ERUPTION',
        title: 'Gojo Violet Eruption',
        subtitle: 'Electric violet shockwave pulse splits the can vertically into a dense translucent splash.',
        accentColor: '#8b5cf6',
        videoSrc: '/cinematic-videos/gojo-violet-eruption.mp4',
        posterSrc: '/cinematic-videos/gojo-violet-eruption-poster.jpg',
        originalFilename: 'Monster_energy_can_explosion_03740428.mp4',
        durationSeconds: 4.0,
        resolution: '1280×720',
        fps: 24,
        scrollTrackVh: 380
    }
];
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
}),"[project]/src/ui/BrandNav.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BrandNav",
    ()=>BrandNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const NAV_ITEMS = [
    {
        id: 'chapter-hero',
        label: 'Showcase',
        chapter: 0
    },
    {
        id: 'exploded-edition-ultra-peachy-keen',
        label: 'Peachy',
        chapter: 0
    },
    {
        id: 'exploded-edition-original-green',
        label: 'Original',
        chapter: 2
    },
    {
        id: 'exploded-edition-blue-edition',
        label: 'Blue',
        chapter: 4
    }
];
function BrandNav() {
    _s();
    const [mobileOpen, setMobileOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const activeChapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "BrandNav.useExperienceStore[activeChapter]": (s)=>s.activeChapter
    }["BrandNav.useExperienceStore[activeChapter]"]);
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
                        href: "#chapter-hero",
                        className: "brand-logo",
                        onClick: (e)=>{
                            e.preventDefault();
                            scrollToSection('chapter-hero');
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-claw-bar",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 36,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-wordmark",
                                children: "MONSTER"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/BrandNav.tsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "brand-links",
                        "aria-label": "Primary navigation",
                        children: NAV_ITEMS.map((item)=>{
                            const isActive = activeChapter === item.chapter || item.chapter === 1 && (activeChapter === 2 || activeChapter === 3);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
_s(BrandNav, "6gvH3egT4OPtO4mvV1mZFuKJk7A=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"]
    ];
});
_c = BrandNav;
var _c;
__turbopack_context__.k.register(_c, "BrandNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/ui/ExperienceHUD.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceHUD",
    ()=>ExperienceHUD
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function ExperienceHUD() {
    _s();
    const activeFlavourId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[activeFlavourId]": (s)=>s.activeFlavourId
    }["ExperienceHUD.useExperienceStore[activeFlavourId]"]);
    const transitionPhase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[transitionPhase]": (s)=>s.transitionPhase
    }["ExperienceHUD.useExperienceStore[transitionPhase]"]);
    const assetStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[assetStatus]": (s)=>s.assetStatus
    }["ExperienceHUD.useExperienceStore[assetStatus]"]);
    const selectFlavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[selectFlavour]": (s)=>s.selectFlavour
    }["ExperienceHUD.useExperienceStore[selectFlavour]"]);
    const setReducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[setReducedMotion]": (s)=>s.setReducedMotion
    }["ExperienceHUD.useExperienceStore[setReducedMotion]"]);
    const editionIdx = Math.max(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"].findIndex((f)=>f.id === activeFlavourId));
    const flavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFlavourById"])(activeFlavourId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExperienceHUD.useEffect": ()=>{
            const media = window.matchMedia('(prefers-reduced-motion: reduce)');
            setReducedMotion(media.matches);
            const onChange = {
                "ExperienceHUD.useEffect.onChange": (e)=>setReducedMotion(e.matches)
            }["ExperienceHUD.useEffect.onChange"];
            media.addEventListener('change', onChange);
            return ({
                "ExperienceHUD.useEffect": ()=>media.removeEventListener('change', onChange)
            })["ExperienceHUD.useEffect"];
        }
    }["ExperienceHUD.useEffect"], [
        setReducedMotion
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "hud-root",
        style: {
            '--accent-primary': flavour.ui.primaryColor,
            '--accent-secondary': flavour.ui.secondaryColor,
            '--text-primary': flavour.ui.textColor
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hud-top-spacer",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "hud-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "editorial-edition-panel",
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "story-kicker",
                                children: [
                                    "EDITION 0",
                                    editionIdx + 1,
                                    " / ",
                                    flavour.ui.badgeText
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "story-headline",
                                children: flavour.name
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 51,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "story-body",
                                children: flavour.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this)
                        ]
                    }, activeFlavourId, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    assetStatus === 'missing-glb' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "asset-notice",
                        role: "status",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Blender GLB not yet exported:"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 57,
                                columnNumber: 13
                            }, this),
                            ' ',
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: flavour.assets.canGlb
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 58,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "hud-footer",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "flavour-switcher",
                    "aria-label": "Select edition",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"].map((item)=>{
                        const isActive = item.id === activeFlavourId;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: `flavour-pill ${isActive ? 'is-active' : ''}`,
                            disabled: transitionPhase !== 'idle',
                            onClick: ()=>selectFlavour(item.id),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flavour-dot",
                                    style: {
                                        backgroundColor: item.ui.primaryColor
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                    lineNumber: 75,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: item.name
                                }, void 0, false, {
                                    fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                    lineNumber: 79,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, item.id, true, {
                            fileName: "[project]/src/ui/ExperienceHUD.tsx",
                            lineNumber: 68,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/ui/ExperienceHUD.tsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/ExperienceHUD.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(ExperienceHUD, "MQUGQ0YZCG5v2owoc7mqZqzCAJw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"]
    ];
});
_c = ExperienceHUD;
var _c;
__turbopack_context__.k.register(_c, "ExperienceHUD");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/ui/ExperienceStage.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceStage",
    ()=>ExperienceStage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$CinematicVideoShowcase$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cinematic/CinematicVideoShowcase.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$BrandNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/BrandNav.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ExperienceHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/ExperienceHUD.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$Preloader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/Preloader.tsx [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const ExperienceCanvas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/engine/ExperienceCanvas.tsx [app-client] (ecmascript, next/dynamic entry, async loader)").then((m)=>m.ExperienceCanvas), {
    loadableGenerated: {
        modules: [
            "[project]/src/engine/ExperienceCanvas.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false,
    loading: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "canvas-loading",
            "aria-busy": "true",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "Initializing 3D Stage…"
            }, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 16,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/ui/ExperienceStage.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
});
_c = ExperienceCanvas;
function ExperienceStage() {
    _s();
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExperienceStage.useEffect": ()=>{
            const onScroll = {
                "ExperienceStage.useEffect.onScroll": ()=>{
                    if (!stageRef.current) return;
                    const inVideoSection = window.scrollY >= window.innerHeight * 0.98;
                    stageRef.current.style.visibility = inVideoSection ? 'hidden' : 'visible';
                }
            }["ExperienceStage.useEffect.onScroll"];
            onScroll();
            window.addEventListener('scroll', onScroll, {
                passive: true
            });
            return ({
                "ExperienceStage.useEffect": ()=>window.removeEventListener('scroll', onScroll)
            })["ExperienceStage.useEffect"];
        }
    }["ExperienceStage.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$BrandNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandNav"], {}, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: stageRef,
                className: "stage-shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "canvas-layer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ExperienceCanvas, {}, void 0, false, {
                            fileName: "[project]/src/ui/ExperienceStage.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ExperienceHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExperienceHUD"], {}, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$Preloader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Preloader"], {}, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scroll-story-track",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    id: "chapter-hero",
                    className: "story-chapter",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/ui/ExperienceStage.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cinematic$2f$CinematicVideoShowcase$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CinematicVideoShowcase"], {}, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/ExperienceStage.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_s(ExperienceStage, "24PLs7IFk61HOxxhIINCeaOVyPA=");
_c1 = ExperienceStage;
var _c, _c1;
__turbopack_context__.k.register(_c, "ExperienceCanvas");
__turbopack_context__.k.register(_c1, "ExperienceStage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/ui/Preloader.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Preloader",
    ()=>Preloader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function Preloader() {
    _s();
    const activeFlavourId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "Preloader.useExperienceStore[activeFlavourId]": (s)=>s.activeFlavourId
    }["Preloader.useExperienceStore[activeFlavourId]"]);
    const assetStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "Preloader.useExperienceStore[assetStatus]": (s)=>s.assetStatus
    }["Preloader.useExperienceStore[assetStatus]"]);
    const assetErrorMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "Preloader.useExperienceStore[assetErrorMessage]": (s)=>s.assetErrorMessage
    }["Preloader.useExperienceStore[assetErrorMessage]"]);
    const loadingProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "Preloader.useExperienceStore[loadingProgress]": (s)=>s.loadingProgress
    }["Preloader.useExperienceStore[loadingProgress]"]);
    const triggerRetryLoad = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "Preloader.useExperienceStore[triggerRetryLoad]": (s)=>s.triggerRetryLoad
    }["Preloader.useExperienceStore[triggerRetryLoad]"]);
    const [dismissed, setDismissed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const flavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFlavourById"])(activeFlavourId);
    // Smooth fade-out once assets are ready; reset if retry is triggered
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Preloader.useEffect": ()=>{
            if (assetStatus === 'ready') {
                const timer = setTimeout({
                    "Preloader.useEffect.timer": ()=>setDismissed(true)
                }["Preloader.useEffect.timer"], 420);
                return ({
                    "Preloader.useEffect": ()=>clearTimeout(timer)
                })["Preloader.useEffect"];
            }
            setDismissed(false);
        }
    }["Preloader.useEffect"], [
        assetStatus
    ]);
    // Safety timeout to prevent indefinite loading states on stalled networks
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Preloader.useEffect": ()=>{
            if (assetStatus !== 'loading') return;
            const stallTimer = setTimeout({
                "Preloader.useEffect.stallTimer": ()=>{
                    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState().assetStatus === 'loading') {
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"].getState().setAssetStatus('error', 'Asset loading timed out. Check network connection and retry.');
                    }
                }
            }["Preloader.useEffect.stallTimer"], 20000);
            return ({
                "Preloader.useEffect": ()=>clearTimeout(stallTimer)
            })["Preloader.useEffect"];
        }
    }["Preloader.useEffect"], [
        assetStatus
    ]);
    if (dismissed) return null;
    const isError = assetStatus === 'error' || assetStatus === 'missing-glb';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `preloader-overlay ${assetStatus === 'ready' ? 'is-fading' : ''}`,
        role: "status",
        "aria-live": "polite",
        style: {
            '--accent-primary': flavour.ui.primaryColor
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "preloader-card",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "preloader-brand",
                    children: "MONSTER ENERGY • 3D EXPERIENCE"
                }, void 0, false, {
                    fileName: "[project]/src/ui/Preloader.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                isError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "preloader-status",
                            children: "Unable to load 3D product assets"
                        }, void 0, false, {
                            fileName: "[project]/src/ui/Preloader.tsx",
                            lineNumber: 58,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "preloader-detail",
                            children: assetErrorMessage
                        }, void 0, false, {
                            fileName: "[project]/src/ui/Preloader.tsx",
                            lineNumber: 59,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "preloader-bar-track",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "preloader-meta",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Loading 3D Geometry & PBR Maps"
                                }, void 0, false, {
                                    fileName: "[project]/src/ui/Preloader.tsx",
                                    lineNumber: 77,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
_s(Preloader, "d0zBL2LWYph9aYKgTN1fr0t3v1g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"]
    ];
});
_c = Preloader;
var _c;
__turbopack_context__.k.register(_c, "Preloader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_062ucu8obg6wi._.js.map