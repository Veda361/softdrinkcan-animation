(()=>{"use strict";module.exports=["[project]/node_modules/@swc/helpers/cjs/_interop_require_default.cjs [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
exports._ = _interop_require_default;
}),"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
}),"[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return dynamic;
    }
});
const _interop_require_default = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_default.cjs [app-ssr] (ecmascript)");
const _loadable = /*#__PURE__*/ _interop_require_default._(__turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/loadable.js [app-ssr] (ecmascript)"));
function dynamic(dynamicOptions, options) {
    const loadableOptions = {};
    if (typeof dynamicOptions === 'function') {
        loadableOptions.loader = dynamicOptions;
    }
    const mergedOptions = {
        ...loadableOptions,
        ...options
    };
    return (0, _loadable.default)({
        ...mergedOptions,
        modules: mergedOptions.loadableGenerated?.modules
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/shared/lib/deployment-id.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    getAssetToken: null,
    getAssetTokenQuery: null,
    getDeploymentId: null,
    getDeploymentIdQuery: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    getAssetToken: function() {
        return getAssetToken;
    },
    getAssetTokenQuery: function() {
        return getAssetTokenQuery;
    },
    getDeploymentId: function() {
        return getDeploymentId;
    },
    getDeploymentIdQuery: function() {
        return getDeploymentIdQuery;
    }
});
let deploymentId;
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    // Client side: replaced with globalThis.NEXT_DEPLOYMENT_ID
    // Server side: left as is or replaced with a string or replaced with false
    deploymentId = ("TURBOPACK compile-time value", false) || undefined;
}
function getDeploymentId() {
    return deploymentId;
}
function getDeploymentIdQuery(ampersand = false) {
    let id = getDeploymentId();
    if (id) {
        return `${ampersand ? '&' : '?'}dpl=${id}`;
    }
    return '';
}
function getAssetToken() {
    return ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : ("TURBOPACK compile-time value", false);
}
function getAssetTokenQuery(ampersand = false) {
    let id = getAssetToken();
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return '';
}
}),"[project]/node_modules/next/dist/shared/lib/encode-uri-path.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "encodeURIPath", {
    enumerable: true,
    get: function() {
        return encodeURIPath;
    }
});
function encodeURIPath(file) {
    return file.split('/').map((p)=>encodeURIComponent(p)).join('/');
}
}),"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/bailout-to-csr.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


