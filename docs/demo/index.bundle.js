var Pc=Object.defineProperty;var fe=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(r){throw n=[r],r}};var Ce=(e,t)=>{for(var n in t)Pc(e,n,{get:t[n],enumerable:!0})};function To(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof ln)}function an(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return an([...r],[...i],n)}if(!To(e)||!To(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!an(e[r],t[r],n)))return!1;return!0}function wu(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function zo(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=wu(e);return a&&Object.assign(o,{error:new ln(a.message,zo(a.position,t,n,r))}),o}function jo(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function Su(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function $u(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function Lo(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function Po(e,t,n,r){let i=r??((l,u)=>an(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(jo(x,p,g),u&&(h?.id!==w||h.version!==m&&!Su(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),$u(I.committed,u?.committed??0,g,A.final);let R=A.line+Lo(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>zo(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),an))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");jo(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*pr(e,t,n,r,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=Tu(c,n(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new ln(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return r}function*Eu(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=Lo(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Au(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Tu(e,t){let n=Object.assign(e,Ou);return n.highlight=t,n}function Ru(e){if(e.highlight==="punctuation"){let t=Io(e);if(t==="{"||t==="[")return Cu;if(t==="}"||t==="]")return Mu}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&Io(e).includes(`
`)?Iu:ju}function Io({source:e,start:t,end:n}){return e.slice(t,n)}function Ro(e){return{[Symbol.iterator](){return{next(){let t=e();return t.kind==="eof"?{done:!0,value:t}:{value:t}}}}}}function zu({source:e,context:t}){let n=e.length,r=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:r,end:r+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;r+p<n&&!h(e.charAt(r+p));)p++;return p}function l(h,p=0){for(;r+p<n&&h(e.charAt(r+p));)p++;return p}function u(h,p,g=0){let y=r+g;for(let S=0;S<h.length;S++)if(e.charAt(y+S)!==h[S])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;r+g<n&&(h(e.charAt(r+g))||p?.(r+g,e));)e.charAt(r+g)===`
`&&o++,g++;return g}function b(h,p=0,g=r){return r+=p,a(),new ln(h,{start:g,end:r,line:i,source:e})}function w(){for(let h=e[r];r<n;h=e[++r])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){r=h.end,o=i=h.line,a()}function x(h,p=0){for(;r+p<n&&h.test(e.charAt(r+p));)p++;return p}function v(h,p){function g(y,S){return s(y,S)}return(y=0)=>{let S=e.at(r+y),O=h;for(;S;){let E=O[S];if(!E)break;if(O=E,y++,S=e.at(r+y),O[Co]&&(!S||p(S)))return g(O[Co],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>r+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>r+h>=n,current:(h=0)=>e.charAt(r+h)}}function Fu(e,t){let n=0;for(;e>0&&t[--e]==="\\";)n++;return n%2===1}function Fo(e,t){if(!e.length)return!1;let n=e[e.length-1];if(n===void 0)return!1;if(t==="{")e[e.length-1]=n+1;else if(t==="}")return e[e.length-1]=n-1,n===0;return!1}function mr(e){return Pu.has(e)?"literal":Lu.has(e)?"keyword":"identifier"}function Hu(e){let t={...e,templates:[...e.templates]},n=t;for(;n.fallback;)n.fallback={...n.fallback,templates:[...n.fallback.templates]},n=n.fallback;return t}function ut(e){return e===void 0||sn.has(e)&&e!=="++"&&e!=="--"||e==="${"||"([{,;:".includes(e)||Nu.has(e)}function qu(e,t){if(e.mode==="line")return t!==`
`&&t!=="\r"?!1:(e.mode="code",t===`
`&&!e.templates.length);if(e.mode==="block")return e.star&&t==="/"?(e.mode="code",e.star=!1):e.star=t==="*",!1;if(e.mode==="regex")return _u(e,t);if(e.mode==="template")return Bu(e,t);if(e.escape)e.escape=!1;else if(t==="\\")e.escape=!0;else if(t===e.quote||e.mode==="string"&&(t===`
`||t==="\r"))return e.mode="code",e.regexAllowed=!1,t===`
`&&!e.templates.length;return!1}function Bu(e,t){return!e.escape&&e.dollar&&t==="{"?(e.templates[e.templates.length-1]=0,e.mode="code",e.regexAllowed=!0,e.dollar=!1,!1):(e.dollar=!e.escape&&t==="$",e.escape?e.escape=!1:t==="\\"?e.escape=!0:t==="`"&&(e.templates.pop(),e.mode="code",e.regexAllowed=!1),!1)}function _u(e,t){let n=e.fallback,r=n?Ho(n,t):!1;return t===`
`||t==="\r"?(n?Object.assign(e,n):e.mode="code",r):(e.escape?e.escape=!1:t==="\\"?e.escape=!0:t==="["?e.characterClass=!0:t==="]"?e.characterClass=!1:t==="/"&&!e.characterClass&&(e.mode="flags",e.regexAllowed=!1,e.fallback=void 0),!1)}function Ho(e,t){for(;;)switch(e.mode){case"word":if(Tt(t))return e.word=(e.word+t).slice(0,16),!1;e.regexAllowed=ut(e.word),e.mode="code";continue;case"operator":if(sn.has(e.word+t))return e.word+=t,!1;e.regexAllowed=ut(e.word),e.mode="code";continue;case"slash":if(t==="/")return e.mode="line",!1;if(t==="*")return e.mode="block",e.star=!1,!1;if(e.regexAllowed){e.fallback={mode:"operator",word:"/",fallback:void 0,quote:e.quote,escape:e.escape,characterClass:e.characterClass,templates:[...e.templates],dollar:e.dollar,star:e.star,regexAllowed:e.regexAllowed},e.mode="regex",e.characterClass=e.escape=!1;continue}e.mode="operator",e.word="/";continue;case"line":case"block":case"string":case"template":case"regex":return qu(e,t);case"flags":if(Tt(t))return!1;e.mode="code";continue;case"code":return t===`
`?!e.templates.length:(" 	\r".includes(t)||(Tt(t)?(e.mode="word",e.word=t):t==="/"?e.mode="slash":t==='"'||t==="'"||t==="`"?(e.quote=t,e.escape=!1,e.mode=t==="`"?"template":"string",t==="`"&&(e.templates.push(-1),e.dollar=!1)):sn.has(t)?(e.mode="operator",e.word=t):(Fo(e.templates,t)&&(e.mode="template",e.escape=e.dollar=!1),e.regexAllowed=ut(t))),!1)}}function Wu(e,t,n){let r=e.slice(t+1);if(r.startsWith(">"))return!0;let i=/^[A-Za-z_$][\w$.:-]*/.exec(r)?.[0];if(!i)return!r&&!n?void 0:!1;let o=r.slice(i.length);if(!o)return n?!0:void 0;if(o.startsWith(","))return!1;if(/^\s+extends(?:\s|$)/.test(o)){let a=o.trimStart().slice(7).trimStart();return!a&&!n?void 0:/^[=/>]/.test(a)}if(!(!n&&/^\s+[\w$]*$/.test(o)))return/^[\s/<>]/.test(o)}function*Uu(e,t,n,r){let i=0;function o(m,x){let v={kind:m,source:e,start:i,end:x,line:0};return i=x,v}function a(){return{mode:"code",depth:0,regex:!0,templates:[]}}function s(){t.pop();let m=t.at(-1);m?.mode==="code"&&(m.regex=!1)}function f(m,x){return!r&&(m.end===e.length||m.kind==="operator"&&e.charAt(m.start)==="/"&&x&&!/[\r\n]/.test(e.slice(m.start)))}function c(m,x){x==="{"||x==="${"?m.depth++:x==="}"&&(!m.depth&&t.length>1?t.pop():m.depth=Math.max(0,m.depth-1)),m.regex=ut(x)}function*l(m){let x=i,v=[...m.templates],h=jt(n,m.regex,!1,v)(e.slice(x));for(;m===t.at(-1);){let p=h.next();if(p.kind==="eof")return i=e.length,!0;let g={...p,kind:p.kind,start:p.start+x,end:p.end+x,source:e};i=g.start;let y=e.slice(g.start,g.end);if(f(g,m.regex))return!1;if(g.kind==="operator"&&y==="<"&&m.regex){let S=Wu(e,i,r);if(S===void 0)return!1;S&&(t.push({mode:"tag",closing:!1,name:!0,types:0}),g.kind="punctuation")}(v.length||m.templates.length)&&(m.templates=[...v]),g.kind==="template"?m.regex=!1:g.kind!=="comment"&&c(m,y),i=g.end,yield g}return!0}function*u(){let m=e.charAt(i);if(m==="<"){if(i+1===e.length&&!r)return!1;let x=e.charAt(i+1)==="/";x&&t.pop(),t.push({mode:"tag",closing:x,name:!0,types:0}),yield o(x?"jsx-close":"punctuation",i+(x?2:1))}else if(m==="{")t.push(a()),yield o("punctuation",i+1);else{let x=i;for(;x<e.length&&e.charAt(x)!=="<"&&e.charAt(x)!=="{"&&e.charAt(x++)!==`
`;);if(x===e.length&&!r&&e.charAt(x-1)!==`
`)return!1;yield o("text",x)}return!0}function*d(m){let x=e.charAt(i);if(x==="<"||x===">")m.types+=x==="<"?1:-1,yield o("operator",i+1);else{let v=jt(n)(e.slice(i)).next();if(!r&&i+v.end===e.length)return!1;yield o(v.kind==="eof"?"text":v.kind,i+v.end)}return!0}function*b(m){let x=/^[\w$.:-]+/.exec(e.slice(i))?.[0];if(!r&&i+(x?.length??1)===e.length)return!1;let v=x?m.name?"tag":"attribute":e.charAt(i)==="="?"operator":"punctuation";return x&&(m.name=!1),yield o(v,i+(x?.length??1)),!0}function*w(m){let x=e.charAt(i);if(/\s/.test(x))return i++,!0;if(m.types)return yield*d(m);if(x===">")m.closing?s():t.splice(t.length-1,1,{mode:"text"}),yield o(m.closing?"punctuation":"jsx-open",i+1);else if(x==="/"&&e.charAt(i+1)===">")s(),yield o("punctuation",i+2);else if(x==="<")m.types++,yield o("operator",i+1);else if(x==="{")t.push(a()),yield o("punctuation",i+1);else if(x==='"'||x==="'"){let v=e.indexOf(x,i+1);if(v<0&&!r)return!1;yield o("string",v<0?e.length:v+1)}else return yield*b(m);return!0}for(;i<e.length;){let m=t.at(-1);if(!m||!(yield*m.mode==="code"?l(m):m.mode==="text"?u():w(m)))return i}return i}function Vu(e){return Po(()=>({contexts:[{mode:"code",depth:0,regex:!0,templates:[]}],pending:"",start:0,line:0}),function*(t,n){let r={...n,contexts:n.contexts.map(s=>s.mode==="code"?{...s,templates:[...s.templates]}:{...s})},i=r.pending+t.text,o=0;function*a(){o=yield*Uu(i,r.contexts,e,t.final)}yield*pr({...t,text:i,start:r.start,line:r.line},a(),s=>s.kind==="jsx-open"||s.kind==="jsx-close"?"punctuation":s.kind,void 0,s=>s.kind==="jsx-open"?[1,0]:s.kind==="jsx-close"?[0,1]:gr(s)),r.pending=i.slice(o),r.start+=o;for(let s=0;s<o;s++)i.charAt(s)===`
`&&r.line++;return{state:r,committed:r.start}},(t,n)=>({...t,start:t.start+n.offset,line:t.line+n.line}))}function gr(e){return e.highlight==="punctuation"&&e.end-e.start===2&&e.source.slice(e.start,e.end)==="${"?[1,0]:Ru(e)}function qo(e,t){if(t?.jsx)return Vu(e);let n=()=>({buffer:{start:0,line:0,fragment:void 0},mode:"code",quote:"",escape:!1,characterClass:!1,star:!1,word:"",regexAllowed:!0,regex:!0,fallback:void 0,templates:[],dollar:!1});function*r(i,o){let a=Hu(o),s=Eu(i,a.buffer,f=>Ho(a,f));for(;;){let f=s.next();if(f.done)return a.buffer=f.value,{state:a,committed:a.buffer.start};yield*pr(f.value,Ro(jt(e,a.regex,f.value.start!==0||!f.value.final)(f.value.text).next),f.value.final?c=>c.kind==="eof"?"text":c.kind:c=>(c.kind!=="comment"&&c.kind!=="eof"&&(a.regex=ut(c.source.slice(c.start,c.end))),c.kind==="eof"?"text":c.kind),void 0,gr),a.regexAllowed=a.regex}}return Po(n,(i,o)=>i.final&&!o.buffer.fragment?pr(i,Ro(jt(e,o.regex,i.start!==0)(i.text).next),a=>a.kind==="eof"?"text":a.kind,{state:o,committed:i.start+i.text.length},gr):r(i,o),(i,o)=>({...i,buffer:Au(i.buffer,o)}))}var Ou,ju,Cu,Mu,Iu,Co,No,hr,fr,Mo,Ie,ln,Ix,Lu,Pu,Nu,sn,Du,Do,Tt,jt,Rx,Bo=fe(()=>{"use strict";Ou={highlight:"text",foldStart:0,foldEnd:0};ju=[0,0],Cu=[1,0],Mu=[0,1],Iu=[1,1];Co=Symbol("TrieMatch"),No=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",hr=e=>e>="0"&&e<="9",fr=e=>No(e)||hr(e),Mo=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",Ie={alpha:No,digit:hr,alnum:fr,hexDigit:Mo,digitUnderscore:e=>e==="_"||hr(e),hexDigitUnderscore:e=>e==="_"||Mo(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||fr(e),notIdent:e=>e!=="_"&&!fr(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},ln=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};Ix=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`,Lu=new Set("async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof using var void while with yield".split(" ")),Pu=new Set(["false","null","true"]),Nu=new Set(["await","case","delete","in","instanceof","new","of","return","throw","typeof","void","yield"]),sn=new Set([">>>=","===","!==",">>>","**=","&&=","||=","??=","<<=",">>=","=>","++","--","**","&&","||","??","?.","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>","+","-","*","/","%","&","|","^","!","~","?","=","<",">"]),Du=new Set("{}[](),;:.@"),Do=e=>e==="$"||e==="_"||Ie.alpha(e),Tt=e=>Do(e)||Ie.digit(e);jt=(e,t,n=!1,r)=>i=>{let o=r??[],a=zu({source:i}),{backtrack:s,current:f,eof:c,matchEnclosed:l,matchWhile:u,skipWhitespace:d,tk:b}=a,w=new Map,m=new Map,x,v;function h(){return v??(x?i.slice(x.start,x.end):void 0)}function p($,z){let L=b($,z);return $==="comment"?w.set(L.end,h()):(x=L,v=n?i.slice(L.start,L.end):void 0),(o.length||$==="template")&&m.set(L.end,[...o]),L}function g(){let $=u(Tt),z=b("identifier",$),L=i.slice(z.start,z.end);return z.kind=e(L),o.length&&m.set(z.end,[...o]),x=z,v=n?L:void 0,z}function y(){let $=0,z=f(1).toLowerCase();if(f()==="0"&&(z==="b"||z==="o"||z==="x")){let L=z==="b"?Ie.binaryDigit:z==="o"?Ie.octalDigit:Ie.hexDigit;$=u(k=>L(k)||k==="_",2)}else $=u(L=>Ie.digit(L)||L==="_"),f($)==="."&&($=u(L=>Ie.digit(L)||L==="_",$+1)),/[eE]/.test(f($))&&($++,/[+-]/.test(f($))&&$++,$=u(L=>Ie.digit(L)||L==="_",$));return f($)==="n"&&$++,p("number",$)}function S($){let z=l(L=>L!==$&&!Ie.lineBreak(L),Fu);return p("string",f(z)===$?z+1:z)}function O($){let z=0;for(;!c($);){let k=f($);if(k===`
`&&z++,k==="\\"){f($+1)===`
`&&z++,$+=c($+1)?1:2;continue}if(k==="`"){o.pop(),$++;break}if(k==="$"&&f($+1)==="{")break;$++}if(!$)return o[o.length-1]=0,p("punctuation",2);let L=p("template",$);return z&&s({...L,line:L.line+z}),L}function E(){let $=2,z=l(L=>{let k=L==="*"&&f($+1)==="/";return $++,!k},void 0,2);return p("comment",c(z+1)?z:z+2)}function A(){let $=h();return $===void 0?t??!0:ut($)}function I(){let $=1,z=!1,L=!1;for(;!c($);){let k=f($);if(k===`
`||k==="\r")return p("operator",1);if(L)L=!1;else if(k==="\\")L=!0;else if(k==="[")z=!0;else if(k==="]")z=!1;else if(k==="/"&&!z)return $=u(Tt,$+1),p("regex",$);$++}return p("operator",1)}function R(){if(o.length&&o[o.length-1]===-1&&!c())return O(0);if(d(),c())return b("eof",0);let $=f();if(Do($))return g();if(Ie.digit($)||$==="."&&Ie.digit(f(1)))return y();if($==='"'||$==="'")return S($);if($==="`")return o.push(-1),O(1);if(Fo(o,$),$==="/"&&f(1)==="/")return p("comment",u(Ie.notLineBreak,2));if($==="/"&&f(1)==="*")return E();if($==="/"&&A())return I();if(Du.has($))return p("punctuation",1);let z=$+f(1)+f(2)+f(3);for(let L=z.length;L>0;L--)if(sn.has(z.slice(0,L)))return p("operator",L);return p("operator",1)}function M($){let z=$.line;for(let L=$.start;L<$.end;L++)i.charAt(L)===`
`&&z++;s({start:$.start,end:$.end,line:z,source:$.source}),o.splice(0,o.length,...m.get($.end)??[]),x=void 0,v=w.has($.end)?w.get($.end):i.slice($.start,$.end)}return{next:R,backtrack:M}};Rx=jt(mr)});var br={};Ce(br,{highlight:()=>Gu});var Gu,xr=fe(()=>{"use strict";Bo();Gu=e=>qo(mr,e)});function _o(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof dn)}function cn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return cn([...r],[...i],n)}if(!_o(e)||!_o(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!cn(e[r],t[r],n)))return!1;return!0}function Ku(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function Yo(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=Ku(e);return a&&Object.assign(o,{error:new dn(a.message,Yo(a.position,t,n,r))}),o}function Wo(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function Yu(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function Zu(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function Zo(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function Qo(e,t,n,r){let i=r??((l,u)=>cn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(Wo(x,p,g),u&&(h?.id!==w||h.version!==m&&!Yu(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),Zu(I.committed,u?.committed??0,g,A.final);let R=A.line+Zo(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>Yo(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),cn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");Wo(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*vr(e,t,n,r,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=ed(c,n(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new dn(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return r}function*Qu(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=Zo(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Xu(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function ed(e,t){let n=Object.assign(e,Ju);return n.highlight=t,n}function od(e){if(e.highlight==="punctuation"){let t=Go(e);if(t==="{"||t==="[")return nd;if(t==="}"||t==="]")return rd}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&Go(e).includes(`
`)?id:td}function Go({source:e,start:t,end:n}){return e.slice(t,n)}function Ko(e){return{[Symbol.iterator](){return{next(){let t=e();return t.kind==="eof"?{done:!0,value:t}:{value:t}}}}}}function ad({source:e,context:t}){let n=e.length,r=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:r,end:r+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;r+p<n&&!h(e.charAt(r+p));)p++;return p}function l(h,p=0){for(;r+p<n&&h(e.charAt(r+p));)p++;return p}function u(h,p,g=0){let y=r+g;for(let S=0;S<h.length;S++)if(e.charAt(y+S)!==h[S])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;r+g<n&&(h(e.charAt(r+g))||p?.(r+g,e));)e.charAt(r+g)===`
`&&o++,g++;return g}function b(h,p=0,g=r){return r+=p,a(),new dn(h,{start:g,end:r,line:i,source:e})}function w(){for(let h=e[r];r<n;h=e[++r])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){r=h.end,o=i=h.line,a()}function x(h,p=0){for(;r+p<n&&h.test(e.charAt(r+p));)p++;return p}function v(h,p){function g(y,S){return s(y,S)}return(y=0)=>{let S=e.at(r+y),O=h;for(;S;){let E=O[S];if(!E)break;if(O=E,y++,S=e.at(r+y),O[Uo]&&(!S||p(S)))return g(O[Uo],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>r+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>r+h>=n,current:(h=0)=>e.charAt(r+h)}}function cd(e,t){let n=0;for(;e>0&&t[--e]==="\\";)n++;return n%2===1}function na(e,t){if(!e.length)return!1;let n=e[e.length-1];if(n===void 0)return!1;if(t==="{")e[e.length-1]=n+1;else if(t==="}")return e[e.length-1]=n-1,n===0;return!1}function ud(e){return ea.has(e)?"literal":Jo.has(e)?"keyword":"identifier"}function dd(e){let t={...e,templates:[...e.templates]},n=t;for(;n.fallback;)n.fallback={...n.fallback,templates:[...n.fallback.templates]},n=n.fallback;return t}function dt(e){return e===void 0||un.has(e)&&e!=="++"&&e!=="--"||e==="${"||"([{,;:".includes(e)||sd.has(e)}function fd(e,t){if(e.mode==="line")return t!==`
`&&t!=="\r"?!1:(e.mode="code",t===`
`&&!e.templates.length);if(e.mode==="block")return e.star&&t==="/"?(e.mode="code",e.star=!1):e.star=t==="*",!1;if(e.mode==="regex")return hd(e,t);if(e.mode==="template")return pd(e,t);if(e.escape)e.escape=!1;else if(t==="\\")e.escape=!0;else if(t===e.quote||e.mode==="string"&&(t===`
`||t==="\r"))return e.mode="code",e.regexAllowed=!1,t===`
`&&!e.templates.length;return!1}function pd(e,t){return!e.escape&&e.dollar&&t==="{"?(e.templates[e.templates.length-1]=0,e.mode="code",e.regexAllowed=!0,e.dollar=!1,!1):(e.dollar=!e.escape&&t==="$",e.escape?e.escape=!1:t==="\\"?e.escape=!0:t==="`"&&(e.templates.pop(),e.mode="code",e.regexAllowed=!1),!1)}function hd(e,t){let n=e.fallback,r=n?ra(n,t):!1;return t===`
`||t==="\r"?(n?Object.assign(e,n):e.mode="code",r):(e.escape?e.escape=!1:t==="\\"?e.escape=!0:t==="["?e.characterClass=!0:t==="]"?e.characterClass=!1:t==="/"&&!e.characterClass&&(e.mode="flags",e.regexAllowed=!1,e.fallback=void 0),!1)}function ra(e,t){for(;;)switch(e.mode){case"word":if(Ct(t))return e.word=(e.word+t).slice(0,16),!1;e.regexAllowed=dt(e.word),e.mode="code";continue;case"operator":if(un.has(e.word+t))return e.word+=t,!1;e.regexAllowed=dt(e.word),e.mode="code";continue;case"slash":if(t==="/")return e.mode="line",!1;if(t==="*")return e.mode="block",e.star=!1,!1;if(e.regexAllowed){e.fallback={mode:"operator",word:"/",fallback:void 0,quote:e.quote,escape:e.escape,characterClass:e.characterClass,templates:[...e.templates],dollar:e.dollar,star:e.star,regexAllowed:e.regexAllowed},e.mode="regex",e.characterClass=e.escape=!1;continue}e.mode="operator",e.word="/";continue;case"line":case"block":case"string":case"template":case"regex":return fd(e,t);case"flags":if(Ct(t))return!1;e.mode="code";continue;case"code":return t===`
`?!e.templates.length:(" 	\r".includes(t)||(Ct(t)?(e.mode="word",e.word=t):t==="/"?e.mode="slash":t==='"'||t==="'"||t==="`"?(e.quote=t,e.escape=!1,e.mode=t==="`"?"template":"string",t==="`"&&(e.templates.push(-1),e.dollar=!1)):un.has(t)?(e.mode="operator",e.word=t):(na(e.templates,t)&&(e.mode="template",e.escape=e.dollar=!1),e.regexAllowed=dt(t))),!1)}}function gd(e,t,n){let r=e.slice(t+1);if(r.startsWith(">"))return!0;let i=/^[A-Za-z_$][\w$.:-]*/.exec(r)?.[0];if(!i)return!r&&!n?void 0:!1;let o=r.slice(i.length);if(!o)return n?!0:void 0;if(o.startsWith(","))return!1;if(/^\s+extends(?:\s|$)/.test(o)){let a=o.trimStart().slice(7).trimStart();return!a&&!n?void 0:/^[=/>]/.test(a)}if(!(!n&&/^\s+[\w$]*$/.test(o)))return/^[\s/<>]/.test(o)}function*md(e,t,n,r){let i=0;function o(m,x){let v={kind:m,source:e,start:i,end:x,line:0};return i=x,v}function a(){return{mode:"code",depth:0,regex:!0,templates:[]}}function s(){t.pop();let m=t.at(-1);m?.mode==="code"&&(m.regex=!1)}function f(m,x){return!r&&(m.end===e.length||m.kind==="operator"&&e.charAt(m.start)==="/"&&x&&!/[\r\n]/.test(e.slice(m.start)))}function c(m,x){x==="{"||x==="${"?m.depth++:x==="}"&&(!m.depth&&t.length>1?t.pop():m.depth=Math.max(0,m.depth-1)),m.regex=dt(x)}function*l(m){let x=i,v=[...m.templates],h=ft(n,m.regex,!1,v)(e.slice(x));for(;m===t.at(-1);){let p=h.next();if(p.kind==="eof")return i=e.length,!0;let g={...p,kind:p.kind,start:p.start+x,end:p.end+x,source:e};i=g.start;let y=e.slice(g.start,g.end);if(f(g,m.regex))return!1;if(g.kind==="operator"&&y==="<"&&m.regex){let S=gd(e,i,r);if(S===void 0)return!1;S&&(t.push({mode:"tag",closing:!1,name:!0,types:0}),g.kind="punctuation")}(v.length||m.templates.length)&&(m.templates=[...v]),g.kind==="template"?m.regex=!1:g.kind!=="comment"&&c(m,y),i=g.end,yield g}return!0}function*u(){let m=e.charAt(i);if(m==="<"){if(i+1===e.length&&!r)return!1;let x=e.charAt(i+1)==="/";x&&t.pop(),t.push({mode:"tag",closing:x,name:!0,types:0}),yield o(x?"jsx-close":"punctuation",i+(x?2:1))}else if(m==="{")t.push(a()),yield o("punctuation",i+1);else{let x=i;for(;x<e.length&&e.charAt(x)!=="<"&&e.charAt(x)!=="{"&&e.charAt(x++)!==`
`;);if(x===e.length&&!r&&e.charAt(x-1)!==`
`)return!1;yield o("text",x)}return!0}function*d(m){let x=e.charAt(i);if(x==="<"||x===">")m.types+=x==="<"?1:-1,yield o("operator",i+1);else{let v=ft(n)(e.slice(i)).next();if(!r&&i+v.end===e.length)return!1;yield o(v.kind==="eof"?"text":v.kind,i+v.end)}return!0}function*b(m){let x=/^[\w$.:-]+/.exec(e.slice(i))?.[0];if(!r&&i+(x?.length??1)===e.length)return!1;let v=x?m.name?"tag":"attribute":e.charAt(i)==="="?"operator":"punctuation";return x&&(m.name=!1),yield o(v,i+(x?.length??1)),!0}function*w(m){let x=e.charAt(i);if(/\s/.test(x))return i++,!0;if(m.types)return yield*d(m);if(x===">")m.closing?s():t.splice(t.length-1,1,{mode:"text"}),yield o(m.closing?"punctuation":"jsx-open",i+1);else if(x==="/"&&e.charAt(i+1)===">")s(),yield o("punctuation",i+2);else if(x==="<")m.types++,yield o("operator",i+1);else if(x==="{")t.push(a()),yield o("punctuation",i+1);else if(x==='"'||x==="'"){let v=e.indexOf(x,i+1);if(v<0&&!r)return!1;yield o("string",v<0?e.length:v+1)}else return yield*b(m);return!0}for(;i<e.length;){let m=t.at(-1);if(!m||!(yield*m.mode==="code"?l(m):m.mode==="text"?u():w(m)))return i}return i}function bd(e){return Qo(()=>({contexts:[{mode:"code",depth:0,regex:!0,templates:[]}],pending:"",start:0,line:0}),function*(t,n){let r={...n,contexts:n.contexts.map(s=>s.mode==="code"?{...s,templates:[...s.templates]}:{...s})},i=r.pending+t.text,o=0;function*a(){o=yield*md(i,r.contexts,e,t.final)}yield*vr({...t,text:i,start:r.start,line:r.line},a(),s=>s.kind==="jsx-open"||s.kind==="jsx-close"?"punctuation":s.kind,void 0,s=>s.kind==="jsx-open"?[1,0]:s.kind==="jsx-close"?[0,1]:wr(s)),r.pending=i.slice(o),r.start+=o;for(let s=0;s<o;s++)i.charAt(s)===`
`&&r.line++;return{state:r,committed:r.start}},(t,n)=>({...t,start:t.start+n.offset,line:t.line+n.line}))}function wr(e){return e.highlight==="punctuation"&&e.end-e.start===2&&e.source.slice(e.start,e.end)==="${"?[1,0]:od(e)}function ia(e,t){if(t?.jsx)return bd(e);let n=()=>({buffer:{start:0,line:0,fragment:void 0},mode:"code",quote:"",escape:!1,characterClass:!1,star:!1,word:"",regexAllowed:!0,regex:!0,fallback:void 0,templates:[],dollar:!1});function*r(i,o){let a=dd(o),s=Qu(i,a.buffer,f=>ra(a,f));for(;;){let f=s.next();if(f.done)return a.buffer=f.value,{state:a,committed:a.buffer.start};yield*vr(f.value,Ko(ft(e,a.regex,f.value.start!==0||!f.value.final)(f.value.text).next),f.value.final?c=>c.kind==="eof"?"text":c.kind:c=>(c.kind!=="comment"&&c.kind!=="eof"&&(a.regex=dt(c.source.slice(c.start,c.end))),c.kind==="eof"?"text":c.kind),void 0,wr),a.regexAllowed=a.regex}}return Qo(n,(i,o)=>i.final&&!o.buffer.fragment?vr(i,Ko(ft(e,o.regex,i.start!==0)(i.text).next),a=>a.kind==="eof"?"text":a.kind,{state:o,committed:i.start+i.text.length},wr):r(i,o),(i,o)=>({...i,buffer:Xu(i.buffer,o)}))}var Ju,td,nd,rd,id,Uo,Xo,kr,yr,Vo,Re,dn,Nx,Jo,ea,sd,un,ld,ta,Ct,ft,Dx,xd,yd,vd,Sr,Fx,oa=fe(()=>{"use strict";Ju={highlight:"text",foldStart:0,foldEnd:0};td=[0,0],nd=[1,0],rd=[0,1],id=[1,1];Uo=Symbol("TrieMatch"),Xo=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",kr=e=>e>="0"&&e<="9",yr=e=>Xo(e)||kr(e),Vo=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",Re={alpha:Xo,digit:kr,alnum:yr,hexDigit:Vo,digitUnderscore:e=>e==="_"||kr(e),hexDigitUnderscore:e=>e==="_"||Vo(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||yr(e),notIdent:e=>e!=="_"&&!yr(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},dn=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};Nx=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`,Jo=new Set("async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof using var void while with yield".split(" ")),ea=new Set(["false","null","true"]),sd=new Set(["await","case","delete","in","instanceof","new","of","return","throw","typeof","void","yield"]),un=new Set([">>>=","===","!==",">>>","**=","&&=","||=","??=","<<=",">>=","=>","++","--","**","&&","||","??","?.","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>","+","-","*","/","%","&","|","^","!","~","?","=","<",">"]),ld=new Set("{}[](),;:.@"),ta=e=>e==="$"||e==="_"||Re.alpha(e),Ct=e=>ta(e)||Re.digit(e);ft=(e,t,n=!1,r)=>i=>{let o=r??[],a=ad({source:i}),{backtrack:s,current:f,eof:c,matchEnclosed:l,matchWhile:u,skipWhitespace:d,tk:b}=a,w=new Map,m=new Map,x,v;function h(){return v??(x?i.slice(x.start,x.end):void 0)}function p($,z){let L=b($,z);return $==="comment"?w.set(L.end,h()):(x=L,v=n?i.slice(L.start,L.end):void 0),(o.length||$==="template")&&m.set(L.end,[...o]),L}function g(){let $=u(Ct),z=b("identifier",$),L=i.slice(z.start,z.end);return z.kind=e(L),o.length&&m.set(z.end,[...o]),x=z,v=n?L:void 0,z}function y(){let $=0,z=f(1).toLowerCase();if(f()==="0"&&(z==="b"||z==="o"||z==="x")){let L=z==="b"?Re.binaryDigit:z==="o"?Re.octalDigit:Re.hexDigit;$=u(k=>L(k)||k==="_",2)}else $=u(L=>Re.digit(L)||L==="_"),f($)==="."&&($=u(L=>Re.digit(L)||L==="_",$+1)),/[eE]/.test(f($))&&($++,/[+-]/.test(f($))&&$++,$=u(L=>Re.digit(L)||L==="_",$));return f($)==="n"&&$++,p("number",$)}function S($){let z=l(L=>L!==$&&!Re.lineBreak(L),cd);return p("string",f(z)===$?z+1:z)}function O($){let z=0;for(;!c($);){let k=f($);if(k===`
`&&z++,k==="\\"){f($+1)===`
`&&z++,$+=c($+1)?1:2;continue}if(k==="`"){o.pop(),$++;break}if(k==="$"&&f($+1)==="{")break;$++}if(!$)return o[o.length-1]=0,p("punctuation",2);let L=p("template",$);return z&&s({...L,line:L.line+z}),L}function E(){let $=2,z=l(L=>{let k=L==="*"&&f($+1)==="/";return $++,!k},void 0,2);return p("comment",c(z+1)?z:z+2)}function A(){let $=h();return $===void 0?t??!0:dt($)}function I(){let $=1,z=!1,L=!1;for(;!c($);){let k=f($);if(k===`
`||k==="\r")return p("operator",1);if(L)L=!1;else if(k==="\\")L=!0;else if(k==="[")z=!0;else if(k==="]")z=!1;else if(k==="/"&&!z)return $=u(Ct,$+1),p("regex",$);$++}return p("operator",1)}function R(){if(o.length&&o[o.length-1]===-1&&!c())return O(0);if(d(),c())return b("eof",0);let $=f();if(ta($))return g();if(Re.digit($)||$==="."&&Re.digit(f(1)))return y();if($==='"'||$==="'")return S($);if($==="`")return o.push(-1),O(1);if(na(o,$),$==="/"&&f(1)==="/")return p("comment",u(Re.notLineBreak,2));if($==="/"&&f(1)==="*")return E();if($==="/"&&A())return I();if(ld.has($))return p("punctuation",1);let z=$+f(1)+f(2)+f(3);for(let L=z.length;L>0;L--)if(un.has(z.slice(0,L)))return p("operator",L);return p("operator",1)}function M($){let z=$.line;for(let L=$.start;L<$.end;L++)i.charAt(L)===`
`&&z++;s({start:$.start,end:$.end,line:z,source:$.source}),o.splice(0,o.length,...m.get($.end)??[]),x=void 0,v=w.has($.end)?w.get($.end):i.slice($.start,$.end)}return{next:R,backtrack:M}};Dx=ft(ud);xd=new Set([...Jo,..."abstract accessor as assert asserts constructor declare enum global implements infer interface is keyof module namespace out override package private protected public readonly require satisfies type unique".split(" ")]),yd=new Set("any bigint boolean never number object string symbol unknown void".split(" ")),vd=new Set([...ea,"undefined"]),Sr=e=>vd.has(e)?"literal":yd.has(e)?"type":xd.has(e)?"keyword":"identifier",Fx=ft(Sr)});var $r={};Ce($r,{highlight:()=>kd});var kd,Er=fe(()=>{"use strict";oa();kd=e=>ia(Sr,e)});function aa(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof pt)}function fn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return fn([...r],[...i],n)}if(!aa(e)||!aa(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!fn(e[r],t[r],n)))return!1;return!0}function ua(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function da(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=ua(e);return a&&Object.assign(o,{error:new pt(a.message,da(a.position,t,n,r))}),o}function sa(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function wd(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function Sd(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function fa(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function pa(e,t,n,r){let i=r??((l,u)=>fn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(sa(x,p,g),u&&(h?.id!==w||h.version!==m&&!wd(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),Sd(I.committed,u?.committed??0,g,A.final);let R=A.line+fa(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>da(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),fn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");sa(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function ha(e,t,n=0,r=0){let i=Object.getPrototypeOf(t),o=Object.create(i,Object.getOwnPropertyDescriptors(t));e.position(t.start+n,t.end+n,t.line+r,o);let a=ua(t);return a&&Object.assign(o,{error:new pt(a.message,e.position(a.position.start+n,a.position.end+n,a.position.line+r))}),o}function*ga(e,t,n,r,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=Ed(c,n(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new pt(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return r}function*ma(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=fa(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function ba(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Ed(e,t){let n=Object.assign(e,$d);return n.highlight=t,n}function xa(e){if(e.highlight==="punctuation"){let t=ca(e);if(t==="{"||t==="[")return Od;if(t==="}"||t==="]")return Td}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&ca(e).includes(`
`)?jd:Ad}function*ya(e,t){let{next:n,backtrack:r}=e(t),i=0;for(;;)try{let o=n();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof pt))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,r(f)}}function ca({source:e,start:t,end:n}){return e.slice(t,n)}function Cd({source:e,context:t}){let n=e.length,r=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:r,end:r+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;r+p<n&&!h(e.charAt(r+p));)p++;return p}function l(h,p=0){for(;r+p<n&&h(e.charAt(r+p));)p++;return p}function u(h,p,g=0){let y=r+g;for(let S=0;S<h.length;S++)if(e.charAt(y+S)!==h[S])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;r+g<n&&(h(e.charAt(r+g))||p?.(r+g,e));)e.charAt(r+g)===`
`&&o++,g++;return g}function b(h,p=0,g=r){return r+=p,a(),new pt(h,{start:g,end:r,line:i,source:e})}function w(){for(let h=e[r];r<n;h=e[++r])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){r=h.end,o=i=h.line,a()}function x(h,p=0){for(;r+p<n&&h.test(e.charAt(r+p));)p++;return p}function v(h,p){function g(y,S){return s(y,S)}return(y=0)=>{let S=e.at(r+y),O=h;for(;S;){let E=O[S];if(!E)break;if(O=E,y++,S=e.at(r+y),O[la]&&(!S||p(S)))return g(O[la],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>r+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>r+h>=n,current:(h=0)=>e.charAt(r+h)}}function va(e,t=!1){let{current:n,tk:r,skipWhitespace:i,matchWhile:o,backtrack:a}=Cd({source:e}),s=t?/[\p{L}_:]/u:/[a-zA-Z]/,f=t?/[\p{L}\p{N}\p{M}\-_.:\u00b7]/u:/[a-zA-Z0-9\-_:]/,c=!1,l=!1,u=new Map;function d(p,g){let y=r("",0).end;return u.set(y,{inTag:c,expectTagName:l}),r(p,g)}function b(){return n()==="<"&&n(1)==="!"&&n(2)==="-"&&n(3)==="-"}function w(){let p=r("",0).end,g=e.startsWith("<![CDATA[",p)?"]]>":e.startsWith("<?",p)?"?>":"";if(g){let y=e.indexOf(g,p+(g==="]]>"?9:2));return d(g==="]]>"?"cdata":"processingInstruction",y<0?e.length-p:y+g.length-p)}if(n(1)==="!"&&!b()){let y="",S=0,O=2;for(;n(O);O++){let E=n(O);if(y)E===y&&(y="");else if(E==='"'||E==="'")y=E;else if(E==="[")S++;else if(E==="]")S--;else if(E===">"&&S===0)return d("declaration",O+1)}return d("declaration",O)}}function m(p){let g=1;for(;n(g);){if(n(g)===p)return d("string",g+1);g+=!t&&n(g)==="\\"&&n(g+1)?2:1}return d("string",g)}function x(){let p=r("",0).end,g=e.indexOf("-->",p+4),y=g===-1?e.length-p:g+3-p,S=d("comment",y);return c=!1,l=!1,S}function v(){i();let p=n();if(!p)return d("eof",0);if(t&&!c&&p!=="<")return d("text",o(g=>g!=="<"));if(b())return x();if(p==="<"){if(t){let y=w();if(y)return y}let g=d("openTag",1);return c=!0,l=!0,g}if(p===">"){let g=d("gt",1);return c=!1,l=!1,g}if(p==="/")return d("slash",1);if(p==="=")return d("equals",1);if(p==='"'||p==="'")return m(p);if(!t&&c&&p==="."&&/[a-zA-Z]/.test(n(1)))return d("attrName",o(g=>/[a-zA-Z0-9\-_:]/.test(g),1));if(c&&s.test(p)){let g=d(l?"tagName":"attrName",o(y=>f.test(y)));return l=!1,g}return c?d("text",1):d("text",o(g=>g!=="<"))}function h(p){a({...p,end:p.start});let g=u.get(p.start);g&&(c=g.inTag,l=g.expectTagName)}return{next:v,backtrack:h}}var $d,Ad,Od,Td,jd,la,pt,_x,ka=fe(()=>{"use strict";$d={highlight:"text",foldStart:0,foldEnd:0};Ad=[0,0],Od=[1,0],Td=[0,1],jd=[1,1];la=Symbol("TrieMatch"),pt=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};_x=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`});var $a={};Ce($a,{highlight:()=>Hd});function Sa({names:e,counts:t},n,r){let i=e.length;if(r){let a=e.lastIndexOf(n);a>=0&&(i=a)}else{e.at(-1)==="head"&&!Pd.has(n)&&i--;let a=Object.hasOwn(wa,n)?wa[n]:Rd.has(n)?zd:void 0;if(a?.some(s=>t.get(s)))for(let s=e.length-1;s>=0;s--){let f=e[s];if(!f||Ld.has(f))break;a.includes(f)&&(i=s)}}let o=e.length-i;for(let a=i;a<e.length;a++){let s=e[a]??"";Ar.has(s)&&t.set(s,(t.get(s)??0)-1)}return e.length=i,o}function Nd({names:e,counts:t},n,r,i){return r||!i&&Id.has(n)?0:(e.push(n),Ar.has(n)&&t.set(n,(t.get(n)??0)+1),1)}function Dd(e,t,n){if(e.escape)e.escape=!1;else if(!n&&t==="\\")e.escape=!0;else if(t===e.quote)return e.quote="",!e.inTag;return!1}function Fd(e,t,n){e.prefix+=t;let r=e.prefix==="<!--"?"-->":n&&e.prefix==="<![CDATA["?"]]>":n&&e.prefix==="<?"?"?>":"";return r?(e.terminator=r,e.tail="",e.subset=0,!0):(e.prefix.length>=(n?9:4)&&(e.prefix=""),!1)}function*qd(e,t,n){let{name:r,closing:i,slash:o,declaration:a,pending:s}=t,{elements:f}=t,c=e.text;for(let l of ga(e,ya(u=>va(u,n),e.text),Md,void 0,xa)){switch(l.kind){case"openTag":r="",i=!1,a=c[l.end-e.start]==="!"||c[l.end-e.start]==="?";break;case"tagName":a||(r=c.slice(l.start-e.start,l.end-e.start),n||(r=r.toLowerCase()),!i&&!n&&(l.foldEnd+=Sa(f,r,!1)));break;case"slash":r||(i=!0);break;case"gt":r&&(i?l.foldEnd+=Sa(f,r,!0):l.foldStart=Nd(f,r,o,n)),r="";break;case"comment":r="";break;default:break}o=l.kind==="slash",s&&(yield s),s=l}Object.assign(t,{name:r,closing:i,slash:o,declaration:a,pending:s})}var Md,Id,Ar,Rd,zd,Ld,Pd,wa,Hd,Ea=fe(()=>{"use strict";ka();Md=e=>{switch(e.kind){case"attrName":return"attribute";case"tagName":return"tag";case"comment":case"string":return e.kind;case"equals":return"operator";case"cdata":return"string";case"processingInstruction":case"declaration":return"directive";case"openTag":case"gt":case"slash":return"punctuation";default:return"text"}},Id=new Set("area base br col embed hr img input link meta param source track wbr".split(" ")),Ar=new Set("html head body li dt dd p rt rp optgroup option colgroup caption thead tbody tfoot tr td th".split(" ")),Rd=new Set("address article aside blockquote details dialog div dl fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr main menu nav ol p pre search section table ul".split(" ")),zd=["p"],Ld=new Set("html table select datalist ruby dl ul ol menu template svg math".split(" ")),Pd=new Set("html head base basefont bgsound link meta noframes noscript script style template title".split(" ")),wa={body:["head"],li:["li"],dt:["dt","dd"],dd:["dt","dd"],rt:["rt","rp"],rp:["rt","rp"],option:["option"],optgroup:["option","optgroup"],hr:["p","option","optgroup"],colgroup:["caption","colgroup"],thead:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tbody:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tfoot:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tr:["caption","colgroup","tr","td","th"],td:["td","th"],th:["td","th"]};Hd=({xml:e=!1}={})=>pa(()=>({buffer:{start:0,line:0,fragment:void 0},inTag:!1,inText:!1,quote:"",escape:!1,prefix:"",terminator:"",subset:0,tail:"",name:"",closing:!1,slash:!1,declaration:!1,elements:{names:[],counts:new Map},pending:void 0}),function*(t,n){let r={...n,elements:{names:[...n.elements.names],counts:new Map(n.elements.counts)}};r.pending&&(r.pending=ha(t,r.pending));let i=ma(t,r.buffer,o=>{if(r.terminator)return r.tail=(r.tail+o).slice(-3),r.tail.endsWith(r.terminator)?(r.terminator="",r.inTag=!1,r.prefix="",!0):!1;if(r.quote)return Dd(r,o,e);if(r.inText&&o!=="<")return!1;if(o==="<"&&!r.subset)return r.inTag=!0,r.inText=!1,r.prefix="<",!1;if(r.prefix&&Fd(r,o,e))return!1;let a=!e||r.inTag;if(`"'`.includes(o)&&a)r.quote=o;else if(e&&r.inTag&&"[]".includes(o))r.subset=Math.max(0,r.subset+(o==="["?1:-1));else{if(o===">"&&a&&!r.subset)return r.inTag=!1,r.prefix="",!0;!r.inTag&&!` 	\r
/=`.includes(o)&&(r.inText=!0)}return!1});for(;;){let o=i.next();if(o.done){r.buffer=o.value;break}yield*qd(o.value,r,e)}if(t.final&&r.pending){for(;!e&&Ar.has(r.elements.names.at(-1)??"");)r.elements.names.pop(),r.pending.foldEnd++;yield r.pending,r.pending=void 0}return{state:r,committed:r.pending?.start??r.buffer.start}},(t,n)=>({...t,buffer:ba(t.buffer,n),pending:t.pending?n.position(t.pending):void 0}))});function Aa(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof ht)}function pn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return pn([...r],[...i],n)}if(!Aa(e)||!Aa(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!pn(e[r],t[r],n)))return!1;return!0}function Ca(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function Ma(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=Ca(e);return a&&Object.assign(o,{error:new ht(a.message,Ma(a.position,t,n,r))}),o}function Oa(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function Bd(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function _d(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function Ia(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function Ra(e,t,n,r){let i=r??((l,u)=>pn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(Oa(x,p,g),u&&(h?.id!==w||h.version!==m&&!Bd(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),_d(I.committed,u?.committed??0,g,A.final);let R=A.line+Ia(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>Ma(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),pn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");Oa(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function za(e,t,n=0,r=0){let i=Object.getPrototypeOf(t),o=Object.create(i,Object.getOwnPropertyDescriptors(t));e.position(t.start+n,t.end+n,t.line+r,o);let a=Ca(t);return a&&Object.assign(o,{error:new ht(a.message,e.position(a.position.start+n,a.position.end+n,a.position.line+r))}),o}function*La(e,t,n,r,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=Ud(c,n(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new ht(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return r}function*Pa(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=Ia(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Na(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Ud(e,t){let n=Object.assign(e,Wd);return n.highlight=t,n}function Da(e){if(e.highlight==="punctuation"){let t=ja(e);if(t==="{"||t==="[")return Gd;if(t==="}"||t==="]")return Kd}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&ja(e).includes(`
`)?Yd:Vd}function*Fa(e,t){let{next:n,backtrack:r}=e(t),i=0;for(;;)try{let o=n();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof ht))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,r(f)}}function ja({source:e,start:t,end:n}){return e.slice(t,n)}function Zd({source:e,context:t}){let n=e.length,r=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:r,end:r+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;r+p<n&&!h(e.charAt(r+p));)p++;return p}function l(h,p=0){for(;r+p<n&&h(e.charAt(r+p));)p++;return p}function u(h,p,g=0){let y=r+g;for(let S=0;S<h.length;S++)if(e.charAt(y+S)!==h[S])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;r+g<n&&(h(e.charAt(r+g))||p?.(r+g,e));)e.charAt(r+g)===`
`&&o++,g++;return g}function b(h,p=0,g=r){return r+=p,a(),new ht(h,{start:g,end:r,line:i,source:e})}function w(){for(let h=e[r];r<n;h=e[++r])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){r=h.end,o=i=h.line,a()}function x(h,p=0){for(;r+p<n&&h.test(e.charAt(r+p));)p++;return p}function v(h,p){function g(y,S){return s(y,S)}return(y=0)=>{let S=e.at(r+y),O=h;for(;S;){let E=O[S];if(!E)break;if(O=E,y++,S=e.at(r+y),O[Ta]&&(!S||p(S)))return g(O[Ta],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>r+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>r+h>=n,current:(h=0)=>e.charAt(r+h)}}function Ha(e,t=!1){let{current:n,tk:r,skipWhitespace:i,matchWhile:o,backtrack:a}=Zd({source:e}),s=t?/[\p{L}_:]/u:/[a-zA-Z]/,f=t?/[\p{L}\p{N}\p{M}\-_.:\u00b7]/u:/[a-zA-Z0-9\-_:]/,c=!1,l=!1,u=new Map;function d(p,g){let y=r("",0).end;return u.set(y,{inTag:c,expectTagName:l}),r(p,g)}function b(){return n()==="<"&&n(1)==="!"&&n(2)==="-"&&n(3)==="-"}function w(){let p=r("",0).end,g=e.startsWith("<![CDATA[",p)?"]]>":e.startsWith("<?",p)?"?>":"";if(g){let y=e.indexOf(g,p+(g==="]]>"?9:2));return d(g==="]]>"?"cdata":"processingInstruction",y<0?e.length-p:y+g.length-p)}if(n(1)==="!"&&!b()){let y="",S=0,O=2;for(;n(O);O++){let E=n(O);if(y)E===y&&(y="");else if(E==='"'||E==="'")y=E;else if(E==="[")S++;else if(E==="]")S--;else if(E===">"&&S===0)return d("declaration",O+1)}return d("declaration",O)}}function m(p){let g=1;for(;n(g);){if(n(g)===p)return d("string",g+1);g+=!t&&n(g)==="\\"&&n(g+1)?2:1}return d("string",g)}function x(){let p=r("",0).end,g=e.indexOf("-->",p+4),y=g===-1?e.length-p:g+3-p,S=d("comment",y);return c=!1,l=!1,S}function v(){i();let p=n();if(!p)return d("eof",0);if(t&&!c&&p!=="<")return d("text",o(g=>g!=="<"));if(b())return x();if(p==="<"){if(t){let y=w();if(y)return y}let g=d("openTag",1);return c=!0,l=!0,g}if(p===">"){let g=d("gt",1);return c=!1,l=!1,g}if(p==="/")return d("slash",1);if(p==="=")return d("equals",1);if(p==='"'||p==="'")return m(p);if(!t&&c&&p==="."&&/[a-zA-Z]/.test(n(1)))return d("attrName",o(g=>/[a-zA-Z0-9\-_:]/.test(g),1));if(c&&s.test(p)){let g=d(l?"tagName":"attrName",o(y=>f.test(y)));return l=!1,g}return c?d("text",1):d("text",o(g=>g!=="<"))}function h(p){a({...p,end:p.start});let g=u.get(p.start);g&&(c=g.inTag,l=g.expectTagName)}return{next:v,backtrack:h}}var Wd,Vd,Gd,Kd,Yd,Ta,ht,Gx,qa=fe(()=>{"use strict";Wd={highlight:"text",foldStart:0,foldEnd:0};Vd=[0,0],Gd=[1,0],Kd=[0,1],Yd=[1,1];Ta=Symbol("TrieMatch"),ht=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};Gx=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`});var Wa={};Ce(Wa,{highlight:()=>cf});function _a({names:e,counts:t},n,r){let i=e.length;if(r){let a=e.lastIndexOf(n);a>=0&&(i=a)}else{e.at(-1)==="head"&&!nf.has(n)&&i--;let a=Object.hasOwn(Ba,n)?Ba[n]:Jd.has(n)?ef:void 0;if(a?.some(s=>t.get(s)))for(let s=e.length-1;s>=0;s--){let f=e[s];if(!f||tf.has(f))break;a.includes(f)&&(i=s)}}let o=e.length-i;for(let a=i;a<e.length;a++){let s=e[a]??"";Or.has(s)&&t.set(s,(t.get(s)??0)-1)}return e.length=i,o}function rf({names:e,counts:t},n,r,i){return r||!i&&Xd.has(n)?0:(e.push(n),Or.has(n)&&t.set(n,(t.get(n)??0)+1),1)}function of(e,t,n){if(e.escape)e.escape=!1;else if(!n&&t==="\\")e.escape=!0;else if(t===e.quote)return e.quote="",!e.inTag;return!1}function af(e,t,n){e.prefix+=t;let r=e.prefix==="<!--"?"-->":n&&e.prefix==="<![CDATA["?"]]>":n&&e.prefix==="<?"?"?>":"";return r?(e.terminator=r,e.tail="",e.subset=0,!0):(e.prefix.length>=(n?9:4)&&(e.prefix=""),!1)}function*lf(e,t,n){let{name:r,closing:i,slash:o,declaration:a,pending:s}=t,{elements:f}=t,c=e.text;for(let l of La(e,Fa(u=>Ha(u,n),e.text),Qd,void 0,Da)){switch(l.kind){case"openTag":r="",i=!1,a=c[l.end-e.start]==="!"||c[l.end-e.start]==="?";break;case"tagName":a||(r=c.slice(l.start-e.start,l.end-e.start),n||(r=r.toLowerCase()),!i&&!n&&(l.foldEnd+=_a(f,r,!1)));break;case"slash":r||(i=!0);break;case"gt":r&&(i?l.foldEnd+=_a(f,r,!0):l.foldStart=rf(f,r,o,n)),r="";break;case"comment":r="";break;default:break}o=l.kind==="slash",s&&(yield s),s=l}Object.assign(t,{name:r,closing:i,slash:o,declaration:a,pending:s})}var Qd,Xd,Or,Jd,ef,tf,nf,Ba,sf,cf,Ua=fe(()=>{"use strict";qa();Qd=e=>{switch(e.kind){case"attrName":return"attribute";case"tagName":return"tag";case"comment":case"string":return e.kind;case"equals":return"operator";case"cdata":return"string";case"processingInstruction":case"declaration":return"directive";case"openTag":case"gt":case"slash":return"punctuation";default:return"text"}},Xd=new Set("area base br col embed hr img input link meta param source track wbr".split(" ")),Or=new Set("html head body li dt dd p rt rp optgroup option colgroup caption thead tbody tfoot tr td th".split(" ")),Jd=new Set("address article aside blockquote details dialog div dl fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr main menu nav ol p pre search section table ul".split(" ")),ef=["p"],tf=new Set("html table select datalist ruby dl ul ol menu template svg math".split(" ")),nf=new Set("html head base basefont bgsound link meta noframes noscript script style template title".split(" ")),Ba={body:["head"],li:["li"],dt:["dt","dd"],dd:["dt","dd"],rt:["rt","rp"],rp:["rt","rp"],option:["option"],optgroup:["option","optgroup"],hr:["p","option","optgroup"],colgroup:["caption","colgroup"],thead:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tbody:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tfoot:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tr:["caption","colgroup","tr","td","th"],td:["td","th"],th:["td","th"]};sf=({xml:e=!1}={})=>Ra(()=>({buffer:{start:0,line:0,fragment:void 0},inTag:!1,inText:!1,quote:"",escape:!1,prefix:"",terminator:"",subset:0,tail:"",name:"",closing:!1,slash:!1,declaration:!1,elements:{names:[],counts:new Map},pending:void 0}),function*(t,n){let r={...n,elements:{names:[...n.elements.names],counts:new Map(n.elements.counts)}};r.pending&&(r.pending=za(t,r.pending));let i=Pa(t,r.buffer,o=>{if(r.terminator)return r.tail=(r.tail+o).slice(-3),r.tail.endsWith(r.terminator)?(r.terminator="",r.inTag=!1,r.prefix="",!0):!1;if(r.quote)return of(r,o,e);if(r.inText&&o!=="<")return!1;if(o==="<"&&!r.subset)return r.inTag=!0,r.inText=!1,r.prefix="<",!1;if(r.prefix&&af(r,o,e))return!1;let a=!e||r.inTag;if(`"'`.includes(o)&&a)r.quote=o;else if(e&&r.inTag&&"[]".includes(o))r.subset=Math.max(0,r.subset+(o==="["?1:-1));else{if(o===">"&&a&&!r.subset)return r.inTag=!1,r.prefix="",!0;!r.inTag&&!` 	\r
/=`.includes(o)&&(r.inText=!0)}return!1});for(;;){let o=i.next();if(o.done){r.buffer=o.value;break}yield*lf(o.value,r,e)}if(t.final&&r.pending){for(;!e&&Or.has(r.elements.names.at(-1)??"");)r.elements.names.pop(),r.pending.foldEnd++;yield r.pending,r.pending=void 0}return{state:r,committed:r.pending?.start??r.buffer.start}},(t,n)=>({...t,buffer:Na(t.buffer,n),pending:t.pending?n.position(t.pending):void 0}));cf=e=>sf({...e,xml:!0})});function Va(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof gn)}function hn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return hn([...r],[...i],n)}if(!Va(e)||!Va(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!hn(e[r],t[r],n)))return!1;return!0}function uf(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function Za(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=uf(e);return a&&Object.assign(o,{error:new gn(a.message,Za(a.position,t,n,r))}),o}function Ga(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function df(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function ff(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function pf(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function Qa(e,t,n,r){let i=r??((l,u)=>hn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(Ga(x,p,g),u&&(h?.id!==w||h.version!==m&&!df(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),ff(I.committed,u?.committed??0,g,A.final);let R=A.line+pf(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>Za(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),hn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");Ga(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function Xa(e,t){let n=Object.assign(e,hf);return n.highlight=t,n}function Mr(){return{kind:void 0,start:0,line:0,escape:!1,unicode:0,valid:!0,number:"start",literal:void 0}}function es(e,t){let n=Cr.digit(t);switch(e){case"start":return t==="-"?"minus":es("minus",t);case"minus":return t==="0"?"zero":t>="1"&&t<="9"?"integer":"invalid";case"zero":case"integer":return t==="."?"dot":t==="e"||t==="E"?"exp":e==="integer"&&n?"integer":"invalid";case"dot":return n?"fraction":"invalid";case"fraction":return t==="e"||t==="E"?"exp":n?"fraction":"invalid";case"exp":return t==="+"||t==="-"?"sign":n?"exponent":"invalid";case"sign":case"exponent":return n?"exponent":"invalid";case"invalid":return"invalid"}}function ts(e,t,n,r,i){let{kind:o,start:a,line:s,escape:f,unicode:c,valid:l,number:u,literal:d}=i,b=0,w=/["\\]|[^\u0020-\uffff]/g,m=/[ \t\r\n{}[\]:,]/g;function x(O,E){return o=void 0,{kind:"tokenizer-error",start:a,end:E,line:s,source:e,message:O}}function v(O){return o=void 0,l&&d?.length===O-a?{kind:d,start:a,end:O,line:s,source:e}:u==="zero"||u==="integer"||u==="fraction"||u==="exponent"?{kind:"number",start:a,end:O,line:s,source:e}:x("Invalid JSON token",O)}function h(O,E){if(c){if(Cr.hexDigit(O)){c--;return}l=!1,c=0}if(O<" ")return x(f?"Invalid escape":"Unescaped control character",E);if(f)f=!1,O==="u"?c=4:'"\\/bfnrt'.includes(O)||(l=!1);else if(O==="\\")f=!0;else if(O==='"')return l?(o=void 0,{kind:"string",start:a,end:E+1,line:s,source:e}):x("Invalid string",E+1)}function p(){if(!f&&!c&&(w.lastIndex=b,b=w.exec(e)?.index??e.length,b===e.length))return;let O=e.charAt(b),E=h(O,t+b);return O>=" "&&b++,E}function g(){m.lastIndex=b;let O=m.exec(e)?.index??e.length;if(O===e.length&&!r)return;a=t+b,s=n;let E=e.slice(b,O);return b=O,E==="true"||E==="false"||E==="null"?{kind:E,start:a,end:t+O,line:n,source:e}:Cr.digit(E.charAt(E.length-1))&&gf.test(E)?{kind:"number",start:a,end:t+O,line:n,source:e}:x("Invalid JSON token",t+O)}function y(O,E){o=O==='"'?"string":"atom",a=E,s=n,f=!1,c=0,l=!0,u="start",d=O==="t"?"true":O==="f"?"false":O==="n"?"null":void 0,o==="string"&&b++}function S(){for(;b<e.length;){let O=e.charAt(b),E=t+b;if(o==="atom"){if(Mt(O)||Ya(O))return v(E);u!=="invalid"&&(u=es(u,O)),l&&=d?.charAt(E-a)===O,b++}else if(o==="string"){let A=p();if(A)return A}else if(Mt(O))do e.charAt(b)===`
`&&n++,b++;while(b<e.length&&Mt(e.charAt(b)));else{if(Ya(O))return b++,{kind:O,start:E,end:E+1,line:n,source:e};if(O!=='"'){let A=g();if(A)return A}y(O,E)}}if(r&&o)return o==="atom"?v(t+e.length):x("Unterminated string",t+e.length)}return{next:S,get state(){return{kind:o,start:a,line:s,escape:f,unicode:c,valid:l,number:u,literal:d}}}}var hf,Ja,jr,Tr,Ka,Cr,gn,Qx,gf,Mt,Ya,ns=fe(()=>{"use strict";hf={highlight:"text",foldStart:0,foldEnd:0};Ja=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",jr=e=>e>="0"&&e<="9",Tr=e=>Ja(e)||jr(e),Ka=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",Cr={alpha:Ja,digit:jr,alnum:Tr,hexDigit:Ka,digitUnderscore:e=>e==="_"||jr(e),hexDigitUnderscore:e=>e==="_"||Ka(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||Tr(e),notIdent:e=>e!=="_"&&!Tr(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},gn=class{constructor(e,t){this.message=e,this.position=t}message;position;stack},Qx=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`,gf=/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,Mt=e=>e===" "||e==="	"||e==="\r"||e===`
`,Ya=e=>"{}[]:,".includes(e)});var rs={};Ce(rs,{highlight:()=>bf});function*mf(e,t){let n=t.pending?Object.assign(e.position(t.pending.start,t.pending.end,t.pending.line),{kind:"string"}):void 0,r=0,i=ts(e.text,e.start,e.line,e.final,t.scanner);function o(a,s){if(a.kind==="tokenizer-error")return Object.assign(e.position(a.start,a.end,a.line),{kind:a.kind,error:new gn(a.message,e.position(a.start,a.end,a.line)),highlight:"error",foldStart:0,foldEnd:0});let f=Xa(a,s);return a.kind==="{"||a.kind==="["?f.foldStart=1:(a.kind==="}"||a.kind==="]")&&(f.foldEnd=1),(e.start||!e.final)&&e.position(a.start,a.end,a.line,f),f}for(;;){if(n){for(;r<e.text.length&&Mt(e.text.charAt(r));)r++;(r<e.text.length||e.final)&&(yield o(n,e.text.charAt(r)===":"?"attribute":"string"),n=void 0)}let a=i.next();if(!a){let s=i.state;return{state:{scanner:s,pending:n?{start:n.start,end:n.end,line:n.line}:void 0},committed:n?.start??(s.kind?s.start:e.start+e.text.length)}}r=a.end-e.start,a.kind==="string"?n=a:yield o(a,a.kind==="number"?"number":a.kind==="true"||a.kind==="false"||a.kind==="null"?"literal":"punctuation")}}var bf,is=fe(()=>{"use strict";ns();bf=e=>Qa(()=>({scanner:Mr(),pending:void 0}),mf,(t,n)=>({scanner:t.scanner.kind?{...t.scanner,start:t.scanner.start+n.offset,line:t.scanner.line+n.line}:Mr(),pending:t.pending?{start:t.pending.start+n.offset,end:t.pending.end+n.offset,line:t.pending.line+n.line}:void 0}))});function os(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof It)}function mn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return mn([...r],[...i],n)}if(!os(e)||!os(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!mn(e[r],t[r],n)))return!1;return!0}function xf(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function cs(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=xf(e);return a&&Object.assign(o,{error:new It(a.message,cs(a.position,t,n,r))}),o}function as(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function yf(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function vf(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function us(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function ds(e,t,n,r){let i=r??((l,u)=>mn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(as(x,p,g),u&&(h?.id!==w||h.version!==m&&!yf(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),vf(I.committed,u?.committed??0,g,A.final);let R=A.line+us(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>cs(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),mn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");as(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*fs(e,t,n,r,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=wf(c,n(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new It(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return r}function*ps(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=us(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function hs(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function wf(e,t){let n=Object.assign(e,kf);return n.highlight=t,n}function gs(e){if(e.highlight==="punctuation"){let t=ls(e);if(t==="{"||t==="[")return $f;if(t==="}"||t==="]")return Ef}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&ls(e).includes(`
`)?Af:Sf}function*Lr(e,t){let{next:n,backtrack:r}=e(t),i=0;for(;;)try{let o=n();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof It))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,r(f)}}function ls({source:e,start:t,end:n}){return e.slice(t,n)}function xs(...e){let t={};for(let n of e){let r=t;for(let i of n)r=r[i]??={};r[Rr]=n}return t}function ys({source:e,context:t}){let n=e.length,r=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:r,end:r+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;r+p<n&&!h(e.charAt(r+p));)p++;return p}function l(h,p=0){for(;r+p<n&&h(e.charAt(r+p));)p++;return p}function u(h,p,g=0){let y=r+g;for(let S=0;S<h.length;S++)if(e.charAt(y+S)!==h[S])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;r+g<n&&(h(e.charAt(r+g))||p?.(r+g,e));)e.charAt(r+g)===`
`&&o++,g++;return g}function b(h,p=0,g=r){return r+=p,a(),new It(h,{start:g,end:r,line:i,source:e})}function w(){for(let h=e[r];r<n;h=e[++r])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){r=h.end,o=i=h.line,a()}function x(h,p=0){for(;r+p<n&&h.test(e.charAt(r+p));)p++;return p}function v(h,p){function g(y,S){return s(y,S)}return(y=0)=>{let S=e.at(r+y),O=h;for(;S;){let E=O[S];if(!E)break;if(O=E,y++,S=e.at(r+y),O[Rr]&&(!S||p(S)))return g(O[Rr],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>r+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>r+h>=n,current:(h=0)=>e.charAt(r+h)}}var kf,Sf,$f,Ef,Af,Rr,ms,zr,Ir,ss,Ze,bs,It,Of,t0,Pr=fe(()=>{"use strict";kf={highlight:"text",foldStart:0,foldEnd:0};Sf=[0,0],$f=[1,0],Ef=[0,1],Af=[1,1];Rr=Symbol("TrieMatch"),ms=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",zr=e=>e>="0"&&e<="9",Ir=e=>ms(e)||zr(e),ss=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",Ze={alpha:ms,digit:zr,alnum:Ir,hexDigit:ss,digitUnderscore:e=>e==="_"||zr(e),hexDigitUnderscore:e=>e==="_"||ss(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||Ir(e),notIdent:e=>e!=="_"&&!Ir(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},bs=(e,t)=>t[e-1]==="\\"&&t[e-2]!=="\\",It=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};Of=(e=>(e[e.None=0]="None",e[e.Variable=1]="Variable",e[e.Export=2]="Export",e[e.External=16]="External",e[e.Intrinsic=32]="Intrinsic",e[e.Module=64]="Module",e))(Of||{});t0=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`});function Hr(e,t=[],n,r=""){let{current:i,eof:o,tk:a,matchWhile:s,createTrieMatcher:f,error:c,skipWhitespace:l,backtrack:u,matchEnclosed:d}=ys({source:e,context:n}),b=f(Tf,Dr),w=[];function m(E){let A=t.length-1,I=t[A];I!==void 0&&(t[A]=I+E)}function x(E,A=0){if(!E(i(A)))return 0;let I=A+1;for(;!o(I);){let R=i(I);if(E(R))I++;else if(R==="_"){if(!E(i(I+1)))return 0;I+=2}else break}return I}function v(E){let A=E==="x"?Cf:Mf,I=E==="x"?"hexadecimal digit":"binary digit",R=2;i(R)==="_"&&R++;let M=x(A,R);if(M===0||bn(i(M)))throw c(`Expected ${I}`,(M||2)+1);return a("number",M)}function h(){let E=x(Nr,0);if(E===0)throw c("Expected digit",1);let A=!1,I=(i(-1)||r)===".";if(!I&&i(E)==="."){let R=x(Nr,E+1);if(R===0)throw c("Expected digit",E+1);E=R,A=!0}if(!I&&(i(E)==="e"||i(E)==="E")){let R=E+1;(i(R)==="+"||i(R)==="-")&&R++;let M=x(Nr,R);if(M===0)throw c("Expected digit",R+1);E=M,A=!0}if(bn(i(E)))throw c("Expected digit",E+1);return a(A?"float":"number",E)}function p(E,A){switch(E){case"=":return A==="="?a("==",2):a("=",1);case"|":return A==="|"?a("||",2):a("|",1);case"&":return A==="&"?a("&&",2):a("&",1);case">":return A==="="?a(">=",2):A===">"?a(">>",2):a(">",1);case"<":return A==="="?a("<=",2):A===":"?a("<:",2):a("<",1);case"!":return A==="="?a("!=",2):a("!",1);case":":return A===">"?a(":>",2):a(":",1);case"-":return A===">"?a("->",2):a("-",1)}}function g(E){let A=1;for(;;){A=d(zf,bs,A);let I=i(A);if(I==="")throw c("Unterminated string",A);if(I==="'")return a(E?"string":"strtail",A+1);if(i(A+1)==="{")return t.push(0),a(E?"strhead":"strmid",A+2);A+=1}}function y(){if(t.length&&t[t.length-1]===0){let A=t.pop()??0,I=g(!1);return w.push({end:I.end,kind:"pop",val:A}),I.kind==="strmid"&&w.push({end:I.end,kind:"push",val:0}),I}let E=a("}",1);return t.length&&(m(-1),w.push({end:E.end,kind:"dec",val:0})),E}function S(){if(l(),o())return a("eof",0);let E=i(),A=i(1);switch(E){case"=":case"|":case"&":case">":case"<":case"!":case":":case"-":return p(E,A);case"{":{let I=a("{",1);return t.length&&(m(1),w.push({end:I.end,kind:"inc",val:0})),I}case"}":return y();case".":return A==="."&&i(2)==="."?a("...",3):a(".",1);case"?":return A==="?"?a("??",2):a("?",1);case",":case"*":case"/":case"%":case"~":case"(":case")":case"^":case"$":case"@":case"[":case"]":case";":case"+":return a(E,1);case"'":{let I=g(!0);return I.kind==="strhead"&&w.push({end:I.end,kind:"push",val:0}),I}case"#":{if(i(1)==="t"&&i(2)==="e"&&i(3)==="s"&&i(4)==="t"&&Dr(i(5)))return a("#test",5);let I="importmap",R=!0;for(let M=0;M<I.length;M++)if(i(1+M)!==I[M]){R=!1;break}if(R&&Dr(i(1+I.length)))return a("#importmap",1+I.length);throw c("`#` starts a directive, and free-text comments do not exist \u2014 known directives: #test, #importmap",s(Rf,1))}case"0":return A==="x"||A==="b"?v(A):h();case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":return h();default:{let I=b();if(I)return I;if(If(E))return a("ident",s(bn,1));throw c(`Invalid character "${E}"`,1)}}}function O(E){for(u(E);;){let A=w[w.length-1];if(!A||A.end<=E.end)break;w.pop(),A.kind==="push"?t.pop():A.kind==="pop"?t.push(A.val):A.kind==="inc"?m(-1):m(1)}}return{next:S,backtrack:O}}var Fr,Tf,jf,Nr,Cf,Mf,bn,If,Dr,Rf,zf,vs=fe(()=>{"use strict";Pr();Fr=["break","done","export","extend","external","loop","main","next","own","type","var"],Tf=xs(...Fr),{alpha:jf,digit:Nr,hexDigit:Cf,binaryDigit:Mf,ident:bn}=Ze,If=e=>jf(e),Dr=e=>!bn(e),Rf=e=>e!==`
`,zf=e=>e!=="'"&&e!=="$"});var ws={};Ce(ws,{highlight:()=>Bf});function ks(e,t){return e.invalidDirective?t!==`
`?!1:(e.invalidDirective=!1,!0):e.directive===void 0?!e.quote&&t==="#"?(e.directive="",!1):void 0:Ze.ident(t)?(e.directive=(e.directive+t).slice(0,16),!1):(e.invalidDirective=e.directive!=="test"&&e.directive!=="importmap",e.directive=void 0,e.invalidDirective?ks(e,t):void 0)}function Ff(e,t,n){for(let r of Lr(i=>Hr(i,[],void 0,n?".":""),e+t))if(r.end>=e.length)return r.end>e.length;return!1}function Hf(e,t){if(e.number!==void 0){if(Ze.ident(t)||".+-".includes(t))return e.number+=t,!1;let n=Ff(e.number,t,e.member);if(e.number=void 0,n)return t===`
`}if(!e.quote){if(e.word&&Ze.ident(t))return!1;if(e.word=!1,Ze.alpha(t)&&e.directive===void 0&&!e.invalidDirective)return e.word=!0,!1;if(Ze.digit(t)&&e.directive===void 0&&!e.invalidDirective)return e.number=t,e.member=e.previousCharacter===".",!1}}function qf(e,t){let n=Hf(e,t);if(n!==void 0)return n;let r=ks(e,t);if(r!==void 0)return r;if(e.quote){let i=e.slashes===1;e.slashes=t==="\\"?Math.min(2,e.slashes+1):0,!i&&t==="'"?e.quote=!1:e.dollar&&t==="{"&&(e.braces.push(0),e.quote=!1),e.dollar=t==="$"&&!i}else if(t==="'")e.quote=!0,e.dollar=!1,e.slashes=0;else if(t==="{"&&e.braces.length)e.braces[e.braces.length-1]=(e.braces.at(-1)??0)+1;else if(t==="}"&&e.braces.length){let i=e.braces.pop()??0;i?e.braces.push(i-1):e.quote=!0}return t===`
`&&!e.quote}var Lf,Pf,Nf,Df,Bf,Ss=fe(()=>{"use strict";vs();Pr();Lf=new Set(Fr),Pf=new Set("{}()[],;"),Nf=e=>{let t=e.kind;if(Lf.has(t))return"keyword";if(Pf.has(t))return"punctuation";switch(t){case"ident":return"identifier";case"number":case"float":return"number";case"string":case"strhead":case"strmid":case"strtail":return"string";case"#test":case"#importmap":return"directive";default:return"operator"}},Df=e=>{switch(e.kind){case"strhead":return[1,0];case"strmid":return[1,1];case"strtail":return[0,1];default:return gs(e)}};Bf=e=>ds(()=>({scanner:{line:0,endLine:0},buffer:{start:0,line:0,fragment:void 0},braces:[],quote:!1,directive:void 0,invalidDirective:!1,slashes:0,dollar:!1,context:[],word:!1,number:void 0,member:!1,previousCharacter:""}),function*(t,n){let r={...n,scanner:{...n.scanner},braces:[...n.braces],context:[...n.context]},i=ps(t,r.buffer,o=>{let a=qf(r,o);return r.previousCharacter=o,a});for(;;){let o=i.next();if(o.done)return r.buffer=o.value,{state:r,committed:r.buffer.start};yield*fs(o.value,Lr(a=>Hr(a,r.context,r.scanner),o.value.text),Nf,void 0,Df,0)}},(t,n)=>({...t,buffer:hs(t.buffer,n),scanner:{line:t.scanner.line+n.line,endLine:t.scanner.endLine+n.line}}))});function $s(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof zt)}function xn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return xn([...r],[...i],n)}if(!$s(e)||!$s(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!xn(e[r],t[r],n)))return!1;return!0}function js(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function Cs(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=js(e);return a&&Object.assign(o,{error:new zt(a.message,Cs(a.position,t,n,r))}),o}function Es(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function _f(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function Wf(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function Ms(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function Is(e,t,n,r){let i=r??((l,u)=>xn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(Es(x,p,g),u&&(h?.id!==w||h.version!==m&&!_f(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),Wf(I.committed,u?.committed??0,g,A.final);let R=A.line+Ms(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>Cs(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),xn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");Es(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function kn(e,t,n=0,r=0){let i=Object.getPrototypeOf(t),o=Object.create(i,Object.getOwnPropertyDescriptors(t));e.position(t.start+n,t.end+n,t.line+r,o);let a=js(t);return a&&Object.assign(o,{error:new zt(a.message,e.position(a.position.start+n,a.position.end+n,a.position.line+r))}),o}function*Rs(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=Ms(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function zs(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Wr(e,t){let n=Object.assign(e,Uf);return n.highlight=t,n}function Ls(e){if(e.highlight==="punctuation"){let t=Os(e);if(t==="{"||t==="[")return Gf;if(t==="}"||t==="]")return Kf}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&Os(e).includes(`
`)?Yf:Vf}function*Ur(e,t){let{next:n,backtrack:r}=e(t),i=0;for(;;)try{let o=n();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof zt))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,r(f)}}function Os({source:e,start:t,end:n}){return e.slice(t,n)}function Ps({source:e,context:t}){let n=e.length,r=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:r,end:r+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;r+p<n&&!h(e.charAt(r+p));)p++;return p}function l(h,p=0){for(;r+p<n&&h(e.charAt(r+p));)p++;return p}function u(h,p,g=0){let y=r+g;for(let S=0;S<h.length;S++)if(e.charAt(y+S)!==h[S])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;r+g<n&&(h(e.charAt(r+g))||p?.(r+g,e));)e.charAt(r+g)===`
`&&o++,g++;return g}function b(h,p=0,g=r){return r+=p,a(),new zt(h,{start:g,end:r,line:i,source:e})}function w(){for(let h=e[r];r<n;h=e[++r])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){r=h.end,o=i=h.line,a()}function x(h,p=0){for(;r+p<n&&h.test(e.charAt(r+p));)p++;return p}function v(h,p){function g(y,S){return s(y,S)}return(y=0)=>{let S=e.at(r+y),O=h;for(;S;){let E=O[S];if(!E)break;if(O=E,y++,S=e.at(r+y),O[As]&&(!S||p(S)))return g(O[As],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>r+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>r+h>=n,current:(h=0)=>e.charAt(r+h)}}function Rt(e,t=0){let n=t,r=e(i=>{let o=i==="	"?4-n%4:i===" "?1:0;return n+=o,!!o},t);return n-=t,{indent:n,textStart:r}}function Ds(e,t,n,r,i,o){let a=r,s=0,f=0,c=0,l=0,u=0,d;for(;d=e.current(r);){d===`
`?(f=c=0,l++,u=r):c||(d===" "?f++:d==="	"?f+=4:c=1),r++;let b=0,w=e.matchWhile(m=>m===t,r);if(i?w-r===n?b=w:r=w:w-r>=n&&(b=e.matchWhile(be,w)),b&&o(b,f,l)){s=r,r=b;break}}return{consumed:r,blockEnd:s,blockStart:a,lineStart:u,lineCount:l}}function Fs(e){let{matchWhile:t,current:n,eof:r,matchString:i,matchUntil:o}=e;function a(v){let h="",p=v,g;for(;(g=n(p))&&(Zf(g)||h&&vn(g));)h+=g,p++;return{tagNameEnd:p,tagName:h}}function s(v,h){let p=v,g=!1;for(;;){let y=n(p);if(y===" "||y==="	")p++,g=!1;else if(y===`
`&&!h&&!g)p++,g=!0;else return p}}function f(v){let h=n(v);return!yn(h)&&h!=="_"&&h!==":"?-1:t(p=>yn(p)||vn(p)||p==="_"||p==="."||p===":"||p==="-",v+1)}function c(v,h){let p=n(v);if(p==='"'||p==="'"){let y=v+1;for(;n(y)&&n(y)!==p&&(!h||n(y)!==`
`);)y++;return n(y)===p?y+1:-1}let g=t(y=>!!y&&y!==" "&&y!=="	"&&y!==`
`&&y!=='"'&&y!=="'"&&y!=="="&&y!=="<"&&y!==">"&&y!=="`",v);return g===v?-1:g}function l(v,h){let p=v;for(;;){let g=p;p=s(p,h);let y=n(p);if(y===">"||y==="/"||y==="")return p;if(p===g||(p=f(p),p<0))return-1;let S=t(be,p);if(n(S)==="="&&(S=t(be,S+1),p=c(S,h),p<0))return-1}}function u(v,h=!1){let p=n(v)==="/";p&&v++;let{tagNameEnd:g,tagName:y}=a(v);if(!y)return;let S=Ts.has(y.toLowerCase());if(p){let A=t(be,g);return n(A)!==">"?void 0:{tagName:y,tagEnd:A+1,isClosingTag:p,isRule6:S}}if(h&&(S||Br.test(y))){let A=n(g);if(A!==" "&&A!=="	"&&A!==`
`&&A!==">"&&A!=="/"&&A!=="")return;let I="",R=t(M=>{let $=M!==">"&&!(M===`
`&&I===`
`);return I=M,$},g);return r(R)?{tagName:y,tagEnd:R,isClosingTag:p,isRule6:S}:n(R)===">"?{tagName:y,tagEnd:R+1,isClosingTag:p,isRule6:S}:0}let O=l(g,h);if(O<0)return;let E=O;return n(E)==="/"&&E++,n(E)===">"?{tagName:y,tagEnd:E+1,isClosingTag:p,isRule6:S}:h&&r(E)?{tagName:y,tagEnd:E,isClosingTag:p,isRule6:S}:0}function d(v,h,p=!0){for(;!r(v++);){let g=i(h,void 0,v);if(g)return p?o(Te,v):g}return 0}function b(v){if(n(v)==="!")return n(v+1)==="-"&&n(v+2)==="-"?d(v,"-->",!1):i("[CDATA[",void 0,v+1)?d(v+8,"]]>",!1):d(v+1,">",!1);if(n(v)==="?")return d(v+1,"?>",!1);let h=u(v);return h?h.tagEnd:0}function w(v){let h=t(be,v);return n(h)===`
`||n(h)===""}function m(v,h=!1){if(n(v)==="!")return n(v+1)==="-"&&n(v+2)==="-"?d(v+3,"-->"):d(v+1,">");if(n(v)==="?")return d(v+1,"?>");let p=u(v,h);if(!p)return 0;let{tagName:g,tagEnd:y,isClosingTag:S,isRule6:O}=p;if(r(y))return y;if(!O){if(Br.test(g)){if(S)return 0;let A="</",I=y;for(;!r(I++);)if(i(A,void 0,I)){let R=u(I+1);if(R&&Br.test(R.tagName))return o(Te,R.tagEnd)}return I-2}else if(!w(y))return 0}let E=y;do if(n(E)===`
`&&(n(E+1)===`
`||n(E+1)===""))return E;while(!r(E++));return 0}function x(v){let h=m(v,!0);if(!h)return{end:0,isRule6:!1};let p=n(v),g=p==="/"?v+1:v,y=p==="!"||p==="?"?!0:Ts.has(a(g).tagName.toLowerCase());return{end:h,isRule6:y}}return{matchHtml:x,matchInline:b}}function Hs({matchEnclosed:e,current:t,matchWhile:n},r,i,o){o&&(i=_r(n,i).consumed);let a=0,s="",f=t(i)==="<"?e(v=>v!==">"&&v!==`
`,r,i+1)+1:e(v=>{let h=s==="\\";if(s=h?"":v,v===" "||v==="	"||v===`
`)return!1;if(!o||h)return!0;if(v==="(")a++;else if(v===")"){if(a===0)return!1;a--}return!0},r,i);if(!o&&f===i)return;let{consumed:c,eol:l}=_r(n,f);if(c===f&&!Te(t(c))&&!(o&&t(c)===")"))return;let u=t(c),d,b,w=u==="("?")":u==='"'||u==="'"?u:"";if(w){b=c;let v;if(d=e(h=>{let p=h!==w&&!(h===`
`&&v===`
`);return v=h,p},r,b+1),t(d++)!==w)return}let m=d??f;if(o){let v=n(be,m);return t(v)!==")"?void 0:{titleEnd:d,titleStart:b,linkEnd:f,linkStart:i,linkClose:v}}let x=n(be,m);return t(x)!==`
`&&t(x)!==""?l?{linkEnd:f,linkStart:i}:void 0:{titleEnd:d,titleStart:b,linkEnd:f,linkStart:i}}function qs(e){let t=Ps({source:e}),{current:n,tk:r,matchWhile:i,backtrack:o,eof:a,matchEnclosed:s,matchUntil:f,skip:c}=t,{matchInline:l}=Fs(t);function u(x){let v=i(y=>y===x),{consumed:h,blockEnd:p,blockStart:g}=Ds(t,x,v,v,!0,()=>!0);return p?{...r("code",h),blockEnd:p,blockStart:g}:r("text",v)}function d(){let x=i(Ns,1),v=n(x);if(x-1>1&&v===":"||v==="@"){let p=i(g=>g!==">"&&g!==" "&&g!=="<",x+1);if(n(p)===">")return{...r("autolink",p+1),type:v}}let h=l(1);return h?r("html",h):r("text",x)}function b(x){let v=x==="!";if(v&&n(1)!=="[")return r("text",1);let h=v?2:1,p=0,g="",y=s(R=>{let M=g==="\\";if(g=M?"":R,M)return!0;if(R==="[")return p++,!0;if(R==="]"){if(p===0)return!1;p--}return!0},gt,h);if(n(y)!=="]")return r("text",1);let S=v?"img":"a",O=y+1;if(n(O)==="("){let R=Hs(t,gt,O+1,!0);if(R)return{...r(S,(R.linkClose??R.titleEnd??R.linkEnd)+1),linkTextEnd:y,linkTextStart:h,refStart:0,refEnd:0,...R}}let E=O,A=0,I=0;if(n(O)==="["){let R=s(M=>M!=="]",gt,O+1);n(R)==="]"&&(A=O+1,I=R,E=R+1)}return{...r(S,E),linkTextEnd:y,linkTextStart:h,refStart:A,refEnd:I,linkStart:0,titleEnd:0,titleStart:0,linkEnd:0}}function w(){let{indent:x,textStart:v}=Rt(i),h=n(v);if(v>=2&&h===`
`)return r("br",v+1);if(x>=4&&h!==`
`&&h!=="")return{...r("tabsBlock",f(Te,v)),textStart:v,indent:x};let p=s(Xf,gt,(h===`
`?1:0)+v),g=n(p),y=p;if(g===`
`&&n(p-1)==="\\"&&(p--,y--),g!==`
`&&g!=="")return r("text",p);for(;p>v&&be(n(p-1));)p--;let S=r("text",p);return(g===""||y-p===1||n(y)==="\\")&&c(y-p),S}function m(){if(a())return r("eof",0);let x=n();switch(x){case"\\":if(n(1)===`
`)return r("br",2);break;case"`":return u(x);case"_":case"*":{let v=i(h=>h===x);return{...r("delim",v),ch:x,count:v}}case"<":return d();case"!":case"[":return b(x)}return w()}return{next:m,backtrack:o}}function _r(e,t){let n=0,r=0,i=e(o=>be(o)?(r++,!0):o===`
`&&n++<1,t);return{spaces:r,consumed:i,eol:n}}function Bs(e){let t=Ps({source:e}),{current:n,tk:r,matchWhile:i,backtrack:o,eof:a,matchUntil:s,matchEnclosed:f}=t,{matchHtml:c}=Fs(t);function l(S,O=1){let E=i(be,O),A=1,I=E;for(;I=i(be,I),n(I)===S;)A++,I++;let R=i(be,I);if(A>=3&&(Te(n(R))||n(R)===""))return R}function u(S){let O=0,E=i(A=>A===`
`?(O++,!0):be(A),S);for(;n(E)!==`
`;)E--;return{...r("eol",E+1),count:O}}function d(S,O,E){if(S>=4||E!=="`"&&E!=="~")return;let A=i(k=>k===E,O),I=A-O,R=s(Te,A);if(I<3||E==="`"&&i(k=>k!=="`",A)<R)return;let M,$=!1,z=0,L=A;do{if(M=Ds(t,E,I,L,!1,(k,T)=>(n(k)===`
`||n(k)==="")&&T<4),L=M.consumed,$||(z=M.blockStart),a(L))break;$=!0}while(!M.lineCount);if(!(!M.lineCount||a(L)&&$))return{...r("block",L),blockEnd:M.blockEnd?M.lineStart+1:L,blockStart:z,indent:S}}function b(S,O){return{...r("tabsBlock",s(Te,O)),textStart:O,indent:S,textIndent:S,blockIndent:S-4,blockStart:O}}function w(S,O){let E=i(vn,O+1),A=n(E);if(E-O>=10||A!=="."&&A!==")"||!qr(n(E+1)))return;let{indent:I,textStart:R}=Rt(i,E+1),M=E-O+1,$=s(Te,R),z=S+M+1,L=S+M+I;return n(R)===`
`&&(L++,z++),{...r("ol",$),indent:S,textStart:R,blockStart:O,markerStart:O,dot:A,markerEnd:E,blockIndent:L-z>=4?z:L,textIndent:L}}function m(S,O,E){if(E!=="-"&&E!=="*"&&E!=="+"||!qr(n(O+1)))return;let{indent:A,textStart:I}=Rt(i,O+1),R=S+1+A,M=S+2;return n(I)===`
`&&(R=2,M=2),{...r("li",s(Te,I)),indent:S,blockStart:O,textStart:I,bullet:E,textIndent:R,blockIndent:R-M>=4?M:R}}function x(S){let O=i(Qf,S+1),E=i(be,O),A=O-S;if(E<=O&&n(O)!==`
`||A>6)return;let I=s(Te,E),R=I;for(;be(n(R-1));)R--;let M=R;for(;n(R-1)==="#";)R--;if(!be(n(R-1)))R=M;else for(;be(n(R-2));)R--;return{...r("heading",I),level:A,textStart:E,textEnd:Math.max(E,R),textIndent:0}}function v(S){let O=f(I=>I!=="]"&&I!=="[",gt,S+1);if(![...e.slice(S+1,O)].some(I=>!qr(I))||n(O)!=="]"||n(O+1)!==":")return;let{consumed:E}=_r(i,O+2),A=Hs(t,gt,E);return A?{...r("linkdef",A.titleEnd??A.linkEnd),...A,linkTextStart:S+1,linkTextEnd:O}:void 0}function h(S,O){let{textStart:E,indent:A}=Rt(i,O+1),I=O+1===E?0:1;return{...r("blockquote",s(Te,O+1)),indent:S,textStart:E,textIndent:S+2+A-I,blockIndent:S+1+I}}function p(S){let O=i(Ns,S+1),E=n(O);if(E===":"||E==="@")return;let{end:A,isRule6:I}=c(S+1);return A?{...r("html",A),isRule6:I}:void 0}function g(S,O){let E=s(Te);if(n(E)===`
`){let A=i(be,E+1),I=n(A);if(A-E-1<4&&(I==="="||I==="-")){let R=i($=>$===I,A+1),M=i(be,R);if(n(M)===`
`)return{...r("setext",M),level:I==="="?1:2,length:M-A,textStart:O,textEnd:E}}}return{...r("text",E),indent:S,textIndent:S,textStart:O,blockStart:0,blockIndent:0}}function y(){if(a())return r("eof",0);let{textStart:S,indent:O}=Rt(i),E=n(S);if(E===`
`)return u(S);let A=d(O,S,E);if(A)return A;if(O>=4)return b(O,S);if(vn(E)){let R=w(O,S);if(R)return R}if(E==="*"||E==="-"||E==="_"){let R=l(E);if(R)return{...r("hr",R),indent:O,textStart:S}}let I=m(O,S,E);if(I)return I;if(E==="#"){let R=x(S);if(R)return R}if(E==="["){let R=v(S);if(R)return R}if(E===">")return h(O,S);if(E==="<"){let R=p(S);if(R)return R}return g(O,S)}return{next:y,backtrack:o}}var Uf,Vf,Gf,Kf,Yf,As,zt,l0,Te,be,gt,qr,yn,Zf,Ns,Qf,Xf,vn,Ts,Br,_s=fe(()=>{"use strict";Uf={highlight:"text",foldStart:0,foldEnd:0};Vf=[0,0],Gf=[1,0],Kf=[0,1],Yf=[1,1];As=Symbol("TrieMatch"),zt=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};l0=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`,Te=e=>e===`
`,be=e=>e===" "||e==="	",gt=(e,t)=>t.charAt(e)!==`
`&&t.charAt(e-1)==="\\"&&t.charAt(e-2)!=="\\",qr=e=>be(e)||Te(e),yn=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",Zf=e=>yn(e)||e==="-",Ns=e=>yn(e)||e==="-"||e==="+",Qf=e=>e==="#",Xf=e=>e!=="`"&&e!==`
`&&e!=="_"&&e!=="*"&&e!=="<"&&e!=="["&&e!=="!",vn=e=>e>="0"&&e<="9";Ts=new Set("address article aside base basefont blockquote body caption center col colgroup dd details dialog dir div dl dt fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hr html iframe legend li link main menu menuitem nav noframes ol optgroup option p param search section summary table tbody td tfoot th thead title tr track ul".split(" ")),Br=/pre|script|style|textarea/i});var Ys={};Ce(Ys,{highlight:()=>ep});function Vs(e){let t=e.text.indexOf(`
`),n=t<0?e.text:e.text.slice(0,t+1);if(e.mode="normal",e.marker=e.closing="",e.label=!1,e.linkUrl=e.linkDone=!1,e.linkTitle="",/^[ \t]*\n/.test(n))e.mode="eol";else{let r=/^ {0,3}(`{3,}|~{3,})(.*)/.exec(n);r?.[1]&&(r[1][0]==="~"||!r[2]?.includes("`"))?(e.mode="fence",e.marker=r[1]):/^ {0,3}<(?:[!?]|\/?[A-Za-z])/.test(n)&&!/^ {0,3}<[A-Za-z+-]+[:@]/.test(n)?(e.mode="html",/^ {0,3}<!--/.test(n)?e.closing="-->":/^ {0,3}<\?/.test(n)?e.closing="?>":/^ {0,3}<!/.test(n)?e.closing=">":/^ {0,3}<[a-z-]*(?:pre|script|style|textarea)[a-z-]*[ \t>\n/]/i.test(n)&&(e.closing="</")):/^ {0,3}\[/.test(n)&&(e.mode="link",e.label=!0,e.linkDone=Gs(e,n.slice(n.indexOf("[")+1)))}return e.mode}function Vr(e,t,n=0){for(let r=n;r<e.length;r++)if(e.charAt(r)===t&&(e.charAt(r-1)!=="\\"||e.charAt(r-2)==="\\"))return r;return-1}function Gs(e,t){if(/^[ \t]*\n$/.test(t)&&!e.label)return!0;if(e.linkTitle)return Vr(t,e.linkTitle)>=0;if(e.label){let o=Vr(t,"]");if(o<0)return!1;if(t.charAt(o+1)!==":")return!0;e.label=!1,t=t.slice(o+2)}let n=t.replace(/^[ \t\n]+/,"");if(!n)return!1;let r=n;if(!e.linkUrl&&(e.linkUrl=!0,r=/^(?:<[^>\n]*>|[^ \t\n]+)[ \t\n]+(.*)/s.exec(n)?.[1]??"",!r))return!1;let i=r.charAt(0);return i!=="("&&i!=='"'&&i!=="'"?!0:(e.linkTitle=i==="("?")":i,Vr(r,e.linkTitle,1)>=0)}function Jf(e,t){switch(e.mode){case"normal":return e.text.length-t.length;case"eol":return/^[ \t]*\n$/.test(t)?0:e.text.length-t.length;case"fence":return Ks(e.marker,t)?1:0;case"html":return e.closing==="</"?/<\/[a-z-]*(?:pre|script|style|textarea)[a-z-]*[ \t]*>/i.test(t)?1:0:e.closing?t.includes(e.closing)?1:0:t===`
`?1:0;case"link":return e.linkDone||Gs(e,t)?1:0;default:return 0}}function ep(e){let t=e?.resolveLanguage;return Is(()=>({buffer:{start:0,line:0,fragment:void 0},text:"",start:0,line:0,mode:void 0,marker:"",closing:"",label:!1,linkUrl:!1,linkTitle:"",linkDone:!1,pending:void 0,indented:!1,sections:[],embedded:void 0}),function*(n,r){let i={...r,sections:[...r.sections],embedded:r.embedded?{...r.embedded}:void 0};i.pending&&(i.pending=kn(n,i.pending));let o=Rs(n,i.buffer,a=>a===`
`,!0);for(;;){let a=o.next();if(a.done){i.buffer=a.value;break}let s=a.value.text;if(i.embedded){Ks(i.marker,s)&&(yield*Ws(n,i,!0),yield*Gr(i,Object.assign(n.position(a.value.start,a.value.start+s.length,a.value.line),{kind:"block",highlight:"code",foldStart:0,foldEnd:i.embedded.folds+1})),i.embedded=void 0,i.mode=void 0),i.start=a.value.start+s.length,i.line=a.value.line+Number(s.endsWith(`
`));continue}let f=i.mode!=="fence";i.text+=s;let c=0;i.mode===void 0?Vs(i)==="html"&&i.closing&&i.closing!=="</"&&s.includes(i.closing)&&(c=1):c=Jf(i,s),c&&(yield*Us(n,i,c)),f&&i.mode==="fence"&&(yield*tp(n,i,t))}return yield*Ws(n,i,n.final),n.final&&(i.text&&(yield*Us(n,i,1/0)),i.pending&&(i.pending.foldEnd+=i.sections.length+Number(i.indented)+(i.embedded?i.embedded.folds+1:0),yield i.pending,i.pending=void 0)),{state:i,committed:n.final?n.start+n.text.length:np(i)}},(n,r)=>({...n,buffer:zs(n.buffer,r),pending:n.pending?r.position(n.pending):void 0,start:n.start+r.offset,line:n.line+r.line,embedded:n.embedded?{...n.embedded,start:n.embedded.start+r.offset,line:n.embedded.line+r.line}:void 0}),(n,r,i)=>{let{embedded:o,...a}=n,{embedded:s,...f}=r;return i(a,f)&&(o&&s?o.highlighter===s.highlighter&&o.folds===s.folds&&(o.checkpoint&&s.checkpoint?o.highlighter.equivalent(o.checkpoint,s.checkpoint):o.checkpoint===s.checkpoint):o===s)})}function*tp(e,t,n){let r=t.text.slice(t.text.indexOf(t.marker)+t.marker.length).trim().split(/\s/)[0],i=r?n?.(r):void 0;i&&(t.indented&&t.pending&&t.pending.foldEnd++,t.indented=!1,yield*Gr(t,Object.assign(e.position(t.start,t.start+t.text.length,t.line),{kind:"block",highlight:"code",foldStart:1,foldEnd:0})),t.start+=t.text.length,t.line+=Number(t.text.endsWith(`
`)),t.text="",t.embedded={highlighter:i,checkpoint:void 0,start:t.start,line:t.line,version:e.source.version,folds:0})}function np(e){return Math.min(e.pending?.start??e.start,e.embedded?e.embedded.start+(e.embedded.checkpoint?.committed??0):e.start)}function Ks(e,t){let n=/^ {0,3}(`{3,}|~{3,})[ \t]*(?:\r?\n)?$/.exec(t)?.[1];return n!==void 0&&n.length>=e.length&&n.charAt(0)===e.charAt(0)}function*Gr(e,t){let n=e.pending;e.pending=t,n&&(yield n)}function*Ws(e,t,n){let r=t.embedded;if(!r)return;let{source:i}=e,{start:o,line:a,checkpoint:s}=r,f=t.start-o;if(!n&&f===(s?.offset??0))return;let c,l=n?f:i.length-o;function u(w,m){return o+w>=0?i.read(o+w,o+m):" ".repeat(Math.min(m,-o)-w)+i.read(0,Math.max(0,o+m))}let d={id:i.id,version:i.version,length:l,read:u,text:()=>c??=u(0,l)},b=function*(){r.checkpoint=yield*r.highlighter.resume({source:d,end:f,edit:s&&r.version!==i.version?{previousVersion:r.version,start:s.offset}:void 0},s),r.version=i.version};for(let w of b()){let m=kn(e,w,o,a);m.foldEnd=Math.min(m.foldEnd,r.folds+m.foldStart),r.folds+=m.foldStart-m.foldEnd,yield*Gr(t,m)}}function*Us(e,t,n){let r={...e,text:t.text,start:t.start,line:t.line,final:e.final&&t.start+t.text.length===e.start+e.text.length},i=yield*rp(r,t,n);for(let o=0;o<i;o++)t.text.charAt(o)===`
`&&t.line++;t.start+=i,t.text=t.text.slice(i),t.mode=void 0,t.text&&Vs(t)}function*rp(e,t,n){let r=e.text,i=0,o=0,{pending:a,indented:s}=t,{sections:f}=t,c=0,l=0;function u(d){for(;i<d;i++)r.charAt(i)===`
`&&o++;return o}for(let d of Ur(Bs,r)){if(d.kind==="eol"&&!e.final&&/^[ \t\n]*$/.test(r.slice(d.start)))break;if(d.kind==="tabsBlock"&&!s?(s=!0,c=1):s&&d.kind!=="tabsBlock"&&d.kind!=="eol"&&(a&&a.foldEnd++,s=!1),d.kind==="heading"||d.kind==="setext"){for(;f.length&&(f.at(-1)??0)>=d.level;)f.pop(),a&&a.foldEnd++;f.push(d.level),c=1}for(let b of ip(d,u)){[b.foldStart,b.foldEnd]=Ls(b),b.foldStart+=c,c=0;let w=a;a=kn(e,b,e.start,e.line),w&&(yield w)}if(l=d.end,l>=n)break}return Object.assign(t,{pending:a,indented:s}),l}function*ip(e,t){let n=e.source;if(e.kind==="tokenizer-error"){e.line=t(e.start),yield Wr(e,"error");return}let r="text";switch(e.kind){case"block":case"tabsBlock":r="code";break;case"heading":case"setext":r="heading";break;case"li":case"ol":r="list";break;case"blockquote":r="blockquote";break;case"hr":r="separator";break;case"linkdef":r="link";break;case"html":r="tag";break;default:break}if(e.kind!=="text"&&e.kind!=="heading"&&e.kind!=="setext"&&e.kind!=="li"&&e.kind!=="ol"&&e.kind!=="blockquote"){e.line=t(e.start),yield Wr(e,r);return}let i=e.start+e.textStart,o=e.kind==="heading"||e.kind==="setext"?e.start+e.textEnd:e.end;i>e.start&&(yield{...e,highlight:r,foldStart:0,foldEnd:0,end:i,line:t(e.start)});for(let a of Ur(qs,n.slice(i,o))){let s=r==="heading"?r:"text";switch(a.kind){case"tokenizer-error":s="error";break;case"code":case"tabsBlock":s="code";break;case"delim":s=a.count>1?"strong":"emphasis";break;case"a":case"img":case"autolink":s="link";break;case"html":s="tag";break;default:break}yield{kind:a.kind,highlight:s,foldStart:0,foldEnd:0,start:i+a.start,end:i+a.end,line:t(i+a.start),source:n}}o<e.end&&(yield{...e,highlight:r,foldStart:0,foldEnd:0,start:o,line:t(o)})}var Zs=fe(()=>{"use strict";_s()});function ap(e,t){let n=Object.assign(e,op);return n.highlight=t,n}function tl(e){if(e.highlight==="punctuation"){let t=Xs(e);if(t==="{"||t==="[")return lp;if(t==="}"||t==="]")return cp}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&Xs(e).includes(`
`)?up:sp}function*nl(e,t){let{next:n,backtrack:r}=e(t),i=0;for(;;)try{let o=n();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof Lt))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,r(f)}}function Xs({source:e,start:t,end:n}){return e.slice(t,n)}function dp(...e){let t={};for(let n of e){let r=t;for(let i of n)r=r[i]??={};r[Yr]=n}return t}function il(...e){let t=dp(...e),n=[t];for(let r=0;r<n.length;r++){let i=n[r];if(i)for(let[o,a]of Object.entries(i))a&&(i[o.toLowerCase()]=a,i[o.toUpperCase()]=a,n.push(a))}return t}function ol({source:e,context:t}){let n=e.length,r=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:r,end:r+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;r+p<n&&!h(e.charAt(r+p));)p++;return p}function l(h,p=0){for(;r+p<n&&h(e.charAt(r+p));)p++;return p}function u(h,p,g=0){let y=r+g;for(let S=0;S<h.length;S++)if(e.charAt(y+S)!==h[S])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;r+g<n&&(h(e.charAt(r+g))||p?.(r+g,e));)e.charAt(r+g)===`
`&&o++,g++;return g}function b(h,p=0,g=r){return r+=p,a(),new Lt(h,{start:g,end:r,line:i,source:e})}function w(){for(let h=e[r];r<n;h=e[++r])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){r=h.end,o=i=h.line,a()}function x(h,p=0){for(;r+p<n&&h.test(e.charAt(r+p));)p++;return p}function v(h,p){function g(y,S){return s(y,S)}return(y=0)=>{let S=e.at(r+y),O=h;for(;S;){let E=O[S];if(!E)break;if(O=E,y++,S=e.at(r+y),O[Yr]&&(!S||p(S)))return g(O[Yr],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>r+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>r+h>=n,current:(h=0)=>e.charAt(r+h)}}function Js(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof Lt)}function wn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return wn([...r],[...i],n)}if(!Js(e)||!Js(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!wn(e[r],t[r],n)))return!1;return!0}function fp(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function al(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=fp(e);return a&&Object.assign(o,{error:new Lt(a.message,al(a.position,t,n,r))}),o}function el(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function pp(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function hp(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function sl(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function ll(e,t,n,r){let i=r??((l,u)=>wn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(el(x,p,g),u&&(h?.id!==w||h.version!==m&&!pp(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),hp(I.committed,u?.committed??0,g,A.final);let R=A.line+sl(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>al(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),wn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");el(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*cl(e,t,n,r,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=ap(c,n(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new Lt(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return r}function*ul(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=sl(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function dl(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}var op,sp,lp,cp,up,Yr,rl,Zr,Kr,Qs,Qr,Lt,Xr=fe(()=>{"use strict";op={highlight:"text",foldStart:0,foldEnd:0};sp=[0,0],lp=[1,0],cp=[0,1],up=[1,1];Yr=Symbol("TrieMatch"),rl=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",Zr=e=>e>="0"&&e<="9",Kr=e=>rl(e)||Zr(e),Qs=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",Qr={alpha:rl,digit:Zr,alnum:Kr,hexDigit:Qs,digitUnderscore:e=>e==="_"||Zr(e),hexDigitUnderscore:e=>e==="_"||Qs(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||Kr(e),notIdent:e=>e!=="_"&&!Kr(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},Lt=class{constructor(e,t){this.message=e,this.position=t}message;position;stack}});function hl(e,t){let n=ol({source:e,context:t}),{backtrack:r,createTrieMatcher:i,current:o,eof:a,error:s,lineToken:f,matchEnclosed:c,matchWhile:l,skip:u,tk:d}=n,b=i(gp,pl),w=!0;function m(k,T){return w=!1,d(k,T)}function x(){let k=o()==="\r"&&o(1)===`
`?2:1;return w=!0,f("eol",k)}function v(){let k=1;for(;ei(o(k));)k++;return o(k)==="\r"&&k++,o(k)!==`
`?0:k+1}function h(k){f("continuation",k)}function p(){let k=1;for(;;){if(k=c(T=>T!=='"'&&!Sn(T),void 0,k),o(k)!=='"')return m("string",k);if(o(k+1)==='"'){k+=2;continue}if(o(k-1)==="\\"){let T=k+1;for(;!a(T)&&!Sn(o(T))&&o(T)!=='"';)T++;if(o(T)==='"'){k++;continue}}return m("string",k+1)}}function g(k,T){let Z=k;for(;T(o(Z));)Z++;return Z}function y(){let k=o(1).toLowerCase(),T=k==="h"?bp:k==="o"?xp:Qr.binaryDigit,Z=k==="h"?"hexadecimal":k==="o"?"octal":"binary",Q=g(2,T);if(Q===2)throw s(`Expected ${Z} digit`,2);if(o(Q)==="&"&&Q++,bt(o(Q))||xt(o(Q)))throw s(`Invalid ${Z} number`,Q+1);return m("number",Q)}function S(k){let T=g(k?1:0,mt);if(k&&T===1)return m(".",1);!k&&o(T)==="."&&(T=g(T+1,mt));let Z=o(T).toLowerCase();if(Z==="e"||Z==="d"){let Q=T+1;(o(Q)==="+"||o(Q)==="-")&&Q++;let J=g(Q,mt);if(J===Q)throw s("Expected exponent digit",Q);T=J}if(xt(o(T))&&T++,bt(o(T))||xt(o(T)))throw s("Invalid decimal number",T+1);return m("number",T)}function O(){let k=l(bt,1);return xt(o(k))&&k++,m("ident",k)}function E(){return o().toLowerCase()==="r"&&o(1).toLowerCase()==="e"&&o(2).toLowerCase()==="m"&&pl(o(3))}function A(){let k=o();if(k==="'")return m("comment",l(fl,1));if(w&&(Jr(k)||k==="_")){let T=l(bt,1),Z="";for(let Q=0;Q<T;Q++)Z+=o(Q);if(o(T)===":"&&!$n.some(Q=>Q===Z.toLowerCase()))return m("label",T+1)}if(w&&mt(k)){let T=g(0,mt);if(ei(o(T))||Sn(o(T))||a(T))return m("label",T)}if(E())return m("comment",l(fl,3))}function I(k,T){switch(k){case"<":return T==="="?m("<=",2):T===">"?m("<>",2):m("<",1);case">":return T==="="?m(">=",2):m(">",1);case"=":return T===">"?m("=>",2):m("=",1)}}function R(k){switch(k){case"+":case"-":case"*":case"/":case"\\":case"^":case"(":case")":case"[":case"]":case"{":case"}":case",":case";":case":":case"#":return m(k,1)}}function M(k,T){let Z=I(k,T);if(Z)return Z;if(k==='"')return p();if(k==="&")return T==="h"||T==="H"||T==="o"||T==="O"||T==="b"||T==="B"?y():m("&",1);if(k===".")return S(!0);if(k==="?")return m("print",1);let Q=R(k);if(Q)return Q;if(k==="$"&&(Jr(T)||T==="_")){let J=l(bt,2);return xt(o(J))&&J++,m("ident",J)}}function $(){let k=b();return k?(w=!1,k):O()}function z(){for(;;){let J=l(ei);if(J&&u(J),a())return d("eof",0);if(Sn(o()))return x();let q=o()==="_"?v():0;if(!q)break;h(q)}let k=o(),T=o(1),Z=A();if(Z)return Z;let Q=M(k,T);if(Q)return Q;if(mt(k))return S(!1);if(Jr(k)||k==="_")return $();throw s(`Invalid character "${k}"`,1)}function L(k){r(k);let T=e.lastIndexOf(`
`,Math.max(0,k.end-1))+1;w=e.slice(T,k.end).trim().length===0}return{next:z,backtrack:L}}var $n,gp,Jr,mp,mt,bp,ei,Sn,fl,xp,bt,xt,pl,gl=fe(()=>{"use strict";Xr();$n=["and","any","as","beep","bload","bsave","call","case","circle","clear","close","cls","color","common","const","data","declare","def","defdbl","defint","deflng","defsng","defstr","defseg","dim","do","draw","else","elseif","end","eqv","erase","error","exit","field","for","function","get","go","gosub","goto","if","imp","input","is","let","line","locate","lock","loop","lprint","lset","mod","next","not","on","open","option","or","out","paint","palette","pcopy","play","poke","preset","print","pset","put","randomize","read","redim","rem","reset","restore","resume","return","rset","run","screen","seek","select","shared","shell","sleep","sound","static","step","stop","sub","swap","system","then","timer","to","type","unlock","until","view","wait","wend","while","width","window","write","xor"],gp=il(...$n),{alpha:Jr,alnum:mp,digit:mt,hexDigit:bp,horizontalSpace:ei,lineBreak:Sn,notLineBreak:fl,octalDigit:xp}=Qr,bt=e=>e==="_"||mp(e),xt=e=>e==="$"||e==="%"||e==="&"||e==="!"||e==="#"||e==="@",pl=e=>!bt(e)&&!xt(e)});var ml={};Ce(ml,{highlight:()=>Ep});function*Ap(e,t){let{previous:n,blockIf:r}=t,i=e.text;for(let o of cl(e,nl(a=>hl(a,t.scanner),e.text),wp,void 0,tl,0)){let a=o.kind;if(a==="eol"||a===":")r=!1;else if(a==="if")r=n!=="end";else if(a==="elseif")r=!1;else if(a==="then"){let s=i.slice(o.end-e.start).split(/[\r\n]/,1)[0]?.trim();r&&(!s||/^(?:'|rem(?:\s|$))/i.test(s))&&(o.foldStart=1),r=!1}else Sp.has(a)&&n!=="end"&&n!=="exit"&&n!=="declare"&&!(a==="while"&&(n==="do"||n==="loop"))&&(o.foldStart=1);o.foldEnd+=Op(o,e),n=a,yield o}t.previous=n,t.blockIf=r}function Op(e,t){switch(e.kind){case"end":{let n=/^[ \t]+([a-z]+)/i.exec(t.text.slice(e.end-t.start))?.[1]?.toLowerCase();return n&&$p.has(n)?1:0}case"next":return 1+(t.text.slice(e.end-t.start).split(/[\r\n:']|\brem\b/i,1)[0]?.match(/,/g)?.length??0);case"loop":case"wend":return 1;default:return 0}}var yp,vp,kp,wp,Sp,$p,Ep,bl=fe(()=>{"use strict";gl();Xr();yp=new Set($n),vp=new Set("and or xor eqv imp not mod".split(" ")),kp=new Set(["(",")",",",";",":"]),wp=e=>{let t=e.kind;if(vp.has(t))return"operator";if(yp.has(t))return"keyword";if(kp.has(t))return"punctuation";switch(t){case"ident":return"identifier";case"number":case"label":case"string":case"comment":return t;case"eol":return"text";default:return"operator"}},Sp=new Set(["for","do","while","sub","function","select","type"]),$p=new Set(["if","sub","function","select","type"]),Ep=e=>ll(()=>({scanner:{line:0,endLine:0},buffer:{start:0,line:0,fragment:void 0},previous:"",blockIf:!1,tail:""}),function*(t,n){let r={...n,scanner:{...n.scanner}},i=ul(t,r.buffer,o=>{if(o===`
`){let a=r.tail==="_";return r.tail="",!a}return o!==" "&&o!=="	"&&o!=="\r"&&(r.tail=o),!1});for(;;){let o=i.next();if(o.done)return r.buffer=o.value,{state:r,committed:r.buffer.start};yield*Ap(o.value,r)}},(t,n)=>({...t,buffer:dl(t.buffer,n),scanner:{line:t.scanner.line+n.line,endLine:t.scanner.endLine+n.line}}))});function Nt(e){return e.startsWith("/")}function On(e,t){return t&&!Nt(e)&&!["#","##","%","%%"].includes(e)}function Cp(e,t,n){let r=i=>({error:i,end:t});if(Pt(e.charAt(t))){for(;/\w/.test(e.charAt(t));)t++;if(n&&e[t]==="["){let i=/^(?:\d+|[A-Za-z_]\w*|[@*])\]/.exec(e.slice(t+1));if(!i)return r('Expected static array subscript followed by "]"');t+=i[0].length+1}}else if(/\d/.test(e.charAt(t))){if(t++,n)for(;/\d/.test(e.charAt(t));)t++}else if(e[t]&&En(e.charAt(t)))t++;else return r("Expected parameter name");return t}function Tn(e,t){let n=t+1,r=e[n]==="{";r&&n++;let i=e.charAt(n+1),o=r&&e[n]==="!"&&Pt(i),a=r&&e[n]==="#"&&(Pt(i)||/\d/.test(i)||En(i)&&e[n+2]==="}");(o||a)&&n++;let s=n,f=d=>({error:d,end:n}),c=Cp(e,n,r&&!o);if(typeof c!="number")return c;n=c;let l=n,u=a?"#":"";if(r&&e[n]!=="}"){if(a)return f("Unexpected operator after parameter length");let d=jp.find(b=>e.startsWith(b,n));if(!d)return f("Expected parameter expansion operator");if(o&&d!==":-")return f("Unsupported indirect parameter expansion operator");u=d,n+=u.length}return{error:void 0,end:n,nameStart:s,nameEnd:l,operator:u,braced:r,indirect:o}}var Tp,jp,Pt,En,An,ti=fe(()=>{"use strict";Tp=["//","/#","/%","/"],jp=[":-",":=",":?",":+","%%","##","-","=","?","+","%","#",...Tp],Pt=e=>/[A-Za-z_]/.test(e),En=e=>"@*#?$!-0123456789".includes(e),An=(e,t=!1)=>(t?"$`\\\n":'$`"\\\n').includes(e)});function xl(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof je)}function Cn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return Cn([...r],[...i],n)}if(!xl(e)||!xl(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!Cn(e[r],t[r],n)))return!1;return!0}function Tl(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function jl(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=Tl(e);return a&&Object.assign(o,{error:new je(a.message,jl(a.position,t,n,r))}),o}function yl(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function Mp(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function Ip(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function Cl(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function Ml(e,t,n,r){let i=r??((l,u)=>Cn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(yl(x,p,g),u&&(h?.id!==w||h.version!==m&&!Mp(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),Ip(I.committed,u?.committed??0,g,A.final);let R=A.line+Cl(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>jl(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),Cn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");yl(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function Il(e,t,n=0,r=0){let i=Object.getPrototypeOf(t),o=Object.create(i,Object.getOwnPropertyDescriptors(t));e.position(t.start+n,t.end+n,t.line+r,o);let a=Tl(t);return a&&Object.assign(o,{error:new je(a.message,e.position(a.position.start+n,a.position.end+n,a.position.line+r))}),o}function*Rl(e,t,n,r,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=zp(c,n(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new je(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return r}function*zl(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=Cl(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Ll(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function zp(e,t){let n=Object.assign(e,Rp);return n.highlight=t,n}function Pl(e){if(e.highlight==="punctuation"){let t=Se(e);if(t==="{"||t==="[")return Pp;if(t==="}"||t==="]")return Np}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&Se(e).includes(`
`)?Dp:Lp}function*li(e,t){let{next:n,backtrack:r}=e(t),i=0;for(;;)try{let o=n();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof je))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,r(f)}}function Se({source:e,start:t,end:n}){return e.slice(t,n)}function Fp(){let e=[],t=(i,o)=>new je(i,o);function n(i){if(e.push(i),e.length>100)throw e.push(new je("Too many errors. Aborting compilation",{start:0,end:0,line:0,source:""})),"TOO_MANY_ERRORS"}function r(i,o){try{return i()}catch(a){if(a instanceof je)return n(a),o();throw a}}return{catchAndRecover:r,errors:e,error:t,pushError:n}}function Hp(e){let{error:t,errors:n,catchAndRecover:r,pushError:i}=Fp(),o,a,s=()=>o,f={current:s,error:t,pushError:i,errors:n,catchAndRecover:r,consume:g,expectNode:O,expectNodeKind:S,expectNodeParser:(R,M)=>()=>O(R(),M),next:u,node:m,optional:w,skipWhile:b,enclosed:x,skipUntil:v,parseUntil:p,parseUntilKind:E,parseList:I,parseListWithEmpty:A,peekKind:d,start:c,backtrack:l,parseWhile:h};function c(R){a=e(R),n.length=0,u()}function l(R){a.backtrack(R),o=R}function u(){return r(()=>o=a.next(),u)}function d(R){let M=o,$=n.length;try{return u().kind===R}finally{l(M),n.length=$}}function b(R){for(;o.kind===R;)u()}function w(R){if(R===o.kind){let M=o;return u(),M}}function m(R){return{...o,kind:R}}function x(R,M,$){let z=g(R),L=M(),k=g($);return L.start=z.start,L.end=k.end,L}function v(R){for(;!R();)u()}function h(R){let M=[];for(;o.kind!=="eof";){let $=R();if($)M.push($);else break}return M}function p(R,M){let $=[];return r(()=>{for(;!M()&&o.kind!=="eof";){let z=R();if(z)$.push(z);else throw t(`Unexpected token "${o.kind}"`,s())}},()=>v(M)),$}function g(R){if(R!==o.kind)throw t(`Expected "${R}" but got "${o.kind}"`,o);let M=o;return u(),M}function y(R,M){return R}function S(R,M,$){if(R?.kind!==M)throw t($,R||o);return y(R,M)}function O(R,M){if(!R)throw t(M,o);return R}function E(R,M){return p(R,()=>s().kind===M)}function A(R,M,$){let z=[];do{if(s().kind===M){z.push(void 0);continue}let L=R();if(!L||!$(L)||(z.push(L),!w(M)))break}while(o.kind!=="eol");return z}function I(R,M,$){let z=[],L=typeof M=="function";for(;;){let k=R();if(!k||!$(k)||(z.push(k),!(L?M(k):w(M))))break}return z}return f}function qp(e){return e.children}function Bp({source:e,context:t}){let n=e.length,r=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:r,end:r+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;r+p<n&&!h(e.charAt(r+p));)p++;return p}function l(h,p=0){for(;r+p<n&&h(e.charAt(r+p));)p++;return p}function u(h,p,g=0){let y=r+g;for(let S=0;S<h.length;S++)if(e.charAt(y+S)!==h[S])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;r+g<n&&(h(e.charAt(r+g))||p?.(r+g,e));)e.charAt(r+g)===`
`&&o++,g++;return g}function b(h,p=0,g=r){return r+=p,a(),new je(h,{start:g,end:r,line:i,source:e})}function w(){for(let h=e[r];r<n;h=e[++r])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){r=h.end,o=i=h.line,a()}function x(h,p=0){for(;r+p<n&&h.test(e.charAt(r+p));)p++;return p}function v(h,p){function g(y,S){return s(y,S)}return(y=0)=>{let S=e.at(r+y),O=h;for(;S;){let E=O[S];if(!E)break;if(O=E,y++,S=e.at(r+y),O[vl]&&(!S||p(S)))return g(O[vl],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>r+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>r+h>=n,current:(h=0)=>e.charAt(r+h)}}function Up(e,t){let n=t+2,r=0;for(;/[0-9A-Fa-f]/.test(e.charAt(n));)r=r*16+parseInt(e.charAt(n++),16)&255;return e[n]==="}"&&n++,{value:"\\x",end:t+1,replacementValue:String.fromCharCode(r),replacementEnd:n}}function Vp(e,t,n){let r=n&&e.startsWith("\\\\",t+1);return{value:String.fromCharCode(e.charCodeAt(t+1)%32),end:t+(r?3:2)}}function El(e,t,n=!1){let r=e[t];if(!r)return{value:"\\",end:t};let i={a:"\x07",b:"\b",e:"\x1B",E:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v","\\":"\\","'":"'",'"':'"',"?":"?"};if(r in i)return{value:i[r],end:t+1};if(/[0-7]/.test(r)){let s=t+1;for(;s<t+3&&/[0-7]/.test(e.charAt(s));)s++;let f=parseInt(e.slice(t,s),8);return{value:String.fromCharCode(f),replacementValue:n&&f>255?String.fromCharCode(f&255):void 0,end:s}}if(n&&r==="x"&&e[t+1]==="{")return Up(e,t);let o=r==="x"?2:r==="u"?4:r==="U"?8:0,a=t+1;for(;a<t+1+o&&/[0-9A-Fa-f]/.test(e.charAt(a));)a++;if(a>t+1){let s=parseInt(e.slice(t+1,a),16);return s>1114111?{value:void 0,end:a}:{value:String.fromCodePoint(s),end:a}}return r==="c"&&e[t+1]?Vp(e,t,n):{value:`\\${r}`,end:t+1}}function ii(e){let t="",n={hasParameterExpansion:!1,hasCommandSubstitution:!1,hasBackticks:!1,hasNonliteralConstruct:!1};function r(i){for(let o of i)switch(o.kind){case"literal":case"escape":t+=o.value;break;case"quoted":o.quote==='$"'&&(n.hasNonliteralConstruct=!0),r(o.children);break;case"parameterExpansion":n.hasParameterExpansion=n.hasNonliteralConstruct=!0;for(let a of o.children)a.kind==="word"&&(n.hasCommandSubstitution||=a.hasCommandSubstitution,n.hasBackticks||=a.hasBackticks);break;case"commandSubstitution":n.hasCommandSubstitution=n.hasNonliteralConstruct=!0,n.hasBackticks||=o.backticks;break;case"arithmeticExpansion":n.hasNonliteralConstruct=!0,n.hasParameterExpansion||=o.body.hasParameterExpansion,n.hasCommandSubstitution||=o.body.hasCommandSubstitution,n.hasBackticks||=o.body.hasBackticks;break;case"pattern":case"processSubstitution":n.hasNonliteralConstruct=!0}}return r(e),{value:n.hasNonliteralConstruct?void 0:t,literal:!n.hasNonliteralConstruct,hasExpansion:n.hasNonliteralConstruct,...n}}function Fl(e,t,n){let r=0,i=e.length;for(;r<i;){let o=Math.floor((r+i)/2),a=e[o];a!==void 0&&n(a)<=t?r=o+1:i=o}return r-1}function Gp(e,t){let n=[t];for(let r=e.indexOf(`
`,t);r>=0;r=e.indexOf(`
`,r+1))n.push(r+1);return n}function _e(e,t){for(;e.startsWith(`\\
`,t);)t+=2;return t}function ql(e,t,n,r,i,o){let{source:a}=e,s=o!==void 0,f=r==="heredoc",c=e.start,l=!1,u=-1,d=e.start,b=f?Gp(a,e.start):void 0,w=(q,K=c)=>({start:q,end:K,source:a,line:e.line+(b?Fl(b,q,W=>W):a.slice(e.start,q).split(`
`).length-1)});function m(q){throw new je(q,w(d))}let x=(q,K,W=c)=>({kind:"literal",...w(q,W),value:K});function v(){let q=Mn(a,void 0,r==="highlight"?r:"word");q.backtrack(w(c));let K={pending:void 0},W=1;for(;;){let U=q.next();if(c=U.end,U.kind==="eof"&&m("Unterminated () expansion"),U.kind==="("&&W++,U.kind===")"&&!--W)return;let ee=di(U,K,q.word);ee&&q.queueHereDocument(ee),U.kind==="newline"&&q.consumeHereDocuments(U.end,U.line,a.length)}}function h(q){let K=c,W=a.charAt(c),U=q===void 0;c=U?K+1:q+1;let ee=W==="$"&&s&&a[c]==="\\"?_e(a,c):c;if(W==="$"&&a[ee]==="("){c=ee+1;let te=Z("))",!1,!0);return a.startsWith("))",c)||m("Unterminated () expansion"),c+=2,{kind:"arithmeticExpansion",...w(K),body:te,children:[te]}}let re=c,ie;if(U){for(;c<a.length&&a[c]!=="`";)c+=a[c]==="\\"&&a[c+1]?2:1;a[c]!=="`"&&m("Unterminated string"),c++}else if(s&&n){let te=Wl(a,void 0,o),ae=te.parseSubstitution(w(re));c=ae.end,ae.body||m("Unterminated () expansion"),ie=ae.body;for(let le of te.errors)i(le)}else v();return ie??={kind:"root",...w(re,c-1),children:[]},W==="<"||W===">"?{kind:"processSubstitution",...w(K),operator:W,body:ie,children:[ie]}:{kind:"commandSubstitution",...w(K),backticks:U,body:ie,children:[ie]}}function p(q,K){let W=q==="//"?c+1:c,U=Z(()=>a[c]==="}"||c>=W&&a[c]==="/");if(a[c]!=="/")return{operand:U};c++;let ee=l;l||=K;let re=Z("}");return l=ee,{operand:U,replacement:re}}function g(q,K){return Nt(q)?p(q,K&&!f):{operand:Z("}",On(q,K),!1,!0)}}function y(q=!1){let K=c,W=Tn(a,K);if(c=W.end,W.error!==void 0){f||m(W.error);let Ne=Z("}",!1,!1,!0);return a[c]!=="}"&&m("Unterminated {} expansion"),c++,Ne.children}let{nameStart:U,nameEnd:ee,operator:re,braced:ie,indirect:te}=W,ae=x(U,a.slice(U,ee),ee),le=W.end>ee?g(re,q):void 0;ie&&(a[c]!=="}"&&m("Unterminated {} expansion"),c++);let de=[ae];le&&(de.push(le.operand),le.replacement&&de.push(le.replacement));let pe={kind:"parameterExpansion",...w(K),name:ae,braced:ie,operator:re,...le,children:de};return te&&(pe.indirect=!0),pe}function S(q){if(a[q]!=="$")return;let K=_e(a,q+1);if(a[K]==="'")return K}function O(q){for(;;){q=_e(a,q);let K=S(q);if(K===void 0)return a.charAt(q);q=K+1;let W=a.charAt(q);if(W==="'")q++;else if(W==="\\"){let U=El(a,q+1,!0);return(U.replacementValue??U.value??"").charAt(0)}else return W}}function E(q,K,W){if(jn.test(a.slice(q,K).replaceAll(`\\
`,"")))return!0;let U=W.endsWith("\\");if(q===u&&(W="\\"+W),Al.test(W))return!0;if(W.endsWith("$")){let pe=O(K+1);return jn.exec("$"+pe)?.index===0&&Al.test(W+pe)}if(!W.endsWith("\\"))return!1;let ee=W.length-1;for(;W[ee-1]==="\\";)ee--;let re=(W.length-ee)%2!==0,ie=_e(a,K+1),te=ie,ae=!1;for(;a.startsWith("\\\\",te);){let pe=te+2;te=_e(a,pe),ae||=te!==pe}let le=S(te);le!==void 0&&re&&(u=le+1);let de=a[te]==="\\";return de&&te++,te===ie?!1:a[te]!=="$"?U&&!ae&&jn.test(a.charAt(te)):re!==de?!1:jn.exec("$"+O(te+1))?.index===0}function A(q){let K=c,W=[],U=l&&q,ee="",re=K;for(;c<a.length&&a[c]!=="'";){let ie=c;if(q&&a[c]==="\\"){let te=El(a,c+1,U);c=te.end,te.value===void 0&&i(new je("Out-of-range Unicode escape in ANSI-C quote",w(ie)));let ae=te.value??a.slice(ie,c);U&&(ee+=te.replacementValue??ae,re=te.replacementEnd??c),W.push({kind:"escape",...w(ie),value:ae})}else{for(;c<a.length&&a[c]!=="'"&&!(q&&a[c]==="\\");)c++;let te=a.slice(ie,c);U&&(ee+=a.slice(Math.max(re,ie),c)),W.push(x(ie,te))}}return a[c]==="'"&&l&&(q?E(K,c,ee):Kp.test(a.slice(K,c)))&&m("Ambiguous single quotes in double-quoted Bash replacement"),W}function I(q){let K=c,W=q!==K;c=q+1;let U=a[q]==="'"?"'":'"',ee=W?U==="'"?"$'":'$"':U,re=U==='"'?Z('"',!0).children:A(W);return a[c]!==U&&m("Unterminated string"),c++,{kind:"quoted",...w(K),quote:ee,children:re}}function R(q,K){let W=c++,U=a.charAt(c);U&&(!q||An(U,K))&&c++;let ee=U===`
`?"":c>W+1?U:"\\";return{kind:"escape",...w(W),value:ee}}function M(){return s&&a[c+1]==="\\"?_e(a,c+1):c+1}function $(q){let K=a[c];if(K==="$"||!q&&(K==="<"||K===">")){let W=M();if(a[W]==="(")return W}}function z(q,K){let W=a[c];if(W==='"'&&K)return c;if(q)return;if(W==="'"||W==='"')return c;if(W!=="$")return;let U=a[c+1];if(U==="'"||U==='"')return c+1;if(U==="\\"&&(s||l))return S(c)}function L(q,K,W=!1){let U=c,ee=a.charAt(c),re=a.charAt(c+1);if(ee==="\\")return R(q,W);let ie=z(q,K);if(ie!==void 0)return I(ie);let te=$(q);if(te!==void 0||ee==="`"){let ae=h(te);return n?ae:x(U,a.slice(U,c))}if(ee==="$"){if(re==="{"&&!n)return c+=2,Z("}"),a[c]!=="}"&&m("Unterminated {} expansion"),c++,x(U,a.slice(U,c));if(n&&(re==="{"||re&&(Pt(re)||En(re))))return y(q)}}function k(q,K,W,U){return n&&!W&&!U&&("*?[]{}".includes(q)||q==="~"&&c===K+1)}function T(q,K){return q?!K&&(typeof q=="string"?a.startsWith(q,c):q()):t&&":,=?".includes(a.charAt(c))}function Z(q,K=!1,W=!1,U=!1){let ee=c,re=[],ie=0;for(;c<a.length&&!T(q,ie);){let te=c,ae=L(K,U);if(Array.isArray(ae))re.push(...ae);else if(ae)re.push(ae);else{let le=a.charAt(c);if(!q&&Dl(le))break;c++,W&&le==="("&&ie++,W&&le===")"&&ie&&ie--;let de=k(le,ee,K,W),pe=re.at(-1);pe?.kind==="literal"&&!de&&pe.end===te?(pe.value+=le,pe.end=c):re.push(de?{kind:"pattern",...w(te),value:le}:x(te,le))}}return{kind:"word",...w(ee),children:re,...ii(re)}}if(!f)return Z();let Q=[];function J(q){(q.kind==="commandSubstitution"||q.kind==="parameterExpansion"&&q.children.some(K=>K.kind==="word"&&K.hasCommandSubstitution)||q.kind==="arithmeticExpansion"&&q.body.hasCommandSubstitution||q.kind==="quoted"&&ii(q.children).hasCommandSubstitution)&&Q.push(q)}for(;c<a.length;){d=c;let q=L(!0,!1,!0);q?Array.isArray(q)?q.forEach(J):J(q):c++}return{kind:"word",...w(e.start),children:Q,...ii(Q)}}function ai(e,t,n=!1){let r=t(e,n&&e.kind==="heredoc");if(n&&e.kind==="heredoc"){let i=e.terminator&&e.value?t({start:e.start,end:e.end-e.terminator.length,line:e.line}).end:e.terminator?r.start:r.end;e.value=r.source.slice(r.start,i),e.terminator=r.source.slice(i,r.end)}if(Object.assign(e,r),e.children)for(let i of e.children)ai(i,t,n)}function Yp(e,t){let{source:n}=e,r={index:0,offset:e.start,line:e.line},i=[r],o=[],a=e.start,s=0,f=e.line;for(let u of t)o.push(n.slice(a,u.start)),s+=u.start-a,f+=n.slice(u.start,u.end).split(`
`).length-1,i.push({index:s,offset:u.end-s,line:f}),a=u.end;o.push(n.slice(a,e.end-e.terminator.length));function c(u){return i[Fl(i,u,d=>d.index)]??r}let l=(u,d=!1)=>{let b=c(u.start-Number(d)),w=b.offset+u.start;return{start:w,end:u.end>u.start?c(u.end-1).offset+u.end:w,line:b.line+u.line,source:n}};return{input:o.join(""),original:l}}function Bl(e,t){return{delimiter:e.value??Se(e),stripTabs:t,quoted:e.children.some(n=>n.kind==="quoted"||n.kind==="escape"&&n.value!=="")}}function Mn(e,t,n="word",r=!1,i,o){let a=i!==void 0,{current:s,eof:f,tk:c,lineToken:l,matchString:u,matchUntil:d,error:b,skip:w,backtrack:m}=Bp({source:e,context:t}),x=[],v=new WeakMap,h=!1,p=!1;function g(M){let $=v.get(M);return $?.kind==="wordWithDiagnostics"?$.word:$}function y(){let M=c("word",0),$,z;try{$=ql(M,p,!r,n,k=>{(z??=[]).push(k)},o)}catch(k){throw k instanceof je?b(k.message,k.position.end-M.start):k}r=!1;let L=c("word",$.end-$.start);return m({...L,line:L.line+Se(L).split(`
`).length-1}),v.set(L,z?{kind:"wordWithDiagnostics",word:$,diagnostics:z}:$),h||=z!==void 0,L}function S(){return s()!=="<"&&s()!==">"?!1:s(1)==="("?!0:a&&s(1)==="\\"&&e[_e(e,c("word",0).start+1)]==="("}function O(){for(;;){let M=s();if(ci(M))w();else if(M==="\\"&&a&&s(1)===`
`)l("continuation",2);else return}}function E(M){let{start:$}=c(M,0),z=$+1;for(let L=1;L<M.length;L++)if(z=_e(e,z),e[z++]!==M[L])return 0;return z-$}function A(M,$){let z=c(M,$);return r=M==="<<"||M==="<<-",m({...z,line:z.line+($-M.length)/2}),z}function I(){let M=i&&(s(1)==="\\"||s(2)==="\\");if(i&&s()===";"){if(u(i))return r=!1,c(i,2);let $=M?E(i):0;if($)return A(i,$)}for(let $ of _p){let z=u($);if(z)return r=$==="<<"||$==="<<-",c($,z);if(M&&s()===$[0]){let L=E($);if(L)return A($,L)}}}function R(){if(O(),f())return c("eof",0);if(s()===`
`)return c("newline",1);if(s()==="#")return c("comment",d(M=>M===`
`));if(p){let M=u("...");if(M)return c("...",M);if(s()===":")return c(":",1);if(s()===",")return c(",",1);if(s()==="=")return c("=",1);if(s()==="?")return c("?",1)}return S()||s()==="{"&&!Dl(s(1))?y():I()??y()}return{next:R,backtrack:m,queueHereDocument(M){x.push(M)},consumeHereDocuments(M,$,z,L){let k=M,T=$+1,Z=[],Q=[];for(let J of x.splice(0)){let q=k,K=T,W=[],U="";for(;k<z;){let re=k,ie=W.length;if(J.stripTabs){for(;e[k]==="	";)k++;L&&!J.quoted&&k!==re&&W.push({start:re,end:k})}let te="";for(;;){let ae=e.indexOf(`
`,k),le=ae<0?e.length:ae,de=e.slice(k,le),pe=le;if(n!=="highlight"&&!J.quoted&&ae>=0)for(;pe>k&&e[pe-1]==="\\";)pe--;if(k=ae<0?le:ae+1,ae>=0&&T++,(le-pe)%2)te+=de.slice(0,-1),L&&W.push({start:ae-1,end:k});else{te+=de;break}}if(te.replace(/\r$/,"")===J.delimiter){U=e.slice(re,k),W.length=ie;break}}U||Z.push(J.delimiter);let ee={kind:"heredoc",value:e.slice(q,k-U.length),terminator:U,start:q,end:k,line:K,source:e};L?.(ee,J,W),Q.push(ee)}return m({start:k,end:k,line:T,source:e}),{missing:Z,bodies:Q}},word:g,diagnostics(M){let $=h?v.get(M):void 0;return $?.kind==="wordWithDiagnostics"?$.diagnostics:void 0},setSignature(M){p=M}}}function di(e,t,n){if(e.kind==="word"&&t.pending!==void 0){let r=Bl(n(e),t.pending);return t.pending=void 0,r}e.kind==="<<"||e.kind==="<<-"?t.pending=e.kind==="<<-":e.kind!=="comment"&&(t.pending=void 0)}function In(e,t){let n=[],r={pending:void 0},i=Mn(e,void 0,"highlight",t);for(let o of li(()=>i,e)){if(o.kind==="tokenizer-error")continue;let a=di(o,r,i.word);a&&n.push({delimiter:a.delimiter,stripTabs:a.stripTabs})}return n}function _l(e,t){let n=Mn(e,t,"highlight"),r={pending:void 0},i=!1,o=[],a=0;function s(){let f=o[a];if(f)return a++,f;let c=n.next(),l=di(c,r,n.word);return l&&(n.queueHereDocument(l),i=!0),i&&c.kind==="newline"&&(o=n.consumeHereDocuments(c.end,c.line,e.length).bodies,a=0,i=!1),c}return{next:s,backtrack:n.backtrack}}function oi(e){return e===">"||e===">>"||e==="<"||e==="<>"||e===">|"||e==="<<"||e==="<<-"||e==="<<<"||e==="<&"||e===">&"}function Zp(e){return/^\((?:\\\n)*\(/.test(Se(e))}function si(e){switch(e?.kind){case"|":case"&&":case"||":return si(e.children[1]);case"case":case"if":case"for":case"while":return!e.redirects?.length;case"function":return!!e.body&&!e.redirects.length;case"command":return!e.redirects.length&&e.parts.length===1&&e.parts[0]?.kind==="group";default:return!1}}function Wl(e,t={},n){let r,i=t.dialect??"posix",o=Hp(()=>r);function a(j){r=Mn(e,void 0,"word",!1,n?";;":void 0,n),j&&r.backtrack(j),o.start(e)}let s=new Set,f=!1,{current:c,next:l,consume:u,error:d,errors:b,catchAndRecover:w,pushError:m,backtrack:x}=o;function v(){let j=c(),C=r.diagnostics(j);if(C)for(let P of C)m(P);let N=j.kind==="newline"?h(j.end,j.line):[];return l(),N}function h(j,C,N=e.length){let P=[],{missing:F}=r.consumeHereDocuments(j,C,N,(V,X,ne)=>{let se=X.redirect,oe={...V,quoted:X.quoted,children:[]};if(!X.quoted&&/[$`]/.test(oe.value)){let{input:ce,original:he}=Yp(V,ne);if(/\$\((?!\()|`/.test(ce))try{let xe=ql({kind:"word",start:0,end:ce.length,line:0,source:ce},!1,!0,"heredoc",Ee=>m(d(Ee.message,he(Ee.position))),n);oe.children=xe.children,p(oe.children,ce,he);for(let Ee of oe.children)ai(Ee,he,!0)}catch(xe){if(!(xe instanceof je))throw xe;m(d(xe.message,he(xe.position)))}}se.body=oe,se.children.push(oe),P.push(oe)});for(let V of F)m(d(`Unterminated here document "${V}"`,{start:N,end:N,line:N<e.length?C:e.split(`
`).length-1,source:e}));return P}function p(j,C=e,N){function P(F){if(F.kind==="commandSubstitution"||F.kind==="processSubstitution"){let X=function(ge){return{start:oe[ge.start]??ne+ge.start,end:oe[ge.end]??ne+ge.end,line:Ee+ge.line,source:C}};var V=X;if(n&&(F.kind==="processSubstitution"||!F.backticks))return;let ne=F.body.start,se=F.body.end,oe=[],ce=C.slice(ne,se);if(F.kind==="commandSubstitution"&&F.backticks){ce="";for(let ge=ne;ge<se;ge++)oe.push(ge),C[ge]==="\\"&&"$`\\".includes(C.charAt(ge+1))&&ge++,ce+=C.charAt(ge);oe.push(se)}let he=Wl(ce,t,n),xe=he.parse(),Ee=F.body.line;ai(xe,X),F.body=xe,F.children=[xe];for(let ge of he.errors){let Ue=X(ge.position);m(d(ge.message,N?.(Ue)??Ue))}}else if(F.kind==="quoted")F.children.forEach(P);else if(F.kind==="parameterExpansion")for(let X of F.children)X.kind==="word"&&X.children.forEach(P);else F.kind==="arithmeticExpansion"&&F.body.children.forEach(P)}j.forEach(P)}function g(){let j=c();if(j.kind!=="word")throw d("Expected shell word",j);v();let C=r.word(j);return p(C.children),C}function y(j){let C=Se(j);return n?ri(C):C}function S(j){let C=c();return C.kind==="word"&&y(C)===j}function O(j){let C=c();if(!S(j))throw d(`Expected "${j}"`,C);return v(),C}function E(j){let C=!1;for(;c().kind==="newline"||c().kind==="comment";){c().kind==="newline"&&(C=!0);let N=v();N.length&&j?.push(...N)}return C}function A(){if(c().kind!=="newline"&&c().kind!=="comment")return;let j=[];return E(j),j.length?j:void 0}function I(){let j=c(),C=j.kind,N=C==="("?")":"}";v();let P=ve(),F=w(()=>u(N),()=>{});return{...j,kind:"group",opener:C==="("?"(":"{",closer:N,children:[P],end:F?.end??P.end}}function R(j,C){let N=c();v();let P=g(),F={...N,kind:"redirect",operator:j,io:C,target:P,children:C?[C,P]:[P],start:C?.start??N.start,end:P.end};return(j==="<<"||j==="<<-")&&(f=!0,r.queueHereDocument({...Bl(P,N.kind==="<<-"),redirect:F})),F}function M(j){return ni.test(Se(j))}function $(){let j=c();if(j.kind!=="word")throw d("Expected type name",j);let C=Se(j);if(!ni.test(C))throw d("Expected type name",j);return v(),{...j,kind:"type",name:C}}function z(){let j=c();if(j.kind!=="word")return!1;let C=j.end;for(;ci(e.charAt(C));)C++;if(e.charAt(C)!=="(")return!1;let N=e.indexOf(")",C+1);if(N<0)return!1;let P=e.slice(C+1,N).trim();return P===""||i==="ide"&&P.includes(":")}function L(){return i==="ide"&&c().kind==="word"&&Se(c())==="type"&&/^[ \t]+\S+[ \t]*=/.test(e.slice(c().end))}function k(){let j,C,N;r.setSignature(!0);try{if(j=g(),C=g(),!M(C))throw d("Expected type alias name",C);u("="),N=$()}finally{r.setSignature(!1)}let P=Se(C);return s.has(P)?m(d(`Duplicate type alias "${P}"`,C)):s.add(P),{...j,kind:"typealias",name:C,target:N,children:[C,N],end:N.end}}function T(){let j=g(),C=Se(j);if(!(i==="ide"?Wp.test(C):ni.test(C)))throw d(i==="ide"?"Expected IDE command name":"Expected portable function name",j);return j}function Z(j,C){let N=c(),P=c().kind==="...";P&&v();let F=g();if(!M(F))throw d("Expected parameter name",F);let V=c().kind==="?";V&&v(),P&&V&&m(d("Rest parameter cannot be optional",F)),!V&&!P&&C&&m(d("Required parameter cannot follow optional parameter",F)),u(":");let X=$(),ne=Se(F);return j.has(ne)?m(d(`Duplicate parameter "${ne}"`,F)):j.add(ne),{parameter:{...F,kind:"parameter",start:N.start,name:F,type:X,optional:V,rest:P,children:[F,X],end:X.end},optionalSeen:C||V}}function Q(){let j=[],C;r.setSignature(!0);try{u("(");let N=new Set,P=!1;for(;c().kind!==")";){let V=Z(N,P);if(j.push(V.parameter),P=V.optionalSeen,c().kind!==",")break;V.parameter.rest&&m(d("Rest parameter must be last",V.parameter.name)),v()}let F=u(")");return c().kind===":"&&(v(),C=$()),{parameters:j,returnType:C,end:C?.end??F.end}}finally{r.setSignature(!1)}}function J(){let j=c();if(j.kind==="("||j.kind==="{")return I();if(j.kind==="word"&&n&&y(j)==="case")return te(j,n,!1)}function q(){let j=J();if(j)return j;if(c().kind==="newline"||c().kind==="comment"){let C=c();E();let N=J();if(N)return N;if(i==="ide"){x(C);return}}if(!(i==="ide"&&["eof",";","&",")","}"].includes(c().kind)))throw d("Expected function body",c())}function K(){let j=[];for(;;){let C=c();if(oi(C.kind)){j.push(R(C.kind));continue}if(C.kind!=="word"||!W(C))break;let N=g(),P=c();if(!oi(P.kind)||N.end!==P.start){x(C);break}j.push(R(P.kind,N))}return j}function W(j){return/^\d+$/.test(y(j))}function U(){let j=T(),{parameters:C,returnType:N,end:P}=Q(),F=q(),V=F?K():[];if(N&&n)throw n.legacySyntaxChanged=!0,d("Unsupported function return annotation in shell script containing a case statement",N);return{...j,kind:"function",name:j,parameters:C,returnType:N,body:F,redirects:V,children:[j,...C,...N?[N]:[],...F?[F]:[],...V],end:V.at(-1)?.end??F?.end??P}}function ee(j){v();let C=g();if(!M(C))throw d("Expected portable loop variable",C);let N=[],P=E(N),F=S("in"),V=F?[]:void 0;if(V)for(v();c().kind!=="eof"&&c().kind!==";"&&c().kind!=="newline"&&c().kind!=="comment";)V.push(g());let X=c().kind===";";X&&v();let ne=[],se=E(ne);if(!X&&!se&&(F||!P))throw d('Expected ";" or newline before "do"',c());O("do");let oe=ve(["done"]);oe.children.length||m(d("Expected loop body",c()));let ce=O("done"),he=K();return{...j,kind:"for",variable:C,words:V,...N.length&&{hereDocumentsBeforeIn:N},...ne.length&&{hereDocumentsBeforeDo:ne},body:oe,...he.length&&{redirects:he},children:[C,...V??[],oe,...he],end:he.at(-1)?.end??ce.end}}function re(j){v();let C=ve(["do"]);C.children.length||m(d("Expected loop condition",c())),O("do");let N=ve(["done"]);N.children.length||m(d("Expected loop body",c()));let P=O("done"),F=K();return{...j,kind:"while",condition:C,body:N,redirects:F,children:[C,N,...F],end:F.at(-1)?.end??P.end}}function ie(j,C=!1){v();let N=ve(["then"]);N.children.length||m(d("Expected conditional condition",c())),O("then");let P=ve(["elif","else","fi"]);P.children.length||m(d("Expected conditional body",c()));let F,V;S("elif")?(F=ie(c(),!0),V=F.end):(S("else")&&(v(),F=ve(["fi"]),F.children.length||m(d("Expected conditional body",c()))),V=O("fi").end);let X=C?[]:K();return{...j,kind:"if",condition:N,body:P,alternate:F,redirects:X,children:[N,P,...F?[F]:[],...X],end:X.at(-1)?.end??V}}function te(j,C,N=!0){C.status==="absent"&&(C.status="encountered"),v();let P=g(),F=[];E(F),O("in"),E(F);let V=[];for(;!S("esac");){c().kind==="("&&v();let se=[g()];for(;c().kind==="|";)v(),se.push(g());u(")");let oe=ve(["esac"],";;"),ce={patterns:se,body:oe};if(V.push(ce),c().kind!==";;")break;v(),ce.followingHereDocuments=A()}let X=O("esac").end,ne=N?K():[];return C.status="parsed",{...j,kind:"case",selector:P,arms:V,redirects:ne,...F.length&&{headerHereDocuments:F},children:[P,...V.flatMap(({patterns:se,body:oe})=>[...se,oe]),...ne],end:ne.at(-1)?.end??X}}function ae(j){let C=c(),N=[],P=[],F=[];for(;!Ol.has(c().kind);){let X=c().kind;if(oi(X)){let se=N.at(-1),oe=se?.kind==="word"&&se.end===c().start&&W(se)?se:void 0,ce=w(()=>R(X,oe),()=>{});if(!ce)break;oe&&(N.pop(),F.pop()),P.push(ce),F.push(ce);continue}let ne=X==="("||X==="{"?I():g();if(N.push(ne),F.push(ne),n&&ne.kind==="group"&&F.length===1&&j.some(S)){n.legacySyntaxChanged=!0;break}}let V=F.at(-1);if(!V)throw d("Expected command",C);return{...C,kind:"command",end:V.end,parts:N,redirects:P,children:F}}function le(j){let C=()=>{let P=c();if(i==="posix"&&P.kind==="word"){let F=y(P);switch(F){case"if":return ie(P);case"while":return re(P);case"for":return ee(P);case"case":if(n)return te(P,n);break;case"esac":if(n)throw d(`Unexpected "${F}"`,P);break;case"then":case"elif":case"else":case"fi":case"do":case"done":throw d(`Unexpected "${F}"`,P)}}return L()?k():z()?U():ae(j)},N=C();for(;;){let P=c();if(P.kind!=="|"&&P.kind!=="|&")break;v();let F=A(),V=w(()=>C(),()=>{});if(!V)break;N={...P,kind:"|",start:N.start,end:V.end,children:[N,V],...P.kind==="|&"&&{stderr:!0},...F&&{hereDocuments:F}}}return N}function de(j){let C=le(j);for(;c().kind==="&&"||c().kind==="||";){let N=c(),P=N.kind==="&&"?"&&":"||";v();let F=A(),V=w(()=>le(j),()=>{});if(!V)break;C={...N,kind:P,start:C.start,end:V.end,children:[C,V],...F&&{hereDocuments:F}}}return C}function pe(j,C){let N=c();i!=="posix"||Ol.has(N.kind)||(j.some(S)?n&&!si(C)&&(n.legacySyntaxChanged=!0,m(d(`Expected command separator before "${Se(N)}"`,N))):m(d("Expected command separator",N)))}function Ne(j){let C=c().kind;return C==="eof"||C===")"||C==="}"||C===j}function nt(j,C){if(!n||n.combinedRedirect)return;let N=_e(e,j.end);e[N]===">"&&(n.combinedRedirect=C??j)}function ve(j=[],C){let N=c(),P=[],F=[],V=[],X;for(;!Ne(C)&&!j.some(S);){if(c().kind==="comment"){v();continue}if(c().kind==="newline"){let ce=v();ce.length&&(V.at(-1)??(X??=[])).push(...ce);continue}let se=w(()=>de(j),()=>{for(;!Ne(C)&&c().kind!==";"&&c().kind!=="&"&&c().kind!=="newline";)v()});se&&(P.push(se),V.push([]),pe(j,se)),c().kind==="comment"&&v();let oe=c().kind;if(oe===";"||oe==="&"||oe==="newline"){oe==="&"&&nt(c(),se),F.push(oe);let ce=v();se&&ce.length&&(V[V.length-1]=ce)}}let ne=P.at(-1)??N;return{...N,kind:"list",children:P,separators:F,hereDocuments:V,...X&&{leadingHereDocuments:X},start:P[0]?.start??N.start,end:ne.end}}function G(j=!1){a();let C=ve();for(;c().kind!=="eof";){let V=c();m(d(`Unexpected "${V.kind}"`,V)),v();let X=ve();X.children.length&&(C.children.length&&C.separators.push("newline"),C.children.push(...X.children),C.separators.push(...X.separators),C.hereDocuments?.push(...X.hereDocuments??[]),C.end=X.end)}let N=c(),P=D(C,N,0,0),F=n?.combinedRedirect;return j&&n?.status==="parsed"&&(H(P),F&&m(d("Unsupported Bash combined-output redirect in script containing a case statement",F.source===e?F:P))),P}function D(j,C,N,P){h(C.start,C.line,C.start);let F={kind:"root",children:j.children.length?[j]:[],source:e,start:N,line:P,end:C.start};return f&&Ul(F),F}function H(j){if(j.kind==="command"){_(j),B(j);let C=j.parts.find(N=>N.kind==="group");C&&(j.parts.length>1||j.children[0]!==C)&&m(d("Expected command separator around compound group in script containing a case statement",C))}else if(j.kind==="group"){let C=j.children[0];C.kind==="list"&&(C.children.length?j.opener==="{"&&C.children.length>C.separators.length&&!si(C.children.at(-1))?m(d('Expected command separator before "}" in script containing a case statement',j)):j.opener==="("&&Zp(j)&&m(d("Unsupported Bash arithmetic command in script containing a case statement",j)):m(d("Expected compound group body in script containing a case statement",j)))}for(let C of qp(j)??[])H(C)}function B(j){for(let[C,N]of j.children.entries()){if(N.kind!=="redirect")continue;let P=j.children[C-1];P?.kind==="word"&&P.end===N.start&&/^\{[A-Za-z_]\w*(?:\[[^\]]+\])?\}$/.test(ri(Se(P)))&&m(d("Unsupported Bash variable-descriptor redirect in script containing a case statement",P))}}function _(j){for(let C of j.parts){if(C.kind!=="word")return;let N=Se(C);if(/^[A-Za-z_]\w*=/.test(N))continue;let P=ri(N);/^[A-Za-z_]\w*(?:\[[^\]]+\])?\+?=/.test(P)?m(d("Unsupported shell assignment prefix in script containing a case statement",C)):P==="[["?m(d("Unsupported Bash conditional command in script containing a case statement",C)):(P==="!"||P==="time"||P==="coproc")&&m(d("Unsupported shell pipeline prefix in script containing a case statement",C));return}}function Y(j){a(j);let C=ve(),N=c();if(N.kind!==")")return{end:N.end};for(let P of b)P.position.start===N.start&&(P.position={...P.position,end:N.start});return{body:D(C,N,j.start,j.line),end:N.end}}return{parse:G,parseSubstitution:Y,errors:b}}function Ul(e){if(!e.children||e.kind==="word")return e.end;for(let t of e.children)e.end=Math.max(e.end,Ul(t));return e.end}var Rp,Lp,Pp,Np,Dp,vl,je,v0,Nl,kl,wl,Sl,$l,ze,Dt,_p,ci,Dl,ni,Wp,ri,ui,jn,Hl,Al,Kp,Ol,k0,w0,Vl=fe(()=>{"use strict";ti();Rp={highlight:"text",foldStart:0,foldEnd:0};Lp=[0,0],Pp=[1,0],Np=[0,1],Dp=[1,1];vl=Symbol("TrieMatch"),je=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};v0=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`,Nl=["for","in","do","done","if","then","elif","else","fi"];(function(e){e[e.Word=0]="Word",e[e.Redirect=1]="Redirect",e[e.Command=2]="Command",e[e.Type=3]="Type",e[e.Parameter=4]="Parameter",e[e.TypeAlias=5]="TypeAlias",e[e.Function=6]="Function",e[e.Group=7]="Group",e[e.Pipe=8]="Pipe",e[e.And=9]="And",e[e.Or=10]="Or",e[e.List=11]="List",e[e.For=12]="For",e[e.If=13]="If",e[e.Literal=14]="Literal",e[e.Escape=15]="Escape",e[e.Pattern=16]="Pattern",e[e.Quoted=17]="Quoted",e[e.ParameterExpansion=18]="ParameterExpansion",e[e.CommandSubstitution=19]="CommandSubstitution",e[e.ArithmeticExpansion=20]="ArithmeticExpansion",e[e.ProcessSubstitution=21]="ProcessSubstitution",e[e.While=22]="While",e[e.Case=23]="Case"})(kl||(kl={}));(function(e){e[e.ParameterExpansion=1]="ParameterExpansion",e[e.CommandSubstitution=2]="CommandSubstitution",e[e.Backticks=4]="Backticks",e[e.Other=8]="Other"})(wl||(wl={}));(function(e){e[e.Optional=1]="Optional",e[e.Rest=2]="Rest"})(Sl||(Sl={}));(function(e){e[e.Parenthesis=0]="Parenthesis",e[e.Brace=1]="Brace"})($l||($l={}));(function(e){e[e.Write=0]="Write",e[e.Append=1]="Append",e[e.Read=2]="Read",e[e.ReadWrite=3]="ReadWrite",e[e.Clobber=4]="Clobber",e[e.HereDocument=5]="HereDocument",e[e.HereDocumentStrip=6]="HereDocumentStrip",e[e.DuplicateInput=7]="DuplicateInput",e[e.DuplicateOutput=8]="DuplicateOutput",e[e.HereString=9]="HereString"})(ze||(ze={}));(function(e){e[e.Semicolon=0]="Semicolon",e[e.Background=1]="Background",e[e.Newline=2]="Newline"})(Dt||(Dt={}));_p=["<<-","&&","||",">>","<<<","<<","<>",">|","<&",">&","|&","|",";","&",">","<","(",")","{","}"],ci=e=>e===" "||e==="	"||e==="\r",Dl=e=>e===""||e===`
`||ci(e)||"|&;()<>".includes(e),ni=/^[A-Za-z_]\w*$/,Wp=/^[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*!?$/,ri=e=>e.replace(/\\\n/g,"");ui=e=>new RegExp(/["`]/.source+"|"+e.source+/[\w{([@*#?$!-]/.source),jn=ui(/\$/),Hl=/(?:^|[^\\])(?:\\\\)*\$/,Al=ui(Hl),Kp=ui(new RegExp(Hl.source+/(?:\\\n)*/.source));Ol=new Set(["eof","comment","newline",";",";;","&","|","|&","&&","||",")","}"]);k0={">":ze.Write,">>":ze.Append,"<":ze.Read,"<>":ze.ReadWrite,">|":ze.Clobber,"<<":ze.HereDocument,"<<-":ze.HereDocumentStrip,"<<<":ze.HereString,"<&":ze.DuplicateInput,">&":ze.DuplicateOutput},w0={";":Dt.Semicolon,"&":Dt.Background,newline:Dt.Newline}});var Xl={};Ce(Xl,{highlight:()=>mh});function Gl(e,t){let n=e.probe;if(n!==void 0){if(` 	\r
`.includes(t)){(n==="name"||n==="optional")&&(e.probe="space");return}if((n==="start"||n==="rest")&&/[A-Za-z_]/.test(t))e.probe="name";else{if(n==="name"&&/\w/.test(t))return;n==="name"&&t==="?"?e.probe="optional":n==="start"&&t==="."?e.probe="dot":n==="dot"&&t==="."?e.probe="dots":n==="dots"&&t==="."?e.probe="rest":e.probe=void 0}}}function rh(e,t){let n=e.documents[0];return n?t===`
`?(e.line.replace(/\r$/,"")===n.delimiter&&e.documents.shift(),e.line="",e.documents.length===0):(!(n.stripTabs&&!e.line&&t==="	")&&e.line.length<=n.delimiter.length+1&&(e.line+=t),!1):!1}function pi(e,t){return t?.literalParameters||(t??e).hereWord==="word"}function Ft(e,t,n=!1){let r={kind:t,escape:!1,ansi:n,last:""};if(t==='"'){let i=e.frames.at(-1);i?.continuedAnsi&&(r.continuedAnsi=!0),pi(e,i)&&(r.literalParameters=!0)}return e.frames.push(r),r}function Rn(e,t){let n={kind:"}",escape:!1,ansi:!1,last:"",parameterPrefix:"${",doubleQuoted:t},r=e.frames.at(-1);r?.continuedAnsi&&(n.continuedAnsi=!0),pi(e,r)&&(n.literalParameters=!0,n.parameterPrefix=void 0,n.doubleQuoted=!1),e.frames.push(n)}function zn(e,t){let n={kind:")",escape:!1,ansi:!1,last:"",commandWord:!1};if(t==="$")n.arithmeticProbe=!0;else if(t!=="<"&&t!==">"){let r=e.frames.length-1;n.hereOwner=e.frames[r]?.hereOwner??r}e.frames.push(n)}function ih(e,t,n,r){let i=n+r;if(!`
'"\`\\{}(`.includes(r))return t.parameterPrefix=i,t.last=r,!1;let o=Tn(i,0);if(o.error!==void 0)return e.header.length-i.length+o.end;if(t.parameterPrefix=void 0,t.last==="$"){let a=i.length-1,s=a;for(;s>o.end&&i[s-1]==="$";)s--;(a-s)%2===0&&(t.last="")}if(!t.continuedAnsi&&t.doubleQuoted&&Nt(o.operator)){let a=o.end+ +(o.operator==="//");t.continuedAnsi=i.indexOf("/",a)>=0}return t.doubleQuoted=On(o.operator,t.doubleQuoted===!0),!0}function oh(e,t,n,r){let{last:i}=t;n==='"'||n==="`"||n==="'"&&!r?Ft(e,n,i==="$"||i===`$
`):n==="{"&&i==="$"?Rn(e,r):n==="("&&i==="$"||n==="("&&!r&&(i==="<"||i===">")?zn(e,i):n==="/"&&t.continuedAnsi===!1&&(t.continuedAnsi=!0)}function Kl(e,t){return t.hereOwner===void 0?t:e.frames[t.hereOwner]??t}function Yl({hereWord:e}){return e==="pending"||e==="<<"?"pending":void 0}function ah(e,t){let n=Kl(e,t);n.processHere!==void 0&&(e.documents=In(e.header.slice(n.processHere))),n.processHere=void 0,t.hereWord=Yl(t),t.commandWord=t.comment=!1,t.last=`
`}function sh(e,t,n){if(t.arithmeticProbe&&(t.arithmeticProbe=!1,n==="(")){t.arithmetic="expansion",t.commandWord=void 0;let r=e.frames.at(-2);return r?.continuedAnsi&&(t.continuedAnsi=!0),t.literalParameters=pi(e,r),!0}if(n===`
`&&!t.escape)return ah(e,t),!0;if(t.comment||n==="#"&&!t.commandWord)return t.comment=!0,!0;if(!t.escape&&(n==="<"||t.hereWord!==void 0)){if(Ql(t,n,t.commandWord))return!0;t.hereWord==="<<"&&(Kl(e,t).processHere??=e.header.length-2)}return t.commandWord=t.escape===!0||(n==="}"?t.commandWord:!" 	\r();&|<>".includes(n))||n==="("&&fi(t.last),!1}function lh(e,t,n){if(n==='"'||n==="'"||n==="`")Ft(e,n,t.last==="$"||t.last===`$
`);else if(n==="{"&&t.last==="$")Rn(e,!1);else if(n==="("&&(t.commandWord!==void 0||fi(t.last)))zn(e,t.last);else if(n==="("){let r=Ft(e,")");r.arithmetic="group",r.continuedAnsi=t.continuedAnsi,r.literalParameters=t.literalParameters}}function ch(e,t,n){if(t.escape==="controlBackslash")return t.escape=!1,n==="\\";if(t.escape==="control")return t.escape=n==="\\"&&e.frames.at(-2)?.continuedAnsi?"controlBackslash":!1,!0;if(n==="c"&&t.kind==="'"&&t.ansi){let r=e.frames.at(-2);if(r?.doubleQuoted===!1||r?.commandWord!==void 0||r?.arithmetic)return t.escape="control",!0}}function uh(e,t,n){if(!t.escape)return!1;let r=ch(e,t,n);return r!==void 0?r:(t.escape=!1,n===`
`&&t.continuedAnsi&&(t.doubleQuoted===!1||t.arithmetic)&&(t.last==="$"||t.last===`$
`)?(t.last=`$
`,!0):(t.last="",!t.doubleQuoted||An(n)))}function dh(e){return e.last!=="$"||e.literalParameters||e.hereWord==="word"?!1:(e.last="",!0)}function fh(e,t){return t===e.kind&&(e.arithmetic!=="expansion"||e.last===")")}function ph(e,t,n){if(t.parameterPrefix!==void 0){let r=ih(e,t,t.parameterPrefix,n);if(typeof r=="number")return r;if(!r)return}if(!(t.commandWord!==void 0&&sh(e,t,n))&&!(uh(e,t,n)||n==="$"&&dh(t))){if(n==="\\"&&(t.kind!=="'"||t.ansi)){t.escape=!0;return}else if(fh(t,n)){e.frames.pop();return}else t.doubleQuoted!==void 0?oh(e,t,n,t.doubleQuoted):t.kind===")"?lh(e,t,n):t.kind==='"'&&(n==="`"?Ft(e,n):t.last==="$"&&n==="("?zn(e,t.last):t.last==="$"&&n==="{"&&Rn(e,!0));t.last=n}}function Zl(e,t){if(e.documents.length){let r=e.frames.length!==0;return r&&(e.header+=t),rh(e,t)&&!r&&e.hereWord!=="pending"}e.header+=t;let n=e.frames.at(-1);if(n){let r=ph(e,n,t);if(r===void 0)return!1;let i=e.header.slice(r);e.header=e.header.slice(0,r),e.frames.length=0,e.word=!1,e.hereWord==="word"&&(e.hereWord="pending");for(let o=0;o<i.length;o++)if(Zl(e,i.charAt(o)))return!0;return!1}return e.escape?(e.escape=!1,e.last="",!1):e.comment&&t!==`
`?!1:t===`
`?(e.comment=!1,e.word=!1,e.last="",e.hereWord=Yl(e),Gl(e,t),e.probe!==void 0?!1:(e.documents=In(e.header,e.headerDelimiter),e.header="",e.headerDelimiter=e.hereWord==="pending",e.documents.length===0&&!e.headerDelimiter)):(hh(e,t),!1)}function hh(e,t){if(Gl(e,t),t==="#"&&!e.word){e.comment=!0;return}if(!((t==="<"||e.hereWord!==void 0)&&Ql(e,t,e.word))){if(t==="\\")e.escape=!0,e.word=!0;else if(t==='"'||t==="'"||t==="`")Ft(e,t,e.last==="$"),e.word=!0;else if(t==="("&&fi(e.last))zn(e,e.last),e.word=!0;else if(t==="$"&&e.last==="$"&&e.hereWord!=="word"){e.last="";return}else t==="{"&&e.last==="$"?Rn(e,!1):t==="("?(e.probe="start",e.word=!1):e.word=!" 	\r();&|<>".includes(t)&&(e.word||t!=="}");e.last=t}}function gh(e){return e.hereWord==="process"||e.last==="$"}function Ql(e,t,n){let r=e.hereWord;if(t==="("&&gh(e))e.hereWord="word";else if("<>".includes(t)&&(r==="pending"||r==="word"))e.hereWord="process";else if(t==="<")r==="<"||r==="process"&&e.last==="<"?e.hereWord="<<":e.hereWord=r==="<<"?void 0:"<";else if(t===">"&&r==="<<")e.hereWord="process";else if((n?">();&|":">();&|}").includes(t))e.hereWord=void 0;else{if(r==="<<"&&t==="-")return e.hereWord="pending",e.last=t,!0;r==="pending"||r==="<<"?e.hereWord=" 	\r".includes(t)?"pending":"word":(r!=="word"||" 	\r".includes(t))&&(e.hereWord=void 0)}}function*bh(e,t,n){let r=e.text,i=[],o;for(let a of xh(e,t)){let s=a.kind;if(s==="heredoc"){let f=i.shift(),c=f===void 0?void 0:n?.(f.toLowerCase());c?yield*yh(e,a,c):yield a;continue}if(n&&s==="word"&&o!==void 0){let f=In(r.slice(o,a.end-e.start))[0];f&&i.push(f.delimiter)}s!=="comment"&&(o=s==="<<"||s==="<<-"?a.start-e.start:void 0),yield a}}function*xh(e,t){let{commandStart:n,redirectTarget:r,commandName:i}=t,{parentheses:o}=t,a=e.text;for(let s of Rl(e,li(f=>_l(f,t.scanner),e.text),Jp,void 0,Pl,0)){s.kind==="tokenizer-error"&&(s.error.position.line=e.line+a.slice(0,s.error.position.start-e.start).split(`
`).length-1);let f=s.kind;if(f==="("){let c=!(i&&/^(?:$|\)|(?:\.\.\.[ \t\r\n]*)?[A-Za-z_]\w*\??[ \t\r\n]*:)/.test(a.slice(s.end-e.start).trimStart()))&&o.at(-1)!==!1;o.push(c),s.foldStart=Number(c),n=c,r=i=!1}else if(f===")"){let c=o.pop();s.foldEnd=+(c===!0),n=c===!1,i=!1}else if(o.at(-1)===!1){yield s;continue}else if(eh.has(f)||f==="{")n=!0,r=i=!1;else if(th.has(f))r=!0;else if(f==="word"){let c=a.slice(s.start-e.start,s.end-e.start);i=!1,r?r=!1:n&&!(/^\d+$/.test(c)&&/[<>]/.test(a.charAt(s.end-e.start)))&&(c==="if"||c==="for"?s.foldStart=1:(c==="fi"||c==="done")&&(s.foldEnd=1),n=nh.has(c)||/^[A-Za-z_]\w*=/.test(c),i=!n)}else f==="}"&&(n=i=!1);yield s}Object.assign(t,{commandStart:n,redirectTarget:r,commandName:i})}function*yh(e,t,n){let r=t.value,i={id:{},version:e.source.version,length:r.length,read:(s,f)=>r.slice(s,f),text:()=>r},o,a=0;for(let s of n.resume({source:i})){let f=Il(e,s,t.start,t.line);f.foldEnd=Math.min(f.foldEnd,a+f.foldStart),a+=f.foldStart-f.foldEnd,o?yield o:f.foldStart+=t.foldStart,o=f}t.terminator?(o&&(yield o),yield{...t,start:t.start+r.length,line:t.line+r.split(`
`).length-1,foldStart:o?0:t.foldStart,foldEnd:a+t.foldEnd}):o?(o.foldEnd+=a+t.foldEnd,yield o):yield t}var Qp,Xp,Jp,eh,th,nh,fi,mh,Jl=fe(()=>{"use strict";Vl();ti();Qp=new Set(Nl),Xp=new Set(["(",")","{","}",";",",","..."]),Jp=e=>{if(Xp.has(e.kind))return"punctuation";switch(e.kind){case"comment":return"comment";case"heredoc":return"string";case"newline":return"text";case"word":{let t=Se(e);return Qp.has(t)?"keyword":t.startsWith('"')||t.startsWith("'")?"string":/^\d+(\.\d+)?$/.test(t)?"number":"identifier"}default:return"operator"}},eh=new Set(["newline",";","&","|","|&","&&","||"]),th=new Set([">",">>","<","<>",">|","<<","<<-","<<<","<&",">&"]),nh=new Set(["if","then","elif","else","do"]),fi=e=>e==="$"||e==="<"||e===">";mh=e=>Ml(()=>({scanner:{line:0,endLine:0},buffer:{start:0,line:0,fragment:void 0},frames:[],escape:!1,word:!1,comment:!1,last:"",probe:void 0,header:"",headerDelimiter:!1,line:"",documents:[],commandStart:!0,redirectTarget:!1,commandName:!1,parentheses:[]}),function*(t,n){let r={...n,scanner:{...n.scanner},frames:n.frames.map(o=>({...o})),documents:[...n.documents],parentheses:[...n.parentheses]},i=zl(t,r.buffer,o=>Zl(r,o));for(;;){let o=i.next();if(o.done)return r.buffer=o.value,{state:r,committed:r.buffer.start};yield*bh(o.value,r,e?.resolveLanguage)}},(t,n)=>({...t,buffer:Ll(t.buffer,n)}))});function ec(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof ic)}function Nn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return Nn([...r],[...i],n)}if(!ec(e)||!ec(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!Nn(e[r],t[r],n)))return!1;return!0}function vh(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function nc(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=vh(e);return a&&Object.assign(o,{error:new ic(a.message,nc(a.position,t,n,r))}),o}function tc(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function kh(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function wh(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function rc(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function Sh(e,t,n,r){let i=r??((l,u)=>Nn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(tc(x,p,g),u&&(h?.id!==w||h.version!==m&&!kh(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),wh(I.committed,u?.committed??0,g,A.final);let R=A.line+rc(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>nc(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),Nn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");tc(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*$h(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=rc(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Eh(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Oh(e,t){let n=Object.assign(e,Ah);return n.highlight=t,n}function Lh(e,t){return e.mode==="comment"?t===`
`&&(e.mode="code"):e.mode==="open"&&t===e.quote?++e.count===3&&(e.mode="triple",e.count=0):(e.mode==="open"&&(e.mode=e.count===2?"code":"single"),e.mode==="code"?t==="#"?e.mode="comment":(t==='"'||t==="'")&&(e.mode="open",e.quote=t,e.count=1):e.escape?t!=="\r"&&(e.escape=!1):t==="\\"?(e.escape=!0,e.count=0):e.mode==="single"?(t===e.quote||t===`
`||t==="\r")&&(e.mode="code"):t===e.quote?++e.count===3&&(e.mode="code",e.count=0):e.count=0),t===`
`&&e.mode==="code"}function Pn(e,t,n){return e.lastIndex=n,e.exec(t)}function Ph(e,t,n,r){for(;t<e.length;){if(e.startsWith(r,t))return{index:t+r.length,line:n,closed:!0};let i=e.charAt(t);if(r.length===1&&(i===`
`||i==="\r"))break;i===`
`&&n++,t++,i==="\\"&&t<e.length&&(e.charAt(t)==="\r"&&e.charAt(t+1)===`
`&&t++,e.charAt(t)===`
`&&n++,t++)}return{index:t,line:n,closed:!1}}function Nh(e,t){let n=Pn(Ih,e,t);if(n)return["number",n[0].length];let r=Pn(Ch,e,t)?.[0];if(r)return[jh.has(r)?"literal":Th.has(r)?"keyword":"identifier",r.length];let i=Pn(zh,e,t);if(i)return["operator",i[0].length];if(e.startsWith("...",t))return["punctuation",3];let o=e.charAt(t);return"()[]{}:;,.".includes(o)?["punctuation",1]:[o==="\\"&&/^\r?\n/.test(e.slice(t+1))?"text":"error",1]}function*Dh(e){let t=e.text,n=0,r=e.line;for(;n<t.length;){let i=t.charAt(n);if(/\s/.test(i)){i===`
`&&r++,n++;continue}let o=n,a=r,s,f=Pn(Rh,t,n);if(f){let l=Ph(t,n+f[0].length,r,f[1]??'"');n=l.index,r=l.line,s=l.closed?"string":"error"}else if(i==="#"){for(;n<t.length&&!`\r
`.includes(t.charAt(n));)n++;s="comment"}else{let l=Nh(t,n);s=l[0],n+=l[1]}let c=Oh(Object.assign(e.position(e.start+o,e.start+n,a),{kind:s}),s);s==="punctuation"?(c.foldStart=Number("[{".includes(i)),c.foldEnd=Number("]}".includes(i))):s==="string"&&r>a&&(c.foldStart=c.foldEnd=1),yield c}}var Ah,ic,O0,Th,jh,Ch,Ln,Mh,Ih,Rh,zh,oc,ac=fe(()=>{"use strict";Ah={highlight:"text",foldStart:0,foldEnd:0};ic=class{constructor(e,t){this.message=e,this.position=t}message;position;stack},O0=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`,Th=new Set("and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ")),jh=new Set(["True","False","None"]),Ch=/[_\p{XID_Start}][_\p{XID_Continue}]*/uy,Ln=String.raw`\d(?:_?\d)*`,Mh=`(?:${Ln}(?:\\.(?:${Ln})?)?|\\.${Ln})(?:[eE][+-]?${Ln})?[jJ]?`,Ih=new RegExp(`0[xX](?:_?[\\da-fA-F])+|0[bB](?:_?[01])+|0[oO](?:_?[0-7])+|${Mh}`,"y"),Rh=/(?:br|rb|fr|rf|tr|rt|[rubft])?("""|'''|"|')/iy,zh=/(?:\*\*|\/\/|<<|>>|[+\-*/%@&|^])=|\*\*|\/\/|<<|>>|:=|==|!=|<=|>=|->|[+\-*/%@&|^~<>=]/y;oc=e=>Sh(()=>({buffer:{start:0,line:0,fragment:void 0},mode:"code",quote:"",count:0,escape:!1}),function*(t,n){let r={...n},i=$h(t,r.buffer,o=>Lh(r,o),!0);for(;;){let o=i.next();if(o.done)return r.buffer=o.value,{state:r,committed:r.buffer.start};yield*Dh(o.value)}},(t,n)=>({...t,buffer:Eh(t.buffer,n)}))});var sc={};Ce(sc,{highlight:()=>oc});var lc=fe(()=>{"use strict";ac()});function cc(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof pc)}function Fn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return Fn([...r],[...i],n)}if(!cc(e)||!cc(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!Fn(e[r],t[r],n)))return!1;return!0}function Fh(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function dc(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=Fh(e);return a&&Object.assign(o,{error:new pc(a.message,dc(a.position,t,n,r))}),o}function uc(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function Hh(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function qh(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function fc(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function Bh(e,t,n,r){let i=r??((l,u)=>Fn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(uc(x,p,g),u&&(h?.id!==w||h.version!==m&&!Hh(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),qh(I.committed,u?.committed??0,g,A.final);let R=A.line+fc(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>dc(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),Fn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");uc(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*_h(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=fc(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Wh(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Vh(e,t){let n=Object.assign(e,Uh);return n.highlight=t,n}function eg(e,t){return e.mode==="slash"&&(e.mode=t==="/"?"comment":t==="*"?"block":"code",e.mode!=="code")?(e.previous="",!1):(e.mode==="comment"?t===`
`&&(e.mode="code"):e.mode==="block"?e.previous==="*"&&t==="/"?(e.mode="code",e.previous=""):e.previous=t:e.mode==="string"?e.quote==="`"?t==="`"&&(e.mode="code"):t===`
`||t==="\r"?(e.mode="code",e.escape=!1):e.escape?e.escape=!1:t==="\\"?e.escape=!0:t===e.quote&&(e.mode="code"):t==="/"?e.mode="slash":"\"'`".includes(t)&&(e.mode="string",e.quote=t),t===`
`&&e.mode==="code")}function hi(e,t,n){return e.lastIndex=n,e.exec(t)?.[0]}function tg(e,t,n){for(;t<e.length;){let r=e.charAt(t);if(n!=="`"&&(r===`
`||r==="\r"))break;if(t++,r===n)return{index:t,closed:!0};n!=="`"&&r==="\\"&&t<e.length&&!`\r
`.includes(e.charAt(t))&&t++}return{index:t,closed:!1}}function ng(e,t){let n=hi(Xh,e,t);if(n)return["number",n.length];let r=hi(Zh,e,t);if(r)return[Kh.has(r)?"literal":Gh.has(r)?"keyword":Yh.has(r)?"type":"identifier",r.length];let i=hi(Jh,e,t);if(i)return["operator",i.length];if(e.startsWith("...",t))return["punctuation",3];let o=e.charAt(t);return"()[]{}:;,.".includes(o)?["punctuation",1]:["error",String.fromCodePoint(e.codePointAt(t)??0).length]}function*rg(e){let t=e.text,n=0,r=e.line;for(;n<t.length;){let i=t.charAt(n);if(` 	\r
`.includes(i)||e.start+n===0&&i==="\uFEFF"){i===`
`&&r++,n++;continue}let o=n,a=r,s;if(t.startsWith("//",n)){for(;n<t.length&&t.charAt(n)!==`
`;)n++;s="comment"}else if(t.startsWith("/*",n)){let c=t.indexOf("*/",n+2);n=c<0?t.length:c+2,s=c<0?"error":"comment"}else if("\"'`".includes(i)){let c=tg(t,n+1,i);n=c.index,s=c.closed?"string":"error"}else{let c=ng(t,n);s=c[0],n+=c[1]}for(let c=o;c<n;c++)t.charAt(c)===`
`&&r++;let f=Vh(Object.assign(e.position(e.start+o,e.start+n,a),{kind:s}),s);s==="punctuation"?(f.foldStart=Number("[{".includes(i)),f.foldEnd=Number("]}".includes(i))):(s==="string"||s==="comment")&&r>a&&(f.foldStart=f.foldEnd=1),yield f}}var Uh,pc,M0,Gh,Kh,Yh,Zh,Ht,Dn,Qh,Xh,Jh,hc,gc=fe(()=>{"use strict";Uh={highlight:"text",foldStart:0,foldEnd:0};pc=class{constructor(e,t){this.message=e,this.position=t}message;position;stack},M0=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`,Gh=new Set("break default func interface select case defer go map struct chan else goto package switch const fallthrough if range type continue for import return var".split(" ")),Kh=new Set(["true","false","nil","iota"]),Yh=new Set("any bool byte comparable complex64 complex128 error float32 float64 int int8 int16 int32 int64 rune string uint uint8 uint16 uint32 uint64 uintptr".split(" ")),Zh=/[_\p{L}][_\p{L}\p{Nd}]*/uy,Ht=String.raw`\d(?:_?\d)*`,Dn=String.raw`[\da-fA-F](?:_?[\da-fA-F])*`,Qh=`[eE][+-]?${Ht}`,Xh=new RegExp(`(?:0[xX]_?(?:${Dn}(?:\\.(?:${Dn})?)?|\\.${Dn})[pP][+-]?${Ht}|0[xX]_?${Dn}|0[bB]_?[01](?:_?[01])*|0[oO]_?[0-7](?:_?[0-7])*|(?:${Ht}(?:\\.(?:${Ht})?)?|\\.${Ht})(?:${Qh})?)i?`,"y"),Jh=/<<=|>>=|&\^=|<<|>>|&\^|&&|\|\||<-|\+\+|--|:=|[+\-*/%&|^!=<>]=|[+\-*/%&|^!<>=~]/y;hc=e=>Bh(()=>({buffer:{start:0,line:0,fragment:void 0},mode:"code",quote:"",previous:"",escape:!1}),function*(t,n){let r={...n},i=_h(t,r.buffer,o=>eg(r,o),!0);for(;;){let o=i.next();if(o.done)return r.buffer=o.value,{state:r,committed:r.buffer.start};yield*rg(o.value)}},(t,n)=>({...t,buffer:Wh(t.buffer,n)}))});var mc={};Ce(mc,{highlight:()=>hc});var bc=fe(()=>{"use strict";gc()});function xc(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof wc)}function Bn(e,t,n=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(n.has(e))return n.get(e)===t;if(n.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let r=e,i=t;return Bn([...r],[...i],n)}if(!xc(e)||!xc(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e)if(Object.hasOwn(e,r)&&(!Object.hasOwn(t,r)||!Bn(e[r],t[r],n)))return!1;return!0}function ig(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function vc(e,t,n,r){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=n,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:r});let a=ig(e);return a&&Object.assign(o,{error:new wc(a.message,vc(a.position,t,n,r))}),o}function yc(e,t,n){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n)||n<t||n>e)throw new RangeError("Invalid highlight window")}function og(e,t,n,r){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=n&&e.start<=r:!1}function ag(e,t,n,r){if(!Number.isSafeInteger(e)||e<t||e>n||r&&e!==n)throw new Error("Invalid committed highlight boundary")}function kc(e){let t=0;for(let n=e.indexOf(`
`);n>=0;n=e.indexOf(`
`,n+1))t++;return t}function sg(e,t,n,r){let i=r??((l,u)=>Bn(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(yc(x,p,g),u&&(h?.id!==w||h.version!==m&&!og(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let S={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position($,z,L,k){if(E&&!k)return{start:$,end:z,line:L,source:y};let T=k??Object.create(O);return T.start=$,T.end=z,T.line=L,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:S),T}},I=yield*t(A,h?h.state:e());v(),ag(I.committed,u?.committed??0,g,A.final);let R=A.line+kc(y),M=Object.freeze({offset:g,line:R,committed:I.committed,done:A.final});return A.final||o.set(M,{state:I.state,id:w,version:m,source:d}),M}function s(l,u,d,b){if(!n)throw new Error("Checkpoint relocation is unavailable");return n(l,{offset:u,line:d,position:w=>vc(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(n&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),Bn))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");yc(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*lg(e,t,n,r=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!r)return f+=kc(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,n(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function cg(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function dg(e,t){let n=Object.assign(e,ug);return n.highlight=t,n}function We(e,t,n){return e.lastIndex=n,e.exec(t)}function Sg(e,t,n){if(n.kind==="comment"){Hn.lastIndex=t;for(let r=Hn.exec(e);r;r=Hn.exec(e))if(n.depth+=r[0]==="/*"?1:-1,!n.depth)return Hn.lastIndex}else if(n.delimiter!==void 0){let r=e.indexOf(n.delimiter,t);if(r>=0)return r+n.delimiter.length}else{qt.lastIndex=t;for(let r=qt.exec(e);r;r=qt.exec(e)){if(r[0]==='"')return qt.lastIndex;qt.lastIndex++}}return-1}function $g(e,t,n){if(n==="'"||n==="b"){let a=We(bg,e,t)?.[0];if(a)return["string",a.length];let s=We(hg,e,t)?.[0];if(s)return["label",s.length]}if(n>="0"&&n<="9"){let a=We(mg,e,t)?.[0];if(a)return["number",a.length]}let r=We(pg,e,t)?.[0];if(r)return[r==="true"||r==="false"?"literal":fg.has(r)?"keyword":"identifier",r.length];let i=We(vg,e,t)?.[0];if(i)return["operator",i.length];let o=We(kg,e,t)?.[0];return o?["punctuation",o.length]:["error",(e.codePointAt(t)??0)>65535?2:1]}function gi(e,t,n,r,i){return dg(Object.assign(e.position(t,n,r),{kind:i}),i)}function*Eg(e,t){let{text:n,start:r,line:i}=e,o=0;for(;o<n.length;){let a=t.open;if(a){let m=Sg(n,o,a);if(m<0)return;let x=gi(e,a.start,r+m,a.line,a.kind);a.line<i&&(x.foldStart=x.foldEnd=1),t.open=void 0,o=m,yield x;continue}let s=We(wg,n,o)?.[0];if(s){o+=s.length;continue}let f=n.charAt(o),c=r+o;if(n.startsWith("/*",o)){t.open={kind:"comment",start:c,line:i,depth:1},o+=2;continue}let l='"bcr'.includes(f)&&We(xg,n,o);if(l){let m=l[1];t.open={kind:"string",start:c,line:i,delimiter:m===void 0?void 0:'"'+m},o+=l[0].length;continue}let u=f==="/"&&We(yg,n,o)?.[0],[d,b]=u?["comment",u.length]:$g(n,o,f),w=gi(e,c,c+b,i,d);d==="punctuation"&&(w.foldStart=Number("[{".includes(f)),w.foldEnd=Number("]}".includes(f))),o+=b,yield w}}var ug,wc,L0,fg,mi,pg,hg,qn,gg,mg,bg,xg,qt,Hn,yg,vg,kg,wg,Sc,$c=fe(()=>{"use strict";ug={highlight:"text",foldStart:0,foldEnd:0};wc=class{constructor(e,t){this.message=e,this.position=t}message;position;stack},L0=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`,fg=new Set("as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait type unsafe use where while abstract become box do final gen macro override priv try typeof unsized virtual yield".split(" ")),mi="[_\\p{XID_Start}][_\\p{XID_Continue}]*",pg=new RegExp("(?:r#)?"+mi,"uy"),hg=new RegExp("'(?:r#)?"+mi,"uy"),qn="\\d[\\d_]*",gg="[eE][+-]?_*"+qn,mg=new RegExp(qn+"\\.(?![._\\p{XID_Start}\\d])|(?:0x[\\da-fA-F_]+|0o[0-7_]+|0b[01_]+|"+qn+"(?:\\."+qn+")?(?:"+gg+")?)(?:"+mi+")?","uy"),bg=/b?'(?:[^'\\\r\n\t]|\\(?:[nrt0\\"']|x[\da-fA-F]{2}|u\{(?:[\da-fA-F]_*){1,6}\}))'/uy,xg=/(?:(?:[bc]?r)(#{0,255})|[bc]?)"/y,qt=/[\\"]/g,Hn=/\/\*|\*\//g,yg=/\/\/[^\r\n]*/y,vg=/<<=|>>=|<<|>>|&&|\|\||->|=>|[+\-*/%&|^!=<>]=|[+\-*/%&|^!=<>]/y,kg=/\.\.=|\.\.\.|\.\.|::|[()[\]{}:;,.#@$?]/y,wg=/\s+/y;Sc=e=>sg(()=>({buffer:{start:0,line:0,fragment:void 0},open:void 0}),function*(t,n){let r={...n,open:n.open&&{...n.open}},i=lg(t,r.buffer,o=>o===`
`,!0);for(;;){let o=i.next();if(o.done){r.buffer=o.value;break}yield*Eg(o.value,r)}return t.final&&r.open&&(yield gi(t,r.open.start,r.buffer.start,r.open.line,"error"),r.open=void 0),{state:r,committed:r.open?.start??r.buffer.start}},(t,n)=>({buffer:cg(t.buffer,n),open:t.open&&{...t.open,start:t.open.start+n.offset,line:t.open.line+n.line}}))});var Ec={};Ce(Ec,{highlight:()=>Sc});var Ac=fe(()=>{"use strict";$c()});var Oe=Symbol("undefined");function vt(e){if(e===Oe)throw new Error("Value not initialized");return e}function Ti(e,t){let n=!1,r={error:i,unsubscribe:o,get closed(){return n},signal:new De,next(a){if(!n)try{e.next?.(a)}catch(s){i(s)}},complete(){if(!n)try{e.complete?.()}finally{o()}}};e.signal?.subscribe(o);function i(a){if(n)throw a;if(!e.error)throw o(),a;try{e.error(a)}finally{o()}}function o(){n||(n=!0,r.signal.next())}try{t?.(r)}catch(a){i(a)}return r}var ue=class{__subscribe;constructor(e){this.__subscribe=e}then(e,t){return Mi(this).then(e,t)}pipe(...e){return e.reduce((t,n)=>n(t),this)}subscribe(e){return Ti(!e||typeof e=="function"?{next:e}:e,this.__subscribe)}},$e=class extends ue{closed=!1;signal=new De;observers=new Set;constructor(){super(e=>{this.onSubscribe(e)})}next(e){if(!this.closed)for(let t of Array.from(this.observers))t.closed||t.next(e)}error(e){if(!this.closed){this.closed=!0;let t=!1,n;for(let r of Array.from(this.observers))try{r.error(e)}catch(i){t=!0,n=i}if(t)throw n}}complete(){this.closed||(this.closed=!0,Array.from(this.observers).forEach(e=>e.complete()),this.observers.clear())}onSubscribe(e){this.closed?e.complete():(this.observers.add(e),e.signal.subscribe(()=>this.observers.delete(e)))}},De=class extends ue{closed=!1;observers=new Set;constructor(){super(e=>{this.closed?(e.next(),e.complete()):this.observers.add(e)})}next(){if(!this.closed){this.closed=!0;for(let e of Array.from(this.observers))e.closed||(e.next(),e.complete());this.observers.clear()}}},Kn=class extends $e{queue=[];emitting=!1;next(e){if(!this.closed)if(this.emitting)this.queue.push(e);else{for(this.emitting=!0,super.next(e);this.queue.length;)for(let t of this.queue.splice(0))super.next(t);this.emitting=!1}}},Wt=class extends $e{currentValue;constructor(e){super(),this.currentValue=e}get value(){return this.currentValue}next(e){this.currentValue=e,super.next(e)}onSubscribe(e){let t=super.onSubscribe(e);return this.closed||e.next(this.currentValue),t}},Ut=class extends $e{bufferSize;buffer=[];lastError=Oe;constructor(e=1/0){super(),this.bufferSize=e}error(e){this.lastError=e,super.error(e)}next(e){return this.buffer.length===this.bufferSize&&this.buffer.shift(),this.buffer.push(e),super.next(e)}onSubscribe(e){this.observers.add(e),this.buffer.forEach(t=>e.next(t)),this.lastError!==Oe?e.error(vt(this.lastError)):this.closed&&e.complete(),e.signal.subscribe(()=>this.observers.delete(e))}},ji=class extends $e{$value=Oe;get hasValue(){return this.$value!==Oe}get value(){if(this.$value===Oe)throw new Error("Reference not initialized");return vt(this.$value)}next(e){return this.$value=e,super.next(e)}onSubscribe(e){!this.closed&&this.$value!==Oe&&e.next(vt(this.$value)),super.onSubscribe(e)}},Ci=class extends Error{message="No elements in sequence"};function Vt(...e){return new ue(t=>{let n=0,r;function i(){let o=e[n++];o&&!t.closed?(r?.next(),o.subscribe({next:t.next,error:t.error,complete:i,signal:r=new De})):t.complete()}t.signal.subscribe(()=>r?.next()),i()})}function Qe(e){return new ue(t=>{e().subscribe(t)})}function Yn(e){return new ue(t=>{e.then(n=>{t.closed||t.next(n),t.complete()}).catch(n=>t.error(n))})}function Zn(e){return Qe(()=>Yn(e()))}function Qn(e){return new ue(t=>{for(let n of e)t.closed||t.next(n);t.complete()})}function kt(e){return e instanceof ue?e:e instanceof Promise?Yn(e):Qn(e)}function Ve(...e){return Qn(e)}function Nc(e){return new Promise((t,n)=>{let r=Oe;e.subscribe({next:i=>r=i,error:n,complete:()=>t(r)})})}function Mi(e){return Nc(e).then(t=>t===Oe?void 0:vt(t))}function Ge(e,t){return Ae(n=>({next:e(n),unsubscribe:t}))}function Ae(e){return t=>new ue(n=>{let r=e(n,t);r.unsubscribe&&n.signal.subscribe(()=>r.unsubscribe?.()),r.error||(r.error=n.error),r.complete||(r.complete=n.complete),r.signal=n.signal,t.subscribe(r)})}function Gt(e){return Ge(t=>n=>t.next(e(n)))}function Ii(e){let t=Oe;return Ge(n=>r=>{let i=e(r);i!==t&&(t=i,n.next(i))})}function Ri(e,t){return Ae(n=>{let r=t,i=0;return{next(o){r=e(r,o,i++)},complete(){n.next(r),n.complete()}}})}function zi(e){return Ae(t=>{let n=!0,r;return{next(i){n&&(n=!1,t.next(i),r=setTimeout(()=>n=!0,e))},unsubscribe:()=>clearTimeout(r)}})}function Li(e){return new ue(t=>{let n=setTimeout(()=>{t.next(),t.complete()},e);t.signal.subscribe(()=>clearTimeout(n))})}function Pi(e,t=Li){return Xn(n=>t(e).map(()=>n))}function Ni(e){return Ae(t=>{let n,r=!1,i=Oe,o=()=>{n=void 0,!(!r||t.closed)&&(r=!1,t.next(vt(i)),i=Oe)};return{next(a){i=a,r=!0,n===void 0&&(n=setTimeout(o,e))},complete(){n!==void 0&&(clearTimeout(n),o()),t.complete()},unsubscribe(){n!==void 0&&clearTimeout(n)}}})}function Di(e){if(e<0)throw new Error("Invalid period");return Ae(t=>{let n=[],r=setInterval(()=>{if(t.closed)return;let i=n;n=[],t.next(i)},e);return{next(i){n.push(i)},complete(){clearInterval(r),t.next(n),t.complete()},unsubscribe(){clearInterval(r)}}})}function Xn(e){return t=>Le(n=>{let r=!1,i=!1,o,a=()=>{o?.next(),r=!1,i&&n.complete()},s=new De;n.signal.subscribe(()=>{a(),s.next()}),t.subscribe({next(f){a(),o=new De,r=!0,kt(e(f)).subscribe({next:n.next,error:n.error,complete:a,signal:o})},error:n.error,complete(){i=!0,r||n.complete()},signal:s})})}function Fi(e){return t=>Le(n=>{let r=n.signal,i=0,o=0,a=!1;function s(){o++,a&&o===i&&n.complete()}t.subscribe({next:f=>{i++,kt(e(f)).subscribe({next:n.next,error:n.error,complete:s,signal:r})},error:n.error,complete(){a=!0,o===i&&n.complete()},signal:r})})}function Hi(e){return Ae(t=>{let n=new De,r,i,o=[],a=!1,s=!1,f=()=>{r?.next(),r=void 0,i=void 0,s=!1,o.length&&!t.closed?o.splice(0,1).forEach(c):a&&t.complete()},c=l=>{s=!0,r=new De,i=kt(e(l)).subscribe({next:t.next,error:t.error,complete:f,signal:r})};return t.signal.subscribe(()=>{r?.next(),n.next()}),{next(l){s?o.push(l):c(l)},error:t.error,complete(){a=!0,!s&&o.length===0&&t.complete()},signal:n,unsubscribe:()=>i?.unsubscribe()}})}function qi(e){return Ae(t=>{let n=!0;return{next(r){n&&(n=!1,kt(e(r)).subscribe({next:t.next,error:t.error,complete:()=>n=!0,signal:t.signal}))}}})}function Kt(e){return Ge(t=>n=>{e(n)&&t.next(n)})}function Bi(e){return Ge(t=>n=>{e-- >0&&!t.closed&&t.next(n),(e<=0||t.closed)&&t.complete()})}function _i(e){return Ge(t=>n=>{!t.closed&&e(n)?t.next(n):t.complete()})}function Wi(){let e=!1;return Ae(t=>({next(n){e||(e=!0,t.next(n),t.complete())},complete(){t.closed||t.error(new Ci)}}))}function Yt(e){return Ge(t=>n=>{e(n),t.next(n)})}function Ui(e){return Ae((t,n)=>{let r,i={next:t.next,error(o){try{if(t.closed)return;let a=e(o,n);r?.next(),r=new De,a.subscribe({...i,signal:r})}catch(a){t.error(a)}},unsubscribe:()=>r?.next()};return i})}function Vi(){return Ge(e=>{let t=Oe;return n=>{n!==t&&(t=n,e.next(n))}})}function Gi(){return e=>{let t=new Ut(1),n=!1;return Le(r=>{t.subscribe(r),n||(n=!0,e.subscribe(t))})}}function Ki(){return e=>{let t,n=0;function r(){--n===0&&t.signal.next()}return Le(i=>{i.signal.subscribe(r),n++===0?(t=Zt(),t.subscribe(i),e.subscribe(t)):t.subscribe(i)})}}function Yi(){return e=>{let t=new $e,n,r,i=!1,o=!1;return Le(a=>{o?(a.next(r),a.complete()):t.subscribe(a),n??=e.subscribe({next:s=>{i=!0,r=s},error:a.error,complete(){o=!0,i&&t.next(r),t.complete()},signal:a.signal})})}}function ye(...e){return e.length===1?e[0]:new ue(t=>{let n=e.length;for(let r of e)t.closed||r.subscribe({next:t.next,error:t.error,complete(){n--===1&&t.complete()},signal:t.signal})})}function Zi(e){return Ae(t=>({next:t.next,unsubscribe:e}))}function Qi(){return Ae(()=>({next(){}}))}var Fe=new ue(e=>{e.complete()});function Jn(e){return new Wt(e)}function Le(e){return new ue(e)}function Zt(){return new ji}var Gn={auditTime:Ni,bufferTime:Di,catchError:Ui,concatMap:Hi,debounceTime:Pi,distinctUntilChanged:Vi,exhaustMap:qi,filter:Kt,finalize:Zi,first:Wi,ignoreElements:Qi,map:Gt,mergeMap:Fi,publishLast:Yi,reduce:Ri,select:Ii,share:Ki,shareLatest:Gi,switchMap:Xn,take:Bi,takeWhile:_i,tap:Yt,throttleTime:zi};for(let e in Gn)ue.prototype[e]=function(...t){return this.pipe(Gn[e](...t))};function me(e,t,n){return new ue(r=>{let i=r.next.bind(r);e.addEventListener(t,i,n),r.signal.subscribe(()=>e.removeEventListener(t,i,n))})}function wt(e,t={attributes:!0,childList:!0}){return new ue(n=>{let r=new MutationObserver(i=>i.forEach(o=>{for(let a of o.addedNodes)n.next({type:"added",target:e,value:a});for(let a of o.removedNodes)n.next({type:"removed",target:e,value:a});o.type==="characterData"?n.next({type:"characterData",target:e}):o.attributeName&&n.next({type:"attribute",target:e,value:o.attributeName})}));r.observe(e,t),n.signal.subscribe(()=>r.disconnect())})}function Xi(e,t){return new ue(n=>{let r=new IntersectionObserver(i=>{for(let o of i)n.next(o)},t);r.observe(e),n.signal.subscribe(()=>r.disconnect())})}function er(e){return Xi(e).map(t=>t.isIntersecting)}function Ji(e){let t;return function(...n){t&&cancelAnimationFrame(t),t=requestAnimationFrame(()=>{e.apply(this,n),t=0})}}function tr(e){return Ae(t=>{let n=Ji(i=>{t.closed||(e&&e(i),t.next(i),r&&t.complete())}),r=!1;return{next:n,complete:()=>r=!0}})}function Xe(...e){return new ue(t=>{let n=new ResizeObserver(r=>r.forEach(i=>t.next(i)));for(let r of e)n.observe(r);t.signal.subscribe(()=>n.disconnect())})}function Qt(e,t,n){return r=>Vt(Ve(e?r.matches(e):!1),me(r,t).switchMap(()=>ye(Ve(!0),me(r,n).map(()=>e?r.matches(e):!1))))}var Fc=Qt("","animationstart","animationend"),Hc=Qt("","mouseenter","mouseleave"),nr=Qt(":focus,:focus-within","focusin","focusout");var Bc=Yt(e=>console.trace(e));ue.prototype.log=function(){return this.pipe(Bc)};ue.prototype.raf=function(e){return this.pipe(tr(e))};var Me=Symbol("bindings"),_c={},He=Symbol("augments"),eo=Symbol("specialize"),Je=Symbol("parser"),to=class{bindings;messageHandlers;internals;attributes$=new Kn;wasConnected=!1;wasInitialized=!1;subscriptions;prebind;addMessageHandler(e){(this.messageHandlers??=new Set).add(e)}removeMessageHandler(e){this.messageHandlers?.delete(e)}message(e,t){let n=!1;if(this.messageHandlers)for(let r of this.messageHandlers)r.type===e&&(r.next(t),n||=r.stopPropagation);return n}add(e){if(this.wasConnected)throw new Error("Cannot bind connected component.");this.wasInitialized?(this.bindings??=[]).push(e):(this.prebind??=[]).push(e)}connect(){if(this.wasConnected=!0,!this.subscriptions&&(this.prebind||this.bindings)){let e=this.subscriptions=[];if(this.bindings)for(let t of this.bindings)e.push(t.subscribe());if(this.prebind)for(let t of this.prebind)e.push(t.subscribe())}}disconnect(){this.subscriptions?.forEach(e=>e.unsubscribe()),this.subscriptions=void 0}},St=Symbol("css"),ot=class extends HTMLElement{static observedAttributes;static[He];static[Je];[Me]=new to;[St];connectedCallback(){this[Me].wasInitialized=!0,this[Me].wasConnected||this.constructor[He]?.forEach(e=>e(this)),this[Me].connect()}disconnectedCallback(){this[Me].disconnect()}attributeChangedCallback(e,t,n){let r=this.constructor[Je]?.[e]??Wc;t!==n&&(this[e]=r(n,this[e]))}};function Wc(e,t){let n=t===!1||t===!0;return e===""?n?!0:"":e===null?n?!1:void 0:e}function no(e,t){Object.prototype.hasOwnProperty.call(e,He)||(e[He]=e[He]?.slice(0)??[]),e[He]?.push(t)}var Uc={mode:"open"};function Jt(e){return e.shadowRoot??e.attachShadow(Uc)}function ro(e,t){t instanceof Node?Jt(e).appendChild(t):e[Me].add(t)}function Vc(e,t){t.length&&no(e,n=>{for(let r of t){let i=r.call(e,n);i&&i!==n&&ro(n,i)}})}function Gc(e,t){_c[e]=t,customElements.define(e,t)}function $t(e,{init:t,augment:n,tagName:r}){if(e[He]&&(e[He]=e[He].map(i=>i[eo]?.(e.prototype)??i)),t)for(let i of t)i(e);n&&Vc(e,n),r&&Gc(r,e)}function io(e,t){return e[Me].attributes$.pipe(Kt(n=>n.attribute===t),Gt(()=>e[t]))}function Ke(e,t){return ye(io(e,t),Qe(()=>Ve(e[t])))}function Kc(e){let t=e.observedAttributes;return t&&!Object.prototype.hasOwnProperty.call(e,"observedAttributes")&&(t=e.observedAttributes?.slice(0)),e.observedAttributes=t||[]}function Yc(e,t,n){Object.prototype.hasOwnProperty.call(e,Je)||(e[Je]={...e[Je]}),e[Je]&&(e[Je][t]=n)}function Et(e,t){return n=>{t?.observe!==!1&&Kc(n).push(e),t?.parse&&Yc(n,e,t.parse);let r=(i,o=Object.getOwnPropertyDescriptor(i,e))=>{let a=`$$${e}`;o&&Object.defineProperty(i,a,o);let s=t?.persist,f={enumerable:!0,configurable:!1,get(){return this[a]},set(l){this[a]!==l?(this[a]=l,s?.(this,e,l),this[Me].attributes$.next({target:this,attribute:e,value:l})):o?.set&&(s?.(this,e,l),this[a]=l)}},c=l=>{if(o||(l[a]=l[e]),Object.defineProperty(l,e,f),s?.(l,e,l[e]),t?.render){let u=t.render(l);u&&ro(l,u)}};return c[eo]=l=>{let u=l;for(;u!==i;){let d=Object.getOwnPropertyDescriptor(u,e);if(d)return r(l,d);u=Object.getPrototypeOf(u)}return c},c};no(n,r(n.prototype))}}function qe(e){return Et(e,{observe:!1})}function oo(e,t){let n=document.createTextNode("");return e[Me].add(t.tap(r=>n.textContent=String(r))),n}var rr=document.createDocumentFragment();function Xt(e,t,n=e){if(t!=null)if(Array.isArray(t)){for(let r of t)Xt(e,r,rr);n!==rr&&n.appendChild(rr)}else e instanceof ot&&t instanceof ue?n.appendChild(oo(e,t)):t instanceof Node?n.appendChild(t):e instanceof ot&&typeof t=="function"?Xt(e,t(e),n):n.appendChild(document.createTextNode(String(t)))}function ir(e,t,n){e[t]=n}function Zc(e){return typeof e=="function"}function Qc(e,t){for(let n in t){let r=t[n];if(e instanceof ot)if(r instanceof ue)e[Me].add(n==="$"?r:r.tap(i=>ir(e,n,i)));else if(n==="$"&&Zc(r)){let i=r(e);i instanceof ue&&e[Me].add(i)}else ir(e,n,r);else ir(e,n,r)}}function ke(e,t,...n){let r=typeof e=="string"?document.createElement(e):new e;return t&&Qc(r,t),n.length&&Xt(r,n),r}var Jc=Be(":host{display:contents}"),eu=Be(":host{position:absolute;display:block;width:0;height:0;overflow:hidden}");var at=Zt(),tu=Jn(""),nu=Be(`:host([disabled]) {
	cursor: default;
	pointer-events: var(--cxl-override-pointer-events, none);
}`),ru=`
	box-sizing: border-box;
	position: relative;
	display: flex;
	padding: 4px 16px;
	min-height: 56px;
	align-items: center;
	column-gap: 16px;
	${go("body-medium")}
`,iu=(()=>{for(let e of Array.from(document.fonts.keys()))if(e.family==="Roboto")return!0;return!1})(),uo={primary:"#186584","on-primary":"#FFFFFF","primary-container":"#C1E8FF","on-primary-container":"#004D67",secondary:"#4E616C","on-secondary":"#FFFFFF","secondary-container":"#D1E6F3","on-secondary-container":"#364954",tertiary:"#5F5A7D","on-tertiary":"#FFFFFF","tertiary-container":"#E5DEFF","on-tertiary-container":"#474364",error:"#BA1A1A","on-error":"#FFFFFF","error-container":"#FFDAD6","on-error-container":"#93000A",background:"#F6FAFE","on-background":"#171C1F",surface:"#F6FAFE","on-surface":"#171C1F","surface-variant":"#DCE3E9","on-surface-variant":"#40484D",outline:"#71787D","outline-variant":"#C0C7CD",scrim:"rgb(29 27 32 / 0.5)","inverse-surface":"#2C3134","on-inverse-surface":"#EDF1F5","inverse-primary":"#8ECFF2","primary-fixed":"#C1E8FF","on-primary-fixed":"#001E2B","primary-fixed-dim":"#8ECFF2","on-primary-fixed-variant":"#004D67","secondary-fixed":"#D1E6F3","on-secondary-fixed":"#091E28","secondary-fixed-dim":"#B5C9D7","on-secondary-fixed-variant":"#364954","tertiary-fixed":"#E5DEFF","on-tertiary-fixed":"#1B1736","tertiary-fixed-dim":"#C9C2EA","on-tertiary-fixed-variant":"#474364","surface-dim":"#D6DADE","surface-bright":"#F6FAFE","surface-container-lowest":"#FFFFFF","surface-container-low":"#F0F4F8","surface-container":"#EAEEF2","surface-container-high":"#E5E9ED","surface-container-highest":"#DFE3E7",warning:"#DD2C00","on-warning":"#FFFFFF","warning-container":"#FFF4E5","on-warning-container":"#8C1D18",success:"#2E7D32","on-success":"#FFFFFF","success-container":"#81C784","on-success-container":"#000000"};function ou(e=uo){return Object.entries(e).map(([t,n])=>`--cxl-color--${t}:${n};--cxl-color-${t}:var(--cxl-color--${t});`).join("")}var Pe={name:"",animation:{flash:{kf:{opacity:[1,0,1,0,1]},options:{easing:"ease-in"}},spin:{kf:{rotate:["0deg","360deg"]}},pulse:{kf:{rotate:["0deg","360deg"]},options:{easing:"steps(8)"}},openY:{kf:e=>({height:["0",`${e.scrollHeight}px`]})},closeY:{kf:e=>({height:[`${e.scrollHeight}px`,"0"]})},expand:{kf:{scale:[0,1]}},expandX:{kf:{scale:["0 1","1 1"]}},expandY:{kf:{scale:["1 0","1 1"]}},zoomIn:{kf:{scale:[.3,1]}},zoomOut:{kf:{scale:[1,.3]}},scaleUp:{kf:{scale:[1,1.25]}},fadeIn:{kf:[{opacity:0},{opacity:1}]},fadeOut:{kf:[{opacity:1},{opacity:0}]},shakeX:{kf:{translate:["0","-10px","10px","-10px","10px","-10px","10px","-10px","10px","0"]}},shakeY:{kf:{translate:["0","0 -10px","0 10px","0 -10px","0 10px","0 -10px","0 10px","0 -10px","0 10px","0"]}},slideOutLeft:{kf:{translate:["0","-100% 0"]}},slideInLeft:{kf:{translate:["-100% 0","0"]}},slideOutRight:{kf:{translate:["0","100% 0"]}},slideInRight:{kf:{translate:["100% 0","0"]}},slideInUp:{kf:{translate:["0 100%","0"]}},slideInDown:{kf:{translate:["0 -100%","0"]}},slideOutUp:{kf:{translate:["0","0 -100%"]}},slideOutDown:{kf:{translate:["0","0 100%"]}},focus:{kf:[{offset:.1,filter:"brightness(150%)"},{filter:"brightness(100%)"}],options:{duration:500}}},easing:{emphasized:"cubic-bezier(0.2, 0.0, 0, 1.0)",emphasized_accelerate:"cubic-bezier(0.05, 0.7, 0.1, 1.0)",emphasized_decelerate:"cubic-bezier(0.3, 0.0, 0.8, 0.15)",standard:"cubic-bezier(0.2, 0.0, 0, 1.0)",standard_accelerate:"cubic-bezier(0, 0, 0, 1)",standard_decelerate:"cubic-bezier(0.3, 0, 1, 1)"},breakpoints:{xsmall:0,small:600,medium:905,large:1240,xlarge:1920,xxlarge:2560},disableAnimations:!1,prefersReducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches,colors:uo,imports:iu?void 0:["https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;700&family=Roboto:wght@300;400;500;700&display=swap"],globalCss:`:root{
--cxl-font-family: Roboto, sans-serif;
--cxl-font-monospace:"Roboto Mono", monospace;

--cxl-font-display-large: 400 57px/64px var(--cxl-font-family);
--cxl-letter-spacing-display-large: -0.25px;
--cxl-font-display-medium: 400 45px/52px var(--cxl-font-family);
--cxl-letter-spacing-display-medium: 0;
--cxl-font-display-small: 400 36px/44px var(--cxl-font-family);
--cxl-letter-spacing-display-small: 0;
--cxl-font-headline-large: 400 32px/40px var(--cxl-font-family);
--cxl-letter-spacing-headline-large: -0.25px;
--cxl-font-headline-medium: 400 28px/36px var(--cxl-font-family);
--cxl-letter-spacing-headline-medium: 0;
--cxl-font-headline-small: 400 24px/32px var(--cxl-font-family);
--cxl-letter-spacing-headline-small: 0;
--cxl-font-title-large: 400 22px/28px var(--cxl-font-family);
--cxl-letter-spacing-title-large: 0;
--cxl-font-title-medium: 500 16px/24px var(--cxl-font-family);
--cxl-letter-spacing-title-medium: 0.15px;
--cxl-font-title-small: 500 14px/20px var(--cxl-font-family);
--cxl-letter-spacing-title-small: 0.1px;
--cxl-font-body-large: 400 16px/24px var(--cxl-font-family);
--cxl-letter-spacing-body-large: normal;
--cxl-font-body-medium: 400 14px/20px var(--cxl-font-family);
--cxl-letter-spacing-body-medium: 0.25px;
--cxl-font-body-small: 400 12px/16px var(--cxl-font-family);
--cxl-letter-spacing-body-small: 0.4px;
--cxl-font-label-large: 500 14px/18px var(--cxl-font-family);
--cxl-letter-spacing-label-large: 0.1px;
--cxl-font-label-medium: 500 12px/16px var(--cxl-font-family);
--cxl-letter-spacing-label-medium: 0.5px;
--cxl-font-label-small: 500 11px/16px var(--cxl-font-family);
--cxl-letter-spacing-label-small: 0.5px;
--cxl-font-code:400 14px var(--cxl-font-monospace);
--cxl-letter-spacing-code: 0.2px;

--cxl-font-weight-bold: 700;
--cxl-font-weight-label-large-prominent: var(--cxl-font-weight-bold);

--cxl-speed:200ms;

--cxl-elevation-1: rgb(0 0 0 / .2) 0 2px 1px -1px, rgb(0 0 0 / .14) 0 1px 1px 0, rgb(0 0 0 / .12) 0px 1px 3px 0;
--cxl-elevation-2: rgb(0 0 0 / .2) 0 3px 3px -2px, rgb(0 0 0 / .14) 0 3px 4px 0, rgb(0 0 0 / .12) 0px 1px 8px 0;
--cxl-elevation-3: rgba(0, 0, 0, 0.2) 0px 3px 3px -2px, rgba(0, 0, 0, 0.14) 0px 3px 4px 0px, rgba(0, 0, 0, 0.12) 0px 1px 8px 0px;;
--cxl-elevation-4: rgba(0, 0, 0, 0.2) 0px 3px 3px -2px, rgba(0, 0, 0, 0.14) 0px 3px 4px 0px, rgba(0, 0, 0, 0.12) 0px 1px 8px 0px;
--cxl-elevation-5: rgba(0, 0, 0, 0.2) 0px 3px 3px -2px, rgba(0, 0, 0, 0.14) 0px 3px 4px 0px, rgba(0, 0, 0, 0.12) 0px 1px 8px 0px;

--cxl-shape-corner-xlarge: 28px;
--cxl-shape-corner-large: 16px;
--cxl-shape-corner-medium: 12px;
--cxl-shape-corner-small: 8px;
--cxl-shape-corner-xsmall: 4px;
--cxl-shape-corner-full: 50vh;
}
[hidden]:not([hidden="until-found"]) {
	display: none;
}
	`,css:`:host([hidden]:not([hidden="until-found"])) {
	display: none;
}`};function fo(e=""){return`:host ${e} {
--cxl-mask-hover: color-mix(in srgb, var(--cxl-color-on-surface) 8%, transparent);
--cxl-mask-focus: color-mix(in srgb, var(--cxl-color-on-surface) 10%, transparent);
--cxl-mask-active: linear-gradient(0, var(--cxl-color-surface-container),var(--cxl-color-surface-container));
}
:host(:hover) ${e} { background-image: linear-gradient(0, var(--cxl-mask-hover),var(--cxl-mask-hover)); }
:host(:focus-visible) ${e} { background-image: linear-gradient(0, var(--cxl-mask-focus),var(--cxl-mask-focus)) }
:host{-webkit-tap-highlight-color: transparent}
`}var au=Be(fo());var ao,su;function po(e){let t;return at.tap(n=>{let r=n?.theme.override?.[e.tagName];r?t?t.replace(r).catch(i=>console.error(i)):e.shadowRoot?.adoptedStyleSheets.push(t??=At(r)):t&&t.replaceSync("")})}function At(e){let t=new CSSStyleSheet;return e&&t.replaceSync(e),t}function Be(e){let t;return n=>{let r=Jt(n);if(r.adoptedStyleSheets.push(t??=At(e)),!n[St])return Pe.css&&r.adoptedStyleSheets.unshift(su??=At(Pe.css)),n[St]=!0,po(n)}}var ho=["background","primary","primary-container","primary-fixed-dim","primary-fixed","secondary","secondary-container","tertiary","tertiary-container","surface","surface-container","surface-container-low","surface-container-lowest","surface-container-highest","surface-container-high","error","error-container","success","success-container","warning","warning-container","inverse-surface","inverse-primary"],lu=[...ho,"inherit"];function so(e,t="surface"){return`--cxl-color-${t}: var(--cxl-color--${e});
--cxl-color-on-${t}: var(--cxl-color--on-${e}, var(--cxl-color--on-surface));
--cxl-color-surface-variant: var(--cxl-color--${e==="surface"?"surface-variant":e});
--cxl-color-on-surface-variant: ${e.includes("surface")?"var(--cxl-color--on-surface-variant)":`color-mix(in srgb, var(--cxl-color--on-${e}) 80%, transparent)`};
`}function cu(){let e={inherit:"color:inherit;background-color:inherit;",transparent:"color:inherit;background-color:transparent;"};for(let t of ho)e[t]=`
${so(t)}
${t==="inverse-surface"?so("inverse-primary","primary"):""}
`;return e}var uu=cu();function go(e){return`font:var(--cxl-font-${e});letter-spacing:var(--cxl-letter-spacing-${e});`}var du=requestAnimationFrame(()=>xo());var lo=document.createElement("template"),co={};function mo(e){return function(t){let n=e(t),r=co[n];if(r){let a=r.cloneNode(!0);if(a instanceof SVGSVGElement)return a}let i=document.createElementNS("http://www.w3.org/2000/svg","svg"),o=()=>(i.dispatchEvent(new ErrorEvent("error")),"");return fetch(n).then(a=>a.ok?a.text():o(),o).then(a=>{if(!a)return;lo.innerHTML=a;let s=lo.content.children[0];if(!(s instanceof SVGSVGElement))return;let f=s.getAttribute("viewBox");f?i.setAttribute("viewBox",f):s.hasAttribute("width")&&s.hasAttribute("height")&&i.setAttribute("viewBox",`0 0 ${s.getAttribute("width")} ${s.getAttribute("height")}`);for(let c of s.childNodes)i.append(c);co[t.name]=i}).catch(a=>console.error(a)),i.setAttribute("fill","currentColor"),i}}var nm=mo(({name:e,width:t,fill:n})=>(t!==20&&t!==24&&t!==40&&t!==48&&(t=48),`https://cdn.jsdelivr.net/gh/google/material-design-icons@941fa95/symbols/web/${e}/materialsymbolsoutlined/${e}_${n?"fill1_":""}${t}px.svg`));var or,bo=new Promise(e=>{or=()=>{at.next(void 0),e()}});function xo(e){cancelAnimationFrame(du),ao||(e&&(e.colors&&(Pe.colors=e.colors),e.globalCss&&(Pe.globalCss+=e.globalCss)),document.adoptedStyleSheets.push(ao=At(`html{${ou(Pe.colors)}}${Pe.globalCss}`)),Pe.imports?Promise.allSettled(Pe.imports.map(t=>{let n=document.createElement("link");return n.rel="stylesheet",n.href=t,document.head.append(n),new Promise((r,i)=>(n.onload=r,n.onerror=i))})).then(or,t=>console.error(t)):or())}function ar(){return Zn(async()=>{await bo,await document.fonts.ready})}function en(e,t,n){let r=e[t];return n?-r:r}function fu(e,t,n,r){e[t]=n?-r:r}function pu(e,t){return e==="x"&&getComputedStyle(t).direction==="rtl"}function sr(e,t){return Number.isFinite(e)&&e>0?e:t}function lr(e,t){if(!Number.isSafeInteger(e)||e<0)throw new Error(`${t} must be a non-negative safe integer.`)}function hu(e){let t=e.estimateSize??50;if(!Number.isFinite(t)||t<=0)throw new Error("estimateSize must be a positive finite number.");let n=e.overscan??0;if(!Number.isFinite(n)||n<0)throw new Error("overscan must be a non-negative finite number.");return lr(e.dataLength,"dataLength"),{estimateSize:t,overscan:n}}function yo(e){let t=e>>>0;if(t!==0)return(t&-t)>>>0;let n=Math.floor(e/4294967296);return((n&-n)>>>0)*4294967296}var gu=class{length;estimate;tree=new Map;measured=new Map;totalDelta=0;constructor(e,t){this.length=e,this.estimate=t}get totalSize(){return this.length*this.estimate+this.totalDelta}get(e){return this.measured.get(e)??this.estimate}update(e,t){if(e<0||e>=this.length||!Number.isFinite(t)||t<=0)return!1;let n=this.get(e);if(n===t)return!1;t===this.estimate?this.measured.delete(e):this.measured.set(e,t);let r=t-n;return this.totalDelta+=r,this.add(e,r),!0}offsetOf(e){e=Math.max(Math.min(e,this.length),0);let t=0;for(let n=e;n>0;n-=yo(n))t+=this.tree.get(n)??0;return e*this.estimate+t}find(e){if(this.length===0)return{index:0,offset:0};e=Math.max(Math.min(e,this.totalSize),0);let t=0,n=0,r=1;for(;r*2<=this.length;)r*=2;for(;r>=1;r/=2){let i=t+r;if(i>this.length)continue;let o=n+r*this.estimate+(this.tree.get(i)??0);o<=e&&(t=i,n=o)}return t>=this.length?{index:this.length-1,offset:this.get(this.length-1)}:{index:t,offset:e-n}}resize(e){if(e!==this.length){this.length=e;for(let t of this.measured.keys())t>=e&&this.measured.delete(t);this.rebuild()}}reset(e=0){for(let t of this.measured.keys())t>=e&&this.measured.delete(t);this.rebuild()}add(e,t){for(let n=e+1;n<=this.length;n+=yo(n)){let r=(this.tree.get(n)??0)+t;Math.abs(r)<1e-9?this.tree.delete(n):this.tree.set(n,r)}}rebuild(){this.tree.clear(),this.totalDelta=0;for(let[e,t]of this.measured){let n=t-this.estimate;this.totalDelta+=n,this.add(e,n)}}};function mu(e,t,n,r=!1){function i(){J=g[E];let G=getComputedStyle(g);K=parseFloat(G[M])||0,W=parseFloat(G[$])||0,q=Math.max(J-K-W,0),U=p==="x"&&G.direction==="rtl",re=!1}function o(G){let D=G[A];return U?-D:D}function a(G){throw console.error(`Faulty element detected: 
The provided element has an invalid or unmeasurable size. Check that the "${E}" of the element is not zero or negative. Make sure the element is styled properly and any necessary dimensions are set correctly before rendering.`),console.log(G),new Error("Rendered element size returned invalid value.")}function s(G,D){let H=G[E],B=G[A];if((!Number.isFinite(H)||H<=0||!Number.isFinite(B)||!Number.isFinite(B+H))&&a(G),G instanceof Element){le.add(G);let _=de.get(G);_?(_.index=D,_.rect=G,_.size=H):(de.set(G,{index:D,rect:G,size:H}),ae?.observe(G))}return G}function f(){for(let G of de.keys())le.has(G)||(ae?.unobserve(G),de.delete(G))}function c(G,D,H,B,_){let Y=[],j=-D,C=G,N=k.get(G);for(;C<L&&(C<=B||j<H);)Y.push(y(C,_++,"on")),j+=Math.min(k.get(C++),N);return C<L&&Y.push(y(C,_,"post")),Y}function l(G,D,H,B){let _=-D,Y=0,j=0,C,N=0,P,F=0,V,X=0,ne=B?.index??G,se=G>0?1:0,oe=se?y(G-1,0,"pre"):void 0,ce=c(G,D,H,ne,se),he=G,xe;oe&&(s(oe,G-1),N=oe[E],_=-(k.get(G-1)+D),C=o(oe));for(let Ee=0;Ee<ce.length;Ee++){let ge=ce[Ee];if(!ge)break;let Ue=G+Ee,Ei=s(ge,Ue),rt=o(Ei),Ai=Ei[E];if(X===0&&(Y=rt,C!==void 0)){let it=rt-C,Oi=sr(it,N);k.update(G-1,Oi),_=-(Oi+D)}if(P!==void 0&&V!==void 0){let it=rt-P;k.update(V,sr(it,F))}if(B&&Ue===ne){let it=rt-Y+B.offset;_+=D-it,D=it}if(P=rt,F=Ai,V=Ue,j=rt+Ai,X++,he=Ue+1,Ue>=ne&&j-Y-D>=H){xe=ce[Ee+1];break}}if(he===L&&V!==void 0)k.update(V,F);else if(xe&&V!==void 0&&P!==void 0){let Ee=s(xe,he),ge=o(Ee)-P;k.update(V,sr(ge,F))}return{count:se+X+(xe?1:0),endPos:j,index:he,offset:_,rendered:X,start:G,startPos:Y}}function u(G,D,H,B,_){let Y=G,j=l(Y,D,H,_);for(;B&&Y>0&&j.endPos-j.startPos<q;){let C=q-(j.endPos-j.startPos),N=Math.max(Math.ceil(C/t),j.rendered,1),P=Math.max(Y-N,0);if(P===Y)break;Y=P,j=l(Y,0,H)}return j}function d(){return Math.max(g[R]-J,0)}function b(G,D){return D>0&&G>0&&G>=D-1}function w(G,D,H,B){let _=Math.max(H-q,0);return B?_:D<=0?0:Math.max(Math.min(G/D,1),0)*_}function m(G){let D=n/2;return G>0?D=n/4:G<0&&(D=n-n/4),{before:D,after:n-D}}function x(G,D,H){return Math.min(H,k.find(Math.max(G-D,0)).index)}function v(G,{before:D,after:H},B,_){let Y=_??k.find(G),j=x(G,D,Y.index),C=G-k.offsetOf(j),N=B?1/0:q+H,P=Y.index,F=Y.offset,V=u(j,C,N,B,_);if(!B){for(;P<L-1&&F>=k.get(P);)F-=k.get(P++);if(P!==Y.index){let X=_?k.offsetOf(P)+F:G,ne=n===0?P:x(X,D,P);V=u(ne,n===0?F:X-k.offsetOf(ne),N,!1,_&&{index:P,offset:F})}}return{range:V,anchorIndex:P,anchorIntra:F}}function h(){le.clear(),re&&i();let G=en(g,I,U),D=G-ie;ie=G;let H=d(),B=!ee&&b(G,H),_=!B&&Q?.physicalScroll===G?Q:void 0;Q=void 0;let Y=_?k.offsetOf(_.index)+_.offset:w(G,H,r&&!ee&&!B?Math.min(Z,T):T,B),{range:j,anchorIndex:C,anchorIntra:N}=v(Y,m(D),B,_),{count:P}=j,{offset:F}=j;O?.(P);let V=k.get(C),X=Math.min(N,V);!B&&j.start===C&&(F+=N-X),j.rendered>0&&B&&(F=q-j.endPos,F>0&&(F=0));let ne=k.offsetOf(C)+X;if(B||ne===0)T=k.totalSize;else{let ce=k.totalSize;T=Math.max(ce,ne+q+(ne+q>=ce?1:0))}let se=Math.max(T-q,0);B&&(ne=se);let oe=Math.min(Math.ceil(T),z);return Z=T,ee=!1,f(),{dataLength:L,start:j.start,end:j.index,totalSize:oe,count:j.rendered,offset:F,atEnd:B,scrollRatio:se>0?ne/se:0}}let{axis:p,scrollElement:g,render:y,refresh:S,remove:O}=e,E=p==="x"?"offsetWidth":"offsetHeight",A=p==="x"?"offsetLeft":"offsetTop",I=p==="x"?"scrollLeft":"scrollTop",R=p==="x"?"scrollWidth":"scrollHeight",M=p==="x"?"paddingLeft":"paddingTop",$=p==="x"?"paddingRight":"paddingBottom",z=5e6,L=e.dataLength,k=new gu(L,t),T=k.totalSize,Z=0,Q,J=0,q=0,K=0,W=0,U=!1,ee=!0,re=!0,ie=NaN,te=!1,ae,le=new Set,de=new Map,pe=new ue(G=>{ae=new ResizeObserver(D=>{if(!te)return;let H=!1;for(let B of D){let _=de.get(B.target);if(!_)continue;let Y=_.rect[E];if(!Number.isFinite(Y)||Y<=0||Y===_.size)continue;let j=k.get(_.index)+Y-_.size;_.size=Y,H=k.update(_.index,j)||H}H&&(T=k.totalSize,ie=NaN,G.next())}),G.signal.subscribe(()=>{ae?.disconnect(),ae=void 0,de.clear()})}),Ne=me(g,"scroll",{passive:!0});function nt(){if(!r||ee||Q)return;let G=en(g,I,U);if(G<=0)return;let D=d();if(!D||b(G,D))return;let H=w(G,D,Z,!1);Q={...k.find(H),physicalScroll:G}}let ve=ye(S?.tap(G=>{G?.dataLength!==void 0&&(lr(G.dataLength,"dataLength"),G.resetFrom!==void 0&&(lr(G.resetFrom,"resetFrom"),nt()),L=G.dataLength,Q&&Q.index>=L&&(Q=void 0),k.resize(L),G.resetFrom!==void 0&&k.reset(Math.max(Math.min(G.resetFrom,L),0)),T=k.totalSize,re=!0),ie=NaN})??Fe,er(g).tap(G=>{te=G,G&&(re=!0)}),Xe(g).tap(()=>re=!0),pe,Ne).filter(()=>te);return new ue(G=>{let D=0;ve.subscribe({next(){D||(D=requestAnimationFrame(()=>{if(D=0,!(!te||!re&&ie===en(g,I,U)||!g.checkVisibility()))try{G.next(h())}catch(H){G.error(H)}}))},error:G.error,signal:G.signal}),G.signal.subscribe(()=>{D&&cancelAnimationFrame(D)})})}function cr(e){let{axis:t,host:n,translate:r=!0}=e,i=e.scrollElement||n.parentElement;if(!i)throw"scrollElement option could not be resolved.";let{estimateSize:o,overscan:a}=hu(e),s=t==="x"?"scrollLeft":"scrollTop",f=t==="x"?"scrollWidth":"scrollHeight",c=t==="x"?"clientWidth":"clientHeight",l=t==="x"?"width":"height";return Qe(()=>{let u=n.style.position,d=n.style.top,b=n.style.left,w=n.style.translate,m=document.createElement("div");m.style.position="absolute",m.style.width=m.style.height="1px",m.style.top=m.style.left="0",(e.scrollContainer??i).appendChild(m),n.style.position="sticky",n.style.top=n.style.left="0";let x=n.style.position,v=n.style.top,h=n.style.left,p=n.style.translate;r&&(n.style.translate="0 0",p=n.style.translate);let g=0,y=!1,S=NaN,O=e.dataLength,E=!1,A=pu(t,i),I=()=>en(i,s,A),R=M=>fu(i,s,A,M);return mu({...e,scrollElement:i},o,a,!0).tap(({dataLength:M,totalSize:$,offset:z,atEnd:L,scrollRatio:k})=>{let T=I();g!==$&&(m.style[l]=`${$}px`,g=$);let Z=Number.isNaN(S)?0:T-S,Q=Z<-1,J=Z>1,q=M!==O;if(Q&&!q&&(E=!1),r){if(z!==0){let ee=A?-z:z;n.style.translate=t==="x"?`${ee}px 0`:`0 ${ee}px`,y=!0}else y&&(n.style.translate="0 0",y=!1);p=n.style.translate}let K=Math.max(i[f]-i[c],0),W=L&&(q||E||J||Number.isNaN(S));W&&(r&&(n.style.translate="0 0",y=!1,p=n.style.translate),E=!0);let U=W?K:k*K;Math.abs(I()-U)>.5&&R(U),O=M,S=I()}).finalize(()=>{m.remove(),n.style.position===x&&(n.style.position=u),n.style.top===v&&(n.style.top=d),n.style.left===h&&(n.style.left=b),r&&n.style.translate===p&&(n.style.translate=w)})}).share()}var ur;(function(e){e[e.Null=0]="Null",e[e.Int=1]="Int",e[e.Float=2]="Float",e[e.Str=3]="Str",e[e.True=4]="True",e[e.False=5]="False",e[e.Big=6]="Big",e[e.Ref=7]="Ref",e[e.Ext=8]="Ext",e[e.Arr=9]="Arr",e[e.Mod=10]="Mod",e[e.TypeExt=11]="TypeExt",e[e.TypeMod=12]="TypeMod"})(ur||(ur={}));var vo;(function(e){e[e.Null=0]="Null",e[e.Int=1]="Int",e[e.Float=2]="Float",e[e.Str=3]="Str",e[e.True=4]="True",e[e.False=5]="False",e[e.Big=6]="Big",e[e.Ref=7]="Ref",e[e.Ext=8]="Ext",e[e.Arr=9]="Arr",e[e.Mod=10]="Mod",e[e.TypeExt=11]="TypeExt",e[e.TypeMod=12]="TypeMod",e[e.RefArr=13]="RefArr"})(vo||(vo={}));var st=class{message;position;stack;constructor(t,n){this.message=t,this.position=n}};var tn;(function(e){e[e.None=0]="None",e[e.Variable=1]="Variable",e[e.Export=2]="Export",e[e.External=16]="External",e[e.Intrinsic=32]="Intrinsic",e[e.Module=64]="Module"})(tn||(tn={}));var lx=String.raw`declare double @strtod(ptr, ptr)
declare i32 @atoi(ptr)
declare i64 @strtoull(ptr, ptr, i32)
@.float.scientific = private unnamed_addr constant [5 x i8] c"%.*e\00"
@.float.candidate = private unnamed_addr constant [8 x i8] c"%llue%d\00"
@.float.integer = private unnamed_addr constant [5 x i8] c"%llu\00"
@.float.fraction = private unnamed_addr constant [4 x i8] c".%s\00"
@.float.exponent = private unnamed_addr constant [5 x i8] c"e%+d\00"
@.float.nan = private unnamed_addr constant [4 x i8] c"NaN\00"
@.float.infinity = private unnamed_addr constant [9 x i8] c"Infinity\00"
define internal void @gb.format.byte(ptr %output, ptr %length, i32 %character) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %byte = trunc i32 %character to i8
  store i8 %byte, ptr %address
  %next = add i32 %index, 1
  store i32 %next, ptr %length
  ret void
}
define internal void @gb.format.text(ptr %output, ptr %length, ptr %format, ptr %text) {
entry:
  %index = load i32, ptr %length
  %address = getelementptr i8, ptr %output, i32 %index
  %count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %address, i64 24, ptr %format, ptr %text)
  %next = add i32 %index, %count
  store i32 %next, ptr %length
  ret void
}
define internal i32 @gb.format.float(double %number, ptr %output) {
entry:
  %length = alloca i32
  store i32 0, ptr %length
  %buffer = alloca [32 x i8], align 1
  %nan = fcmp uno double %number, %number
  br i1 %nan, label %print.nan, label %ordered

print.nan:
  %nan.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %output, i64 32, ptr @.float.nan)
  ret i32 %nan.length

ordered:
  %zero = fcmp oeq double %number, 0.0
  br i1 %zero, label %print.zero, label %nonzero

print.zero:
  store i8 48, ptr %output
  ret i32 1

nonzero:
  %negative = fcmp olt double %number, 0.0
  br i1 %negative, label %sign, label %magnitude

sign:
  %negated = fneg double %number
  call void @gb.format.byte(ptr %output, ptr %length, i32 45)
  br label %magnitude

magnitude:
  %absolute = phi double [ %number, %nonzero ], [ %negated, %sign ]
  %infinite = fcmp oeq double %absolute, 0x7FF0000000000000
  %bits = bitcast double %absolute to i64
  %fraction.bits = and i64 %bits, 4503599627370495
  %asymmetric.interval = icmp eq i64 %fraction.bits, 0
  br i1 %infinite, label %print.infinity, label %digits

print.infinity:
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.infinity, ptr null)
  br label %finish

digits:
  %precision = phi i32 [ 0, %magnitude ], [ %more, %next.precision ]
  %power = phi i64 [ 1, %magnitude ], [ %next.power, %next.precision ]
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.scientific, i32 %precision, double %absolute)
  %parsed = call double @strtod(ptr %buffer, ptr null)
  %matches = fcmp oeq double %absolute, %parsed
  %more = add i32 %precision, 1
  %use.digits = or i1 %matches, %asymmetric.interval
  br i1 %use.digits, label %prepare.digits, label %next.precision

prepare.digits:
  %point = icmp ne i32 %precision, 0
  %prefix = select i1 %point, i32 2, i32 1
  %offset = add i32 %precision, %prefix
  %exponent.mark = getelementptr i8, ptr %buffer, i32 %offset
  %exponent.text = getelementptr i8, ptr %exponent.mark, i32 1
  %exponent = call i32 @atoi(ptr %exponent.text)
  store i8 0, ptr %exponent.mark
  %head = load i8, ptr %buffer
  %dot = getelementptr i8, ptr %buffer, i32 1
  %significand = select i1 %point, ptr %dot, ptr %buffer
  store i8 %head, ptr %significand
  br i1 %matches, label %format, label %neighbor

neighbor:
  %digits.int = call i64 @strtoull(ptr %significand, ptr null, i32 10)
  %too.high = fcmp ogt double %parsed, %absolute
  %at.decade = icmp eq i64 %digits.int, %power
  %cross.decade = and i1 %at.decade, %too.high
  %scaled = mul i64 %digits.int, 10
  %base = select i1 %cross.decade, i64 %scaled, i64 %digits.int
  %step = select i1 %too.high, i64 -1, i64 1
  %adjacent = add i64 %base, %step
  %scale = sub i32 %exponent, %precision
  %scale.adjustment = zext i1 %cross.decade to i32
  %neighbor.scale = sub i32 %scale, %scale.adjustment
  call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.candidate, i64 %adjacent, i32 %neighbor.scale)
  %neighbor.number = call double @strtod(ptr %buffer, ptr null)
  %neighbor.matches = fcmp oeq double %absolute, %neighbor.number
  br i1 %neighbor.matches, label %neighbor.digits, label %next.precision

next.precision:
  %next.power = mul i64 %power, 10
  br label %digits

neighbor.digits:
  %neighbor.count = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %buffer, i64 32, ptr @.float.integer, i64 %adjacent)
  %neighbor.place = add i32 %neighbor.scale, %neighbor.count
  %neighbor.exponent = sub i32 %neighbor.place, 1
  br label %format

format:
  %text = phi ptr [ %significand, %prepare.digits ], [ %buffer, %neighbor.digits ]
  %count = phi i32 [ %more, %prepare.digits ], [ %neighbor.count, %neighbor.digits ]
  %place = phi i32 [ %exponent, %prepare.digits ], [ %neighbor.exponent, %neighbor.digits ]
  %small = icmp slt i32 %place, -6
  %large = icmp sge i32 %place, 21
  %scientific = or i1 %small, %large
  br i1 %scientific, label %print.scientific, label %print.fixed

print.scientific:
  %first = load i8, ptr %text
  %digit = zext i8 %first to i32
  call void @gb.format.byte(ptr %output, ptr %length, i32 %digit)
  %fraction = icmp ugt i32 %count, 1
  br i1 %fraction, label %print.fraction, label %print.exponent

print.fraction:
  %tail = getelementptr i8, ptr %text, i32 1
  call void @gb.format.text(ptr %output, ptr %length, ptr @.float.fraction, ptr %tail)
  br label %print.exponent

print.exponent:
  %written = load i32, ptr %length
  %suffix = getelementptr i8, ptr %output, i32 %written
  %digits.length = call i32 (ptr, i64, ptr, ...) @snprintf(ptr %suffix, i64 8, ptr @.float.exponent, i32 %place)
  %total = add i32 %written, %digits.length
  ret i32 %total

print.fixed:
  %before.point = icmp sgt i32 %place, 0
  %start = select i1 %before.point, i32 %place, i32 0
  %one.past.last = sub i32 %place, %count
  %after.point = icmp slt i32 %one.past.last, -1
  %end = select i1 %after.point, i32 %one.past.last, i32 -1
  br label %fixed.digits

fixed.digits:
  %position = phi i32 [ %start, %print.fixed ], [ %next, %fixed.continue ]
  %index = sub i32 %place, %position
  %in.range = icmp ult i32 %index, %count
  br i1 %in.range, label %fixed.load, label %fixed.digit

fixed.load:
  %address = getelementptr i8, ptr %text, i32 %index
  %byte = load i8, ptr %address
  %character = zext i8 %byte to i32
  br label %fixed.digit

fixed.digit:
  %ch = phi i32 [ 48, %fixed.digits ], [ %character, %fixed.load ]
  call void @gb.format.byte(ptr %output, ptr %length, i32 %ch)
  %next = sub i32 %position, 1
  %done = icmp eq i32 %next, %end
  br i1 %done, label %fixed.end, label %fixed.check.point

fixed.check.point:
  %decimal.point = icmp eq i32 %position, 0
  br i1 %decimal.point, label %fixed.point, label %fixed.continue

fixed.point:
  call void @gb.format.byte(ptr %output, ptr %length, i32 46)
  br label %fixed.continue

fixed.continue:
  br label %fixed.digits

fixed.end:
  br label %finish

finish:
  %output.length = load i32, ptr %length
  ret i32 %output.length
}`;function we(e,t){let n=e[t];if(n===void 0)throw new RangeError("Index out of bounds");return n}function lt(e,t){let n=0,r=e.length;for(;n<r;){let i=n+r>>1;we(e,i)<t?n=i+1:r=i}return n}var et=class e{#e=[];#t="";#i=[];#n=[0];#r=[0];#o="";#s=[];#u=0;#g={table:[],original:"",add:"",length:0,generation:0};#d=!1;get length(){return this.#n.at(-1)??0}snapshot(){let t=new e;return t.#e=this.#e.map(n=>({...n})),t.#o=this.#o,t.#t=this.#t,t.#s=this.#s,t.#i=this.#i.slice(),t.#n=this.#n,t.#r=this.#r,t}mark(){this.#g={table:this.#e.map(t=>({...t})),original:this.#o,add:this.#t,length:this.length,generation:this.#u},this.#d=!1}dirty(){return this.#d??=this.#a()}getLineCount(){return(this.#r.at(-1)??0)+1}getLine(t){if(t<0||t>=this.getLineCount())return"";let[n,r]=this.#p(t);return this.getText(n,r)}getText(t=0,n=this.length){if(t=this.#c(t),n=Math.max(t,this.#c(n)),t===n)return"";let r=this.#f(t),i=this.#f(n),o=[],a=Math.min(i.piece,this.#e.length-1);for(let s=r.piece;s<=a;s++){let f=we(this.#e,s),c=s===r.piece?r.offset:0,l=s===i.piece?i.offset:f.length;if(l<=c)continue;let u=this.#k(f);o.push(u.slice(f.start+c,f.start+l))}return o.join("")}charAt(t){if(t<0||t>=this.length)return"";let{piece:n,offset:r}=this.#f(t),i=we(this.#e,n);return this.#k(i).charAt(i.start+r)}wordRange(t){t=this.#c(t);let n=this.positionAt(t).line,[r,i]=this.#p(n);if(t=Math.min(t,i),r===i)return{start:r,end:i};this.#h(t)<t&&t++;let o=this.getText(t>r?this.#h(t-1):t,t>r?t:Math.min(i,t+2)),a=String.fromCodePoint(o.codePointAt(0)??0),s=/[\p{L}\p{N}\p{M}_$]/u.test(a)?/[\p{L}\p{N}\p{M}_$]+/u:/\s/u.test(a)?/\s+/u:/[^\p{L}\p{N}\p{M}_$\s]+/u,f=new RegExp(`${s.source}$`,"u"),c=new RegExp(`^${s.source}`,"u"),l=t,u=t;for(;l>r;){let d=this.#h(Math.max(r,l-256)),b=this.getText(d,l).match(f)?.[0].length??0;if(l-=b,l!==d)break}for(;u<i;){let d=this.#h(Math.min(i,u+256)),b=this.getText(u,d).match(c)?.[0].length??0;if(u+=b,u!==d)break}return{start:l,end:u}}positionAt(t){t=this.#c(t);let n=this.#y(t),r=n?this.#b(n-1)+1:0;return{line:n,ch:t-r}}indexAt({line:t,ch:n}){t=this.#m(t);let[r,i]=this.#p(t),o=n===1/0?i-r:Number.isFinite(n)?Math.max(0,Math.trunc(n)):0;return Math.min(r+o,i)}lineRange(t,n=t){return t=this.#m(t),n=this.#m(n),t>n&&([t,n]=[n,t]),{start:this.#p(t)[0],end:this.#p(n)[1]}}insert(t,n){return this.replace(t,t,n)}delete(t,n){return this.replace(t,n,"")}replace(t,n,r){t=this.#c(t),n=Math.max(t,this.#c(n));let i=this.getLineCount(),o=this.positionAt(t).line,a=this.positionAt(n).line,s=this.getText(t,n),f=this.#f(t),c=this.#f(n),l=[];for(let d=0;d<f.piece;d++)l.push(we(this.#e,d));if(f.offset){let d=we(this.#e,f.piece);l.push(this.#x(d.source,d.start,f.offset))}if(r){let d=this.#t.length;this.#t+=r,this.#l(this.#i,r,d),l.push(this.#x("add",d,r.length))}if(c.piece<this.#e.length){let d=we(this.#e,c.piece);c.offset<d.length&&l.push(this.#x(d.source,d.start+c.offset,d.length-c.offset))}for(let d=c.piece+1;d<this.#e.length;d++)l.push(we(this.#e,d));this.#e=this.#v(l),this.#S(),this.#d=void 0;let u=this.positionAt(t+r.length).line;return{start:t,end:n,text:r,removed:s,lineStart:o,lineEnd:Math.max(a,u),lineDelta:this.getLineCount()-i}}reset(t){this.#u++,this.#d=void 0,this.#o=t,this.#s=[],this.#l(this.#s,t,0),this.#t="",this.#i=[],this.#e=t.length?[this.#x("original",0,t.length)]:[],this.#S()}#a(){let t=this.#g;if(this.length!==t.length)return!0;let n=0,r=0;for(let i of this.#e){let o=0;for(;o<i.length;){let a=we(t.table,n),s=Math.min(i.length-o,a.length-r),f=i.start+o,c=a.start+r;if((t.generation!==this.#u||i.source!==a.source||f!==c)&&this.#k(i).slice(f,f+s)!==(a.source==="original"?t.original:t.add).slice(c,c+s))return!0;o+=s,r+=s,r===a.length&&(n++,r=0)}}return!1}#l(t,n,r){let i=n.indexOf(`
`);for(;i!==-1;)t.push(r+i),i=n.indexOf(`
`,i+1)}#f(t){let n=lt(this.#n,t);if(we(this.#n,n)===t)return{piece:n,offset:0};let r=n-1;return{piece:r,offset:t-we(this.#n,r)}}#c(t){return t===1/0?this.length:Number.isFinite(t)?Math.max(0,Math.min(Math.trunc(t),this.length)):0}#h(t){return/[\uDC00-\uDFFF]/u.test(this.charAt(t))&&/[\uD800-\uDBFF]/u.test(this.charAt(t-1))?t-1:t}#m(t){return t===1/0?this.getLineCount()-1:Number.isFinite(t)?Math.max(0,Math.min(Math.trunc(t),this.getLineCount()-1)):0}#y(t){if(t<=0)return 0;if(t>=this.length)return this.#r.at(-1)??0;let n=this.#f(t),r=we(this.#e,n.piece),i=this.#w(r);return we(this.#r,n.piece)+lt(i,r.start+n.offset)-lt(i,r.start)}#b(t){let n=0,r=this.#e.length-1;for(;n<r;){let f=n+r>>1;we(this.#r,f+1)>t?r=f:n=f+1}let i=we(this.#e,n),o=this.#w(i),a=lt(o,i.start),s=t-we(this.#r,n);return we(this.#n,n)+we(o,a+s)-i.start}#p(t){let n=t?this.#b(t-1)+1:0,r=t<this.getLineCount()-1?this.#b(t):this.length;return r>n&&this.charAt(r-1)==="\r"&&r--,[n,r]}#v(t){let n=[];for(let r of t){let i=n.at(-1);i?.source===r.source&&i.start+i.length===r.start?(i.length+=r.length,i.lineBreaks+=r.lineBreaks):n.push(r)}return n}#x(t,n,r){let i=this.#w({source:t}),o=lt(i,n+r)-lt(i,n);return{source:t,start:n,length:r,lineBreaks:o}}#S(){this.#n=[0],this.#r=[0];for(let t of this.#e)this.#n.push((this.#n.at(-1)??0)+t.length),this.#r.push((this.#r.at(-1)??0)+t.lineBreaks)}#k(t){return t.source==="original"?this.#o:this.#t}#w(t){return t.source==="original"?this.#s:this.#i}};function ko(e,t,n=0,r=0){let i={};for(let a in e)a!=="source"&&Object.hasOwn(e,a)&&(i[a]=e[a]);let o={...i,kind:e.kind,start:e.start+n,end:e.end+n,line:e.line+r,get source(){return t.text()}};if(e.error){let a=e.error.position,s={start:a.start+n,end:a.end+n,line:a.line+r,get source(){return t.text()}};o.error=new st(e.error.message,s)}return o}var nn=class{constructor(t){this.changed=t}changed;#e=0;#t=new Map;#i;#n=[];#r=[];#o=0;#s={};#u=[];#g;#d=!1;#a;#l;reset(t,n,r=0,i=0){this.#i=void 0,this.#d=!1,this.#a=void 0,this.#u=[],this.#g=n,this.#r=this.#r.filter(o=>o.end<=r),this.#n=this.#r.filter(o=>o.start>=0&&o.end>o.start);for(let o of this.#t.keys())o>=i&&this.#t.delete(o);this.#h(t,n)}replace(t,n,r){let i=r&&r===this.#g?this.#f(t,n):void 0;if(i&&(this.#t=new Map),!r||typeof r=="function"||r!==this.#g||!this.#d){this.reset(t,r,n.start,n.lineStart),this.#i=i;return}this.#i=i;let o=this.#a,a=(s,f)=>!o||s<=o.start?s:s>=o.end+o.delta?s-o.delta:f?o.end:o.start;this.#a={start:Math.min(o?.start??n.start,a(n.start,!1)),end:Math.max(o?.end??n.end,a(n.end,!0)),delta:(o?.delta??0)+n.text.length-(n.end-n.start),lines:(o?.lines??0)+n.lineDelta},this.#h(t,r)}getLine(t){return this.#i?.get(t)??this.#t.get(t)??[]}getNavigationTokens(){let t=this.#a?.start;return t!==void 0&&(this.#n=this.#n.filter(n=>n.end<=t)),this.#n}getTokenAt(t){if(this.#a&&t>=this.#a.start)return;let n=0,r=this.#r.length-1;for(;n<=r;){let i=n+r>>1,o=this.#r[i];if(!o)return;if(t<o.start)r=i-1;else if(t>o.end)n=i+1;else return o}}#f(t,n){let r=this.#i??this.#t,i=n.lineEnd-Math.max(n.lineDelta,0),o=r.get(n.lineStart)??[],a=r.get(i)??[],s=n.lineDelta?new Map:r,f=n.start-t.lineRange(n.lineStart).start,c=n.lineStart===i?f+n.removed.length:n.removed.length-n.removed.lastIndexOf(`
`)-1,l=t.positionAt(n.start+n.text.length),u=(b,w)=>{if(w.end<=w.start)return;let m=s.get(b)??[],x=m.at(-1);x?.kind===w.kind&&x.end===w.start?x.end=w.end:m.push(w),s.set(b,m)};if(n.lineDelta)for(let[b,w]of r)(b<n.lineStart||b>i)&&s.set(b>i?b+n.lineDelta:b,w);else for(let b=n.lineStart;b<=i;b++)s.delete(b);for(let b of o)u(n.lineStart,{...b,end:Math.min(b.end,f)});let d=o.find(b=>b.start<f&&b.end>=f)??o.find(b=>b.start===f);if(d)for(let b=n.lineStart;b<=l.line;b++)u(b,{start:b===n.lineStart?f:0,end:b===l.line?l.ch:t.getLine(b).length,kind:d.kind});for(let b of a)u(l.line,{...b,start:l.ch+Math.max(b.start-c,0),end:l.ch+b.end-c});return s}#c(){let t=this.#l;this.#l=void 0;try{t?.return()}catch{return}}#h(t,n){let r=++this.#o;if(cancelAnimationFrame(this.#e),this.#e=0,this.#c(),r!==this.#o)return;if(!n){this.#r=[],this.#n=[],this.#t.clear(),this.changed(!0,this.#r,!1);return}let i,o=[],a=[],s=!!this.#a,f={line:-1,start:0,end:0},c=()=>{if(r!==this.#o)return;let l,u=!1;try{if(!this.#l){let b;t instanceof et?b=t:(b=new et,b.reset(typeof t=="string"?t:t()));let w=b.snapshot();i=w;let m,x={id:this.#s,version:r,length:w.length,read:(v,h)=>w.getText(v,h),text:()=>m??=w.getText()};this.#l=typeof n=="function"?n(x.text()):this.#b(x,n,a),s||(this.#r=o,this.#n=[],this.#t.clear())}let d=performance.now()+4;do{let b=this.#l.next();if(l=!!b.done,b.done)break;if(b.value){let w=b.value;o.push(w),!s&&i&&this.#p(i,w,f)}}while(performance.now()<d)}catch{l=!0,u=!0,this.#c()}if(r===this.#o){if(!l){s||this.changed(!1,o,!1),this.#e=requestAnimationFrame(c);return}if(this.#e=0,this.#l=void 0,this.#d=!u,this.#i=void 0,this.#a=void 0,this.#u=u?[]:a,this.#r=o,(s||u)&&(this.#n=[],this.#t.clear(),f.line=-1,i))for(let d of o)this.#p(i,d,f);this.changed(!0,o,u)}};this.#e=requestAnimationFrame(c)}#m(t,n,r){let i=this.#a,o;if(i)for(let a of this.#u){if(a.offset>=i.start)break;o=n.rebase(a,t,0,0),r.push(o)}return o}#y(t,n,r,i){for(;n<t.length;n++){let o=t[n];if(o&&o.offset+i.delta>r&&o.committed>=i.end)break}return n}*#b(t,n,r){let i=this.#a,o=this.#u,a=this.#m(t,n,r);if(a)for(let f of this.#r)f.end<=a.committed&&(yield ko(f,t));let s=0;for(;;){let f=a?.offset??0,c=Math.min(t.length,f+4096);if(i){s=this.#y(o,s,f,i);let u=o[s];u&&(c=Math.min(c,u.offset+i.delta))}if(a=yield*n.resume({source:t,end:c},a),a.done)return;r.push(a),yield void 0;let l=o[s];if(i&&l&&a.offset===l.offset+i.delta&&a.committed>=i.end+i.delta&&n.equivalent(a,l)){for(let u of this.#r)u.start>=l.committed&&(yield ko(u,t,i.delta,i.lines));for(let u=s+1;u<o.length;u++){let d=o[u];d&&r.push(n.rebase(d,t,i.delta,i.lines))}return}}}#p(t,n,r){n.start>=0&&n.end>n.start&&n.end<=t.length&&this.#n.push(n),this.#v(t,n,r)}#v(t,n,r){let i=Math.max(0,n.start),o=n.line,a=Math.min(t.length,n.end);for(;i<a;){r.line!==o&&Object.assign(r,{line:o,...t.lineRange(o)});let s=r,f=Math.min(a,s.end);if(f>i){let l=this.#t.get(o)??[];l.push({start:i-s.start,end:f-s.start,kind:n.highlight??n.kind}),this.#t.set(o,l)}if(s.end>=a)break;let c=t.lineRange(++o).start;if(c<=i)break;i=c}}};var rn={keyword:"var(--cxl-source-keyword, #0d47a1)",operator:"var(--cxl-source-operator, #1976d2)",literal:"var(--cxl-source-literal, #d32f2f)",number:"var(--cxl-source-number, #c2410c)",comment:"var(--cxl-source-comment, #546e7a)",string:"var(--cxl-source-string, #c2410c)",template:"var(--cxl-source-template, var(--cxl-source-string, #c2410c))",regex:"var(--cxl-source-regex, #b33554)",type:"var(--cxl-source-type, #6d4c41)",tag:"var(--cxl-source-tag, #6d4c41)",attribute:"var(--cxl-source-attribute, #0d47a1)",heading:"var(--cxl-source-heading, var(--cxl-source-keyword, #0d47a1))",code:"var(--cxl-source-code, var(--cxl-source-string, #c2410c))",link:"var(--cxl-source-link, var(--cxl-source-keyword, #0d47a1))",blockquote:"var(--cxl-source-blockquote, var(--cxl-source-comment, #546e7a))",emphasis:"var(--cxl-source-emphasis, var(--cxl-source-operator, #1976d2))",strong:"var(--cxl-source-strong, var(--cxl-source-operator, #1976d2))",list:"var(--cxl-source-list, var(--cxl-source-operator, #1976d2))",separator:"var(--cxl-source-separator, var(--cxl-source-operator, #1976d2))",directive:"var(--cxl-source-directive, var(--cxl-source-keyword, #0d47a1))"};var Ot=class{constructor(t=1e3){this.capacity=t}capacity;map=new Map;get(t){return this.map.get(t)}set(t,n){let r=this.map;if(!r.has(t)&&r.size>=this.capacity){let i=r.keys().next().value;i!==void 0&&r.delete(i)}return r.set(t,n),n}[Symbol.iterator](){return this.map.values()}find(t){for(let n of this.map.values())if(t(n))return n}deleteWhere(t){for(let[n,r]of this.map)t(r,n)&&this.map.delete(n)}clear(){this.map.clear()}};function dr(e){return e.endPosition??{line:e.position.line,ch:e.position.ch+e.end-e.start}}function bu(e){let t=e.spans?.at(-1);return t?.endPosition?.line??t?.position.line??e.row}function Ye(e,t){return e.line-t.line||e.ch-t.ch}function wo(e,t,n){return Ye(e,t)<0?t:Ye(e,n)>0?n:e}function ct(){let e=document.createElement("canvas"),t=window.devicePixelRatio||1;e.style.width=`${e.width/t}px`,e.style.height=`${e.height/t}px`;let n=e.getContext("2d");if(!n)throw new Error("Could not acquire context");return{canvas:e,context:n}}function So(e){function t(){let D=getComputedStyle(e),H=e.getRootNode(),B=H instanceof ShadowRoot?H.host:e;return`${e.clientWidth}:${e.clientHeight}:${T.offsetLeft}:${B.scrollTop}:${B.scrollLeft}:${D.font}:${D.lineHeight}:${D.tabSize}:${D.letterSpacing}:${D.wordSpacing}`}function n(D,H,B,_){let Y=J.toString(),j=z.measureText("Mg"),N=(H-(j.fontBoundingBoxAscent+j.fontBoundingBoxDescent))/2+j.fontBoundingBoxAscent;return{text:Y,baseline:N,y:D,height:H,chars:B,hasTabs:Y.includes("	"),endIndex:J.endOffset-1,startIndex:J.startOffset,lineIndex:_}}function r(D,H){let B=k.length;J.setStart(k,0),J.setEnd(k,B);let _=J.getClientRects(),Y=0;H+=T.getBoundingClientRect().y;for(let F of _){if(H<F.bottom)break;Y++}let j=0,C=B-1,N=0,P=_.item(Y);if(!P){D.wrapped=_[0]?.top!==_[_.length-1]?.top;return}for(;j<=C;){let F=j+C>>1,V=o(F);if(V.bottom<P.top)j=F+1;else if(V.top>P.bottom)C=F-1;else if(0<V.left)C=F-1;else if(0>V.right)j=F+1;else break}return j<=B-1&&(N=j),[N,Y]}function i(D,H){for(let B of D.lines)if(B.y<=H&&B.y+B.height>H)return[B.startIndex,B.lineIndex];return r(D,H)}function o(D){return Q.setStart(k,D),Q.setEnd(k,D+1),Q.getBoundingClientRect()}function a(D,H,B,_){ae||(ve=e.getBoundingClientRect(),G=T.getBoundingClientRect(),ae=!0);let Y=-1,j=-1,C=0,N,P=D,F=[];J.setStart(k,D);do{N=o(P),N.height>C&&(C=N.height);let V=N.x-ve.x;if(j===-1)j=N.y,Y=j-G.y;else if(N.y!==j)break;F.push({y:Y,x:V,width:N.width,height:N.height,line:B})}while(++P<H);return J.setEnd(k,P),n(Y,C,F,_)}function s(D,H){let{text:B,lines:_}=D;k.textContent=B||" ";let Y=e.offsetHeight+H,j=H?i(D,H):[0,0];if(!j)return;let C=j[0],N=j[1],P=B.length,F=[],V=C;for(;V<P;){let X=_.get(N);if(X){if(X.y+X.height>H&&F.push(X),X.y>Y)break;V=X.endIndex+1,N++;continue}let ne=a(V,P,D.row,N);if(F.push(_.set(N,ne)),ne.y>Y)break;V=ne.endIndex+1,N++}return F}function f(D,H){let B=q.get(H);if(B?.text===D)return B;let _=new Ot;return k.textContent=D||" ",q.set(H,{lines:_,tokens:[],height:T.offsetHeight,width:T.offsetWidth,text:D,row:H,offsetTop:0})}function c(D,H,B=[],_){let Y=f(H,D);Y.tokens=B,Y.spans=_;let j=U;return Y.offsetTop=j,K.push(Y),U+=Y.height,{offsetLeft:0,offsetWidth:Y.width,offsetHeight:Y.height,offsetTop:j}}function l(D){ee=!1,U=0,ie=D,K.length=0}function u(){let D=window.devicePixelRatio||1,H=e.clientWidth*D,B=e.clientHeight*D;H!==z.canvas.width||B!==z.canvas.height?($.style.width=`${H/D}px`,$.style.height=`${B/D}px`,z.canvas.width=H,z.canvas.height=B,z.scale(D,D)):z.clearRect(0,0,$.width,$.height),M(),ve=e.getBoundingClientRect(),G=T.getBoundingClientRect(),ae=!0,te=!1}function d(D,H,B,_){z.fillStyle=!pe&&_?Ne[_]??de:de,z.fillText(D,H,B)}function b(D,H,B){let _=B+H.y+H.baseline;function Y(N,P,F){let V=D.text.slice(N,P),X=0;if(H.hasTabs){let ne;for(;(ne=V.indexOf("	",X))!==-1;)ne>X&&d(V.slice(X,ne),m(H,N+X),_,F),X=ne+1}X<V.length&&d(V.slice(X),m(H,N+X),_,F)}let j=H.startIndex,C=H.endIndex+1;for(let N of D.tokens){if(N.end<=j)continue;if(N.start>=C)break;let P=Math.max(j,N.start);P>j&&Y(j,P);let F=Math.min(C,N.end);Y(P,F,N.kind),j=F}j<C&&Y(j,C)}function w(D){let H=le=D;W.clear(),Z.replaceChildren(),ae=!1,te?u():z.clearRect(0,0,$.width,$.height);let B=z.canvas.height;for(let _ of K){let Y=s(_,-D);if(H+_.height>0&&H<e.clientHeight&&W.set(_,Y?.filter(j=>H+j.y+j.height>0&&H+j.y<e.clientHeight)??[]),D=0,Y)for(let j of Y)b(_,j,H);for(let j of _.spans??[]){if(!j.endPosition)continue;let C=Y?.find(F=>j.start>=F.startIndex&&j.start<=F.endIndex),N=C?.chars[j.start-C.startIndex];if(!N||H+N.y+N.height<=0||H+N.y>=e.clientHeight)continue;let P=ke("span");P.setAttribute("part","fold-placeholder"),P.setAttribute("role","img"),P.setAttribute("aria-label",`Collapsed code at line ${j.position.line+1}`),P.textContent="\u2026",P.style.cssText=`position:absolute;left:${N.x}px;top:${H+N.y}px;width:${N.width}px;height:${N.height}px`,Z.append(P)}if(H+=_.height,H>B)break}re=t(),ee=!0}function m(D,H){let B=H-D.startIndex;if(B<=0)return D.chars[0]?.x??0;if(B>=D.chars.length){let _=D.chars[D.chars.length-1];return _?_.x+_.width:0}return D.chars[B]?.x??0}function x(D,H){let B=H-D.startIndex;return D.chars[Math.min(Math.max(B,0),D.chars.length-1)]?.width??1}function v(D,H){if(!D.spans)return{line:D.row,ch:H};if(H<D.text.length){for(let _ of D.spans)if(H>=_.start&&H<_.end)return _.endPosition?_.position:{line:_.position.line,ch:_.position.ch+H-_.start}}let B=D.spans.at(-1);return B?dr(B):{line:D.row,ch:0}}function h(D,H){if(!D.spans)return D.row===H.line?H.ch:void 0;for(let B of D.spans){let _=dr(B);if(Ye(H,B.position)>=0&&Ye(H,_)<=0)return B.endPosition?Ye(H,_)===0?B.end:B.start:B.start+H.ch-B.position.ch}}function p(D,H,B,_,Y){return{x:B?m(B,H):_,y:D.offsetTop+(Y?(B?.lineIndex??0)*Y:B?.y??0),width:B?x(B,H):z.measureText(" ").width,height:Y??B?.height??D.height,line:D.row}}function g(D,H,B){for(let _ of K){let Y=h(_,D);if(Y===void 0)continue;let j=B&&Y>0?Y-1:Y,C=Y===_.text.length,N=_.lines.find(P=>j>=P.startIndex&&(j<=P.endIndex||C&&Y===P.endIndex+1));if(!N&&_.text.length){k.textContent=_.text;let P=o(Math.min(j,_.text.length-1)),F=P.y-T.getBoundingClientRect().y;return{x:P.x-e.getBoundingClientRect().x+(C||j!==Y?P.width:0),y:_.offsetTop+(H?Math.floor((F+P.height/2)/H)*H:F),width:P.width,height:H??P.height,line:D.line}}return{...p(_,Y,N,T.offsetLeft,H),line:D.line}}}function y(D){for(let[H,B]of W){let _=h(H,D);if(_===void 0)continue;let Y=B.find(j=>_>=j.startIndex&&(_<=j.endIndex||_===H.text.length&&_===j.endIndex+1));return!Y&&H.text.length?void 0:p(H,_,Y,T.offsetLeft)}}function S(D,H){let B=[...W];if(H){let P=y(H);if(!P)return;for(let[F,V]of B){if(h(F,H)===void 0)continue;let X=V.find(oe=>F.offsetTop+oe.y===P.y);if(!X)return v(F,0);let ne=T.offsetLeft+(e.clientWidth-T.offsetLeft)*D,se=X.chars.findIndex(oe=>oe.x+oe.width/2>=ne);return v(F,se<0?X.endIndex+1:X.startIndex+se)}return}let _=B.filter(([P])=>P.offsetTop+le>=0&&P.offsetTop+le+P.height<=e.clientHeight),Y=(_.length?_:B).flatMap(([P,F])=>F.length?F.map(V=>({row:P,start:V.startIndex,end:V.endIndex+1,y:P.offsetTop+V.y+le,height:V.height})):[{row:P,start:0,end:0,y:P.offsetTop+le,height:P.height}]),j=Y.filter(P=>P.y>=0&&P.y+P.height<=e.clientHeight),C=j.length?j:Y,N=D===0?C[0]:D===1?C.at(-1):C.reduce((P,F)=>!P||Math.abs(F.y+F.height/2-e.clientHeight/2)<Math.abs(P.y+P.height/2-e.clientHeight/2)?F:P,void 0);return N&&v(N.row,D===1?N.end:N.start)}function O(D,H,B=K,_=j=>j.lines,Y=0){let j=[];if(Ye(D,H)===0)return j;for(let C of B){if(C.row>H.line||bu(C)<D.line)continue;if(!C.text.length&&C.row>=D.line&&C.row<=H.line){j.push({x:Y,y:C.offsetTop,width:2,height:C.height,line:C.row,start:0,end:0});continue}let N=C.spans??[{start:0,end:C.text.length,position:{line:C.row,ch:0}}];for(let P of N){let F=dr(P);if(Ye(H,P.position)<=0||Ye(D,F)>=0)continue;let V=P.endPosition?P.start:P.start+(D.line===P.position.line?Math.max(0,D.ch-P.position.ch):0),X=P.endPosition?P.end:P.start+(H.line===P.position.line?Math.min(P.end-P.start,H.ch-P.position.ch):P.end-P.start);for(let ne of _(C)){let se=Math.max(V,ne.startIndex),oe=Math.min(X,ne.endIndex+1);if(oe<=se)continue;let ce=m(ne,se),he=wo(v(C,se),D,H),xe=wo(v(C,oe),D,H);j.push({x:ce,y:C.offsetTop+ne.y,width:Math.max(2,m(ne,oe)-ce),height:ne.height,line:he.line,start:he.ch,end:xe.ch,...he.line!==xe.line?{endLine:xe.line}:{}})}}}return j}function E(D,H,B){I(),q.deleteWhere((_,Y)=>B?Y>=D:Y>=D&&Y<=H)}function A(){I(),te=!0,q.clear()}function I(){ee=!1}function R(D){nt=D,M()}function M(){let D=getComputedStyle(e);z.font=D.font,de=D.color,pe=matchMedia("(forced-colors: active)").matches,z.fillStyle=de,z.textBaseline="alphabetic",Ne=Object.fromEntries(Object.entries({...rn,...nt}).map(([H,B])=>(L.style.color="",L.style.color=B,[H,getComputedStyle(L).color||de])))}let{canvas:$,context:z}=ct();$.setAttribute("part","text");let L=ke("span");L.style.display="none",e.append(L);let k=new Text,T=ke("div",{id:"measure"},k),Z=ke("div");Z.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden";let Q=document.createRange(),J=document.createRange(),q=new Ot,K=[],W=new Map,U=0,ee=!1,re="",ie=0,te=!0,ae=!1,le=0,de="",pe=!1,Ne={},nt={},ve,G;return{begin:l,canvas:z.canvas,commit:w,getCaret:g,getVisibleCaret:y,getVisibleParts:D=>W.get(D),getVisiblePosition:S,getVisibleSelectionRects:(D,H)=>O(D,H,W.keys(),B=>W.get(B)??[],T.offsetLeft),getPosition:v,getSelectionRects:O,invalidate:E,invalidateGeometry:I,measureElement:T,foldHost:Z,resize:A,setTokenColors:R,updateStyles:M,renderLine:c,lineCache:q,toRender:K,get firstVisibleLine(){return ie},get offsetY(){return le},get measured(){return ee&&re===t()}}}function $o(e,t){function n(){b.clearRect(0,0,b.canvas.width,b.canvas.height),b.fillStyle=p;for(let A of g)b.fillRect(A.x,A.y,A.width,A.height);if(S){b.fillStyle=v;for(let A of y){if(b.fillRect(A.x,A.y,A.width,A.height),m.type!=="block"||!A.width||!A.height)continue;let I=window.devicePixelRatio||1;w.canvas.width=Math.ceil(A.width*I),w.canvas.height=Math.ceil(A.height*I),w.drawImage(t,A.x*I,A.y*I,w.canvas.width,w.canvas.height,0,0,w.canvas.width,w.canvas.height),w.globalCompositeOperation="source-in",w.fillStyle=h,w.fillRect(0,0,w.canvas.width,w.canvas.height),b.drawImage(w.canvas,A.x,A.y,A.width,A.height)}}}function r(A,I,R){l(),y=A.map(M=>{let $=(m.type==="block"?M.width:x)|0,z=M.x|0;return{x:R?Math.min(z,Math.max(0,Math.floor(d.width/(window.devicePixelRatio||1))-$)):z,y:M.y+I|0,width:$,height:M.height|0,line:M.line}}),E=y.at(-1)??E,y.length&&c()}function i(A,I){g=A.map(R=>({...R,y:R.y+I})),n()}function o(A=e.clientWidth,I=e.clientHeight){let R=window.devicePixelRatio||1,M=A*R,$=I*R;(M!==b.canvas.width||$!==b.canvas.height)&&(d.style.width=`${A}px`,d.style.height=`${I}px`,b.canvas.width=M,b.canvas.height=$,b.scale(R,R)),s(),n()}function a(A){let I=m.interval;Object.assign(m,A),A.interval&&A.interval!==I&&O&&c()}function s(){let A=getComputedStyle(e);v=A.caretColor==="auto"?A.color:A.caretColor,w.canvas.width=w.canvas.height=1,w.fillStyle=v,w.fillRect(0,0,1,1);let[I=0,R=0,M=0]=Array.from(w.getImageData(0,0,1,1).data).slice(0,3).map($=>{let z=$/255;return z<=.04045?z/12.92:((z+.055)/1.055)**2.4});h=.2126*I+.7152*R+.0722*M>.179?"black":"white",p=A.getPropertyValue("--cxl-source-selection")||"rgba(0, 120, 215, 0.35)"}function f(){S=!S,n()}function c(){l(),S=!0,n(),O=window.setInterval(f,m.interval)}function l(){O&&clearInterval(O),O=void 0,S=!1,n()}function u(){g=[],y=[],l()}let{canvas:d,context:b}=ct(),{context:w}=ct();d.setAttribute("part","cursor");let m={type:"text",interval:500},x=window.devicePixelRatio>=2?2:1,v="currentColor",h="white",p="rgba(0, 120, 215, 0.35)",g=[],y=[],S=!1,O,E={x:0,y:0,width:0,height:0,line:0};return s(),{canvas:d,resize:o,setPositions:r,setSelection:i,setOptions:a,updateStyles:s,clear:u,hideCaret:l,get bounds(){let A=e.getBoundingClientRect();return new DOMRect(A.left+E.x,A.top+E.y,E.width,E.height)},get line(){return E.line}}}var on=class{constructor(t){this.textCanvas=t}textCanvas;getCharacterAtPosition(t,n){let r=this.#e(n-this.textCanvas.offsetY);if(!r?.part)return;let i=r.part.chars.find(o=>t<o.x+o.width);return i&&{char:i,lineData:r.sourceLine,y:r.top+i.y}}getCaretAtPosition(t,n,r=!1){let{canvas:i,offsetY:o}=this.textCanvas,a=r&&t>=0&&n>=0&&t<i.offsetWidth?i.offsetHeight:-1/0,s=n<a,f=this.#e(n-o,s?a-o:void 0);if(!f)return;let{part:c,sourceLine:l,top:u}=f;if(!c){let v=this.textCanvas.getPosition(l,l.text.length),h=this.textCanvas.getCaret(v);return{position:v,x:h?.x??0,y:h?.y??u,height:l.height,line:l.row}}let d=c.chars.findIndex(v=>t<v.x+v.width),b=d===-1?c.chars.length-1:d,w=c.chars[b];if(!w)return;let m=t<w.x+w.width/2,x=c.startIndex+b+(m?0:1);return{position:this.textCanvas.getPosition(l,x),x:m?w.x:w.x+w.width,y:u+c.y,height:w.height,line:l.row,wrapEnd:s&&x===c.endIndex+1&&x<l.text.length}}#e(t,n){for(let i of this.textCanvas.toRender){let o=i.offsetTop;if(t<o)return this.#i(i,!0);if(t<o+i.height){let a=t-o;if(n!==void 0){let f=this.#t(i,a,o+i.height>n);if(f)return f}return{part:i.lines.find(f=>a>=f.y&&a<=f.y+f.height),sourceLine:i,top:o}}if(o+this.textCanvas.offsetY>this.textCanvas.canvas.offsetHeight)return this.#i(i,!1)}let r=this.textCanvas.toRender.at(-1);return r&&this.#i(r,!1)}#t(t,n,r){let i=t.offsetTop,o=t.lines.find(()=>!0);if(!(o?o.startIndex!==0||o.endIndex+1<t.text.length:t.wrapped))return o&&r?{part:o,sourceLine:t,top:i}:void 0;let s=this.textCanvas.getVisibleParts(t);if(!s?.length){let l=this.textCanvas.toRender,u=l.indexOf(t);for(let[d,b]of[[l[u-1],-1],[l[u+1],0]]){if(!d)continue;let w=this.textCanvas.getVisibleParts(d);if(!w)continue;let m=w.at(b);if(m||!d.text.length)return{part:m,sourceLine:d,top:d.offsetTop}}}let f,c=1/0;for(let l of s??[]){let u=Math.max(0,l.y-n,n-l.y-l.height);if(u<c&&(f=l,c=u,!u))break}return{part:f,sourceLine:t,top:i}}#i(t,n){let r=[...t.lines];return{part:r[n?0:r.length-1],sourceLine:t,top:t.offsetTop}}};function Eo(e,t,n,r){let i=a=>Number.isSafeInteger(a)&&a>=0&&a<=e.length;function o(a,s,f=!1){let c=Math.max(a.x,0),l=Math.max(a.y+t.offsetY,0),u=Math.min(a.x+(f?0:a.width),n.clientWidth),d=Math.min(a.y+t.offsetY+a.height,n.clientHeight);if(!(d<=l||(f?u<c:u<=c)))return{x:s.x+c,y:s.y+l,width:u-c,height:d-l}}return{caret(a){if(!i(a))return{status:"invalid"};if(r.hiddenAt(a))return{status:"folded"};if(!n.isConnected||!t.measured||!n.clientWidth||!n.clientHeight)return{status:"unmeasured"};let s=t.getVisibleCaret(e.positionAt(a)),f=s&&o(s,n.getBoundingClientRect(),!0);return f?{status:"visible",bounds:f}:{status:"offscreen"}},fragments({start:a,end:s}){if(!i(a)||!i(s)||!n.isConnected||!t.measured)return[];a>s&&([a,s]=[s,a]);let f=n.getBoundingClientRect();return t.getVisibleSelectionRects(e.positionAt(a),e.positionAt(s)).flatMap(c=>{let l=o(c,f);return l?[{...l,start:e.indexAt({line:c.line,ch:c.start}),end:e.indexAt({line:c.endLine??c.line,ch:c.end})}]:[]})}}}function xu(e){return Le(t=>{let n=r=>t.next({start:r.updateRangeStart,end:r.updateRangeEnd,text:r.text,selectionStart:r.selectionStart,selectionEnd:r.selectionEnd});e.addEventListener("textupdate",n),t.signal.subscribe(()=>e.removeEventListener("textupdate",n))})}function yu(e,t){return Le(n=>{let r=()=>n.next(t());e.addEventListener("input",r),n.signal.subscribe(()=>e.removeEventListener("input",r))})}function vu(e,t,n){let r=new n,i=Ao(t);i.tabIndex=-1,i.setAttribute("aria-hidden","true");let o=0,a="";return e.editContext=r,{clipboardElement:i,element:e,kind:"edit-context",connect(){e.editContext=r,t.append(i)},dispose(){e.editContext===r&&(e.editContext=null),i.remove()},updates:xu(r).map(s=>(a=a.slice(0,s.start)+s.text+a.slice(s.end),{start:o+s.start,end:o+s.end,text:s.text,selectionStart:o+s.selectionStart,selectionEnd:o+s.selectionEnd})),focus:()=>e.focus(),setBounds(s){r.updateControlBounds(s),r.updateSelectionBounds(s)},sync(s,f,c,l){a!==s&&r.updateText(0,a.length,s),a=s,o=l,r.updateSelection(f,c)}}}function Ao(e){let t=document.createElement("textarea");return t.id="input",t.autocapitalize="off",t.setAttribute("autocorrect","off"),t.autocomplete="off",t.spellcheck=!1,e.append(t),t}function ku(e){let t=Ao(e);t.setAttribute("aria-label","Source editor");let n=0,r="";return{clipboardElement:t,element:t,kind:"textarea",connect:()=>e.append(t),dispose:()=>t.remove(),updates:yu(t,()=>{let i=t.value,o=0;for(;o<r.length&&o<i.length&&r.charCodeAt(o)===i.charCodeAt(o);)o++;let a=r.length,s=i.length;for(;a>o&&s>o&&r.charCodeAt(a-1)===i.charCodeAt(s-1);)a--,s--;let f={start:n+o,end:n+a,text:i.slice(o,s),selectionStart:n+t.selectionStart,selectionEnd:n+t.selectionEnd};return r=i,f}),focus:()=>t.focus({preventScroll:!0}),setBounds(i){t.style.left=`${i.left}px`,t.style.top=`${i.top}px`},sync(i,o,a,s){r=i,n=s,t.value!==r&&(t.value=r),t.setSelectionRange(o,a)}}}function Oo(e,t){let n=window.EditContext;return n?vu(e,t,n):ku(t)}var bi={javascript:()=>Promise.resolve().then(()=>(xr(),br)),typescript:()=>Promise.resolve().then(()=>(Er(),$r)),jsx:()=>Promise.resolve().then(()=>(xr(),br)),tsx:()=>Promise.resolve().then(()=>(Er(),$r)),html:()=>Promise.resolve().then(()=>(Ea(),$a)),xml:()=>Promise.resolve().then(()=>(Ua(),Wa)),json:()=>Promise.resolve().then(()=>(is(),rs)),gb:()=>Promise.resolve().then(()=>(Ss(),ws)),markdown:()=>Promise.resolve().then(()=>(Zs(),Ys)),basic:()=>Promise.resolve().then(()=>(bl(),ml)),shell:()=>Promise.resolve().then(()=>(Jl(),Xl)),python:()=>Promise.resolve().then(()=>(lc(),sc)),go:()=>Promise.resolve().then(()=>(bc(),mc)),rust:()=>Promise.resolve().then(()=>(Ac(),Ec))},xi=new Map,Ag={js:"javascript",mjs:"javascript",cjs:"javascript",node:"javascript",ecmascript:"javascript",ts:"typescript",md:"markdown",sh:"shell",bash:"shell",cmd:"shell",py:"python",golang:"go"};function yi(e){if(!Object.hasOwn(bi,e))return Promise.resolve(void 0);if(!xi.size){let t=new Map,n=i=>{let o=i.toLowerCase();return t.get(Ag[o]??o)},r=Promise.all(Object.entries(bi).map(async([i,o])=>{let a={resolveLanguage:n,jsx:i==="jsx"||i==="tsx"};t.set(i,(await o()).highlight(a))}));for(let i of Object.keys(bi))xi.set(i,r.then(()=>t.get(i)))}return xi.get(e)??Promise.resolve(void 0)}var Bt=class e extends ot{mode="text";highlighter;tokenColors={};activeHighlighter;buffer=new et;highlight=new nn((t,n,r)=>this.highlighted(t,n,r));initialized=!1;tokens=[];modeVersion=0;explicitText=!1;static{$t(e,{tagName:"c-code",init:[Et("mode"),qe("highlighter"),qe("tokenColors")],augment:[Be(`
:host {
	display: block;
	font-family: var(--cxl-font-monospace, monospace);
	overflow: auto;
	box-sizing: border-box;
}
pre {
	box-sizing: border-box;
	font: inherit;
	margin: 0;
	white-space: pre-wrap;
	word-break: break-word;
}
code { font: inherit; }
@media (forced-colors: active) {
	span { color: CanvasText !important; }
}
`),t=>{let n=t.initializeRenderer();return t.initialized=!0,t.resetRenderer(),t.highlight.reset(t.buffer,t.activeHighlighter),t.setAttribute("role","code"),ye(n??Fe,ye(Ve(void 0),wt(t,{childList:!0,subtree:!0,characterData:!0})).takeWhile(()=>!t.explicitText).tap(()=>t.resetText(t.textContent)),Ke(t,"mode").tap(()=>t.updateHighlighter()),Ke(t,"highlighter").tap(()=>t.updateHighlighter()),Ke(t,"tokenColors").tap(()=>t.colorsChanged()))}]})}getText(t,n){return t===void 0?this.buffer.getText():n===void 0?this.buffer.getText(t):this.buffer.getText(t,n)}setText(t){this.explicitText=!0,this.resetText(t)}getTokenAt(t){return this.highlight.getTokenAt(t)}initializeRenderer(){this.content=ke("code"),this.pre=ke("pre",{},this.content),this.shadowRoot?.append(this.pre)}resetRenderer(){this.content.textContent=this.buffer.getText()}replaced(t){this.resetRenderer()}highlighted(t,n,r=!1){this.tokens=n,t&&this.activeHighlighter&&this.renderTokens(n)}colorsChanged(){this.activeHighlighter&&this.renderTokens(this.tokens)}renderTokens(t){let n=this.buffer.getText(),r=document.createDocumentFragment(),i=0,o=a=>{let s=r.lastChild;s instanceof Text?s.appendData(a):r.append(document.createTextNode(a))};for(let a of t){let s=Math.max(i,a.start),f=Math.min(n.length,a.end);if(s>i&&o(n.slice(i,s)),f>s){let c=n.slice(s,f),l=this.tokenColors[a.highlight??a.kind]??rn[a.highlight??a.kind];if(l){let u=ke("span");u.style.color=l,u.textContent=c,r.append(u)}else o(c)}i=Math.max(i,f)}i<n.length&&o(n.slice(i)),this.content.replaceChildren(r)}rendered(){}reset(){}replace(t,n,r){this.explicitText=!0;let i=this.buffer.replace(t,n,r);return this.replaced(i),this.highlight.replace(this.buffer,i,this.activeHighlighter),i}resetText(t){this.buffer.reset(t),this.reset(),this.initialized&&(this.resetRenderer(),this.highlight.reset(this.buffer,this.activeHighlighter))}updateHighlighter(){let t=++this.modeVersion;this.activeHighlighter=this.highlighter,this.resetRenderer(),this.highlight.reset(this.buffer,this.activeHighlighter),!(this.highlighter||this.mode==="text")&&yi(this.mode).then(n=>{t!==this.modeVersion||!this.isConnected||(this.activeHighlighter=n,this.resetRenderer(),this.highlight.reset(this.buffer,n))},()=>{})}};var Tc=new WeakSet;function jc(e){return Tc.has(e)}function wi(e){return Tc.add(e),e}function tt(e,...t){let n=ke("div",void 0,...t);return n.setAttribute("part",e),n}var vi=class{element=tt("gutter line-numbers");constructor(){this.element.ariaHidden="true"}render({lines:t,lineCount:n,offset:r}){this.element.style.width=`${String(n).length+1}ch`,this.element.replaceChildren(...t.map(i=>{let o=tt("gutter-element line-number");return o.textContent=String(i.row+1),Si(o,i,r),o}))}},ki=class{element=tt("gutter-group markers");changes;#e=new WeakMap;#t=new Map;#i=new Map;#n=new Map;#r=new $e;constructor(){this.changes=this.#r}lineInfo(t){t=Oc(t);let n=this.#n.get(t);return{line:t,gutterMarkers:n?Object.fromEntries(n):void 0}}setGutterMarker(t,n,r){t=Oc(t);let i=this.#n.get(t),o=i?.get(n);if(!(r?o===r:!o)){if(o&&this.#e.get(o)?.remove(),r){let a=i??new Map;o||this.#i.set(n,(this.#i.get(n)??0)+1),a.set(n,r),this.#n.set(t,a)}else i&&(i.delete(n),this.#s(n),i.size||this.#n.delete(t));this.#r.next()}}render({lines:t,offset:n,viewportHeight:r}){this.element.replaceChildren();for(let i of this.#i.keys()){let o=this.#o(i);for(let a of t){let s=this.#n.get(a.row)?.get(i);if(!s)continue;let f=this.#e.get(s);f||(f=tt("gutter-element",s),this.#e.set(s,f)),Si(f,a,n,r),o.append(f)}this.element.append(o)}}replaced(t){let n=t.lineStart+Og(t.removed),r=new Map;for(let[i,o]of this.#n){if(i>t.lineStart&&i<=n){for(let a of o.keys())this.#s(a);continue}r.set(i>n?i+t.lineDelta:i,o)}this.#n.clear();for(let[i,o]of r)this.#n.set(i,o)}reset(){this.#t.clear(),this.#i.clear(),this.#n.clear(),this.element.replaceChildren()}#o(t){let n=this.#t.get(t);return n||(n=tt(`gutter ${t}`),n.dataset.gutter=t,this.#t.set(t,n)),n.replaceChildren(),n}#s(t){let n=this.#i.get(t);!n||n===1?(this.#i.delete(t),this.#t.get(t)?.remove(),this.#t.delete(t)):this.#i.set(t,n-1)}};function Og(e){let t=0;for(let n of e)n===`
`&&t++;return t}function Oc(e){return Number.isFinite(e)?Math.max(0,Math.trunc(e)):0}function Si(e,t,n,r=1/0){let i=t.offsetTop+n;e.style.top=`${i}px`,e.style.height=`${t.height}px`,e.inert=i>=r||i+t.height<=0}function Tg(){return wi(new vi)}function jg(){return wi(new ki)}function Cg(e){let t=tt("gutter fold-gutter");t.className="source-fold-gutter";let n=new Map;return wi({element:t,changes:e.onChange,render({lines:r,offset:i,viewportHeight:o}){let a=new Map;for(let s of r){let f=e.range(s.row);if(!f)continue;let c=n.get(s.row);if(!c){let u=ke("button",{type:"button"});u.onpointerdown=d=>d.stopPropagation(),u.onkeydown=d=>d.stopPropagation(),u.onclick=()=>e.toggle(s.row),c=tt("gutter-element fold-toggle",u)}let l=c.firstElementChild;l&&(l.textContent=f.closed?"\u25B8":"\u25BE",l.setAttribute("aria-expanded",String(!f.closed)),l.setAttribute("aria-label",`${f.closed?"Expand":"Collapse"} fold at line ${s.row+1}`)),Si(c,s,i,o),a.set(s.row,c)}for(let[s,f]of n)a.has(s)||f.remove();for(let s of a.values())s.parentElement!==t&&t.append(s);n=a},reset(){n.clear(),t.replaceChildren()}})}function Cc(e,t){return Number.isSafeInteger(e)&&e>=0&&e<=t}var _n=class{constructor(t,n,r){this.buffer=t;this.cursorLine=n;this.changed=r}buffer;cursorLine;changed;onChange=new $e;#e=[];#t=[];get ranges(){return this.#e.map(t=>({...t}))}get hasHiddenLines(){return this.#t.length>0}get visibleCount(){return this.buffer.getLineCount()-(this.#t.at(-1)?.removed??0)}lineAt(t){t=Math.max(0,Math.min(Math.trunc(t),this.visibleCount-1));let n=0,r=this.#t.length;for(;n<r;){let i=n+r>>1;(this.#t[i]?.row??1/0)<t?n=i+1:r=i}return t+(this.#t[n-1]?.removed??0)}rowAt(t){let n=0,r=this.#t.length;for(;n<r;){let o=n+r>>1;(this.#t[o]?.start??1/0)<=t?n=o+1:r=o}let i=this.#t[n-1];return i&&t<=i.end?i.row:t-(i?.removed??0)}hiddenAt(t){let n=this.#t[this.#i(t)-1];return n&&t<n.to?n:void 0}spans(t){if(!this.#t.length)return;let n=this.buffer.indexAt({line:t,ch:0}),r=n+this.buffer.getLine(t).length,i=this.#i(n);if((this.#t[i]?.from??1/0)>r)return;let o=[];for(let a=this.#t[i];a&&a.from<=r;a=this.#t[++i])a.from>n&&o.push({start:n,end:a.from}),o.push({start:a.from,end:a.to,folded:!0}),n=a.to,r=this.buffer.indexAt({line:this.buffer.positionAt(n).line,ch:1/0});return n<r&&o.push({start:n,end:r}),o}indexAt(t,n){let r=this.spans(t);if(!r)return this.buffer.indexAt({line:t,ch:n});n=Math.max(0,n);for(let i of r){let o=i.folded?1:i.end-i.start;if(n<o)return i.start+(i.folded?0:n);n-=o}return r.at(-1)?.end??0}columnAt(t){let n=this.buffer.positionAt(t),r=this.spans(this.lineAt(this.rowAt(n.line)));if(!r)return n.ch;let i=0;for(let o of r){if(t<=o.end)return i+(o.folded?+(t===o.end):t-o.start);i+=o.folded?1:o.end-o.start}return i}reveal(t){this.hiddenAt(t)&&this.#r(n=>n.closed&&t>n.start&&t<n.end,!1)}range(t){let n=this.#n(t);return n&&{...n}}toggle(t=this.cursorLine()){let n=this.#n(t);n&&this.#r(r=>r===n,!n.closed)}open(t=this.cursorLine()){this.#r(n=>n.closed&&t>=n.line&&t<=n.endLine,!1)}close(t=this.cursorLine()){let n=this.#n(t);n&&this.#r(r=>r===n,!0)}openAll(){this.#r(()=>!0,!1)}closeAll(){this.#r(()=>!0,!0)}update(t){let n=[],r=new Map(this.#e.map(a=>[`${a.start}:${a.end}`,a.closed])),i=new Set,o=[];for(let a of t){if(!Number.isSafeInteger(a.start)||!Number.isSafeInteger(a.end)||a.start<0||a.end<a.start||a.end>this.buffer.length)continue;let s=a.foldStart??0,f=a.foldEnd??0;if(!(!Cc(s,t.length)||!Cc(f,t.length))){for(let c=0;c<s;c++)n.push(a);for(let c=0;c<f;c++){let l=n.pop();if(!l)break;let u=this.buffer.positionAt(l.start).line,d=this.buffer.positionAt(Math.max(a.start,a.end-1)).line;if(d<=u)continue;let b=l===a?l.start:l.end,w=l===a?a.end:a.start;if(w<=b)continue;let m=`${b}:${w}`;i.has(m)||(i.add(m),o.push({start:b,end:w,line:u,endLine:d,closed:r.get(m)??!1}))}}}o.sort((a,s)=>a.start-s.start||s.end-a.end),!(o.length===this.#e.length&&o.every((a,s)=>{let f=this.#e[s];return f?.start===a.start&&f.end===a.end&&f.line===a.line&&f.endLine===a.endLine&&f.closed===a.closed}))&&(this.#e=o,this.#o())}replaced(t){let n=t.text.length-(t.end-t.start);this.#e=this.#e.flatMap(r=>{if(!r.closed&&t.start>=r.start&&t.end<=r.end){let i=r.endLine+t.lineDelta;return i>r.line?[{...r,end:r.end+n,endLine:i}]:[]}return t.start<r.end&&t.end>=r.start?[]:t.end<r.start?[{...r,start:r.start+n,end:r.end+n,line:r.line+t.lineDelta,endLine:r.endLine+t.lineDelta}]:[r]}),this.#o()}reset(){this.#e=[],this.#o(!0)}#i(t){let n=0,r=this.#t.length;for(;n<r;){let i=n+r>>1;(this.#t[i]?.from??1/0)<t?n=i+1:r=i}return n}#n(t){if(!Number.isSafeInteger(t))return;let n=0,r=this.#e.length;for(;n<r;){let o=n+r>>1;(this.#e[o]?.line??1/0)<t?n=o+1:r=o}let i=this.#e[n];return i?.line===t?i:void 0}#r(t,n){let r=this.#e.map(i=>!t(i)||i.closed===n?i:{...i,closed:n});r.some((i,o)=>i!==this.#e[o])&&(this.#e=r,this.#o())}#o(t=!1){let n=this.#t;this.#t=[];let r=0;for(let s of this.#e){if(!s.closed)continue;let f=this.#t.at(-1),c=this.buffer.positionAt(s.end).line;if(f&&s.start<f.to){f.to=Math.max(f.to,s.end),c>f.end&&(r+=c-f.end,f.end=c,f.removed=r);continue}let l=s.line-r;r+=c-s.line,this.#t.push({start:s.line+1,end:c,row:l,removed:r,from:s.start,to:s.end})}let i=n.findIndex((s,f)=>{let c=this.#t[f];return c?.from!==s.from||s.to!==c.to||s.start!==c.start||s.end!==c.end||s.row!==c.row||s.removed!==c.removed}),o=i<0?n.length:i,a=Math.min(n[o]?.row??1/0,this.#t[o]?.row??1/0);(t||a!==1/0)&&this.changed(t?0:a),this.onChange.next()}};var Mg=/[\u{1100}-\u{115e}\u{231a}-\u{231b}\u{2329}-\u{232a}\u{23e9}-\u{23ec}\u{23f0}\u{23f3}\u{25fd}-\u{25fe}\u{2614}-\u{2615}\u{2630}-\u{2637}\u{2648}-\u{2653}\u{267f}\u{268a}-\u{268f}\u{2693}\u{26a1}\u{26aa}-\u{26ab}\u{26bd}-\u{26be}\u{26c4}-\u{26c5}\u{26ce}\u{26d4}\u{26ea}\u{26f2}-\u{26f3}\u{26f5}\u{26fa}\u{26fd}\u{2705}\u{270a}-\u{270b}\u{2728}\u{274c}\u{274e}\u{2753}-\u{2755}\u{2757}\u{2795}-\u{2797}\u{27b0}\u{27bf}\u{2b1b}-\u{2b1c}\u{2b50}\u{2b55}\u{2e80}-\u{2e99}\u{2e9b}-\u{2ef3}\u{2f00}-\u{2fd5}\u{2ff0}-\u{3029}\u{3030}-\u{303e}\u{3041}-\u{3096}\u{309b}-\u{30ff}\u{3105}-\u{312f}\u{3131}-\u{3163}\u{3165}-\u{318e}\u{3190}-\u{31e5}\u{31ef}-\u{321e}\u{3220}-\u{3247}\u{3250}-\u{a48c}\u{a490}-\u{a4c6}\u{a960}-\u{a97c}\u{ac00}-\u{d7a3}\u{f900}-\u{faff}\u{fe10}-\u{fe19}\u{fe30}-\u{fe52}\u{fe54}-\u{fe66}\u{fe68}-\u{fe6b}\u{ff01}-\u{ff60}\u{ffe0}-\u{ffe6}\u{16fe0}-\u{16fe3}\u{16ff2}-\u{16ff6}\u{17000}-\u{18cd5}\u{18cff}-\u{18d1e}\u{18d80}-\u{18df2}\u{1aff0}-\u{1aff3}\u{1aff5}-\u{1affb}\u{1affd}-\u{1affe}\u{1b000}-\u{1b122}\u{1b132}\u{1b150}-\u{1b152}\u{1b155}\u{1b164}-\u{1b167}\u{1b170}-\u{1b2fb}\u{1d300}-\u{1d356}\u{1d360}-\u{1d376}\u{1f004}\u{1f0cf}\u{1f18e}\u{1f191}-\u{1f19a}\u{1f200}-\u{1f202}\u{1f210}-\u{1f23b}\u{1f240}-\u{1f248}\u{1f250}-\u{1f251}\u{1f260}-\u{1f265}\u{1f300}-\u{1f320}\u{1f32d}-\u{1f335}\u{1f337}-\u{1f37c}\u{1f37e}-\u{1f393}\u{1f3a0}-\u{1f3ca}\u{1f3cf}-\u{1f3d3}\u{1f3e0}-\u{1f3f0}\u{1f3f4}\u{1f3f8}-\u{1f43e}\u{1f440}\u{1f442}-\u{1f4fc}\u{1f4ff}-\u{1f53d}\u{1f54b}-\u{1f54e}\u{1f550}-\u{1f567}\u{1f57a}\u{1f595}-\u{1f596}\u{1f5a4}\u{1f5fb}-\u{1f64f}\u{1f680}-\u{1f6c5}\u{1f6cc}\u{1f6d0}-\u{1f6d2}\u{1f6d5}-\u{1f6d8}\u{1f6dc}-\u{1f6df}\u{1f6eb}-\u{1f6ec}\u{1f6f4}-\u{1f6fc}\u{1f7e0}-\u{1f7eb}\u{1f7f0}\u{1f90c}-\u{1f93a}\u{1f93c}-\u{1f945}\u{1f947}-\u{1f9ff}\u{1fa70}-\u{1fa7c}\u{1fa80}-\u{1fa8a}\u{1fa8e}-\u{1fac6}\u{1fac8}\u{1facd}-\u{1fadc}\u{1fadf}-\u{1faea}\u{1faef}-\u{1faf8}\u{20000}-\u{2fffd}\u{30000}-\u{3fffd}]/u;function Mc(e){let t=e.replace(/[\p{Mark}\p{Default_Ignorable_Code_Point}]/gu,"");return t?Mg.test(t)||/\p{Emoji_Presentation}/u.test(t)||/\p{Emoji}/u.test(t)&&/[\uFE0F\u20E3]/u.test(e)?2:1:0}function Rc(e,t,n){let r=Ic("decorations-behind"),i=Ic("decorations-above"),o=[];function a(){c()}function s(d){let b=[],w=[],m=!1,x=!1;function v(y,S=!0){if(y.removed)return;y.removed=!0;let O=b.indexOf(y);O!==-1&&b.splice(O,1),x=!1,S&&a()}function h(){if(x)return;b.sort((S,O)=>S.decoration.range.start-O.decoration.range.start),w.length=b.length;let y=0;for(let[S,O]of b.entries())y=Math.max(y,O.decoration.range.end),w[S]=y;x=!0}function p(y){let S={decoration:Wn(y),removed:!1};return b.push(S),x=!1,a(),{update(O){S.removed||(S.decoration=Wn(O),x=!1,a())},invalidate:a,remove:()=>v(S)}}let g={layer:d.layer,order:d.order??0,paint(y){h();let S=n(),O=0,E=w.length;for(;O<E;){let A=O+E>>1;(w[A]??0)<=S.start?O=A+1:E=A}for(let A=O;A<b.length;A++){let I=b[A];if(!I||I.decoration.range.start>=S.end)break;let R=t(I.decoration.range).filter(M=>M.y+M.height>0&&M.y<e.clientHeight&&M.x+M.width>0&&M.x<e.clientWidth);if(R.length){y.save(),y.beginPath(),y.rect(0,0,e.clientWidth,e.clientHeight),y.clip();try{d.paint({context:y,fragments:R,value:I.decoration.value})}finally{y.restore()}}}},replaced(y){let S=y.text.length-(y.end-y.start);for(let O of[...b]){let{range:E,value:A}=O.decoration;if(!(E.end<=y.start))if(E.start>=y.end){if(!S)continue;O.decoration={range:{start:E.start+S,end:E.end+S},value:A}}else v(O,!1)}x=!1},reset(){for(let y of b)y.removed=!0;b.length=0,x=!1}};return o.push(g),{add:p,replaceRange(y,S){let O=0;for(let E of b){let A=E.decoration.range.start;A>=y.start&&A<y.end?E.removed=!0:b[O++]=E}b.length=O;for(let E of S)b.push({decoration:Wn(E),removed:!1});x=!1,a()},replaceAll(y){g.reset();for(let S of y)b.push({decoration:Wn(S),removed:!1});a()},clear(){g.reset(),a()},dispose(){if(m)return;m=!0,g.reset();let y=o.indexOf(g);y!==-1&&o.splice(y,1),a()}}}function f(d,b){let w=Ig(d);for(let m of o.filter(x=>x.layer===b).sort((x,v)=>x.order-v.order))m.paint(w)}function c(){f(r,"behind-text"),f(i,"above-text")}function l(d){for(let b of o)b.replaced(d)}function u(){for(let d of o)d.reset();c()}return{aboveCanvas:i.canvas,behindCanvas:r.canvas,create:s,render:c,replaced:l,reset:u}}function Wn(e){return{range:{start:Math.min(e.range.start,e.range.end),end:Math.max(e.range.start,e.range.end)},value:e.value}}function Ic(e){let{canvas:t,context:n}=ct();return t.setAttribute("part",e),t.setAttribute("aria-hidden","true"),{canvas:t,context:n}}function Ig({canvas:e,context:t}){let n=e.parentElement,r=window.devicePixelRatio||1,i=(n?.clientWidth??0)*r,o=(n?.clientHeight??0)*r;return e.width!==i||e.height!==o?(e.style.width=`${i/r}px`,e.style.height=`${o/r}px`,e.width=i,e.height=o,t.scale(r,r)):t.clearRect(0,0,e.width,e.height),t}var $i=new Intl.Segmenter(void 0,{granularity:"grapheme"}),Rg=["keyword","operator","variable","comment","tag","type","attribute","selection","block","link","cmd","error","number","string","property","unknown","regexp","dom","argument"],zg=1e3,_t=50,Lg=16*1024*1024,zc="rgba(255, 210, 0, 0.35)",Un={anchor:0,head:0};function*Vn(e,t,n){if(typeof t=="string"){if(!t)return;t=new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),n?"":"i")}let r=t.flags.replace(/[gy]/g,"");n===!0?r=r.replace(/i/g,""):n===!1&&!r.includes("i")&&(r+="i");let i=new RegExp(t.source,`${r}g`),o=i.exec(e);for(;o;){if(yield{start:o.index,end:o.index+o[0].length},!o[0]){let a=e.codePointAt(i.lastIndex);i.lastIndex+=i.unicode&&(a??0)>65535?2:1}o=i.exec(e)}}function yt({anchor:e,head:t}){return{start:Math.min(e,t),end:Math.max(e,t)}}function Pg(e,t){return e.start<t.end||e.start===e.end&&e.start>=t.start&&e.start<=t.end||t.start===t.end&&t.start>=e.start&&t.start<=e.end}var Lc=class e extends Bt{fatCursor=!1;tabSize=4;indentWithTabs=!0;gutters=[];changes;token={current:new Wt(void 0),at:(t=this.selectionHead)=>this.tokenAt(t),wordRange:(t=this.selectionHead)=>this.buffer.wordRange(t)};cursor=(()=>{let t=this;return t.cursorFeature({get index(){return t.selectionHead},go:n=>t.goTo(n,t.preferredIndex!==void 0),...t.visibleTargets(n=>t.buffer.indexAt(n)),indexAt:n=>t.clampSelection(n),range:(n=t.selectionHead,r=n)=>({start:t.clampSelection(Math.min(n,r)),end:t.clampSelection(Math.max(n,r))}),goStart:()=>t.goTo(0),goEnd:()=>t.goTo(1/0),next:(n=1)=>t.repeatNavigation(n,()=>t.moveHorizontal(1)),previous:(n=1)=>t.repeatNavigation(n,()=>t.moveHorizontal(-1)),nextPage:(n=1)=>t.repeatNavigation(n,()=>t.moveHorizontal(1,10)),previousPage:(n=1)=>t.repeatNavigation(n,()=>t.moveHorizontal(-1,10))})})();cursorX=(()=>{let t=this;return t.cursorFeature({get index(){return t.displayColumn(t.selectionHead)},go:n=>t.goColumn(n),indexAt:n=>t.displayColumn(t.clampSelection(n)),...t.visibleTargets(n=>t.displayColumn(t.buffer.indexAt(n)),!0),range:(n=t.cursorX.index,r=n)=>{let i=t.displayIndex(n),o=n===r?i:t.displayIndex(r);return{start:Math.min(i,o),end:Math.max(i,o)}},goStart:()=>t.goColumn(0),goEnd:()=>t.goColumn(1/0),next:(n=1)=>t.repeatNavigation(n,()=>t.moveColumn(1)),previous:(n=1)=>t.repeatNavigation(n,()=>t.moveColumn(-1)),nextPage:(n=1)=>t.repeatNavigation(n,()=>t.goColumn(t.cursorX.index+10)),previousPage:(n=1)=>t.repeatNavigation(n,()=>t.goColumn(t.cursorX.index-10))})})();cursorY=(()=>{let t=this;return t.cursorFeature({get index(){return t.buffer.positionAt(t.selectionHead).line},go:n=>t.goLine(n),indexAt:n=>t.buffer.positionAt(t.clampSelection(n)).line,...t.visibleTargets(n=>n.line),range:(n=t.cursorY.index,r=n)=>t.buffer.lineRange(n,r),goStart:()=>t.goLine(0),goEnd:()=>t.goLine(1/0),next:(n=1)=>t.repeatNavigation(n,()=>t.moveVertical(1)),previous:(n=1)=>t.repeatNavigation(n,()=>t.moveVertical(-1)),nextLogical:(n=1)=>t.repeatNavigation(n,()=>t.moveLogical(1)),previousLogical:(n=1)=>t.repeatNavigation(n,()=>t.moveLogical(-1)),nextPage:(n=1)=>t.repeatNavigation(n,()=>t.movePage(1)),previousPage:(n=1)=>t.repeatNavigation(n,()=>t.movePage(-1))})})();cursorToken=(()=>{let t=this;return t.cursorFeature({get index(){return t.tokenIndex()},go:n=>t.goToken(n),indexAt:n=>t.tokenIndex(t.clampSelection(n)),...t.visibleTargets(n=>t.tokenIndex(t.buffer.indexAt(n))),range:(n=t.tokenIndex(),r=n)=>t.tokenRange(n,r),goStart:()=>t.goToken(0),goEnd:()=>t.goToken(1/0),next:(n=1)=>t.repeatNavigation(n,()=>t.goToken(t.tokenIndex()+1,1)),previous:(n=1)=>t.repeatNavigation(n,()=>t.goToken(t.tokenIndex()-1,-1)),nextPage:(n=1)=>t.repeatNavigation(n,()=>t.goToken(t.tokenIndex()+10,1)),previousPage:(n=1)=>t.repeatNavigation(n,()=>t.goToken(t.tokenIndex()-10,-1))})})();scrollX=this.scrollCursor("x");scrollY=this.scrollCursor("y");selection=(()=>{let t=this;return{get onChange(){return t.selectionSubject},range:()=>yt(this.activeSelection),ranges:()=>this.selectionState.map(yt),selections:()=>this.selectionSnapshot(),setSelections:n=>{this.blockAnchor=void 0,this.setSelectionsState(n,!0)},set:(n,r=n)=>{this.blockAnchor=void 0,this.selectionExtending?this.setActiveSelectionState(this.selectionAnchor,r,!0):this.setSelectionState(n,r,!0)},block:(n,r=n)=>this.setBlockSelectionState(n,r,!0),add:(...n)=>{n.length&&(this.blockAnchor=void 0,this.setSelectionsState([...this.selectionState,...n.map(r=>({anchor:r.start,head:r.end}))],!0))},begin:()=>{this.blockAnchor=void 0,this.selectionExtending=!0},end:()=>{this.selectionExtending=!1},clear:()=>{this.blockAnchor=void 0,this.setSelectionsState([{anchor:this.selectionAnchor,head:this.selectionAnchor}],!0)},somethingSelected:()=>this.selectionState.some(({anchor:n,head:r})=>n!==r)}})();edit={insertLine:()=>this.editLines("insert"),removeLine:()=>this.editLines("remove"),indentMore:()=>this.editLines("more"),indentLess:()=>this.editLines("less"),indentAuto:()=>this.editLines("auto"),replace:(t,n)=>n?this.applyEdit(t,n):this.applySelectionEdit(t)};input=(()=>{let t=this;return{get enabled(){return t.inputEnabled},enable:()=>{this.inputEnabled=!0,this.selectionSync?.(!1)},disable:()=>{this.inputEnabled=!1,this.selectionSync?.(!1)},insert:n=>{if(!this.input.enabled)return;let r=typeof n=="string"?n:new TextDecoder().decode(n);this.applyInput(()=>r)},backspace:()=>this.deleteInput(-1),del:()=>this.deleteInput(1),enter:()=>this.applyInput(n=>{let r=this.buffer.positionAt(n.start);return`
`+(this.buffer.getLine(r.line).slice(0,r.ch).match(/^[\t ]*/)?.[0]??"")}),tab:()=>this.applyInput(n=>{if(this.indentWithTabs)return"	";let r=Number.isInteger(this.tabSize)&&this.tabSize>0&&this.tabSize<=256?this.tabSize:4,i=this.buffer.positionAt(n.start),o=this.buffer.getLine(i.line).slice(0,i.ch),a=0;for(let s of o)a+=s==="	"?r-a%r:1;return" ".repeat(r-a%r)})}})();checkpoint={mark:()=>this.buffer.mark(),dirty:()=>this.buffer.dirty()};history={undo:()=>{let t=this.undoRecords.pop();t&&(this.undoSize-=this.historyRecordSize(t),this.replayHistory(t,!0),this.redoRecords.push(t),this.redoSize=this.trimHistory(this.redoRecords,this.redoSize+this.historyRecordSize(t)))},redo:()=>{let t=this.redoRecords.pop();t&&(this.redoSize-=this.historyRecordSize(t),this.replayHistory(t,!1),this.undoRecords.push(t),this.undoSize=this.trimHistory(this.undoRecords,this.undoSize+this.historyRecordSize(t)))}};search={find:(t=this.search.lastSearch,n=this.search.lastOptions)=>this.findSearch(t,n),findAll:(t=this.search.lastSearch,n=this.search.lastOptions)=>this.findAllSearch(t,n),findNext:()=>this.findSearch(this.search.lastSearch,{...this.search.lastOptions,reverse:!1}),findPrevious:()=>this.findSearch(this.search.lastSearch,{...this.search.lastOptions,reverse:!0}),highlight:(t,n)=>this.highlightSearch(t,n),replaceNext:(t=this.search.lastSearch,n=this.search.lastReplace,r=this.search.lastOptions)=>{if(n===void 0)return;this.search.lastReplace=n;let i=this.activeMatch(t,r?.caseSensitive)??this.findSearch(t,r);i&&this.edit.replace(n,i)},replaceAll:(t=this.search.lastSearch,n=this.search.lastReplace,r=this.search.lastOptions)=>{if(n===void 0)return;this.search.lastReplace=n;let i=this.findAllSearch(t,r).reverse();for(let o of i)this.edit.replace(n,o)}};folding=new _n(this.buffer,()=>this.cursorY.index,t=>{this.text.invalidateGeometry(),this.refresh.next({dataLength:this.folding.visibleCount,resetFrom:t});let n=this.selectionSnapshot().map(({anchor:r,head:i})=>({anchor:this.foldBoundary(r),head:this.foldBoundary(i)}));this.setSelectionsState(n,!1)});activeSearch;blockAnchor;changeSubject=new $e;selectionExtending=!1;selectionState=[Un];selectionSubject=new $e;gutterHost=(()=>{let t=ke("div",{id:"gutters"});return t.setAttribute("part","gutters"),t})();host=ke("div",{id:"body"});scrollMeasure=ke("div",{id:"scroll-measure"});offsetY=0;rowHeights=new Map;redoRecords=[];redoSize=0;refresh=new Ut(1);selectionSync;text=So(this.host);hitTest=new on(this.text);geometryFeature=Eo(this.buffer,this.text,this.host,this.folding);preferredX;preferredIndex;revealSelection;revealPending=!1;decorationRenderer=Rc(this.host,t=>{let n=this.cursor.range(t.start,t.end),r=this.buffer.positionAt(n.start),i=this.buffer.positionAt(n.end);return this.text.getSelectionRects(r,i).map(o=>({...o,y:o.y+this.offsetY,start:this.buffer.indexAt({line:o.line,ch:o.start}),end:this.buffer.indexAt({line:o.endLine??o.line,ch:o.end})}))},()=>{let t=this.text.toRender.at(0),n=this.text.toRender.at(-1);return{start:t?this.buffer.indexAt({line:t.row,ch:0}):0,end:n?this.buffer.indexAt(this.text.getPosition(n,n.text.length)):0}});searchDecorations=this.decorationRenderer.create({layer:"behind-text",paint:({context:t,fragments:n})=>{t.fillStyle=this.searchDecorationColor,t.globalAlpha=this.searchDecorationAlpha;for(let r of n)t.fillRect(r.x,r.y,r.width,r.height)}});searchDecorationAlpha=1;searchDecorationColor=zc;searchRanges=[];searchHighlightTimer;searchHighlight;undoRecords=[];undoSize=0;inputEnabled=!0;wrapEnd=!1;static{$t(e,{tagName:"c-source",init:[qe("tabSize"),qe("indentWithTabs"),qe("fatCursor"),qe("gutters")],augment:[Be(`
:host {
	cursor: text;
	outline: none;
	position: relative;
	user-select: none;
	-webkit-user-select: none;
}
canvas {
	position: absolute; top: 0; left: 0;
	pointer-events: none;
	width:100%;
	height:100%;
}
#body { height:100%; position:relative; }
#gutters {
	background: var(--cxl-color-surface-container, Canvas);
	box-sizing: border-box;
	color: var(--cxl-color-on-surface-variant, CanvasText);
	cursor: default;
	display: flex;
	height: 100%;
	left: 0;
	overflow: hidden;
	position: absolute;
	top: 0;
	z-index: 1;
}
#gutters > [part~="gutter"],
#gutters > [part~="gutter-group"] > [part~="gutter"] {
	box-sizing: border-box;
	position: relative;
}
#gutters > [part~="gutter"]:not(:empty),
#gutters > [part~="gutter-group"] > [part~="gutter"]:not(:empty) { min-width: 1em; }
#gutters > .source-fold-gutter:not(:empty) { width: 2ch; }
#gutters > [part~="gutter-group"] { display: flex; }
#gutters [part~="line-numbers"] { text-align: right; }
#gutters [part~="gutter-element"] {
	box-sizing: border-box;
	left: 0;
	overflow: hidden;
	padding: 0 0.5ch;
	position: absolute;
	right: 0;
}
#gutters [part~="gutter-element"] > * {
	box-sizing: border-box;
	height: 100%;
	width: 100%;
}
#gutters [part~="fold-toggle"],
#gutters [part~="fold-toggle"] > button { padding: 0; }
#gutters [part~="fold-toggle"] > button {
	background: transparent;
	border: 0;
	color: inherit;
}
#measure {
	visibility:hidden;
	position: absolute;
	top: 0; left: var(--source-gutter-width, 0px);
	width: calc(100% - var(--source-gutter-width, 0px));
	white-space: pre-wrap;
	word-break: break-word;
}
#scroll-measure {
	visibility: hidden;
	position: absolute;
	top: 0; left: 0;
	width: 1ch;
	height: 1lh;
}
[part="fold-placeholder"] { opacity: 0; }
#input {
	position: fixed;
	width: 1px;
	height: 1px;
	padding: 0;
	border: 0;
	opacity: 0;
	resize: none;
}
`),t=>{let{buffer:n}=t,r=t.host,i=t.text,o=$o(r,i.canvas),a=t.hitTest,s=Oo(t,r),f=s.element===s.clipboardElement?me(s.element,"paste"):ye(me(s.clipboardElement,"paste"),me(s.element,"paste").filter(k=>k.composedPath()[0]===s.element)),c=s.element===s.clipboardElement?me(s.element,"copy"):ye(me(s.clipboardElement,"copy"),me(s.element,"copy").filter(k=>k.composedPath()[0]===s.element)),l=s.element===s.clipboardElement?me(s.element,"cut"):ye(me(s.clipboardElement,"cut"),me(s.element,"cut").filter(k=>k.composedPath()[0]===s.element)),u=2048,d=0,b=0,w,m=!1;r.insertBefore(o.canvas,i.measureElement),t.tabIndex=s.kind==="edit-context"?0:-1,t.setAttribute("role","textbox"),t.setAttribute("aria-multiline","true"),t.autocapitalize="off",t.setAttribute("autocorrect","off"),t.spellcheck=!1,t.hasAttribute("aria-label")||t.setAttribute("aria-label","Source editor");function x(){s.element.setAttribute("aria-readonly",String(!t.input.enabled));let{selectionAnchor:k,selectionHead:T}=t;(!d||T<b+u/4||T>d-u/4)&&(b=Math.max(0,T-u),d=Math.min(n.length,T+u)),d=Math.min(d,n.length);let Z=d-b;s.sync(n.getText(b,d),Math.max(0,Math.min(k-b,Z)),Math.max(0,Math.min(T-b,Z)),b)}function v(){let k=t.selectionState,T=i.firstVisibleLine,Z=i.toRender.at(-1),Q=Z?i.getPosition(Z,Z.text.length).line:T,J=k.flatMap(U=>{let{start:ee,end:re}=yt(U),ie=n.positionAt(ee),te=n.positionAt(re);return te.line<T||ie.line>Q?[]:[{selection:U,startPosition:ie,endPosition:te}]});if(o.setSelection(J.flatMap(({startPosition:U,endPosition:ee})=>i.getSelectionRects(U,ee)),t.offsetY),!t.matches(":focus-within")){o.hideCaret();return}let q=t.fatCursor?parseFloat(getComputedStyle(t.scrollMeasure).height):void 0,K=J.flatMap(({selection:U,startPosition:ee,endPosition:re})=>{let ie=U.head<U.anchor?ee:re,te=i.getCaret(ie,q,t.wrapEnd);return te?[te]:[]});o.setPositions(K,t.offsetY,t.wrapEnd),i.getCaret(n.positionAt(t.selectionHead))&&s.setBounds(o.bounds)}let h="nearest";function p(){let k=n.positionAt(t.selectionHead),T=i.getCaret(k,void 0,t.wrapEnd);if(T){let Z=T.y+t.offsetY,Q=(W,U,ee,re)=>re==="start"?W:re==="middle"?W-(ee-U)/2:re==="end"?W+U-ee:W<0?W:Math.max(0,W+U-ee),J=Q(Z,T.height,t.clientHeight,h),q=i.measureElement.offsetLeft,K=Q(T.x-t.scrollLeft-q,T.width,t.clientWidth-q,"nearest");Math.abs(J)>.5&&(t.scrollTop+=J),Math.abs(K)>.5&&(t.scrollLeft+=K)}else t.scrollToRow(t.folding.rowAt(k.line),h);return!T||!i.measured}function g(k,T=!1){t.blockAnchor=void 0,t.setSelectionState(T?t.selectionAnchor:k,k,!0)}function y(k){return k.start===t.selectionHead-1&&/^\. ?$/.test(k.text)?{...k,text:k.text.replace("."," ")}:k}function S(k){let T=t.selection.ranges().filter(({start:Z,end:Q})=>Z!==Q);return!T.length||!k.clipboardData?!1:(k.preventDefault(),k.clipboardData.setData("text/plain",T.map(({start:Z,end:Q})=>n.getText(Z,Q)).join(`
`)),!0)}function O(k){if(k.isComposing||(k.key==="Backspace"||k.key==="Delete")&&(k.ctrlKey||k.altKey||k.metaKey))return!1;let T={Enter:t.input.enter,Tab:t.input.tab,Backspace:t.input.backspace,Delete:t.input.del}[k.key];return T?(k.preventDefault(),T(),!0):!1}function E(k){if(s.kind!=="edit-context"||!k.ctrlKey&&!k.metaKey)return;let T=k.key.toLowerCase();T!=="c"&&T!=="x"&&T!=="v"||T!=="v"&&!t.selection.somethingSelected()||(s.clipboardElement.removeAttribute("aria-hidden"),s.clipboardElement.focus({preventScroll:!0}))}function A(){s.clipboardElement!==s.element&&(s.clipboardElement.setAttribute("aria-hidden","true"),s.focus())}function I(k,T,Z,Q,J,q){k[T](),Q?t.setBlockSelectionState(q,t.selectionHead,!0):Z&&t.setSelectionState(J,t.selectionHead,!0,k===t.cursorY)}function R(k){return!k.ctrlKey&&!k.metaKey||k.key!=="a"?!1:(k.preventDefault(),t.blockAnchor=void 0,t.setSelectionState(0,n.length,!1),!0)}function M(k){let T=k.shiftKey,Z=k.altKey&&T,{selectionAnchor:Q,selectionHead:J}=t,q=t.blockAnchor??Q,K,W,U;if(E(k),!O(k)&&!R(k)){if(k.key==="ArrowLeft")!T&&Q!==J?K=Math.min(Q,J):(W=t.cursorX,U="previous");else if(k.key==="ArrowRight")!T&&Q!==J?K=Math.max(Q,J):(W=t.cursorX,U="next");else if(k.key==="ArrowUp")W=t.cursorY,U="previous";else if(k.key==="ArrowDown")W=t.cursorY,U="next";else if(k.key==="Home")W=t.cursorX,U="goStart";else if(k.key==="End")W=t.cursorX,U="goEnd";else if(k.key==="PageUp"||k.key==="PageDown")W=t.cursorY,U=k.key==="PageUp"?"previousPage":"nextPage";else return;k.preventDefault(),W&&U?I(W,U,T,Z,Q,q):K!==void 0&&g(K,T),t.cursor.reveal()}}function $(k,T){let Z=r.getBoundingClientRect(),Q=k.clientX-Z.left,J=k.clientY-Z.top,q=a.getCaretAtPosition(Q,J,T);if(!q)return;let K=T&&!k.shiftKey?a.getCaretAtPosition(Q,J):void 0,W=n.indexAt(q.position);return{index:W,dragAnchor:K?n.indexAt(K.position):W,wrapEnd:q.wrapEnd}}function z(k){k&&t.hasPointerCapture(k.pointerId)&&t.releasePointerCapture(k.pointerId),t.blockAnchor=void 0,w=void 0,m=!1}function L(){t.folding.reset(),t.clearHistory(),t.highlightSearch(t.searchHighlight?.query,t.searchHighlight),t.blockAnchor=void 0,t.selectionExtending=!1,d=b=0,t.setSelectionsState(t.selectionSnapshot(),!1)}return t.revealSelection=k=>{h=k,i.measured?t.revealPending=p():(t.revealPending=!0,t.refresh.next({dataLength:t.folding.visibleCount}))},t.selectionSync=k=>{t.revealPending=!1,x(),k&&t.cursor.reveal(),v()},t.rendered=()=>{t.revealPending&&(t.revealPending=p()),v()},t.reset=L,L(),ye(Le(k=>{s.connect(),x(),k.signal.subscribe(()=>s.dispose())}),Xe(r).raf(()=>o.resize()),nr(t).tap(k=>k?v():o.hideCaret()),Ke(t,"fatCursor").tap(k=>{o.setOptions({type:k?"block":"text"}),v()}),s.updates.tap(k=>{if(!t.input.enabled){x();return}if(k=y(k),![k.start,k.end,k.selectionStart,k.selectionEnd].every(Number.isInteger)||k.start<0||k.end<k.start||k.end>n.length){x();return}t.applySelectionEdit(()=>k.text,{start:k.start,end:k.end},{anchor:k.selectionStart,head:k.selectionEnd},!0),x()}),me(s.element,"keydown").tap(M),c.tap(k=>{S(k),A()}),l.tap(k=>{k.preventDefault(),S(k)&&t.input.insert(""),A()}),f.tap(k=>{let T=k.clipboardData?.getData("text/plain");T!==void 0&&(k.preventDefault(),t.input.insert(T),A())}),me(t,"pointerdown").tap(k=>{if(k.button!==0||k.composedPath().includes(t.gutterHost))return;let T=$(k,!k.altKey);if(!T)return;k.preventDefault(),s.focus();let Z=k.shiftKey?t.selectionAnchor:T.index;w=k.shiftKey?Z:T.dragAnchor,m=k.altKey,t.setPointerCapture(k.pointerId),m?t.setBlockSelectionState(w,T.index,!1):(t.blockAnchor=void 0,t.setSelectionState(Z,T.index,!1,!1,T.wrapEnd))}),me(t,"pointermove").tap(k=>{if(w===void 0)return;if(!(k.buttons&1)){z(k);return}let T=$(k);T&&(m?t.setBlockSelectionState(w,T.index,!0):t.setSelectionState(w,T.index,!0))}),me(t,"pointerup").tap(z),me(t,"pointercancel").tap(z),me(t,"lostpointercapture").tap(()=>z()),at.tap(()=>{o.updateStyles()}),Ke(t,"gutters").tap(k=>{t.gutterHost.replaceChildren(...k.map(T=>T.element)),t.refresh.next({dataLength:t.folding.visibleCount})}).switchMap(k=>{let T=k.flatMap(Z=>Z.changes?[Z.changes]:[]);return T.length?ye(...T):Fe}).tap(()=>t.refresh.next({dataLength:t.folding.visibleCount})))}]})}constructor(){super(),this.changes=this.changeSubject}get geometry(){return this.geometryFeature}get decorations(){return this.decorationRenderer}get fold(){return this.folding}get selectionAnchor(){return this.activeSelection.anchor}get selectionHead(){return this.activeSelection.head}get activeSelection(){return this.selectionState.at(-1)??Un}cursorFeature(t){return{get index(){return t.index},go:t.go,range:t.range,indexAt:t.indexAt,reveal:t.reveal??((n="nearest")=>{this.isConnected&&this.revealSelection?.(n)}),goStart:t.goStart,goEnd:t.goEnd,next:t.next,previous:t.previous,nextLogical:t.nextLogical??t.next,previousLogical:t.previousLogical??t.previous,nextPage:t.nextPage,previousPage:t.previousPage,getVisibleFirst:t.getVisibleFirst,getVisibleMiddle:t.getVisibleMiddle,getVisibleLast:t.getVisibleLast}}visibleTargets(t,n=!1){let r=i=>{if(!this.isConnected||!this.host.clientWidth||!this.host.clientHeight||!this.text.measured)return;let o=this.text.getVisiblePosition(i,n?this.buffer.positionAt(this.selectionHead):void 0);return o&&t(o)};return{getVisibleFirst:()=>r(0),getVisibleMiddle:()=>r(.5),getVisibleLast:()=>r(1)}}scrollCursor(t){let n=this,r=t==="x"?"scrollLeft":"scrollTop",i=()=>parseFloat(getComputedStyle(n.scrollMeasure)[t==="x"?"width":"height"])||0,o=()=>t==="x"?n.clientWidth:n.clientHeight,a=b=>{let w=i();return w?b/w:0},s=()=>a(n[r]),f=()=>a(o()),c=()=>a(Math.max(0,(t==="x"?n.scrollWidth:n.scrollHeight)-o())),l=b=>Number.isNaN(b)?s():Math.max(0,Math.min(b,c())),u=b=>{n.revealPending=!1;let w=i();w&&(n[r]=l(b)*w)},d=b=>n.isConnected&&f()>0?s()+f()*b:void 0;return n.cursorFeature({get index(){return s()},go:u,indexAt:l,reveal:()=>u(s()),range:(b=s(),w=b)=>({start:Math.min(l(b),l(w)),end:Math.max(l(b),l(w))}),goStart:()=>u(0),goEnd:()=>u(1/0),next:(b=1)=>u(s()+b),previous:(b=1)=>u(s()-b),nextPage:(b=1)=>u(s()+f()*b),previousPage:(b=1)=>u(s()-f()*b),getVisibleFirst:()=>d(0),getVisibleMiddle:()=>d(.5),getVisibleLast:()=>d(1)})}goTo(t,n=!1){n&&(this.preferredIndex??=this.selectionHead),this.blockAnchor=void 0,this.selectionExtending?this.setActiveSelectionState(this.selectionAnchor,t,!1,n):this.setSelectionState(t,t,!1,n)}repeatNavigation(t,n){if(!(!Number.isSafeInteger(t)||t<0))for(let r=0;r<Math.min(t,this.buffer.length+1);r++)n()}goColumn(t){this.goTo(this.cursorX.range(t).start)}*displayPositions(t){let{line:n}=this.buffer.positionAt(t),r=this.folding.lineAt(this.folding.rowAt(n)),i=this.buffer.indexAt({line:r,ch:0}),o=this.folding.spans(r)??[{start:i,end:i+this.buffer.getLine(r).length}],a=Number.isInteger(this.tabSize)&&this.tabSize>0&&this.tabSize<=256?this.tabSize:4,s=0;yield{index:i,column:s};for(let f of o){if(f.folded){yield{index:f.end,column:++s};continue}for(let{segment:c,index:l}of $i.segment(this.buffer.getText(f.start,f.end)))s+=c==="	"?a-s%a:Mc(c),yield{index:f.start+l+c.length,column:s}}}displayColumn(t){let n=0;for(let r of this.displayPositions(t)){if(r.index>t)break;n=r.column}return n}displayIndex(t){t=this.normalizeOrdinal(t,1/0);let n=0;for(let r of this.displayPositions(this.selectionHead))if(r.column>t||(n=r.index,r.column===t))break;return n}moveColumn(t){let n=this.buffer.positionAt(this.selectionHead),r=$i.segment(this.buffer.getLine(n.line)).containing(n.ch-(t<0?1:0));if(!r)return this.moveHorizontal(t);let i=this.selectionHead-n.ch+r.index+(t>0?r.segment.length:0),o=this.folding.hiddenAt(i);o&&(i=t>0?o.to:o.from),this.goTo(i)}moveHorizontal(t,n=1){let r=this.selectionHead;for(let i=0;i<n;i++){let o=r+t;t===1&&this.buffer.charAt(r)==="\r"&&this.buffer.charAt(r+1)===`
`?o++:t===-1&&this.buffer.charAt(r-2)==="\r"&&this.buffer.charAt(r-1)===`
`&&o--;let a=this.folding.hiddenAt(this.clampSelection(o));a&&(o=t===1?a.to:a.from),r=this.clampSelection(o)}this.goTo(r)}goLine(t){this.goTo(this.buffer.indexAt({line:t,ch:0}))}moveVertical(t){let n=this.preferredIndex??=this.selectionHead,r=this.buffer.positionAt(this.selectionHead),i=this.text.getCaret(r),o=this.preferredX??this.text.getCaret(this.buffer.positionAt(n))?.x,a;if(i&&o!==void 0){this.preferredX=o;let s=this.hitTest.getCaretAtPosition(o,i.y+this.offsetY+t*i.height+i.height/2);s&&(a=this.buffer.indexAt(s.position))}(a===void 0||a===this.selectionHead)&&(a=this.folding.indexAt(this.folding.lineAt(this.folding.rowAt(r.line)+t),this.folding.columnAt(n))),this.goTo(a,!0)}moveLogical(t){let n=this.preferredIndex??=this.selectionHead,{line:r}=this.buffer.positionAt(this.selectionHead),i=this.folding.lineAt(this.folding.rowAt(r)+t),o=this.folding.indexAt(i,this.folding.columnAt(n)),a=this.buffer.positionAt(o),s=$i.segment(this.buffer.getLine(a.line)).containing(a.ch);this.goTo(s?o-a.ch+s.index:o,!0)}movePage(t){let n=this.buffer.positionAt(this.selectionHead),r=this.text.measureElement.offsetHeight||16,i=Math.max(1,Math.floor(this.clientHeight/r)),o=this.folding.indexAt(this.folding.lineAt(this.folding.rowAt(n.line)+t*i),this.folding.columnAt(this.selectionHead));this.goTo(o,!0)}tokenAt(t){t=this.clampSelection(t);let n=this.getTokenAt(t),r=this.selection.somethingSelected(),{start:i,end:o}=n??(r?this.selection.range():this.buffer.wordRange(t));return{start:i,end:o,value:this.getText(i,o),type:r?"selection":Rg.find(a=>a===n?.kind)??"unknown",cursor:{start:t,end:t,value:this.getText(i,t)},getBox:()=>{let a=this.geometry.caret(i);if(a.status!=="visible")return;let{x:s,y:f,width:c,height:l}=a.bounds;return{left:s,top:f,right:s+c,bottom:f+l}},getStyle:()=>{let a=getComputedStyle(this);return`font:${a.font};tab-size:${a.tabSize};letter-spacing:${a.letterSpacing}`}}}tokenIndex(t=this.selectionHead){let n=this.highlight.getNavigationTokens(),r=0,i=n.length;for(;r<i;){let o=r+i>>1,a=n[o];a&&a.end<=t?r=o+1:i=o}return r}tokenRange(t,n){let r=this.highlight.getNavigationTokens();return r.length?(t=this.normalizeOrdinal(t,r.length),n=this.normalizeOrdinal(n,r.length),t>n&&([t,n]=[n,t]),{start:r[t]?.start??this.buffer.length,end:r[n]?.end??this.buffer.length}):{start:this.selectionHead,end:this.selectionHead}}goToken(t,n){let r=this.highlight.getNavigationTokens();if(r.length){if(t=this.normalizeOrdinal(t,r.length),n){for(;t>=0&&t<r.length;){let i=r[t];if(i&&!this.folding.hiddenAt(i.start))break;t+=n}if(t<0||t>=r.length){let i=t<0?0:this.buffer.length;this.folding.hiddenAt(i)||this.goTo(i);return}}this.goTo(r[t]?.start??this.buffer.length)}}normalizeOrdinal(t,n){return t===1/0?n:Number.isFinite(t)?Math.max(0,Math.min(Math.trunc(t),n)):0}editLines(t){let n=this.selectionSnapshot(),r=n.map((m,x)=>{let v=yt(m),h=this.buffer.positionAt(v.start).line,p=this.buffer.positionAt(v.end);return{first:h,last:p.line-(v.end>v.start&&p.ch===0?1:0),indexes:[x]}}).sort((m,x)=>m.first-x.first||m.last-x.last),i=[];for(let m of r){let x=i.at(-1);x&&m.first<=x.last+(t==="remove"?1:0)?(x.last=Math.max(x.last,m.last),x.indexes.push(...m.indexes)):i.push(m)}let o=Number.isInteger(this.tabSize)&&this.tabSize>0&&this.tabSize<=256?this.tabSize:4,a=m=>{let x=0;for(let v of m)x+=v==="	"?o-x%o:1;return x},s=m=>this.indentWithTabs?"	".repeat(Math.floor(m/o))+" ".repeat(m%o):" ".repeat(m),f=m=>this.buffer.getLine(m).match(/^[\t ]*/)?.[0]??"",c=[],l,u=m=>{let x=f(m),v=a(x);if(t==="more")v+=o;else if(t==="less")v=Math.max(0,Math.floor((v-1)/o)*o);else if(v=0,this.buffer.getLine(m).trim()){let p=m-1;for(;p>=0&&!this.buffer.getLine(p).trim();)p--;p>=0&&(v=l?.line===p?l.column:a(f(p))),l={line:m,column:v}}let h=this.buffer.lineRange(m).start;c.push({start:h,end:h+x.length,text:s(v)})},d=({last:m,indexes:x},v)=>{let h=this.buffer.lineRange(m+1).start,p=m+1<this.buffer.getLineCount(),g=p?this.buffer.getText(v.end,h):m>0?this.buffer.getText(this.buffer.lineRange(m-1).end,this.buffer.lineRange(m).start):`
`,y=s(a(f(m))),S=p?h:v.end;c.push({start:S,end:S,text:p?y+g:g+y,indexes:x,caret:p?y.length:g.length+y.length})};for(let m of i){let x=this.buffer.lineRange(m.first,m.last);if(t==="insert")d(m,x);else if(t==="remove"){let v=m.last+1<this.buffer.getLineCount();c.push({start:!v&&m.first>0?this.buffer.lineRange(m.first-1).end:x.start,end:v?this.buffer.lineRange(m.last+1).start:x.end,text:""})}else for(let v=m.first;v<=m.last;v++)u(v)}let b=n,w=[];c.reverse();for(let m of c){if(this.buffer.getText(m.start,m.end)===m.text)continue;let x=this.replace(m.start,m.end,m.text);if(w.push(x),b=b.map(v=>{let h=this.mapSelection(v,x);if(t==="insert"||t==="remove")return h;let p=(g,y)=>g>x.start&&g<x.end?Math.max(x.start,g+x.text.length-x.removed.length):y;return{anchor:p(v.anchor,h.anchor),head:p(v.head,h.head)}}),m.indexes)for(let v of m.indexes){let h=m.start+(m.caret??0);b[v]={anchor:h,head:h}}this.changeSubject.next(x)}w.length&&(this.blockAnchor=void 0,this.setSelectionsState(b,!1),this.recordHistory({changes:w,before:n,after:this.selectionSnapshot()},!1))}applyEdit(t,n){let r=this.selectionSnapshot(),i=Math.min(n.start,n.end),o=this.replace(i,Math.max(n.start,n.end),t),a=o.start+t.length,s=r.map(f=>this.mapSelection(f,o));return s[s.length-1]={anchor:a,head:a},this.setSelectionsState(s,!1),this.recordHistory({changes:[o],before:r,after:this.selectionSnapshot()},!1),this.changeSubject.next(o),o}applySelectionEdit(t,n,r,i=!1,o){let a=this.selectionSnapshot(),s=a.length-1,f=a[s]??Un,c=f.head,l=a.map((x,v)=>{let h=o?.(x)??yt(x);return n&&v===s?h=n:n&&x.anchor===x.head&&f.anchor===f.head&&(h={start:x.head+n.start-c,end:x.head+n.end-c}),{index:v,range:this.cursor.range(h.start,h.end)}});l.sort((x,v)=>x.range.start-v.range.start||x.range.end-v.range.end);let u=[];for(let x of l){let v=u.at(-1);v&&Pg(x.range,v.range)?(v.range={start:Math.min(v.range.start,x.range.start),end:Math.max(v.range.end,x.range.end)},v.indexes.push(x.index)):u.push({indexes:[x.index],range:x.range})}let d=a.map(x=>({...x})),b=[],w;u.reverse();for(let x of u){let v=typeof t=="string"?t:t(x.range);if(typeof t!="string"&&v.length===x.range.end-x.range.start&&this.buffer.getText(x.range.start,x.range.end)===v)continue;let h=this.replace(x.range.start,x.range.end,v);b.push(h);for(let[g,y]of d.entries())d[g]=this.mapSelection(y,h);let p=h.start+v.length;for(let g of x.indexes)d[g]=g===s&&r?{...r}:{anchor:p,head:p},g===s&&(w=h);this.changeSubject.next(h)}if(!b.length)return;this.blockAnchor=void 0,this.setSelectionsState(d,!1),this.recordHistory({changes:b,before:a,after:this.selectionSnapshot()},i);let m=w??b[0];if(!m)throw new Error("Selection edit failed");return m}replayHistory(t,n){let r=n?[...t.changes].reverse():t.changes;for(let i of r){let o=n?i.removed:i.text,a=n?i.text.length:i.removed.length;this.changeSubject.next(this.replace(i.start,i.start+a,o))}this.blockAnchor=void 0,this.setSelectionsState(n?t.before:t.after,!1)}clearHistory(){this.redoRecords.length=0,this.redoSize=0,this.undoRecords.length=0,this.undoSize=0}findAllSearch(t,n={}){return t===void 0?[]:(this.search.lastSearch=t,this.search.lastOptions={...n},[...Vn(this.getText(),t,n.caseSensitive)])}activeMatch(t,n){let r=this.activeSearch;if(!r||r.caseSensitive!==n||r.query!==t&&!(r.query instanceof RegExp&&t instanceof RegExp&&r.query.source===t.source&&r.query.flags===t.flags))return;let{start:i,end:o}=this.selection.range();if(i===r.range.start&&(o===i||o===r.range.end))return r.range}findSearch(t,{select:n=!0,...r}={}){if(t===void 0)return;let i=this.activeMatch(t,r.caseSensitive),o=i??this.selection.range(),a=r.reverse??!1,s=a?o.start:o.end;i&&i.start===i.end&&(s+=a?-1:1);let f,c,l;for(let u of Vn(this.getText(),t,r.caseSensitive))if(f??=u,c=u,a)u.end<=s&&(l=u);else if(u.start>=s){l=u;break}if(l??=a?c:f,this.search.lastSearch=t,this.search.lastOptions=r,!l){n?this.selection.set(this.cursor.index):this.activeSearch=void 0;return}return n?this.selection.set(l.start,l.end):(this.selection.end(),this.selection.set(l.start)),this.activeSearch={query:t,caseSensitive:r.caseSensitive,range:l},l}highlightSearch(t,n={}){if(clearTimeout(this.searchHighlightTimer),this.searchHighlightTimer=void 0,t===void 0||t===""){this.searchRanges=[],this.searchHighlight=void 0,this.searchDecorations.clear();return}this.updateSearchDecorationStyle(),this.searchHighlight={query:t,caseSensitive:n.caseSensitive},this.searchRanges=[...Vn(this.getText(),t,n.caseSensitive)],this.searchDecorations.replaceAll(this.searchRanges.map(r=>({range:r,value:void 0})))}updateSearchHighlights(t){let n=this.searchHighlight;if(!n)return;if(typeof n.query!="string"){this.searchHighlightTimer===void 0&&(this.searchHighlightTimer=window.setTimeout(()=>{this.highlightSearch(n.query,n)},0));return}let r=this.searchRanges,i=n.query.length,o=t.text.length-(t.end-t.start),a=t.start+t.text.length,s=0,f=r.length;for(;s<f;){let d=s+f>>1;(r[d]?.end??0)<=t.start?s=d+1:f=d}let c=s;for(;c<r.length&&(r[c]?.start??1/0)<t.end;)c++;for(let d=c;o&&d<r.length;d++){let b=r[d];b&&(b.start+=o,b.end+=o)}let l=Math.max(r[s-1]?.end??0,t.start-i+1),u=this.scanSearchHighlights(l,c,a,n.query,n.caseSensitive);this.searchRanges=r.slice(0,s).concat(u.updated,r.slice(u.right)),this.searchDecorations.replaceRange({start:l,end:u.end},u.updated.map(d=>({range:d,value:void 0})))}scanSearchHighlights(t,n,r,i,o){let a=this.searchRanges,s=i.length,f=[],c=t,l=r;for(;c<this.buffer.length;){let u=Math.min(this.buffer.length,c+4096+s-1),d=this.buffer.getText(c,u),b=c;for(let w of Vn(d,i,o)){let m={start:c+w.start,end:c+w.end};for(;n<a.length&&(a[n]?.start??1/0)<m.start;)l=Math.max(l,a[n]?.end??0),n++;if(m.start>=r&&a[n]?.start===m.start)return{updated:f,right:n,end:m.start};f.push(m),b=m.end}for(c=Math.max(b,u-s+1),u===this.buffer.length&&(c=u);n<a.length&&(a[n]?.start??1/0)<c;)l=Math.max(l,a[n]?.end??0),n++;if(c>=r+s&&c>=l)return{updated:f,right:n,end:c}}return{updated:f,right:n,end:this.buffer.length+1}}historyRecordSize(t){return t.changes.reduce((n,r)=>n+r.text.length+r.removed.length,0)}updateSearchDecorationStyle(){let t=matchMedia("(forced-colors: active)").matches;this.searchDecorationColor=getComputedStyle(this).getPropertyValue("--cxl-source-search-highlight").trim()||(t?"Highlight":zc),this.searchDecorationAlpha=t?.35:1}recordHistory(t,n){this.redoRecords.length=0,this.redoSize=0;let r=this.undoRecords.at(-1),i=t.before.at(-1),o=t.after.at(-1),a=t.changes[0],s=r?.changes[0];n&&r&&a&&s&&t.changes.length===1&&r.changes.length===1&&this.selectionsEqual(r.after,t.before)&&t.before.length===1&&i?.anchor===i?.head&&o?.anchor===o?.head&&!a.removed&&a.start===s.start+s.text.length?(this.undoSize-=this.historyRecordSize(r),r.changes[0]={...s,text:s.text+a.text,lineEnd:Math.max(s.lineEnd,a.lineEnd),lineDelta:s.lineDelta+a.lineDelta},r.after=t.after,this.undoSize+=this.historyRecordSize(r)):(this.undoRecords.push(t),this.undoSize+=this.historyRecordSize(t)),this.undoSize=this.trimHistory(this.undoRecords,this.undoSize)}selectionSnapshot(){return this.selectionState.map(t=>({...t}))}setSelectionState(t,n,r,i,o){this.setSelectionsState([{anchor:t,head:n}],r,i,o)}setBlockSelectionState(t,n,r){t=this.clampSelection(t),n=this.clampSelection(n);let i=this.buffer.positionAt(t),o=this.buffer.positionAt(n);this.folding.reveal(t),this.folding.reveal(n);let a=this.folding.hasHiddenLines,s=a?this.folding.rowAt(i.line):i.line,f=a?this.folding.rowAt(o.line):o.line,c=s<=f?1:-1,l=[],u=a?this.folding.columnAt(t):i.ch,d=a?this.folding.columnAt(n):o.ch;for(let b=s;;b+=c){let w=a?this.folding.lineAt(b):b;if(l.push({anchor:this.folding.indexAt(w,u),head:this.folding.indexAt(w,d)}),b===f)break}this.blockAnchor=t,this.setSelectionsState(l,r)}setActiveSelectionState(t,n,r,i=!1){let o=this.selectionSnapshot();o[o.length-1]={anchor:t,head:n},this.setSelectionsState(o,r,i)}setSelectionsState(t,n,r=!1,i=!1){this.activeSearch=void 0,r||(this.preferredX=this.preferredIndex=void 0);let o=(t.length?t:[Un]).map(({anchor:s,head:f})=>({anchor:this.clampSelection(s),head:this.clampSelection(f)}));if(this.folding.hasHiddenLines)for(let s of o)this.folding.reveal(s.anchor),this.folding.reveal(s.head);let a=!this.selectionsEqual(this.selectionState,o);this.selectionState=o,this.wrapEnd=i,this.selectionSync?.(n),a&&this.selectionSubject.next()}mapSelection(t,n){let r=n.text.length-(n.end-n.start),i=o=>o<=n.start?o:o>=n.end?o+r:n.start+n.text.length;return{anchor:i(t.anchor),head:i(t.head)}}selectionsEqual(t,n){return t.length===n.length&&t.every((r,i)=>{let o=n[i];return o?.anchor===r.anchor&&o.head===r.head})}trimHistory(t,n){for(;t.length>zg||n>Lg;){let r=t.shift();r&&(n-=this.historyRecordSize(r))}return n}initializeRenderer(){let{decorationRenderer:t,gutterHost:n,host:r,refresh:i,text:o}=this;this.rowHeights.clear();let a=new Map,s=new $e,f=parseInt(r.style.getPropertyValue("--source-gutter-width"),10)||0,c=f,l=this.scrollTop,u,d=new Set,b=y=>{let S=this.folding.spans(y);return S?this.renderFoldedLine(y,S):o.renderLine(y,this.buffer.getLine(y),this.highlight.getLine(y))},w=(y,S)=>{let O=this.folding.lineAt(y);S===0&&(this.scrollTop!==l&&(u=void 0),c!==f&&(f=c,r.style.setProperty("--source-gutter-width",`${f}px`),o.resize()),o.begin(O));let E=b(O);return a.set(y,E.offsetHeight),E},m=()=>{let y=o.toRender,S=y[0],O=y.at(-1);if(!S||!O||!u)return y;let E=this.folding.rowAt(S.row),A=this.folding.rowAt(O.row);if(E>u.end||A<u.start||E<=u.start&&A>=u.end)return y;let I=y.length;for(let $=A+1;$<=u.end;$++)b(this.folding.lineAt($));let R=y.splice(I),M=S.offsetTop;for(let $=E-1;$>=u.start;$--){let{offsetHeight:z}=b(this.folding.lineAt($)),L=y.at(-1);M-=z,L&&(L.offsetTop=M)}return[...y.splice(I).reverse(),...y,...R]},x=()=>{n.style.width&&(n.style.width="");for(let y of d)y.inert=!1;d.clear()},v=y=>{y.inert=!0,d.add(y)},h=()=>{n.style.width=`${f}px`;let y=n.getBoundingClientRect(),S=n.querySelectorAll(':scope > :not([part~="gutter-group"]), :scope > [part~="gutter-group"] > *');for(let O of S){if(O.inert)continue;let E=O.getBoundingClientRect();(!y.width||!E.width||E.left>=y.right||E.right<=y.left)&&v(O)}},p=()=>{let y=this.gutters.filter(k=>!jc(k));if(!y.length)return;let S=n.getBoundingClientRect(),O=getComputedStyle(n),E=parseFloat(O.borderTopWidth),A=parseFloat(O.borderBottomWidth),I=parseFloat(O.height),R=O.boxSizing==="border-box"?I:I+E+A+parseFloat(O.paddingTop)+parseFloat(O.paddingBottom),M=R>0?S.height/R:0,$=S.top+E*M,z=S.bottom-A*M,L=[];for(let k of y){let{element:T,focusTargets:Z}=k,Q=Z?Z.call(k):[T,...T.querySelectorAll("*")];for(let J of Q){if(!(J instanceof HTMLElement)||J.inert||!Z&&J.tabIndex<0&&!J.hasAttribute("tabindex")&&!J.hasAttribute("contenteditable")&&!J.part.contains("gutter-element")&&!J.shadowRoot&&!J.localName.includes("-"))continue;let q=J.getBoundingClientRect();(q.width||q.height)&&($>=z||q.top>=z||q.bottom<=$)&&L.push(J)}}for(let k of L)v(k)},g=(y,S)=>{let O=m(),E={lines:O,lineCount:this.buffer.getLineCount(),offset:y,viewportHeight:S};x();for(let R of this.gutters)R.render(E);c=n.offsetWidth;let A=O[0],I=O.at(-1);c>f&&A&&I&&(u={start:this.folding.rowAt(A.row),end:this.folding.rowAt(I.row)}),c!==f&&h(),p()};return r.append(n,t.behindCanvas,o.canvas,t.aboveCanvas,o.foldHost,o.measureElement,this.scrollMeasure),this.shadowRoot?.append(r),this.updateSearchDecorationStyle(),i.next({dataLength:this.folding.visibleCount}),ye(wt(this,{attributes:!0,attributeFilter:["style","class"]}).raf(()=>this.resetRenderer()),Xe(r).raf(()=>{u=void 0,r.clientHeight>0&&r.clientWidth>0&&o.resize()}),Xe(n).raf(()=>{n.offsetWidth!==f&&this.resetRenderer()}),cr({host:r,scrollElement:this,scrollContainer:this.shadowRoot??void 0,estimateSize:_t,refresh:ye(i.tap(()=>{u=void 0}),s).tap(({dataLength:y,resetFrom:S=y})=>{for(let O of this.rowHeights.keys())(O>=S||O>=y)&&this.rowHeights.delete(O)}),render:w,dataLength:this.folding.visibleCount,translate:!1}).tap(y=>{l=this.scrollTop;let S=o.toRender.at(-1);if(!S)return;let O=this.folding.rowAt(S.row),E=O>=y.end||y.end===y.dataLength?y.end:y.end-1;for(let[M,$]of a)(y.atEnd||M>=y.start-1&&M<E)&&this.rowHeights.set(M,$);let A=r.clientHeight,I=y.offset+S.offsetTop+S.height,R=O+1<y.dataLength&&I<A;for(let M=O+1;M<y.dataLength&&I<A;M++){let $=w(M,1);I=y.offset+$.offsetTop+$.offsetHeight}a.clear(),g(y.offset,A),c!==f?s.next({dataLength:y.dataLength,resetFrom:0}):R&&s.next({dataLength:y.dataLength}),this.offsetY=y.offset,o.commit(y.offset),t.render(),this.rendered()}),ar().tap(()=>this.resetRenderer()),at.tap(()=>{o.updateStyles(),this.updateSearchDecorationStyle(),this.resetRenderer()})).finalize(x)}resetRenderer(){this.text.resize(),this.refresh.next({dataLength:this.folding.visibleCount,resetFrom:0})}scrollToRow(t,n){let r=t*_t,i=this.folding.visibleCount*_t;for(let[l,u]of this.rowHeights){let d=u-_t;i+=d,l<t&&(r+=d)}let o=this.host.clientHeight,a=i-o,s=this.rowHeights.get(t)??_t,f=this.scrollTop/Math.max(1,this.scrollHeight-this.clientHeight)*a,c=n==="start"?r:n==="middle"?r-(o-s)/2:n==="end"?r+s-o:r<f?r:Math.max(f,r+s-o);this.scrollTop=a>0?Math.ceil(Math.max(c,0)/a*(this.scrollHeight-this.clientHeight)):0}replaced(t){let n=t.lineDelta?this.folding.rowAt(t.lineStart):void 0;this.folding.replaced(t);for(let r of this.gutters)r.replaced?.(t);this.text.invalidate(t.lineStart,t.lineEnd,t.lineDelta),this.decorationRenderer.replaced(t),this.updateSearchHighlights(t),this.refresh.next({dataLength:this.folding.visibleCount,resetFrom:n})}highlighted(t,n,r=!1){t&&this.folding.update(r?[]:n),this.refresh.next({dataLength:this.folding.visibleCount})}colorsChanged(){this.text.setTokenColors(this.tokenColors),this.refresh.next({dataLength:this.folding.visibleCount})}rendered(){}reset(){this.folding.reset(),this.clearHistory(),this.selectionExtending=!1;for(let t of this.gutters)t.reset?.();this.decorationRenderer.reset(),this.searchHighlight&&this.highlightSearch(this.searchHighlight.query,this.searchHighlight),this.setSelectionsState(this.selectionSnapshot(),!1)}applyInput(t,n){this.input.enabled&&this.applySelectionEdit(t,void 0,void 0,!1,n)}deleteInput(t){this.applyInput(()=>"",n=>{let r=yt(n);if(r.start!==r.end)return r;let i=r.start,o=t<0?Math.max(0,i-2):i,a=t<0?i:Math.min(this.buffer.length,i+2),s=this.buffer.getText(o,a),f=s===`\r
`||s.length===2&&s.charCodeAt(0)>=55296&&s.charCodeAt(0)<=56319&&s.charCodeAt(1)>=56320&&s.charCodeAt(1)<=57343;return t<0?{start:Math.max(0,i-(f?2:1)),end:i}:{start:i,end:Math.min(this.buffer.length,i+(f?2:1))}})}renderFoldedLine(t,n){let r="",i=[],o=[];for(let a of n){let s=this.buffer.positionAt(a.start),f=r.length;if(r+=a.folded?"\u2026":this.buffer.getText(a.start,a.end),o.push({start:f,end:r.length,position:s,endPosition:a.folded?this.buffer.positionAt(a.end):void 0}),!a.folded)for(let c of this.highlight.getLine(s.line)){let l=Math.max(c.start,s.ch),u=Math.min(c.end,s.ch+r.length-f);l<u&&i.push({start:f+l-s.ch,end:f+u-s.ch,kind:c.kind})}}return this.text.renderLine(t,r,i,o)}foldBoundary(t){return this.folding.hiddenAt(t)?.from??t}clampSelection(t){return t===1/0?this.buffer.length:Number.isFinite(t)?Math.max(0,Math.min(Math.trunc(t),this.buffer.length)):0}};Pe.imports=[];export{Bt as Code,Lc as Source,Cg as foldGutter,jg as gutterMarkers,Tg as lineNumbers,yi as loadSourceHighlighter};
