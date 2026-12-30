(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status && isValidElement(node._payload.value) ? node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),"[project]/node_modules/next/dist/server/app-render/async-local-storage.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    bindSnapshot: null,
    createAsyncLocalStorage: null,
    createSnapshot: null,
    getOrCreateGlobalAsyncLocalStorage: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    bindSnapshot: function() {
        return bindSnapshot;
    },
    createAsyncLocalStorage: function() {
        return createAsyncLocalStorage;
    },
    createSnapshot: function() {
        return createSnapshot;
    },
    getOrCreateGlobalAsyncLocalStorage: function() {
        return getOrCreateGlobalAsyncLocalStorage;
    }
});
const sharedAsyncLocalStorageNotAvailableError = new Error('Invariant: AsyncLocalStorage accessed in runtime where it is not available');
class FakeAsyncLocalStorage {
    disable() {
        throw sharedAsyncLocalStorageNotAvailableError;
    }
    getStore() {
        // This fake implementation of AsyncLocalStorage always returns `undefined`.
        return undefined;
    }
    run() {
        throw sharedAsyncLocalStorageNotAvailableError;
    }
    exit() {
        throw sharedAsyncLocalStorageNotAvailableError;
    }
    enterWith() {
        throw sharedAsyncLocalStorageNotAvailableError;
    }
    static bind(fn) {
        return fn;
    }
}
const maybeGlobalAsyncLocalStorage = // eslint-disable-next-line @next/internal/no-as-any
typeof globalThis !== 'undefined' && globalThis.AsyncLocalStorage;
function createAsyncLocalStorage() {
    if (maybeGlobalAsyncLocalStorage) {
        return new maybeGlobalAsyncLocalStorage();
    }
    return new FakeAsyncLocalStorage();
}
function getOrCreateGlobalAsyncLocalStorage(name) {
    const key = Symbol.for(`@next/${name}@${"16.5.3"}`);
    const globalStore = globalThis;
    return globalStore[key] ??= createAsyncLocalStorage();
}
function bindSnapshot(fn) {
    if (maybeGlobalAsyncLocalStorage) {
        return maybeGlobalAsyncLocalStorage.bind(fn);
    }
    return FakeAsyncLocalStorage.bind(fn);
}
function createSnapshot() {
    if (maybeGlobalAsyncLocalStorage) {
        return maybeGlobalAsyncLocalStorage.snapshot();
    }
    return function(fn, ...args) {
        return fn(...args);
    };
}
}),"[project]/node_modules/next/dist/server/app-render/work-async-storage-instance.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "workAsyncStorageInstance", {
    enumerable: true,
    get: function() {
        return workAsyncStorageInstance;
    }
});
const _asynclocalstorage = __turbopack_context__.r("[project]/node_modules/next/dist/server/app-render/async-local-storage.js [app-client] (ecmascript)");
const workAsyncStorageInstance = (0, _asynclocalstorage.getOrCreateGlobalAsyncLocalStorage)('work-async-storage');
}),"[project]/node_modules/next/dist/server/app-render/work-async-storage.external.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "workAsyncStorage", {
    enumerable: true,
    get: function() {
        return _workasyncstorageinstance.workAsyncStorageInstance;
    }
});
const _workasyncstorageinstance = __turbopack_context__.r("[project]/node_modules/next/dist/server/app-render/work-async-storage-instance.js [app-client] (ecmascript)");
}),"[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return dynamic;
    }
});
const _interop_require_default = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_default.cjs [app-client] (ecmascript)");
const _loadable = /*#__PURE__*/ _interop_require_default._(__turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/loadable.js [app-client] (ecmascript)"));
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
}),"[project]/node_modules/next/dist/shared/lib/encode-uri-path.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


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
}),"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/dynamic-bailout-to-csr.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BailoutToCSRForNextDynamic", {
    enumerable: true,
    get: function() {
        return BailoutToCSRForNextDynamic;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _reactdom = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
const _bailouttocsr = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/bailout-to-csr.js [app-client] (ecmascript)");
const _reactbrowserbailout = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/react-browser-bailout.js [app-client] (ecmascript)");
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
}),"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/loadable.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return _default;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _dynamicbailouttocsr = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/dynamic-bailout-to-csr.js [app-client] (ecmascript)");
const _preloadchunks = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/preload-chunks.js [app-client] (ecmascript)");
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
                typeof window === 'undefined' ? /*#__PURE__*/ (0, _jsxruntime.jsx)(_preloadchunks.PreloadChunks, {
                    moduleIds: opts.modules
                }) : null,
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
}),"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/preload-chunks.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PreloadChunks", {
    enumerable: true,
    get: function() {
        return PreloadChunks;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _reactdom = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
const _workasyncstorageexternal = __turbopack_context__.r("[project]/node_modules/next/dist/server/app-render/work-async-storage.external.js [app-client] (ecmascript)");
const _encodeuripath = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/encode-uri-path.js [app-client] (ecmascript)");
const _deploymentid = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/deployment-id.js [app-client] (ecmascript)");
function PreloadChunks({ moduleIds }) {
    // Early return in client compilation and only load requestStore on server side
    if (typeof window !== 'undefined') {
        return null;
    }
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
}),"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/react-browser-bailout.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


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
}),"[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "create",
    ()=>create,
    "useStore",
    ()=>useStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$vanilla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/vanilla.mjs [app-client] (ecmascript)");