// This has to be a shared module which is shared between client component error boundary and dynamic component
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    BailoutToCSRError: null,
    isBailoutToCSRError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    BailoutToCSRError: function() {
        return BailoutToCSRError;
    },
    isBailoutToCSRError: function() {
        return isBailoutToCSRError;
    }
});
const BAILOUT_TO_CSR = 'BAILOUT_TO_CLIENT_SIDE_RENDERING';
class BailoutToCSRError extends Error {
    constructor(reason){
        super(`Bail out to client-side rendering: ${reason}`), this.reason = reason, this.digest = BAILOUT_TO_CSR;
    }
}
function isBailoutToCSRError(err) {
    if (typeof err !== 'object' || err === null || !('digest' in err)) {
        return false;
    }
    return err.digest === BAILOUT_TO_CSR;
}
}),"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/dynamic-bailout-to-csr.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BailoutToCSRForNextDynamic", {
    enumerable: true,
    get: function() {
        return BailoutToCSRForNextDynamic;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
const _reactdom = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-dom.js [app-ssr] (ecmascript)");
const _bailouttocsr = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/bailout-to-csr.js [app-ssr] (ecmascript)");
const _reactbrowserbailout = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/react-browser-bailout.js [app-ssr] (ecmascript)");
const NEXT_DYNAMIC_BAILOUT_REASON = 'next/dynamic';
const getNextDynamicBailoutReason = _reactbrowserbailout.createReactBrowserBailoutReason.bind(null, NEXT_DYNAMIC_BAILOUT_REASON);
function BailoutToCSRForNextDynamic({ children }) {
    if ("TURBOPACK compile-time truthy", 1) {
        // @ts-expect-error TODO: Update @types/react-dom to include the reason argument.
        (0, _react.use)((0, _reactdom.browser)(getNextDynamicBailoutReason));
        return children;
    }
    //TURBOPACK unreachable
    ;
}
}),"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/loadable.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return _default;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)");
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
const _dynamicbailouttocsr = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/dynamic-bailout-to-csr.js [app-ssr] (ecmascript)");
const _preloadchunks = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/preload-chunks.js [app-ssr] (ecmascript)");
// Normalize loader to return the module as form { default: Component } for `React.lazy`.
// Also for backward compatible since next/dynamic allows to resolve a component directly with loader
// Client component reference proxy need to be converted to a module.
function convertModule(mod) {
    // Check "default" prop before accessing it, as it could be client reference proxy that could break it reference.
    // Cases:
    // mod: { default: Component }
    // mod: Component
    // mod: { default: proxy(Component) }
    // mod: proxy(Component)
    const hasDefault = mod && 'default' in mod;
    return {
        default: hasDefault ? mod.default : mod
    };
}
const defaultOptions = {
    loader: ()=>Promise.resolve(convertModule(()=>null)),
    loading: null,
    ssr: true
};
function Loadable(options) {
    const opts = {
        ...defaultOptions,
        ...options
    };
    const Lazy = /*#__PURE__*/ (0, _react.lazy)(()=>opts.loader().then(convertModule));
    const Loading = opts.loading;
    function LoadableComponent(props) {
        const fallbackElement = Loading ? /*#__PURE__*/ (0, _jsxruntime.jsx)(Loading, {
            isLoading: true,
            pastDelay: true,
            error: null
        }) : null;
        // If it's non-SSR or provided a loading component, wrap it in a suspense boundary
        const hasSuspenseBoundary = !opts.ssr || !!opts.loading;
        const Wrap = hasSuspenseBoundary ? _react.Suspense : _react.Fragment;
        const wrapProps = hasSuspenseBoundary ? {
            fallback: fallbackElement
        } : {};
        const children = opts.ssr ? /*#__PURE__*/ (0, _jsxruntime.jsxs)(_jsxruntime.Fragment, {
            children: [
                ("TURBOPACK compile-time truthy", 1) ? /*#__PURE__*/ (0, _jsxruntime.jsx)(_preloadchunks.PreloadChunks, {
                    moduleIds: opts.modules
                }) : "TURBOPACK unreachable",
                /*#__PURE__*/ (0, _jsxruntime.jsx)(Lazy, {
                    ...props
                })
            ]
        }) : /*#__PURE__*/ (0, _jsxruntime.jsx)(_dynamicbailouttocsr.BailoutToCSRForNextDynamic, {
            children: /*#__PURE__*/ (0, _jsxruntime.jsx)(Lazy, {
                ...props
            })
        });
        return /*#__PURE__*/ (0, _jsxruntime.jsx)(Wrap, {
            ...wrapProps,
            children: children
        });
    }
    LoadableComponent.displayName = 'LoadableComponent';
    return LoadableComponent;
}
const _default = Loadable;
}),"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/preload-chunks.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PreloadChunks", {
    enumerable: true,
    get: function() {
        return PreloadChunks;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)");
const _reactdom = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-dom.js [app-ssr] (ecmascript)");
const _workasyncstorageexternal = __turbopack_context__.r("[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)");
const _encodeuripath = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/encode-uri-path.js [app-ssr] (ecmascript)");
const _deploymentid = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/deployment-id.js [app-ssr] (ecmascript)");
function PreloadChunks({ moduleIds }) {
    // Early return in client compilation and only load requestStore on server side
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const workStore = _workasyncstorageexternal.workAsyncStorage.getStore();
    if (workStore === undefined) {
        return null;
    }
    const allFiles = [];
    // Search the current dynamic call unique key id in react loadable manifest,
    // and find the corresponding CSS files to preload
    if (workStore.reactLoadableManifest && moduleIds) {
        const manifest = workStore.reactLoadableManifest;
        for (const key of moduleIds){
            if (!manifest[key]) continue;
            const chunks = manifest[key].files;
            allFiles.push(...chunks);
        }
    }
    if (allFiles.length === 0) {
        return null;
    }
    const query = (0, _deploymentid.getAssetTokenQuery)();
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: allFiles.map((chunk)=>{
            const href = `${workStore.assetPrefix}/_next/${(0, _encodeuripath.encodeURIPath)(chunk)}${query}`;
            const isCss = chunk.endsWith('.css');
            // If it's stylesheet we use `precedence` o help hoist with React Float.
            // For stylesheets we actually need to render the CSS because nothing else is going to do it so it needs to be part of the component tree.
            // The `preload` for stylesheet is not optional.
            if (isCss) {
                return /*#__PURE__*/ (0, _jsxruntime.jsx)("link", {
                    // @ts-ignore
                    precedence: "dynamic",
                    href: href,
                    rel: "stylesheet",
                    as: "style",
                    nonce: workStore.nonce
                }, chunk);
            } else {
                // If it's script we use ReactDOM.preload to preload the resources
                (0, _reactdom.preload)(href, {
                    as: 'script',
                    fetchPriority: 'low',
                    nonce: workStore.nonce
                });
                return null;
            }
        })
    });
}
}),"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/react-browser-bailout.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


