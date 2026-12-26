import{z as i,A as l,y as t,M as c,L as h,S as f,O as p}from"./components-CU_lnhWX.js";import{S as m,T as d}from"./use-theme-Dv9ZfQ4u.js";import{p as s}from"./pages-BtnLmGXC.js";import"./assert-unreachable-Dqo5M6VR.js";const u=new Map([["woff2","font/woff2"],["woff","font/woff"],["ttf","font/ttf"],["otf","font/otf"]]);function n(e){const{pathname:o}=new URL(e,"https://base.invalid"),r=o.slice(o.lastIndexOf(".")+1).toLowerCase(),a=u.get(r);if(a===void 0)throw new Error("Unsupported font file for preload: "+e);return{rel:"preload",as:"font",href:e,type:a,crossOrigin:"anonymous"}}const x=`// Apply the theme class to avoid a flash of the wrong theme
;(() => {
  let theme
  try {
    theme = localStorage.getItem("theme")
  } catch {
    // Fallback to system theme
  }
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light"
  }
  document.documentElement.classList.add(theme)
})()
`,j=`// Strip .html from the path so the prerendered page matches a route
;(() => {
  const path = location.pathname.replace(/(\\/index)?\\.html$/, "") || "/"
  if (path !== location.pathname) {
    history.replaceState(null, "", path + location.search + location.hash)
  }
})()
`;function v(){return[{title:s.home.title},{name:"description",content:s.home.description}]}function b(){return[n("/fonts/cal-sans-text-variable.woff2"),n("/fonts/plus-jakarta-sans-variable.woff2"),n("/fonts/plus-jakarta-sans-italic-variable.woff2"),n("/fonts/gitlab-mono.woff2"),n("/fonts/eina-01-bold.woff2"),n("/fonts/inter-variable.woff2")]}function S({children:e}){return t.jsxs("html",{lang:"en",suppressHydrationWarning:!0,children:[t.jsxs("head",{children:[t.jsx("meta",{charSet:"UTF-8"}),t.jsx("link",{rel:"icon",href:"/assets/favicon.ico",sizes:"32x32",type:"image/x-icon"}),t.jsx("link",{rel:"icon",href:"/assets/favicon.png",sizes:"128x128",type:"image/png"}),t.jsx("link",{rel:"apple-touch-icon",href:"/assets/apple-touch-icon.png"}),t.jsx("meta",{name:"viewport",content:"width=device-width, initial-scale=1.0"}),t.jsx(c,{}),t.jsx(h,{}),t.jsx("script",{dangerouslySetInnerHTML:{__html:j}}),t.jsx("script",{dangerouslySetInnerHTML:{__html:x}})]}),t.jsxs("body",{children:[e,t.jsx(m,{}),t.jsx(f,{})]})]})}const L=l(function(){return t.jsxs("noscript",{children:[t.jsx("meta",{httpEquiv:"refresh",content:"0; URL=/"}),t.jsx("a",{href:"/",children:"Go to the home page"})]})}),H=i(function(){return t.jsx(d,{children:t.jsx(p,{})})});export{L as HydrateFallback,S as Layout,H as default,b as links,v as meta};