;
;
const identity = (arg)=>arg;
function useStore(api, selector = identity) {
    const slice = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useSyncExternalStore(api.subscribe, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useStore.useSyncExternalStore[slice]": ()=>selector(api.getState())
    }["useStore.useSyncExternalStore[slice]"], [
        api,
        selector
    ]), {
        "useStore.useSyncExternalStore[slice]": ()=>selector(api.getInitialState())
    }["useStore.useSyncExternalStore[slice]"]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useDebugValue(slice);
    return slice;
}
const createImpl = (createState)=>{
    const api = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$vanilla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createStore"])(createState);
    const useBoundStore = (selector)=>useStore(api, selector);
    Object.assign(useBoundStore, api);
    return useBoundStore;
};
const create = (createState)=>createState ? createImpl(createState) : createImpl;
;
}),"[project]/node_modules/zustand/esm/vanilla.mjs [app-client] (ecmascript)",((__turbopack_context__) => {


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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/config/hotspots.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
        getActiveFlavour: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFlavourById"])(get().activeFlavourId)
    }));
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hotspots.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/state/experienceStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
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
    _s();
    const activeFlavourId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[activeFlavourId]": (s)=>s.activeFlavourId
    }["ExperienceHUD.useExperienceStore[activeFlavourId]"]);
    const transitionPhase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[transitionPhase]": (s)=>s.transitionPhase
    }["ExperienceHUD.useExperienceStore[transitionPhase]"]);
    const cameraPreset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[cameraPreset]": (s)=>s.cameraPreset
    }["ExperienceHUD.useExperienceStore[cameraPreset]"]);
    const activeHotspotId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[activeHotspotId]": (s)=>s.activeHotspotId
    }["ExperienceHUD.useExperienceStore[activeHotspotId]"]);
    const activeChapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[activeChapter]": (s)=>s.activeChapter
    }["ExperienceHUD.useExperienceStore[activeChapter]"]);
    const qualityTier = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[qualityTier]": (s)=>s.qualityTier
    }["ExperienceHUD.useExperienceStore[qualityTier]"]);
    const assetStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[assetStatus]": (s)=>s.assetStatus
    }["ExperienceHUD.useExperienceStore[assetStatus]"]);
    const renderStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[renderStats]": (s)=>s.renderStats
    }["ExperienceHUD.useExperienceStore[renderStats]"]);
    const selectFlavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[selectFlavour]": (s)=>s.selectFlavour
    }["ExperienceHUD.useExperienceStore[selectFlavour]"]);
    const setCameraPreset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[setCameraPreset]": (s)=>s.setCameraPreset
    }["ExperienceHUD.useExperienceStore[setCameraPreset]"]);
    const selectHotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[selectHotspot]": (s)=>s.selectHotspot
    }["ExperienceHUD.useExperienceStore[selectHotspot]"]);
    const triggerPullTab = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[triggerPullTab]": (s)=>s.triggerPullTab
    }["ExperienceHUD.useExperienceStore[triggerPullTab]"]);
    const triggerResetView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[triggerResetView]": (s)=>s.triggerResetView
    }["ExperienceHUD.useExperienceStore[triggerResetView]"]);
    const setReducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$state$2f$experienceStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useExperienceStore"])({
        "ExperienceHUD.useExperienceStore[setReducedMotion]": (s)=>s.setReducedMotion
    }["ExperienceHUD.useExperienceStore[setReducedMotion]"]);
    const flavour = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFlavourById"])(activeFlavourId);
    const activeHotspot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hotspots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHotspotById"])(activeHotspotId);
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "hud-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "brand-mark",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "brand-title",
                                children: "MONSTER ENERGY"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "engine-telemetry",
                        "aria-label": "Render status",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "QUALITY: ",
                                    qualityTier.toUpperCase()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "ASSET: ",
                                    assetStatus.toUpperCase()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "CALLS: ",
                                    renderStats.calls
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "TRIS: ",
                                    renderStats.triangles
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "hud-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "hero-copy",
                        children: [
                            flavour.edition ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hero-edition",
                                children: flavour.edition
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 79,
                                columnNumber: 13
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "hero-title",
                                children: flavour.name
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hero-tagline",
                                children: flavour.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "nutrition-grid",
                                children: flavour.ui.nutritionHighlights.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "nutrition-item",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                                lineNumber: 87,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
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
                            assetStatus === 'missing-glb' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "asset-notice",
                                role: "status",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Blender GLB not yet exported:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 95,
                                        columnNumber: 15
                                    }, this),
                                    ' ',
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        children: flavour.assets.canGlb
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 96,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "Place the Blender-exported ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                children: ".glb"
                                            }, void 0, false, {
                                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                                lineNumber: 98,
                                                columnNumber: 44
                                            }, this),
                                            " in",
                                            ' ',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                children: "public/models/"
                                            }, void 0, false, {
                                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                                lineNumber: 99,
                                                columnNumber: 17
                                            }, this),
                                            " per",
                                            ' ',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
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
                    activeHotspot ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "hotspot-card",
                        "aria-label": "Component inspection",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hotspot-card-header",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hotspot-badge",
                                        children: activeHotspot.componentName
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 109,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "hotspot-title",
                                children: activeHotspot.label
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 119,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hotspot-summary",
                                children: activeHotspot.summary
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 120,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hotspot-spec",
                                children: activeHotspot.specDetail
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 121,
                                columnNumber: 13
                            }, this),
                            activeHotspot.id === 'pull-tab' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "hud-footer",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "chapter-indicator",
                        "aria-label": "Story chapter",
                        children: CHAPTER_LABELS[activeChapter] ?? CHAPTER_LABELS[0]
                    }, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "camera-switcher",
                        role: "group",
                        "aria-label": "Camera angle and interaction",
                        children: [
                            CAMERA_PRESETS.map((preset)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: `camera-pill ${cameraPreset === preset.id ? 'is-active' : ''}`,
                                    onClick: ()=>setCameraPreset(preset.id),
                                    children: preset.label
                                }, preset.id, false, {
                                    fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                    lineNumber: 141,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "camera-pill",
                                onClick: triggerPullTab,
                                children: "Pull Tab"
                            }, void 0, false, {
                                fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "flavour-switcher",
                        "aria-label": "Select flavour",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$flavours$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAVOURS"].map((item)=>{
                            const isActive = item.id === activeFlavourId;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `flavour-pill ${isActive ? 'is-active' : ''}`,
                                disabled: transitionPhase !== 'idle',
                                onClick: ()=>selectFlavour(item.id),
                                style: isActive ? {
                                    borderColor: item.ui.primaryColor
                                } : undefined,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flavour-dot",
                                        style: {
                                            backgroundColor: item.ui.primaryColor
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/ui/ExperienceHUD.tsx",
                                        lineNumber: 181,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
_s(ExperienceHUD, "G6i4Jn/BYIx1P5XpEP4BYeHnYSc=", false, function() {
    return [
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ExperienceHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/ExperienceHUD.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$Preloader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ui/Preloader.tsx [app-client] (ecmascript)");
;
'use client';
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
                lineNumber: 13,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/ui/ExperienceStage.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
});
_c = ExperienceCanvas;
function ExperienceStage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stage-shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "canvas-layer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ExperienceCanvas, {}, void 0, false, {
                            fileName: "[project]/src/ui/ExperienceStage.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$ExperienceHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExperienceHUD"], {}, void 0, false, {
                        fileName: "[project]/src/ui/ExperienceStage.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ui$2f$Preloader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Preloader"], {}, void 0, false, {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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

//# sourceMappingURL=_111hpxm21v0x-._.js.map