// This module is bundled separately into user code and the precompiled App
// Router runtime. Use the global symbol registry so both copies recognize the
// same browser bailout reason.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createReactBrowserBailoutReason: null,
    getReactBrowserBailoutReason: null,
    isNextBrowserBailoutError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createReactBrowserBailoutReason: function() {
        return createReactBrowserBailoutReason;
    },
    getReactBrowserBailoutReason: function() {
        return getReactBrowserBailoutReason;
    },
    isNextBrowserBailoutError: function() {
        return isNextBrowserBailoutError;
    }
});
const REACT_BROWSER_BAILOUT_REASON = Symbol.for('next.browser-bailout-reason');
function createReactBrowserBailoutReason(reason) {
    return {
        $$typeof: REACT_BROWSER_BAILOUT_REASON,
        reason
    };
}
function getReactBrowserBailoutReason(error) {
    const cause = error?.cause;
    return cause?.$$typeof === REACT_BROWSER_BAILOUT_REASON ? cause.reason : undefined;
}
function isNextBrowserBailoutError(error) {
    return getReactBrowserBailoutReason(error) !== undefined;
}
}),"[project]/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "create",
    ()=>create,
    "useStore",
    ()=>useStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$vanilla$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/vanilla.mjs [app-ssr] (ecmascript)");
;
;
const identity = (arg)=>arg;
function useStore(api, selector = identity) {
    const slice = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useSyncExternalStore(api.subscribe, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useCallback(()=>selector(api.getState()), [
        api,
        selector
    ]), ()=>selector(api.getInitialState()));
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useDebugValue(slice);
    return slice;
}
const createImpl = (createState)=>{
    const api = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$vanilla$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createStore"])(createState);
    const useBoundStore = (selector)=>useStore(api, selector);
    Object.assign(useBoundStore, api);
    return useBoundStore;
};
const create = (createState)=>createState ? createImpl(createState) : createImpl;
;
}),"[project]/node_modules/zustand/esm/vanilla.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createStore",
    ()=>createStore
]);
const createStoreImpl = (createState)=>{
    let state;
    const listeners = /* @__PURE__ */ new Set();
    const setState = (partial, replace)=>{
        const nextState = typeof partial === "function" ? partial(state) : partial;
        if (!Object.is(nextState, state)) {
            const previousState = state;
            state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
            listeners.forEach((listener)=>listener(state, previousState));
        }
    };
    const getState = ()=>state;
    const getInitialState = ()=>initialState;
    const subscribe = (listener)=>{
        listeners.add(listener);
        return ()=>listeners.delete(listener);
    };
    const api = {
        setState,
        getState,
        getInitialState,
        subscribe
    };
    const initialState = state = createState(setState, getState, api);
    return api;
};
const createStore = (createState)=>createState ? createStoreImpl(createState) : createStoreImpl;
;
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
        cameraPreset: 'three-quarter',
        activeHotspotId: null,
        qualityTier: 'high',
        reducedMotion: false,
        openingPlayed: false,
        pullTabSignal: 0,
        resetViewSignal: 0,
        retryLoadSignal: 0,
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
                transitionPhase: 'exiting'
            });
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
        setCameraPreset: (cameraPreset)=>set({
                cameraPreset,
                activeHotspotId: null
            }),
        selectHotspot: (activeHotspotId)=>set({
                activeHotspotId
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
}),"[project]/src/ui/ExperienceHUD.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceHUD",
    ()=>ExperienceHUD
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/flavours/index.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hotspots.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-ssr] (ecmascript)");
'use client';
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
    const cameraPreset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.cameraPreset);
    const activeHotspotId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.activeHotspotId);
    const activeChapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.activeChapter);
    const qualityTier = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.qualityTier);
    const assetStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.assetStatus);
    const renderStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.renderStats);
    const selectFlavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.selectFlavour);
    const setCameraPreset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.setCameraPreset);
    const selectHotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.selectHotspot);
    const triggerPullTab = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.triggerPullTab);
    const triggerResetView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.triggerResetView);
    const setReducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useExperienceStore"])((s)=>s.setReducedMotion);
    const flavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFlavourById"])(activeFlavourId);
    const activeHotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getHotspotById"])(activeHotspotId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(media.matches);
        const onChange = (e)=>setReducedMotion(e.matches);
        media.addEventListener('change', onChange);
        return ()=>media.removeEventListener('change', onChange);
    }, [
        setReducedMotion
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "hud-root",
        style: {
            '--accent-primary': flavour.ui.primaryColor,
            '--accent-secondary': flavour.ui.secondaryColor,
            '--text-primary': flavour.ui.textColor
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "hud-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "brand-mark",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-title",
                                children: "MONSTER ENERGY"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-badge",
                                children: flavour.ui.badgeText
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "engine-telemetry",
                        "aria-label": "Render status",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "QUALITY: ",
                                    qualityTier.toUpperCase()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "ASSET: ",
                                    assetStatus.toUpperCase()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "CALLS: ",
                                    renderStats.calls
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "TRIS: ",
                                    renderStats.triangles
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "TEX: ",
                                    renderStats.textures
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "hud-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "hero-copy",
                        children: [
                            flavour.edition ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hero-edition",
                                children: flavour.edition
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 79,
                                columnNumber: 13
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "hero-title",
                                children: flavour.name
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hero-tagline",
                                children: flavour.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "nutrition-grid",
                                children: flavour.ui.nutritionHighlights.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "nutrition-item",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                                lineNumber: 87,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                children: item.value
                                            }, void 0, false, {
                                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                                lineNumber: 88,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, item.label, true, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 86,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this),
                            assetStatus === 'missing-glb' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "asset-notice",
                                role: "status",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Blender GLB not yet exported:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 95,
                                        columnNumber: 15
                                    }, this),
                                    ' ',
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        children: flavour.assets.canGlb
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 96,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "Place the Blender-exported ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                children: ".glb"
                                            }, void 0, false, {
                                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                                lineNumber: 98,
                                                columnNumber: 44
                                            }, this),
                                            " in",
                                            ' ',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                children: "public/models/"
                                            }, void 0, false, {
                                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                                lineNumber: 99,
                                                columnNumber: 17
                                            }, this),
                                            " per",
                                            ' ',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                children: "docs/BLENDER_ASSET_PIPELINE.md"
                                            }, void 0, false, {
                                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                                lineNumber: 100,
                                                columnNumber: 17
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 97,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 94,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    activeHotspot ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "hotspot-card",
                        "aria-label": "Component inspection",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hotspot-card-header",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hotspot-badge",
                                        children: activeHotspot.componentName
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 109,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "hotspot-close",
                                        "aria-label": "Close component inspection",
                                        onClick: ()=>selectHotspot(null),
                                        children: "Close"
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 110,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 108,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "hotspot-title",
                                children: activeHotspot.label
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 119,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hotspot-summary",
                                children: activeHotspot.summary
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 120,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hotspot-spec",
                                children: activeHotspot.specDetail
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 121,
                                columnNumber: 13
                            }, this),
                            activeHotspot.id === 'pull-tab' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "hotspot-action",
                                onClick: triggerPullTab,
                                children: "Actuate Pull Tab"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 123,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 107,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                lineNumber: 76,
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
                        lineNumber: 136,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "camera-switcher",
                        role: "group",
                        "aria-label": "Camera angle and interaction",
                        children: [
                            CAMERA_PRESETS.map((preset)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: `camera-pill ${cameraPreset === preset.id ? 'is-active' : ''}`,
                                    onClick: ()=>setCameraPreset(preset.id),
                                    children: preset.label
                                }, preset.id, false, {
                                    fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                    lineNumber: 141,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "camera-pill",
                                onClick: triggerPullTab,
                                children: "Pull Tab"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "camera-pill",
                                onClick: triggerResetView,
                                children: "Reset View"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "flavour-switcher",
                        "aria-label": "Select flavour",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FLAVOURS"].map((item)=>{
                            const isActive = item.id === activeFlavourId;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `flavour-pill ${isActive ? 'is-active' : ''}`,
                                disabled: transitionPhase !== 'idle',
                                onClick: ()=>selectFlavour(item.id),
                                style: isActive ? {
                                    borderColor: item.ui.primaryColor
                                } : undefined,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flavour-dot",
                                        style: {
                                            backgroundColor: item.ui.primaryColor
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 181,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: item.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 185,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.id, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 169,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/ExperienceHUD.tsx",
        lineNumber: 52,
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ExperienceHUD$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/ExperienceHUD.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$Preloader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/Preloader.tsx [app-ssr] (ecmascript)");
;
'use client';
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
                lineNumber: 13,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/ui/ExperienceStage.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
});
function ExperienceStage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stage-shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "canvas-layer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ExperienceCanvas, {}, void 0, false, {
                            fileName: "[project]/src/ui/ExperienceStage.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ExperienceHUD$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ExperienceHUD"], {}, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$Preloader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Preloader"], {}, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "scroll-story-track",
                className: "scroll-story-track",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/ui/ExperienceStage.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/ui/ExperienceStage.tsx",
        lineNumber: 21,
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
})];})()

//# sourceMappingURL=_02frxww0pvim2._.js.map