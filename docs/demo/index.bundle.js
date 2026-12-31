var Pc=Object.defineProperty;var fe=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}};var Ce=(e,t)=>{for(var r in t)Pc(e,r,{get:t[r],enumerable:!0})};function To(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof sr)}function or(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return or([...n],[...i],r)}if(!To(e)||!To(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!or(e[n],t[n],r)))return!1;return!0}function wu(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function Ro(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=wu(e);return a&&Object.assign(o,{error:new sr(a.message,Ro(a.position,t,r,n))}),o}function jo(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function $u(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function Su(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function No(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function Po(e,t,r,n){let i=n??((l,u)=>or(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(jo(x,p,g),u&&(h?.id!==w||h.version!==m&&!$u(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),Su(M.committed,u?.committed??0,g,A.final);let z=A.line+No(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>Ro(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),or))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");jo(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*pn(e,t,r,n,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=Tu(c,r(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new sr(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return n}function*Eu(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=No(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Au(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Tu(e,t){let r=Object.assign(e,Ou);return r.highlight=t,r}function zu(e){if(e.highlight==="punctuation"){let t=Mo(e);if(t==="{"||t==="[")return Cu;if(t==="}"||t==="]")return Iu}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&Mo(e).includes(`
`)?Mu:ju}function Mo({source:e,start:t,end:r}){return e.slice(t,r)}function zo(e){return{[Symbol.iterator](){return{next(){let t=e();return t.kind==="eof"?{done:!0,value:t}:{value:t}}}}}}function Ru({source:e,context:t}){let r=e.length,n=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:n,end:n+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;n+p<r&&!h(e.charAt(n+p));)p++;return p}function l(h,p=0){for(;n+p<r&&h(e.charAt(n+p));)p++;return p}function u(h,p,g=0){let y=n+g;for(let $=0;$<h.length;$++)if(e.charAt(y+$)!==h[$])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;n+g<r&&(h(e.charAt(n+g))||p?.(n+g,e));)e.charAt(n+g)===`
`&&o++,g++;return g}function b(h,p=0,g=n){return n+=p,a(),new sr(h,{start:g,end:n,line:i,source:e})}function w(){for(let h=e[n];n<r;h=e[++n])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){n=h.end,o=i=h.line,a()}function x(h,p=0){for(;n+p<r&&h.test(e.charAt(n+p));)p++;return p}function v(h,p){function g(y,$){return s(y,$)}return(y=0)=>{let $=e.at(n+y),O=h;for(;$;){let E=O[$];if(!E)break;if(O=E,y++,$=e.at(n+y),O[Co]&&(!$||p($)))return g(O[Co],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>n+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>n+h>=r,current:(h=0)=>e.charAt(n+h)}}function qu(e,t){let r=0;for(;e>0&&t[--e]==="\\";)r++;return r%2===1}function qo(e,t){if(!e.length)return!1;let r=e[e.length-1];if(r===void 0)return!1;if(t==="{")e[e.length-1]=r+1;else if(t==="}")return e[e.length-1]=r-1,r===0;return!1}function mn(e){return Pu.has(e)?"literal":Nu.has(e)?"keyword":"identifier"}function Fu(e){let t={...e,templates:[...e.templates]},r=t;for(;r.fallback;)r.fallback={...r.fallback,templates:[...r.fallback.templates]},r=r.fallback;return t}function ut(e){return e===void 0||ar.has(e)&&e!=="++"&&e!=="--"||e==="${"||"([{,;:".includes(e)||Lu.has(e)}function Hu(e,t){if(e.mode==="line")return t!==`
`&&t!=="\r"?!1:(e.mode="code",t===`
`&&!e.templates.length);if(e.mode==="block")return e.star&&t==="/"?(e.mode="code",e.star=!1):e.star=t==="*",!1;if(e.mode==="regex")return Bu(e,t);if(e.mode==="template")return _u(e,t);if(e.escape)e.escape=!1;else if(t==="\\")e.escape=!0;else if(t===e.quote||e.mode==="string"&&(t===`
`||t==="\r"))return e.mode="code",e.regexAllowed=!1,t===`
`&&!e.templates.length;return!1}function _u(e,t){return!e.escape&&e.dollar&&t==="{"?(e.templates[e.templates.length-1]=0,e.mode="code",e.regexAllowed=!0,e.dollar=!1,!1):(e.dollar=!e.escape&&t==="$",e.escape?e.escape=!1:t==="\\"?e.escape=!0:t==="`"&&(e.templates.pop(),e.mode="code",e.regexAllowed=!1),!1)}function Bu(e,t){let r=e.fallback,n=r?Fo(r,t):!1;return t===`
`||t==="\r"?(r?Object.assign(e,r):e.mode="code",n):(e.escape?e.escape=!1:t==="\\"?e.escape=!0:t==="["?e.characterClass=!0:t==="]"?e.characterClass=!1:t==="/"&&!e.characterClass&&(e.mode="flags",e.regexAllowed=!1,e.fallback=void 0),!1)}function Fo(e,t){for(;;)switch(e.mode){case"word":if(Tt(t))return e.word=(e.word+t).slice(0,16),!1;e.regexAllowed=ut(e.word),e.mode="code";continue;case"operator":if(ar.has(e.word+t))return e.word+=t,!1;e.regexAllowed=ut(e.word),e.mode="code";continue;case"slash":if(t==="/")return e.mode="line",!1;if(t==="*")return e.mode="block",e.star=!1,!1;if(e.regexAllowed){e.fallback={mode:"operator",word:"/",fallback:void 0,quote:e.quote,escape:e.escape,characterClass:e.characterClass,templates:[...e.templates],dollar:e.dollar,star:e.star,regexAllowed:e.regexAllowed},e.mode="regex",e.characterClass=e.escape=!1;continue}e.mode="operator",e.word="/";continue;case"line":case"block":case"string":case"template":case"regex":return Hu(e,t);case"flags":if(Tt(t))return!1;e.mode="code";continue;case"code":return t===`
`?!e.templates.length:(" 	\r".includes(t)||(Tt(t)?(e.mode="word",e.word=t):t==="/"?e.mode="slash":t==='"'||t==="'"||t==="`"?(e.quote=t,e.escape=!1,e.mode=t==="`"?"template":"string",t==="`"&&(e.templates.push(-1),e.dollar=!1)):ar.has(t)?(e.mode="operator",e.word=t):(qo(e.templates,t)&&(e.mode="template",e.escape=e.dollar=!1),e.regexAllowed=ut(t))),!1)}}function Wu(e,t,r){let n=e.slice(t+1);if(n.startsWith(">"))return!0;let i=/^[A-Za-z_$][\w$.:-]*/.exec(n)?.[0];if(!i)return!n&&!r?void 0:!1;let o=n.slice(i.length);if(!o)return r?!0:void 0;if(o.startsWith(","))return!1;if(/^\s+extends(?:\s|$)/.test(o)){let a=o.trimStart().slice(7).trimStart();return!a&&!r?void 0:/^[=/>]/.test(a)}if(!(!r&&/^\s+[\w$]*$/.test(o)))return/^[\s/<>]/.test(o)}function*Uu(e,t,r,n){let i=0;function o(m,x){let v={kind:m,source:e,start:i,end:x,line:0};return i=x,v}function a(){return{mode:"code",depth:0,regex:!0,templates:[]}}function s(){t.pop();let m=t.at(-1);m?.mode==="code"&&(m.regex=!1)}function f(m,x){return!n&&(m.end===e.length||m.kind==="operator"&&e.charAt(m.start)==="/"&&x&&!/[\r\n]/.test(e.slice(m.start)))}function c(m,x){x==="{"||x==="${"?m.depth++:x==="}"&&(!m.depth&&t.length>1?t.pop():m.depth=Math.max(0,m.depth-1)),m.regex=ut(x)}function*l(m){let x=i,v=[...m.templates],h=jt(r,m.regex,!1,v)(e.slice(x));for(;m===t.at(-1);){let p=h.next();if(p.kind==="eof")return i=e.length,!0;let g={...p,kind:p.kind,start:p.start+x,end:p.end+x,source:e};i=g.start;let y=e.slice(g.start,g.end);if(f(g,m.regex))return!1;if(g.kind==="operator"&&y==="<"&&m.regex){let $=Wu(e,i,n);if($===void 0)return!1;$&&(t.push({mode:"tag",closing:!1,name:!0,types:0}),g.kind="punctuation")}(v.length||m.templates.length)&&(m.templates=[...v]),g.kind==="template"?m.regex=!1:g.kind!=="comment"&&c(m,y),i=g.end,yield g}return!0}function*u(){let m=e.charAt(i);if(m==="<"){if(i+1===e.length&&!n)return!1;let x=e.charAt(i+1)==="/";x&&t.pop(),t.push({mode:"tag",closing:x,name:!0,types:0}),yield o(x?"jsx-close":"punctuation",i+(x?2:1))}else if(m==="{")t.push(a()),yield o("punctuation",i+1);else{let x=i;for(;x<e.length&&e.charAt(x)!=="<"&&e.charAt(x)!=="{"&&e.charAt(x++)!==`
`;);if(x===e.length&&!n&&e.charAt(x-1)!==`
`)return!1;yield o("text",x)}return!0}function*d(m){let x=e.charAt(i);if(x==="<"||x===">")m.types+=x==="<"?1:-1,yield o("operator",i+1);else{let v=jt(r)(e.slice(i)).next();if(!n&&i+v.end===e.length)return!1;yield o(v.kind==="eof"?"text":v.kind,i+v.end)}return!0}function*b(m){let x=/^[\w$.:-]+/.exec(e.slice(i))?.[0];if(!n&&i+(x?.length??1)===e.length)return!1;let v=x?m.name?"tag":"attribute":e.charAt(i)==="="?"operator":"punctuation";return x&&(m.name=!1),yield o(v,i+(x?.length??1)),!0}function*w(m){let x=e.charAt(i);if(/\s/.test(x))return i++,!0;if(m.types)return yield*d(m);if(x===">")m.closing?s():t.splice(t.length-1,1,{mode:"text"}),yield o(m.closing?"punctuation":"jsx-open",i+1);else if(x==="/"&&e.charAt(i+1)===">")s(),yield o("punctuation",i+2);else if(x==="<")m.types++,yield o("operator",i+1);else if(x==="{")t.push(a()),yield o("punctuation",i+1);else if(x==='"'||x==="'"){let v=e.indexOf(x,i+1);if(v<0&&!n)return!1;yield o("string",v<0?e.length:v+1)}else return yield*b(m);return!0}for(;i<e.length;){let m=t.at(-1);if(!m||!(yield*m.mode==="code"?l(m):m.mode==="text"?u():w(m)))return i}return i}function Vu(e){return Po(()=>({contexts:[{mode:"code",depth:0,regex:!0,templates:[]}],pending:"",start:0,line:0}),function*(t,r){let n={...r,contexts:r.contexts.map(s=>s.mode==="code"?{...s,templates:[...s.templates]}:{...s})},i=n.pending+t.text,o=0;function*a(){o=yield*Uu(i,n.contexts,e,t.final)}yield*pn({...t,text:i,start:n.start,line:n.line},a(),s=>s.kind==="jsx-open"||s.kind==="jsx-close"?"punctuation":s.kind,void 0,s=>s.kind==="jsx-open"?[1,0]:s.kind==="jsx-close"?[0,1]:gn(s)),n.pending=i.slice(o),n.start+=o;for(let s=0;s<o;s++)i.charAt(s)===`
`&&n.line++;return{state:n,committed:n.start}},(t,r)=>({...t,start:t.start+r.offset,line:t.line+r.line}))}function gn(e){return e.highlight==="punctuation"&&e.end-e.start===2&&e.source.slice(e.start,e.end)==="${"?[1,0]:zu(e)}function Ho(e,t){if(t?.jsx)return Vu(e);let r=()=>({buffer:{start:0,line:0,fragment:void 0},mode:"code",quote:"",escape:!1,characterClass:!1,star:!1,word:"",regexAllowed:!0,regex:!0,fallback:void 0,templates:[],dollar:!1});function*n(i,o){let a=Fu(o),s=Eu(i,a.buffer,f=>Fo(a,f));for(;;){let f=s.next();if(f.done)return a.buffer=f.value,{state:a,committed:a.buffer.start};yield*pn(f.value,zo(jt(e,a.regex,f.value.start!==0||!f.value.final)(f.value.text).next),f.value.final?c=>c.kind==="eof"?"text":c.kind:c=>(c.kind!=="comment"&&c.kind!=="eof"&&(a.regex=ut(c.source.slice(c.start,c.end))),c.kind==="eof"?"text":c.kind),void 0,gn),a.regexAllowed=a.regex}}return Po(r,(i,o)=>i.final&&!o.buffer.fragment?pn(i,zo(jt(e,o.regex,i.start!==0)(i.text).next),a=>a.kind==="eof"?"text":a.kind,{state:o,committed:i.start+i.text.length},gn):n(i,o),(i,o)=>({...i,buffer:Au(i.buffer,o)}))}var Ou,ju,Cu,Iu,Mu,Co,Lo,hn,fn,Io,Me,sr,zx,Nu,Pu,Lu,ar,Du,Do,Tt,jt,Rx,_o=fe(()=>{"use strict";Ou={highlight:"text",foldStart:0,foldEnd:0};ju=[0,0],Cu=[1,0],Iu=[0,1],Mu=[1,1];Co=Symbol("TrieMatch"),Lo=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",hn=e=>e>="0"&&e<="9",fn=e=>Lo(e)||hn(e),Io=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",Me={alpha:Lo,digit:hn,alnum:fn,hexDigit:Io,digitUnderscore:e=>e==="_"||hn(e),hexDigitUnderscore:e=>e==="_"||Io(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||fn(e),notIdent:e=>e!=="_"&&!fn(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},sr=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};zx=String.raw`declare double @strtod(ptr, ptr)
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
}`,Nu=new Set("async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof using var void while with yield".split(" ")),Pu=new Set(["false","null","true"]),Lu=new Set(["await","case","delete","in","instanceof","new","of","return","throw","typeof","void","yield"]),ar=new Set([">>>=","===","!==",">>>","**=","&&=","||=","??=","<<=",">>=","=>","++","--","**","&&","||","??","?.","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>","+","-","*","/","%","&","|","^","!","~","?","=","<",">"]),Du=new Set("{}[](),;:.@"),Do=e=>e==="$"||e==="_"||Me.alpha(e),Tt=e=>Do(e)||Me.digit(e);jt=(e,t,r=!1,n)=>i=>{let o=n??[],a=Ru({source:i}),{backtrack:s,current:f,eof:c,matchEnclosed:l,matchWhile:u,skipWhitespace:d,tk:b}=a,w=new Map,m=new Map,x,v;function h(){return v??(x?i.slice(x.start,x.end):void 0)}function p(S,R){let N=b(S,R);return S==="comment"?w.set(N.end,h()):(x=N,v=r?i.slice(N.start,N.end):void 0),(o.length||S==="template")&&m.set(N.end,[...o]),N}function g(){let S=u(Tt),R=b("identifier",S),N=i.slice(R.start,R.end);return R.kind=e(N),o.length&&m.set(R.end,[...o]),x=R,v=r?N:void 0,R}function y(){let S=0,R=f(1).toLowerCase();if(f()==="0"&&(R==="b"||R==="o"||R==="x")){let N=R==="b"?Me.binaryDigit:R==="o"?Me.octalDigit:Me.hexDigit;S=u(k=>N(k)||k==="_",2)}else S=u(N=>Me.digit(N)||N==="_"),f(S)==="."&&(S=u(N=>Me.digit(N)||N==="_",S+1)),/[eE]/.test(f(S))&&(S++,/[+-]/.test(f(S))&&S++,S=u(N=>Me.digit(N)||N==="_",S));return f(S)==="n"&&S++,p("number",S)}function $(S){let R=l(N=>N!==S&&!Me.lineBreak(N),qu);return p("string",f(R)===S?R+1:R)}function O(S){let R=0;for(;!c(S);){let k=f(S);if(k===`
`&&R++,k==="\\"){f(S+1)===`
`&&R++,S+=c(S+1)?1:2;continue}if(k==="`"){o.pop(),S++;break}if(k==="$"&&f(S+1)==="{")break;S++}if(!S)return o[o.length-1]=0,p("punctuation",2);let N=p("template",S);return R&&s({...N,line:N.line+R}),N}function E(){let S=2,R=l(N=>{let k=N==="*"&&f(S+1)==="/";return S++,!k},void 0,2);return p("comment",c(R+1)?R:R+2)}function A(){let S=h();return S===void 0?t??!0:ut(S)}function M(){let S=1,R=!1,N=!1;for(;!c(S);){let k=f(S);if(k===`
`||k==="\r")return p("operator",1);if(N)N=!1;else if(k==="\\")N=!0;else if(k==="[")R=!0;else if(k==="]")R=!1;else if(k==="/"&&!R)return S=u(Tt,S+1),p("regex",S);S++}return p("operator",1)}function z(){if(o.length&&o[o.length-1]===-1&&!c())return O(0);if(d(),c())return b("eof",0);let S=f();if(Do(S))return g();if(Me.digit(S)||S==="."&&Me.digit(f(1)))return y();if(S==='"'||S==="'")return $(S);if(S==="`")return o.push(-1),O(1);if(qo(o,S),S==="/"&&f(1)==="/")return p("comment",u(Me.notLineBreak,2));if(S==="/"&&f(1)==="*")return E();if(S==="/"&&A())return M();if(Du.has(S))return p("punctuation",1);let R=S+f(1)+f(2)+f(3);for(let N=R.length;N>0;N--)if(ar.has(R.slice(0,N)))return p("operator",N);return p("operator",1)}function I(S){let R=S.line;for(let N=S.start;N<S.end;N++)i.charAt(N)===`
`&&R++;s({start:S.start,end:S.end,line:R,source:S.source}),o.splice(0,o.length,...m.get(S.end)??[]),x=void 0,v=w.has(S.end)?w.get(S.end):i.slice(S.start,S.end)}return{next:z,backtrack:I}};Rx=jt(mn)});var bn={};Ce(bn,{highlight:()=>Gu});var Gu,xn=fe(()=>{"use strict";_o();Gu=e=>Ho(mn,e)});function Bo(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof ur)}function lr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return lr([...n],[...i],r)}if(!Bo(e)||!Bo(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!lr(e[n],t[n],r)))return!1;return!0}function Ku(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function Yo(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=Ku(e);return a&&Object.assign(o,{error:new ur(a.message,Yo(a.position,t,r,n))}),o}function Wo(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function Yu(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function Xu(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function Xo(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function Zo(e,t,r,n){let i=n??((l,u)=>lr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(Wo(x,p,g),u&&(h?.id!==w||h.version!==m&&!Yu(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),Xu(M.committed,u?.committed??0,g,A.final);let z=A.line+Xo(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>Yo(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),lr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");Wo(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*vn(e,t,r,n,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=ed(c,r(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new ur(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return n}function*Zu(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=Xo(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Qu(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function ed(e,t){let r=Object.assign(e,Ju);return r.highlight=t,r}function od(e){if(e.highlight==="punctuation"){let t=Go(e);if(t==="{"||t==="[")return rd;if(t==="}"||t==="]")return nd}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&Go(e).includes(`
`)?id:td}function Go({source:e,start:t,end:r}){return e.slice(t,r)}function Ko(e){return{[Symbol.iterator](){return{next(){let t=e();return t.kind==="eof"?{done:!0,value:t}:{value:t}}}}}}function ad({source:e,context:t}){let r=e.length,n=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:n,end:n+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;n+p<r&&!h(e.charAt(n+p));)p++;return p}function l(h,p=0){for(;n+p<r&&h(e.charAt(n+p));)p++;return p}function u(h,p,g=0){let y=n+g;for(let $=0;$<h.length;$++)if(e.charAt(y+$)!==h[$])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;n+g<r&&(h(e.charAt(n+g))||p?.(n+g,e));)e.charAt(n+g)===`
`&&o++,g++;return g}function b(h,p=0,g=n){return n+=p,a(),new ur(h,{start:g,end:n,line:i,source:e})}function w(){for(let h=e[n];n<r;h=e[++n])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){n=h.end,o=i=h.line,a()}function x(h,p=0){for(;n+p<r&&h.test(e.charAt(n+p));)p++;return p}function v(h,p){function g(y,$){return s(y,$)}return(y=0)=>{let $=e.at(n+y),O=h;for(;$;){let E=O[$];if(!E)break;if(O=E,y++,$=e.at(n+y),O[Uo]&&(!$||p($)))return g(O[Uo],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>n+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>n+h>=r,current:(h=0)=>e.charAt(n+h)}}function cd(e,t){let r=0;for(;e>0&&t[--e]==="\\";)r++;return r%2===1}function ra(e,t){if(!e.length)return!1;let r=e[e.length-1];if(r===void 0)return!1;if(t==="{")e[e.length-1]=r+1;else if(t==="}")return e[e.length-1]=r-1,r===0;return!1}function ud(e){return ea.has(e)?"literal":Jo.has(e)?"keyword":"identifier"}function dd(e){let t={...e,templates:[...e.templates]},r=t;for(;r.fallback;)r.fallback={...r.fallback,templates:[...r.fallback.templates]},r=r.fallback;return t}function dt(e){return e===void 0||cr.has(e)&&e!=="++"&&e!=="--"||e==="${"||"([{,;:".includes(e)||sd.has(e)}function fd(e,t){if(e.mode==="line")return t!==`
`&&t!=="\r"?!1:(e.mode="code",t===`
`&&!e.templates.length);if(e.mode==="block")return e.star&&t==="/"?(e.mode="code",e.star=!1):e.star=t==="*",!1;if(e.mode==="regex")return hd(e,t);if(e.mode==="template")return pd(e,t);if(e.escape)e.escape=!1;else if(t==="\\")e.escape=!0;else if(t===e.quote||e.mode==="string"&&(t===`
`||t==="\r"))return e.mode="code",e.regexAllowed=!1,t===`
`&&!e.templates.length;return!1}function pd(e,t){return!e.escape&&e.dollar&&t==="{"?(e.templates[e.templates.length-1]=0,e.mode="code",e.regexAllowed=!0,e.dollar=!1,!1):(e.dollar=!e.escape&&t==="$",e.escape?e.escape=!1:t==="\\"?e.escape=!0:t==="`"&&(e.templates.pop(),e.mode="code",e.regexAllowed=!1),!1)}function hd(e,t){let r=e.fallback,n=r?na(r,t):!1;return t===`
`||t==="\r"?(r?Object.assign(e,r):e.mode="code",n):(e.escape?e.escape=!1:t==="\\"?e.escape=!0:t==="["?e.characterClass=!0:t==="]"?e.characterClass=!1:t==="/"&&!e.characterClass&&(e.mode="flags",e.regexAllowed=!1,e.fallback=void 0),!1)}function na(e,t){for(;;)switch(e.mode){case"word":if(Ct(t))return e.word=(e.word+t).slice(0,16),!1;e.regexAllowed=dt(e.word),e.mode="code";continue;case"operator":if(cr.has(e.word+t))return e.word+=t,!1;e.regexAllowed=dt(e.word),e.mode="code";continue;case"slash":if(t==="/")return e.mode="line",!1;if(t==="*")return e.mode="block",e.star=!1,!1;if(e.regexAllowed){e.fallback={mode:"operator",word:"/",fallback:void 0,quote:e.quote,escape:e.escape,characterClass:e.characterClass,templates:[...e.templates],dollar:e.dollar,star:e.star,regexAllowed:e.regexAllowed},e.mode="regex",e.characterClass=e.escape=!1;continue}e.mode="operator",e.word="/";continue;case"line":case"block":case"string":case"template":case"regex":return fd(e,t);case"flags":if(Ct(t))return!1;e.mode="code";continue;case"code":return t===`
`?!e.templates.length:(" 	\r".includes(t)||(Ct(t)?(e.mode="word",e.word=t):t==="/"?e.mode="slash":t==='"'||t==="'"||t==="`"?(e.quote=t,e.escape=!1,e.mode=t==="`"?"template":"string",t==="`"&&(e.templates.push(-1),e.dollar=!1)):cr.has(t)?(e.mode="operator",e.word=t):(ra(e.templates,t)&&(e.mode="template",e.escape=e.dollar=!1),e.regexAllowed=dt(t))),!1)}}function gd(e,t,r){let n=e.slice(t+1);if(n.startsWith(">"))return!0;let i=/^[A-Za-z_$][\w$.:-]*/.exec(n)?.[0];if(!i)return!n&&!r?void 0:!1;let o=n.slice(i.length);if(!o)return r?!0:void 0;if(o.startsWith(","))return!1;if(/^\s+extends(?:\s|$)/.test(o)){let a=o.trimStart().slice(7).trimStart();return!a&&!r?void 0:/^[=/>]/.test(a)}if(!(!r&&/^\s+[\w$]*$/.test(o)))return/^[\s/<>]/.test(o)}function*md(e,t,r,n){let i=0;function o(m,x){let v={kind:m,source:e,start:i,end:x,line:0};return i=x,v}function a(){return{mode:"code",depth:0,regex:!0,templates:[]}}function s(){t.pop();let m=t.at(-1);m?.mode==="code"&&(m.regex=!1)}function f(m,x){return!n&&(m.end===e.length||m.kind==="operator"&&e.charAt(m.start)==="/"&&x&&!/[\r\n]/.test(e.slice(m.start)))}function c(m,x){x==="{"||x==="${"?m.depth++:x==="}"&&(!m.depth&&t.length>1?t.pop():m.depth=Math.max(0,m.depth-1)),m.regex=dt(x)}function*l(m){let x=i,v=[...m.templates],h=ft(r,m.regex,!1,v)(e.slice(x));for(;m===t.at(-1);){let p=h.next();if(p.kind==="eof")return i=e.length,!0;let g={...p,kind:p.kind,start:p.start+x,end:p.end+x,source:e};i=g.start;let y=e.slice(g.start,g.end);if(f(g,m.regex))return!1;if(g.kind==="operator"&&y==="<"&&m.regex){let $=gd(e,i,n);if($===void 0)return!1;$&&(t.push({mode:"tag",closing:!1,name:!0,types:0}),g.kind="punctuation")}(v.length||m.templates.length)&&(m.templates=[...v]),g.kind==="template"?m.regex=!1:g.kind!=="comment"&&c(m,y),i=g.end,yield g}return!0}function*u(){let m=e.charAt(i);if(m==="<"){if(i+1===e.length&&!n)return!1;let x=e.charAt(i+1)==="/";x&&t.pop(),t.push({mode:"tag",closing:x,name:!0,types:0}),yield o(x?"jsx-close":"punctuation",i+(x?2:1))}else if(m==="{")t.push(a()),yield o("punctuation",i+1);else{let x=i;for(;x<e.length&&e.charAt(x)!=="<"&&e.charAt(x)!=="{"&&e.charAt(x++)!==`
`;);if(x===e.length&&!n&&e.charAt(x-1)!==`
`)return!1;yield o("text",x)}return!0}function*d(m){let x=e.charAt(i);if(x==="<"||x===">")m.types+=x==="<"?1:-1,yield o("operator",i+1);else{let v=ft(r)(e.slice(i)).next();if(!n&&i+v.end===e.length)return!1;yield o(v.kind==="eof"?"text":v.kind,i+v.end)}return!0}function*b(m){let x=/^[\w$.:-]+/.exec(e.slice(i))?.[0];if(!n&&i+(x?.length??1)===e.length)return!1;let v=x?m.name?"tag":"attribute":e.charAt(i)==="="?"operator":"punctuation";return x&&(m.name=!1),yield o(v,i+(x?.length??1)),!0}function*w(m){let x=e.charAt(i);if(/\s/.test(x))return i++,!0;if(m.types)return yield*d(m);if(x===">")m.closing?s():t.splice(t.length-1,1,{mode:"text"}),yield o(m.closing?"punctuation":"jsx-open",i+1);else if(x==="/"&&e.charAt(i+1)===">")s(),yield o("punctuation",i+2);else if(x==="<")m.types++,yield o("operator",i+1);else if(x==="{")t.push(a()),yield o("punctuation",i+1);else if(x==='"'||x==="'"){let v=e.indexOf(x,i+1);if(v<0&&!n)return!1;yield o("string",v<0?e.length:v+1)}else return yield*b(m);return!0}for(;i<e.length;){let m=t.at(-1);if(!m||!(yield*m.mode==="code"?l(m):m.mode==="text"?u():w(m)))return i}return i}function bd(e){return Zo(()=>({contexts:[{mode:"code",depth:0,regex:!0,templates:[]}],pending:"",start:0,line:0}),function*(t,r){let n={...r,contexts:r.contexts.map(s=>s.mode==="code"?{...s,templates:[...s.templates]}:{...s})},i=n.pending+t.text,o=0;function*a(){o=yield*md(i,n.contexts,e,t.final)}yield*vn({...t,text:i,start:n.start,line:n.line},a(),s=>s.kind==="jsx-open"||s.kind==="jsx-close"?"punctuation":s.kind,void 0,s=>s.kind==="jsx-open"?[1,0]:s.kind==="jsx-close"?[0,1]:wn(s)),n.pending=i.slice(o),n.start+=o;for(let s=0;s<o;s++)i.charAt(s)===`
`&&n.line++;return{state:n,committed:n.start}},(t,r)=>({...t,start:t.start+r.offset,line:t.line+r.line}))}function wn(e){return e.highlight==="punctuation"&&e.end-e.start===2&&e.source.slice(e.start,e.end)==="${"?[1,0]:od(e)}function ia(e,t){if(t?.jsx)return bd(e);let r=()=>({buffer:{start:0,line:0,fragment:void 0},mode:"code",quote:"",escape:!1,characterClass:!1,star:!1,word:"",regexAllowed:!0,regex:!0,fallback:void 0,templates:[],dollar:!1});function*n(i,o){let a=dd(o),s=Zu(i,a.buffer,f=>na(a,f));for(;;){let f=s.next();if(f.done)return a.buffer=f.value,{state:a,committed:a.buffer.start};yield*vn(f.value,Ko(ft(e,a.regex,f.value.start!==0||!f.value.final)(f.value.text).next),f.value.final?c=>c.kind==="eof"?"text":c.kind:c=>(c.kind!=="comment"&&c.kind!=="eof"&&(a.regex=dt(c.source.slice(c.start,c.end))),c.kind==="eof"?"text":c.kind),void 0,wn),a.regexAllowed=a.regex}}return Zo(r,(i,o)=>i.final&&!o.buffer.fragment?vn(i,Ko(ft(e,o.regex,i.start!==0)(i.text).next),a=>a.kind==="eof"?"text":a.kind,{state:o,committed:i.start+i.text.length},wn):n(i,o),(i,o)=>({...i,buffer:Qu(i.buffer,o)}))}var Ju,td,rd,nd,id,Uo,Qo,kn,yn,Vo,ze,ur,Dx,Jo,ea,sd,cr,ld,ta,Ct,ft,qx,xd,yd,vd,$n,Fx,oa=fe(()=>{"use strict";Ju={highlight:"text",foldStart:0,foldEnd:0};td=[0,0],rd=[1,0],nd=[0,1],id=[1,1];Uo=Symbol("TrieMatch"),Qo=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",kn=e=>e>="0"&&e<="9",yn=e=>Qo(e)||kn(e),Vo=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",ze={alpha:Qo,digit:kn,alnum:yn,hexDigit:Vo,digitUnderscore:e=>e==="_"||kn(e),hexDigitUnderscore:e=>e==="_"||Vo(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||yn(e),notIdent:e=>e!=="_"&&!yn(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},ur=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};Dx=String.raw`declare double @strtod(ptr, ptr)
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
}`,Jo=new Set("async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof using var void while with yield".split(" ")),ea=new Set(["false","null","true"]),sd=new Set(["await","case","delete","in","instanceof","new","of","return","throw","typeof","void","yield"]),cr=new Set([">>>=","===","!==",">>>","**=","&&=","||=","??=","<<=",">>=","=>","++","--","**","&&","||","??","?.","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>","+","-","*","/","%","&","|","^","!","~","?","=","<",">"]),ld=new Set("{}[](),;:.@"),ta=e=>e==="$"||e==="_"||ze.alpha(e),Ct=e=>ta(e)||ze.digit(e);ft=(e,t,r=!1,n)=>i=>{let o=n??[],a=ad({source:i}),{backtrack:s,current:f,eof:c,matchEnclosed:l,matchWhile:u,skipWhitespace:d,tk:b}=a,w=new Map,m=new Map,x,v;function h(){return v??(x?i.slice(x.start,x.end):void 0)}function p(S,R){let N=b(S,R);return S==="comment"?w.set(N.end,h()):(x=N,v=r?i.slice(N.start,N.end):void 0),(o.length||S==="template")&&m.set(N.end,[...o]),N}function g(){let S=u(Ct),R=b("identifier",S),N=i.slice(R.start,R.end);return R.kind=e(N),o.length&&m.set(R.end,[...o]),x=R,v=r?N:void 0,R}function y(){let S=0,R=f(1).toLowerCase();if(f()==="0"&&(R==="b"||R==="o"||R==="x")){let N=R==="b"?ze.binaryDigit:R==="o"?ze.octalDigit:ze.hexDigit;S=u(k=>N(k)||k==="_",2)}else S=u(N=>ze.digit(N)||N==="_"),f(S)==="."&&(S=u(N=>ze.digit(N)||N==="_",S+1)),/[eE]/.test(f(S))&&(S++,/[+-]/.test(f(S))&&S++,S=u(N=>ze.digit(N)||N==="_",S));return f(S)==="n"&&S++,p("number",S)}function $(S){let R=l(N=>N!==S&&!ze.lineBreak(N),cd);return p("string",f(R)===S?R+1:R)}function O(S){let R=0;for(;!c(S);){let k=f(S);if(k===`
`&&R++,k==="\\"){f(S+1)===`
`&&R++,S+=c(S+1)?1:2;continue}if(k==="`"){o.pop(),S++;break}if(k==="$"&&f(S+1)==="{")break;S++}if(!S)return o[o.length-1]=0,p("punctuation",2);let N=p("template",S);return R&&s({...N,line:N.line+R}),N}function E(){let S=2,R=l(N=>{let k=N==="*"&&f(S+1)==="/";return S++,!k},void 0,2);return p("comment",c(R+1)?R:R+2)}function A(){let S=h();return S===void 0?t??!0:dt(S)}function M(){let S=1,R=!1,N=!1;for(;!c(S);){let k=f(S);if(k===`
`||k==="\r")return p("operator",1);if(N)N=!1;else if(k==="\\")N=!0;else if(k==="[")R=!0;else if(k==="]")R=!1;else if(k==="/"&&!R)return S=u(Ct,S+1),p("regex",S);S++}return p("operator",1)}function z(){if(o.length&&o[o.length-1]===-1&&!c())return O(0);if(d(),c())return b("eof",0);let S=f();if(ta(S))return g();if(ze.digit(S)||S==="."&&ze.digit(f(1)))return y();if(S==='"'||S==="'")return $(S);if(S==="`")return o.push(-1),O(1);if(ra(o,S),S==="/"&&f(1)==="/")return p("comment",u(ze.notLineBreak,2));if(S==="/"&&f(1)==="*")return E();if(S==="/"&&A())return M();if(ld.has(S))return p("punctuation",1);let R=S+f(1)+f(2)+f(3);for(let N=R.length;N>0;N--)if(cr.has(R.slice(0,N)))return p("operator",N);return p("operator",1)}function I(S){let R=S.line;for(let N=S.start;N<S.end;N++)i.charAt(N)===`
`&&R++;s({start:S.start,end:S.end,line:R,source:S.source}),o.splice(0,o.length,...m.get(S.end)??[]),x=void 0,v=w.has(S.end)?w.get(S.end):i.slice(S.start,S.end)}return{next:z,backtrack:I}};qx=ft(ud);xd=new Set([...Jo,..."abstract accessor as assert asserts constructor declare enum global implements infer interface is keyof module namespace out override package private protected public readonly require satisfies type unique".split(" ")]),yd=new Set("any bigint boolean never number object string symbol unknown void".split(" ")),vd=new Set([...ea,"undefined"]),$n=e=>vd.has(e)?"literal":yd.has(e)?"type":xd.has(e)?"keyword":"identifier",Fx=ft($n)});var Sn={};Ce(Sn,{highlight:()=>kd});var kd,En=fe(()=>{"use strict";oa();kd=e=>ia($n,e)});function aa(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof pt)}function dr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return dr([...n],[...i],r)}if(!aa(e)||!aa(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!dr(e[n],t[n],r)))return!1;return!0}function ua(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function da(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=ua(e);return a&&Object.assign(o,{error:new pt(a.message,da(a.position,t,r,n))}),o}function sa(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function wd(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function $d(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function fa(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function pa(e,t,r,n){let i=n??((l,u)=>dr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(sa(x,p,g),u&&(h?.id!==w||h.version!==m&&!wd(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),$d(M.committed,u?.committed??0,g,A.final);let z=A.line+fa(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>da(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),dr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");sa(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function ha(e,t,r=0,n=0){let i=Object.getPrototypeOf(t),o=Object.create(i,Object.getOwnPropertyDescriptors(t));e.position(t.start+r,t.end+r,t.line+n,o);let a=ua(t);return a&&Object.assign(o,{error:new pt(a.message,e.position(a.position.start+r,a.position.end+r,a.position.line+n))}),o}function*ga(e,t,r,n,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=Ed(c,r(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new pt(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return n}function*ma(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=fa(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function ba(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Ed(e,t){let r=Object.assign(e,Sd);return r.highlight=t,r}function xa(e){if(e.highlight==="punctuation"){let t=ca(e);if(t==="{"||t==="[")return Od;if(t==="}"||t==="]")return Td}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&ca(e).includes(`
`)?jd:Ad}function*ya(e,t){let{next:r,backtrack:n}=e(t),i=0;for(;;)try{let o=r();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof pt))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,n(f)}}function ca({source:e,start:t,end:r}){return e.slice(t,r)}function Cd({source:e,context:t}){let r=e.length,n=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:n,end:n+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;n+p<r&&!h(e.charAt(n+p));)p++;return p}function l(h,p=0){for(;n+p<r&&h(e.charAt(n+p));)p++;return p}function u(h,p,g=0){let y=n+g;for(let $=0;$<h.length;$++)if(e.charAt(y+$)!==h[$])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;n+g<r&&(h(e.charAt(n+g))||p?.(n+g,e));)e.charAt(n+g)===`
`&&o++,g++;return g}function b(h,p=0,g=n){return n+=p,a(),new pt(h,{start:g,end:n,line:i,source:e})}function w(){for(let h=e[n];n<r;h=e[++n])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){n=h.end,o=i=h.line,a()}function x(h,p=0){for(;n+p<r&&h.test(e.charAt(n+p));)p++;return p}function v(h,p){function g(y,$){return s(y,$)}return(y=0)=>{let $=e.at(n+y),O=h;for(;$;){let E=O[$];if(!E)break;if(O=E,y++,$=e.at(n+y),O[la]&&(!$||p($)))return g(O[la],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>n+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>n+h>=r,current:(h=0)=>e.charAt(n+h)}}function va(e,t=!1){let{current:r,tk:n,skipWhitespace:i,matchWhile:o,backtrack:a}=Cd({source:e}),s=t?/[\p{L}_:]/u:/[a-zA-Z]/,f=t?/[\p{L}\p{N}\p{M}\-_.:\u00b7]/u:/[a-zA-Z0-9\-_:]/,c=!1,l=!1,u=new Map;function d(p,g){let y=n("",0).end;return u.set(y,{inTag:c,expectTagName:l}),n(p,g)}function b(){return r()==="<"&&r(1)==="!"&&r(2)==="-"&&r(3)==="-"}function w(){let p=n("",0).end,g=e.startsWith("<![CDATA[",p)?"]]>":e.startsWith("<?",p)?"?>":"";if(g){let y=e.indexOf(g,p+(g==="]]>"?9:2));return d(g==="]]>"?"cdata":"processingInstruction",y<0?e.length-p:y+g.length-p)}if(r(1)==="!"&&!b()){let y="",$=0,O=2;for(;r(O);O++){let E=r(O);if(y)E===y&&(y="");else if(E==='"'||E==="'")y=E;else if(E==="[")$++;else if(E==="]")$--;else if(E===">"&&$===0)return d("declaration",O+1)}return d("declaration",O)}}function m(p){let g=1;for(;r(g);){if(r(g)===p)return d("string",g+1);g+=!t&&r(g)==="\\"&&r(g+1)?2:1}return d("string",g)}function x(){let p=n("",0).end,g=e.indexOf("-->",p+4),y=g===-1?e.length-p:g+3-p,$=d("comment",y);return c=!1,l=!1,$}function v(){i();let p=r();if(!p)return d("eof",0);if(t&&!c&&p!=="<")return d("text",o(g=>g!=="<"));if(b())return x();if(p==="<"){if(t){let y=w();if(y)return y}let g=d("openTag",1);return c=!0,l=!0,g}if(p===">"){let g=d("gt",1);return c=!1,l=!1,g}if(p==="/")return d("slash",1);if(p==="=")return d("equals",1);if(p==='"'||p==="'")return m(p);if(!t&&c&&p==="."&&/[a-zA-Z]/.test(r(1)))return d("attrName",o(g=>/[a-zA-Z0-9\-_:]/.test(g),1));if(c&&s.test(p)){let g=d(l?"tagName":"attrName",o(y=>f.test(y)));return l=!1,g}return c?d("text",1):d("text",o(g=>g!=="<"))}function h(p){a({...p,end:p.start});let g=u.get(p.start);g&&(c=g.inTag,l=g.expectTagName)}return{next:v,backtrack:h}}var Sd,Ad,Od,Td,jd,la,pt,Wx,ka=fe(()=>{"use strict";Sd={highlight:"text",foldStart:0,foldEnd:0};Ad=[0,0],Od=[1,0],Td=[0,1],jd=[1,1];la=Symbol("TrieMatch"),pt=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};Wx=String.raw`declare double @strtod(ptr, ptr)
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
}`});var Sa={};Ce(Sa,{highlight:()=>Fd});function $a({names:e,counts:t},r,n){let i=e.length;if(n){let a=e.lastIndexOf(r);a>=0&&(i=a)}else{e.at(-1)==="head"&&!Pd.has(r)&&i--;let a=Object.hasOwn(wa,r)?wa[r]:zd.has(r)?Rd:void 0;if(a?.some(s=>t.get(s)))for(let s=e.length-1;s>=0;s--){let f=e[s];if(!f||Nd.has(f))break;a.includes(f)&&(i=s)}}let o=e.length-i;for(let a=i;a<e.length;a++){let s=e[a]??"";An.has(s)&&t.set(s,(t.get(s)??0)-1)}return e.length=i,o}function Ld({names:e,counts:t},r,n,i){return n||!i&&Md.has(r)?0:(e.push(r),An.has(r)&&t.set(r,(t.get(r)??0)+1),1)}function Dd(e,t,r){if(e.escape)e.escape=!1;else if(!r&&t==="\\")e.escape=!0;else if(t===e.quote)return e.quote="",!e.inTag;return!1}function qd(e,t,r){e.prefix+=t;let n=e.prefix==="<!--"?"-->":r&&e.prefix==="<![CDATA["?"]]>":r&&e.prefix==="<?"?"?>":"";return n?(e.terminator=n,e.tail="",e.subset=0,!0):(e.prefix.length>=(r?9:4)&&(e.prefix=""),!1)}function*Hd(e,t,r){let{name:n,closing:i,slash:o,declaration:a,pending:s}=t,{elements:f}=t,c=e.text;for(let l of ga(e,ya(u=>va(u,r),e.text),Id,void 0,xa)){switch(l.kind){case"openTag":n="",i=!1,a=c[l.end-e.start]==="!"||c[l.end-e.start]==="?";break;case"tagName":a||(n=c.slice(l.start-e.start,l.end-e.start),r||(n=n.toLowerCase()),!i&&!r&&(l.foldEnd+=$a(f,n,!1)));break;case"slash":n||(i=!0);break;case"gt":n&&(i?l.foldEnd+=$a(f,n,!0):l.foldStart=Ld(f,n,o,r)),n="";break;case"comment":n="";break;default:break}o=l.kind==="slash",s&&(yield s),s=l}Object.assign(t,{name:n,closing:i,slash:o,declaration:a,pending:s})}var Id,Md,An,zd,Rd,Nd,Pd,wa,Fd,Ea=fe(()=>{"use strict";ka();Id=e=>{switch(e.kind){case"attrName":return"attribute";case"tagName":return"tag";case"comment":case"string":return e.kind;case"equals":return"operator";case"cdata":return"string";case"processingInstruction":case"declaration":return"directive";case"openTag":case"gt":case"slash":return"punctuation";default:return"text"}},Md=new Set("area base br col embed hr img input link meta param source track wbr".split(" ")),An=new Set("html head body li dt dd p rt rp optgroup option colgroup caption thead tbody tfoot tr td th".split(" ")),zd=new Set("address article aside blockquote details dialog div dl fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr main menu nav ol p pre search section table ul".split(" ")),Rd=["p"],Nd=new Set("html table select datalist ruby dl ul ol menu template svg math".split(" ")),Pd=new Set("html head base basefont bgsound link meta noframes noscript script style template title".split(" ")),wa={body:["head"],li:["li"],dt:["dt","dd"],dd:["dt","dd"],rt:["rt","rp"],rp:["rt","rp"],option:["option"],optgroup:["option","optgroup"],hr:["p","option","optgroup"],colgroup:["caption","colgroup"],thead:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tbody:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tfoot:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tr:["caption","colgroup","tr","td","th"],td:["td","th"],th:["td","th"]};Fd=({xml:e=!1}={})=>pa(()=>({buffer:{start:0,line:0,fragment:void 0},inTag:!1,inText:!1,quote:"",escape:!1,prefix:"",terminator:"",subset:0,tail:"",name:"",closing:!1,slash:!1,declaration:!1,elements:{names:[],counts:new Map},pending:void 0}),function*(t,r){let n={...r,elements:{names:[...r.elements.names],counts:new Map(r.elements.counts)}};n.pending&&(n.pending=ha(t,n.pending));let i=ma(t,n.buffer,o=>{if(n.terminator)return n.tail=(n.tail+o).slice(-3),n.tail.endsWith(n.terminator)?(n.terminator="",n.inTag=!1,n.prefix="",!0):!1;if(n.quote)return Dd(n,o,e);if(n.inText&&o!=="<")return!1;if(o==="<"&&!n.subset)return n.inTag=!0,n.inText=!1,n.prefix="<",!1;if(n.prefix&&qd(n,o,e))return!1;let a=!e||n.inTag;if(`"'`.includes(o)&&a)n.quote=o;else if(e&&n.inTag&&"[]".includes(o))n.subset=Math.max(0,n.subset+(o==="["?1:-1));else{if(o===">"&&a&&!n.subset)return n.inTag=!1,n.prefix="",!0;!n.inTag&&!` 	\r
/=`.includes(o)&&(n.inText=!0)}return!1});for(;;){let o=i.next();if(o.done){n.buffer=o.value;break}yield*Hd(o.value,n,e)}if(t.final&&n.pending){for(;!e&&An.has(n.elements.names.at(-1)??"");)n.elements.names.pop(),n.pending.foldEnd++;yield n.pending,n.pending=void 0}return{state:n,committed:n.pending?.start??n.buffer.start}},(t,r)=>({...t,buffer:ba(t.buffer,r),pending:t.pending?r.position(t.pending):void 0}))});function Aa(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof ht)}function fr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return fr([...n],[...i],r)}if(!Aa(e)||!Aa(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!fr(e[n],t[n],r)))return!1;return!0}function Ca(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function Ia(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=Ca(e);return a&&Object.assign(o,{error:new ht(a.message,Ia(a.position,t,r,n))}),o}function Oa(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function _d(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function Bd(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function Ma(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function za(e,t,r,n){let i=n??((l,u)=>fr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(Oa(x,p,g),u&&(h?.id!==w||h.version!==m&&!_d(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),Bd(M.committed,u?.committed??0,g,A.final);let z=A.line+Ma(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>Ia(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),fr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");Oa(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function Ra(e,t,r=0,n=0){let i=Object.getPrototypeOf(t),o=Object.create(i,Object.getOwnPropertyDescriptors(t));e.position(t.start+r,t.end+r,t.line+n,o);let a=Ca(t);return a&&Object.assign(o,{error:new ht(a.message,e.position(a.position.start+r,a.position.end+r,a.position.line+n))}),o}function*Na(e,t,r,n,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=Ud(c,r(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new ht(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return n}function*Pa(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=Ma(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function La(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Ud(e,t){let r=Object.assign(e,Wd);return r.highlight=t,r}function Da(e){if(e.highlight==="punctuation"){let t=ja(e);if(t==="{"||t==="[")return Gd;if(t==="}"||t==="]")return Kd}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&ja(e).includes(`
`)?Yd:Vd}function*qa(e,t){let{next:r,backtrack:n}=e(t),i=0;for(;;)try{let o=r();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof ht))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,n(f)}}function ja({source:e,start:t,end:r}){return e.slice(t,r)}function Xd({source:e,context:t}){let r=e.length,n=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:n,end:n+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;n+p<r&&!h(e.charAt(n+p));)p++;return p}function l(h,p=0){for(;n+p<r&&h(e.charAt(n+p));)p++;return p}function u(h,p,g=0){let y=n+g;for(let $=0;$<h.length;$++)if(e.charAt(y+$)!==h[$])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;n+g<r&&(h(e.charAt(n+g))||p?.(n+g,e));)e.charAt(n+g)===`
`&&o++,g++;return g}function b(h,p=0,g=n){return n+=p,a(),new ht(h,{start:g,end:n,line:i,source:e})}function w(){for(let h=e[n];n<r;h=e[++n])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){n=h.end,o=i=h.line,a()}function x(h,p=0){for(;n+p<r&&h.test(e.charAt(n+p));)p++;return p}function v(h,p){function g(y,$){return s(y,$)}return(y=0)=>{let $=e.at(n+y),O=h;for(;$;){let E=O[$];if(!E)break;if(O=E,y++,$=e.at(n+y),O[Ta]&&(!$||p($)))return g(O[Ta],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>n+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>n+h>=r,current:(h=0)=>e.charAt(n+h)}}function Fa(e,t=!1){let{current:r,tk:n,skipWhitespace:i,matchWhile:o,backtrack:a}=Xd({source:e}),s=t?/[\p{L}_:]/u:/[a-zA-Z]/,f=t?/[\p{L}\p{N}\p{M}\-_.:\u00b7]/u:/[a-zA-Z0-9\-_:]/,c=!1,l=!1,u=new Map;function d(p,g){let y=n("",0).end;return u.set(y,{inTag:c,expectTagName:l}),n(p,g)}function b(){return r()==="<"&&r(1)==="!"&&r(2)==="-"&&r(3)==="-"}function w(){let p=n("",0).end,g=e.startsWith("<![CDATA[",p)?"]]>":e.startsWith("<?",p)?"?>":"";if(g){let y=e.indexOf(g,p+(g==="]]>"?9:2));return d(g==="]]>"?"cdata":"processingInstruction",y<0?e.length-p:y+g.length-p)}if(r(1)==="!"&&!b()){let y="",$=0,O=2;for(;r(O);O++){let E=r(O);if(y)E===y&&(y="");else if(E==='"'||E==="'")y=E;else if(E==="[")$++;else if(E==="]")$--;else if(E===">"&&$===0)return d("declaration",O+1)}return d("declaration",O)}}function m(p){let g=1;for(;r(g);){if(r(g)===p)return d("string",g+1);g+=!t&&r(g)==="\\"&&r(g+1)?2:1}return d("string",g)}function x(){let p=n("",0).end,g=e.indexOf("-->",p+4),y=g===-1?e.length-p:g+3-p,$=d("comment",y);return c=!1,l=!1,$}function v(){i();let p=r();if(!p)return d("eof",0);if(t&&!c&&p!=="<")return d("text",o(g=>g!=="<"));if(b())return x();if(p==="<"){if(t){let y=w();if(y)return y}let g=d("openTag",1);return c=!0,l=!0,g}if(p===">"){let g=d("gt",1);return c=!1,l=!1,g}if(p==="/")return d("slash",1);if(p==="=")return d("equals",1);if(p==='"'||p==="'")return m(p);if(!t&&c&&p==="."&&/[a-zA-Z]/.test(r(1)))return d("attrName",o(g=>/[a-zA-Z0-9\-_:]/.test(g),1));if(c&&s.test(p)){let g=d(l?"tagName":"attrName",o(y=>f.test(y)));return l=!1,g}return c?d("text",1):d("text",o(g=>g!=="<"))}function h(p){a({...p,end:p.start});let g=u.get(p.start);g&&(c=g.inTag,l=g.expectTagName)}return{next:v,backtrack:h}}var Wd,Vd,Gd,Kd,Yd,Ta,ht,Kx,Ha=fe(()=>{"use strict";Wd={highlight:"text",foldStart:0,foldEnd:0};Vd=[0,0],Gd=[1,0],Kd=[0,1],Yd=[1,1];Ta=Symbol("TrieMatch"),ht=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};Kx=String.raw`declare double @strtod(ptr, ptr)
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
}`});var Wa={};Ce(Wa,{highlight:()=>cf});function Ba({names:e,counts:t},r,n){let i=e.length;if(n){let a=e.lastIndexOf(r);a>=0&&(i=a)}else{e.at(-1)==="head"&&!rf.has(r)&&i--;let a=Object.hasOwn(_a,r)?_a[r]:Jd.has(r)?ef:void 0;if(a?.some(s=>t.get(s)))for(let s=e.length-1;s>=0;s--){let f=e[s];if(!f||tf.has(f))break;a.includes(f)&&(i=s)}}let o=e.length-i;for(let a=i;a<e.length;a++){let s=e[a]??"";On.has(s)&&t.set(s,(t.get(s)??0)-1)}return e.length=i,o}function nf({names:e,counts:t},r,n,i){return n||!i&&Qd.has(r)?0:(e.push(r),On.has(r)&&t.set(r,(t.get(r)??0)+1),1)}function of(e,t,r){if(e.escape)e.escape=!1;else if(!r&&t==="\\")e.escape=!0;else if(t===e.quote)return e.quote="",!e.inTag;return!1}function af(e,t,r){e.prefix+=t;let n=e.prefix==="<!--"?"-->":r&&e.prefix==="<![CDATA["?"]]>":r&&e.prefix==="<?"?"?>":"";return n?(e.terminator=n,e.tail="",e.subset=0,!0):(e.prefix.length>=(r?9:4)&&(e.prefix=""),!1)}function*lf(e,t,r){let{name:n,closing:i,slash:o,declaration:a,pending:s}=t,{elements:f}=t,c=e.text;for(let l of Na(e,qa(u=>Fa(u,r),e.text),Zd,void 0,Da)){switch(l.kind){case"openTag":n="",i=!1,a=c[l.end-e.start]==="!"||c[l.end-e.start]==="?";break;case"tagName":a||(n=c.slice(l.start-e.start,l.end-e.start),r||(n=n.toLowerCase()),!i&&!r&&(l.foldEnd+=Ba(f,n,!1)));break;case"slash":n||(i=!0);break;case"gt":n&&(i?l.foldEnd+=Ba(f,n,!0):l.foldStart=nf(f,n,o,r)),n="";break;case"comment":n="";break;default:break}o=l.kind==="slash",s&&(yield s),s=l}Object.assign(t,{name:n,closing:i,slash:o,declaration:a,pending:s})}var Zd,Qd,On,Jd,ef,tf,rf,_a,sf,cf,Ua=fe(()=>{"use strict";Ha();Zd=e=>{switch(e.kind){case"attrName":return"attribute";case"tagName":return"tag";case"comment":case"string":return e.kind;case"equals":return"operator";case"cdata":return"string";case"processingInstruction":case"declaration":return"directive";case"openTag":case"gt":case"slash":return"punctuation";default:return"text"}},Qd=new Set("area base br col embed hr img input link meta param source track wbr".split(" ")),On=new Set("html head body li dt dd p rt rp optgroup option colgroup caption thead tbody tfoot tr td th".split(" ")),Jd=new Set("address article aside blockquote details dialog div dl fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr main menu nav ol p pre search section table ul".split(" ")),ef=["p"],tf=new Set("html table select datalist ruby dl ul ol menu template svg math".split(" ")),rf=new Set("html head base basefont bgsound link meta noframes noscript script style template title".split(" ")),_a={body:["head"],li:["li"],dt:["dt","dd"],dd:["dt","dd"],rt:["rt","rp"],rp:["rt","rp"],option:["option"],optgroup:["option","optgroup"],hr:["p","option","optgroup"],colgroup:["caption","colgroup"],thead:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tbody:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tfoot:["caption","colgroup","thead","tbody","tfoot","tr","td","th"],tr:["caption","colgroup","tr","td","th"],td:["td","th"],th:["td","th"]};sf=({xml:e=!1}={})=>za(()=>({buffer:{start:0,line:0,fragment:void 0},inTag:!1,inText:!1,quote:"",escape:!1,prefix:"",terminator:"",subset:0,tail:"",name:"",closing:!1,slash:!1,declaration:!1,elements:{names:[],counts:new Map},pending:void 0}),function*(t,r){let n={...r,elements:{names:[...r.elements.names],counts:new Map(r.elements.counts)}};n.pending&&(n.pending=Ra(t,n.pending));let i=Pa(t,n.buffer,o=>{if(n.terminator)return n.tail=(n.tail+o).slice(-3),n.tail.endsWith(n.terminator)?(n.terminator="",n.inTag=!1,n.prefix="",!0):!1;if(n.quote)return of(n,o,e);if(n.inText&&o!=="<")return!1;if(o==="<"&&!n.subset)return n.inTag=!0,n.inText=!1,n.prefix="<",!1;if(n.prefix&&af(n,o,e))return!1;let a=!e||n.inTag;if(`"'`.includes(o)&&a)n.quote=o;else if(e&&n.inTag&&"[]".includes(o))n.subset=Math.max(0,n.subset+(o==="["?1:-1));else{if(o===">"&&a&&!n.subset)return n.inTag=!1,n.prefix="",!0;!n.inTag&&!` 	\r
/=`.includes(o)&&(n.inText=!0)}return!1});for(;;){let o=i.next();if(o.done){n.buffer=o.value;break}yield*lf(o.value,n,e)}if(t.final&&n.pending){for(;!e&&On.has(n.elements.names.at(-1)??"");)n.elements.names.pop(),n.pending.foldEnd++;yield n.pending,n.pending=void 0}return{state:n,committed:n.pending?.start??n.buffer.start}},(t,r)=>({...t,buffer:La(t.buffer,r),pending:t.pending?r.position(t.pending):void 0}));cf=e=>sf({...e,xml:!0})});function Va(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof hr)}function pr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return pr([...n],[...i],r)}if(!Va(e)||!Va(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!pr(e[n],t[n],r)))return!1;return!0}function uf(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function Xa(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=uf(e);return a&&Object.assign(o,{error:new hr(a.message,Xa(a.position,t,r,n))}),o}function Ga(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function df(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function ff(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function pf(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function Za(e,t,r,n){let i=n??((l,u)=>pr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(Ga(x,p,g),u&&(h?.id!==w||h.version!==m&&!df(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),ff(M.committed,u?.committed??0,g,A.final);let z=A.line+pf(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>Xa(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),pr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");Ga(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function Qa(e,t){let r=Object.assign(e,hf);return r.highlight=t,r}function In(){return{kind:void 0,start:0,line:0,escape:!1,unicode:0,valid:!0,number:"start",literal:void 0}}function es(e,t){let r=Cn.digit(t);switch(e){case"start":return t==="-"?"minus":es("minus",t);case"minus":return t==="0"?"zero":t>="1"&&t<="9"?"integer":"invalid";case"zero":case"integer":return t==="."?"dot":t==="e"||t==="E"?"exp":e==="integer"&&r?"integer":"invalid";case"dot":return r?"fraction":"invalid";case"fraction":return t==="e"||t==="E"?"exp":r?"fraction":"invalid";case"exp":return t==="+"||t==="-"?"sign":r?"exponent":"invalid";case"sign":case"exponent":return r?"exponent":"invalid";case"invalid":return"invalid"}}function ts(e,t,r,n,i){let{kind:o,start:a,line:s,escape:f,unicode:c,valid:l,number:u,literal:d}=i,b=0,w=/["\\]|[^\u0020-\uffff]/g,m=/[ \t\r\n{}[\]:,]/g;function x(O,E){return o=void 0,{kind:"tokenizer-error",start:a,end:E,line:s,source:e,message:O}}function v(O){return o=void 0,l&&d?.length===O-a?{kind:d,start:a,end:O,line:s,source:e}:u==="zero"||u==="integer"||u==="fraction"||u==="exponent"?{kind:"number",start:a,end:O,line:s,source:e}:x("Invalid JSON token",O)}function h(O,E){if(c){if(Cn.hexDigit(O)){c--;return}l=!1,c=0}if(O<" ")return x(f?"Invalid escape":"Unescaped control character",E);if(f)f=!1,O==="u"?c=4:'"\\/bfnrt'.includes(O)||(l=!1);else if(O==="\\")f=!0;else if(O==='"')return l?(o=void 0,{kind:"string",start:a,end:E+1,line:s,source:e}):x("Invalid string",E+1)}function p(){if(!f&&!c&&(w.lastIndex=b,b=w.exec(e)?.index??e.length,b===e.length))return;let O=e.charAt(b),E=h(O,t+b);return O>=" "&&b++,E}function g(){m.lastIndex=b;let O=m.exec(e)?.index??e.length;if(O===e.length&&!n)return;a=t+b,s=r;let E=e.slice(b,O);return b=O,E==="true"||E==="false"||E==="null"?{kind:E,start:a,end:t+O,line:r,source:e}:Cn.digit(E.charAt(E.length-1))&&gf.test(E)?{kind:"number",start:a,end:t+O,line:r,source:e}:x("Invalid JSON token",t+O)}function y(O,E){o=O==='"'?"string":"atom",a=E,s=r,f=!1,c=0,l=!0,u="start",d=O==="t"?"true":O==="f"?"false":O==="n"?"null":void 0,o==="string"&&b++}function $(){for(;b<e.length;){let O=e.charAt(b),E=t+b;if(o==="atom"){if(It(O)||Ya(O))return v(E);u!=="invalid"&&(u=es(u,O)),l&&=d?.charAt(E-a)===O,b++}else if(o==="string"){let A=p();if(A)return A}else if(It(O))do e.charAt(b)===`
`&&r++,b++;while(b<e.length&&It(e.charAt(b)));else{if(Ya(O))return b++,{kind:O,start:E,end:E+1,line:r,source:e};if(O!=='"'){let A=g();if(A)return A}y(O,E)}}if(n&&o)return o==="atom"?v(t+e.length):x("Unterminated string",t+e.length)}return{next:$,get state(){return{kind:o,start:a,line:s,escape:f,unicode:c,valid:l,number:u,literal:d}}}}var hf,Ja,jn,Tn,Ka,Cn,hr,Qx,gf,It,Ya,rs=fe(()=>{"use strict";hf={highlight:"text",foldStart:0,foldEnd:0};Ja=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",jn=e=>e>="0"&&e<="9",Tn=e=>Ja(e)||jn(e),Ka=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",Cn={alpha:Ja,digit:jn,alnum:Tn,hexDigit:Ka,digitUnderscore:e=>e==="_"||jn(e),hexDigitUnderscore:e=>e==="_"||Ka(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||Tn(e),notIdent:e=>e!=="_"&&!Tn(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},hr=class{constructor(e,t){this.message=e,this.position=t}message;position;stack},Qx=String.raw`declare double @strtod(ptr, ptr)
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
}`,gf=/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,It=e=>e===" "||e==="	"||e==="\r"||e===`
`,Ya=e=>"{}[]:,".includes(e)});var ns={};Ce(ns,{highlight:()=>bf});function*mf(e,t){let r=t.pending?Object.assign(e.position(t.pending.start,t.pending.end,t.pending.line),{kind:"string"}):void 0,n=0,i=ts(e.text,e.start,e.line,e.final,t.scanner);function o(a,s){if(a.kind==="tokenizer-error")return Object.assign(e.position(a.start,a.end,a.line),{kind:a.kind,error:new hr(a.message,e.position(a.start,a.end,a.line)),highlight:"error",foldStart:0,foldEnd:0});let f=Qa(a,s);return a.kind==="{"||a.kind==="["?f.foldStart=1:(a.kind==="}"||a.kind==="]")&&(f.foldEnd=1),(e.start||!e.final)&&e.position(a.start,a.end,a.line,f),f}for(;;){if(r){for(;n<e.text.length&&It(e.text.charAt(n));)n++;(n<e.text.length||e.final)&&(yield o(r,e.text.charAt(n)===":"?"attribute":"string"),r=void 0)}let a=i.next();if(!a){let s=i.state;return{state:{scanner:s,pending:r?{start:r.start,end:r.end,line:r.line}:void 0},committed:r?.start??(s.kind?s.start:e.start+e.text.length)}}n=a.end-e.start,a.kind==="string"?r=a:yield o(a,a.kind==="number"?"number":a.kind==="true"||a.kind==="false"||a.kind==="null"?"literal":"punctuation")}}var bf,is=fe(()=>{"use strict";rs();bf=e=>Za(()=>({scanner:In(),pending:void 0}),mf,(t,r)=>({scanner:t.scanner.kind?{...t.scanner,start:t.scanner.start+r.offset,line:t.scanner.line+r.line}:In(),pending:t.pending?{start:t.pending.start+r.offset,end:t.pending.end+r.offset,line:t.pending.line+r.line}:void 0}))});function os(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof Mt)}function gr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return gr([...n],[...i],r)}if(!os(e)||!os(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!gr(e[n],t[n],r)))return!1;return!0}function xf(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function cs(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=xf(e);return a&&Object.assign(o,{error:new Mt(a.message,cs(a.position,t,r,n))}),o}function as(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function yf(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function vf(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function us(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function ds(e,t,r,n){let i=n??((l,u)=>gr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(as(x,p,g),u&&(h?.id!==w||h.version!==m&&!yf(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),vf(M.committed,u?.committed??0,g,A.final);let z=A.line+us(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>cs(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),gr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");as(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*fs(e,t,r,n,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=wf(c,r(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new Mt(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return n}function*ps(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=us(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function hs(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function wf(e,t){let r=Object.assign(e,kf);return r.highlight=t,r}function gs(e){if(e.highlight==="punctuation"){let t=ls(e);if(t==="{"||t==="[")return Sf;if(t==="}"||t==="]")return Ef}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&ls(e).includes(`
`)?Af:$f}function*Nn(e,t){let{next:r,backtrack:n}=e(t),i=0;for(;;)try{let o=r();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof Mt))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,n(f)}}function ls({source:e,start:t,end:r}){return e.slice(t,r)}function xs(...e){let t={};for(let r of e){let n=t;for(let i of r)n=n[i]??={};n[zn]=r}return t}function ys({source:e,context:t}){let r=e.length,n=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:n,end:n+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;n+p<r&&!h(e.charAt(n+p));)p++;return p}function l(h,p=0){for(;n+p<r&&h(e.charAt(n+p));)p++;return p}function u(h,p,g=0){let y=n+g;for(let $=0;$<h.length;$++)if(e.charAt(y+$)!==h[$])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;n+g<r&&(h(e.charAt(n+g))||p?.(n+g,e));)e.charAt(n+g)===`
`&&o++,g++;return g}function b(h,p=0,g=n){return n+=p,a(),new Mt(h,{start:g,end:n,line:i,source:e})}function w(){for(let h=e[n];n<r;h=e[++n])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){n=h.end,o=i=h.line,a()}function x(h,p=0){for(;n+p<r&&h.test(e.charAt(n+p));)p++;return p}function v(h,p){function g(y,$){return s(y,$)}return(y=0)=>{let $=e.at(n+y),O=h;for(;$;){let E=O[$];if(!E)break;if(O=E,y++,$=e.at(n+y),O[zn]&&(!$||p($)))return g(O[zn],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>n+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>n+h>=r,current:(h=0)=>e.charAt(n+h)}}var kf,$f,Sf,Ef,Af,zn,ms,Rn,Mn,ss,Xe,bs,Mt,Of,Pn=fe(()=>{"use strict";kf={highlight:"text",foldStart:0,foldEnd:0};$f=[0,0],Sf=[1,0],Ef=[0,1],Af=[1,1];zn=Symbol("TrieMatch"),ms=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",Rn=e=>e>="0"&&e<="9",Mn=e=>ms(e)||Rn(e),ss=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",Xe={alpha:ms,digit:Rn,alnum:Mn,hexDigit:ss,digitUnderscore:e=>e==="_"||Rn(e),hexDigitUnderscore:e=>e==="_"||ss(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||Mn(e),notIdent:e=>e!=="_"&&!Mn(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},bs=(e,t)=>t[e-1]==="\\"&&t[e-2]!=="\\",Mt=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};Of=(e=>(e[e.None=0]="None",e[e.Variable=1]="Variable",e[e.Export=2]="Export",e[e.External=16]="External",e[e.Intrinsic=32]="Intrinsic",e[e.Module=64]="Module",e))(Of||{})});function Fn(e,t=[],r,n=""){let{current:i,eof:o,tk:a,matchWhile:s,createTrieMatcher:f,error:c,skipWhitespace:l,backtrack:u,matchEnclosed:d}=ys({source:e,context:r}),b=f(Tf,Dn),w=[];function m(E){let A=t.length-1,M=t[A];M!==void 0&&(t[A]=M+E)}function x(E,A=0){if(!E(i(A)))return 0;let M=A+1;for(;!o(M);){let z=i(M);if(E(z))M++;else if(z==="_"){if(!E(i(M+1)))return 0;M+=2}else break}return M}function v(E){let A=E==="x"?Cf:If,M=E==="x"?"hexadecimal digit":"binary digit",z=2;i(z)==="_"&&z++;let I=x(A,z);if(I===0||mr(i(I)))throw c(`Expected ${M}`,(I||2)+1);return a("number",I)}function h(){let E=x(Ln,0);if(E===0)throw c("Expected digit",1);let A=!1,M=(i(-1)||n)===".";if(!M&&i(E)==="."){let z=x(Ln,E+1);if(z===0)throw c("Expected digit",E+1);E=z,A=!0}if(!M&&(i(E)==="e"||i(E)==="E")){let z=E+1;(i(z)==="+"||i(z)==="-")&&z++;let I=x(Ln,z);if(I===0)throw c("Expected digit",z+1);E=I,A=!0}if(mr(i(E)))throw c("Expected digit",E+1);return a(A?"float":"number",E)}function p(E,A){switch(E){case"=":return A==="="?a("==",2):a("=",1);case"|":return A==="|"?a("||",2):a("|",1);case"&":return A==="&"?a("&&",2):a("&",1);case">":return A==="="?a(">=",2):A===">"?a(">>",2):a(">",1);case"<":return A==="="?a("<=",2):A===":"?a("<:",2):a("<",1);case"!":return A==="="?a("!=",2):a("!",1);case":":return A===">"?a(":>",2):a(":",1);case"-":return A===">"?a("->",2):a("-",1)}}function g(E){let A=1;for(;;){A=d(Rf,bs,A);let M=i(A);if(M==="")throw c("Unterminated string",A);if(M==="'")return a(E?"string":"strtail",A+1);if(i(A+1)==="{")return t.push(0),a(E?"strhead":"strmid",A+2);A+=1}}function y(){if(t.length&&t[t.length-1]===0){let A=t.pop()??0,M=g(!1);return w.push({end:M.end,kind:"pop",val:A}),M.kind==="strmid"&&w.push({end:M.end,kind:"push",val:0}),M}let E=a("}",1);return t.length&&(m(-1),w.push({end:E.end,kind:"dec",val:0})),E}function $(){if(l(),o())return a("eof",0);let E=i(),A=i(1);switch(E){case"=":case"|":case"&":case">":case"<":case"!":case":":case"-":return p(E,A);case"{":{let M=a("{",1);return t.length&&(m(1),w.push({end:M.end,kind:"inc",val:0})),M}case"}":return y();case".":return A==="."&&i(2)==="."?a("...",3):a(".",1);case"?":return A==="?"?a("??",2):a("?",1);case",":case"*":case"/":case"%":case"~":case"(":case")":case"^":case"$":case"@":case"[":case"]":case";":case"+":return a(E,1);case"'":{let M=g(!0);return M.kind==="strhead"&&w.push({end:M.end,kind:"push",val:0}),M}case"#":{if(i(1)==="t"&&i(2)==="e"&&i(3)==="s"&&i(4)==="t"&&Dn(i(5)))return a("#test",5);let M="importmap",z=!0;for(let I=0;I<M.length;I++)if(i(1+I)!==M[I]){z=!1;break}if(z&&Dn(i(1+M.length)))return a("#importmap",1+M.length);throw c("`#` starts a directive, and free-text comments do not exist \u2014 known directives: #test, #importmap",s(zf,1))}case"0":return A==="x"||A==="b"?v(A):h();case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":return h();default:{let M=b();if(M)return M;if(Mf(E))return a("ident",s(mr,1));throw c(`Invalid character "${E}"`,1)}}}function O(E){for(u(E);;){let A=w[w.length-1];if(!A||A.end<=E.end)break;w.pop(),A.kind==="push"?t.pop():A.kind==="pop"?t.push(A.val):A.kind==="inc"?m(-1):m(1)}}return{next:$,backtrack:O}}var qn,Tf,jf,Ln,Cf,If,mr,Mf,Dn,zf,Rf,vs=fe(()=>{"use strict";Pn();qn=["break","done","export","extend","external","loop","main","next","own","type","var"],Tf=xs(...qn),{alpha:jf,digit:Ln,hexDigit:Cf,binaryDigit:If,ident:mr}=Xe,Mf=e=>jf(e),Dn=e=>!mr(e),zf=e=>e!==`
`,Rf=e=>e!=="'"&&e!=="$"});var ws={};Ce(ws,{highlight:()=>_f});function ks(e,t){return e.invalidDirective?t!==`
`?!1:(e.invalidDirective=!1,!0):e.directive===void 0?!e.quote&&t==="#"?(e.directive="",!1):void 0:Xe.ident(t)?(e.directive=(e.directive+t).slice(0,16),!1):(e.invalidDirective=e.directive!=="test"&&e.directive!=="importmap",e.directive=void 0,e.invalidDirective?ks(e,t):void 0)}function qf(e,t,r){for(let n of Nn(i=>Fn(i,[],void 0,r?".":""),e+t))if(n.end>=e.length)return n.end>e.length;return!1}function Ff(e,t){if(e.number!==void 0){if(Xe.ident(t)||".+-".includes(t))return e.number+=t,!1;let r=qf(e.number,t,e.member);if(e.number=void 0,r)return t===`
`}if(!e.quote){if(e.word&&Xe.ident(t))return!1;if(e.word=!1,Xe.alpha(t)&&e.directive===void 0&&!e.invalidDirective)return e.word=!0,!1;if(Xe.digit(t)&&e.directive===void 0&&!e.invalidDirective)return e.number=t,e.member=e.previousCharacter===".",!1}}function Hf(e,t){let r=Ff(e,t);if(r!==void 0)return r;let n=ks(e,t);if(n!==void 0)return n;if(e.quote){let i=e.slashes===1;e.slashes=t==="\\"?Math.min(2,e.slashes+1):0,!i&&t==="'"?e.quote=!1:e.dollar&&t==="{"&&(e.braces.push(0),e.quote=!1),e.dollar=t==="$"&&!i}else if(t==="'")e.quote=!0,e.dollar=!1,e.slashes=0;else if(t==="{"&&e.braces.length)e.braces[e.braces.length-1]=(e.braces.at(-1)??0)+1;else if(t==="}"&&e.braces.length){let i=e.braces.pop()??0;i?e.braces.push(i-1):e.quote=!0}return t===`
`&&!e.quote}var Nf,Pf,Lf,Df,_f,$s=fe(()=>{"use strict";vs();Pn();Nf=new Set(qn),Pf=new Set("{}()[],;"),Lf=e=>{let t=e.kind;if(Nf.has(t))return"keyword";if(Pf.has(t))return"punctuation";switch(t){case"ident":return"identifier";case"number":case"float":return"number";case"string":case"strhead":case"strmid":case"strtail":return"string";case"#test":case"#importmap":return"directive";default:return"operator"}},Df=e=>{switch(e.kind){case"strhead":return[1,0];case"strmid":return[1,1];case"strtail":return[0,1];default:return gs(e)}};_f=e=>ds(()=>({scanner:{line:0,endLine:0},buffer:{start:0,line:0,fragment:void 0},braces:[],quote:!1,directive:void 0,invalidDirective:!1,slashes:0,dollar:!1,context:[],word:!1,number:void 0,member:!1,previousCharacter:""}),function*(t,r){let n={...r,scanner:{...r.scanner},braces:[...r.braces],context:[...r.context]},i=ps(t,n.buffer,o=>{let a=Hf(n,o);return n.previousCharacter=o,a});for(;;){let o=i.next();if(o.done)return n.buffer=o.value,{state:n,committed:n.buffer.start};yield*fs(o.value,Nn(a=>Fn(a,n.context,n.scanner),o.value.text),Lf,void 0,Df,0)}},(t,r)=>({...t,buffer:hs(t.buffer,r),scanner:{line:t.scanner.line+r.line,endLine:t.scanner.endLine+r.line}}))});function Ss(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof Rt)}function br(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return br([...n],[...i],r)}if(!Ss(e)||!Ss(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!br(e[n],t[n],r)))return!1;return!0}function js(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function Cs(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=js(e);return a&&Object.assign(o,{error:new Rt(a.message,Cs(a.position,t,r,n))}),o}function Es(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function Bf(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function Wf(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function Is(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function Ms(e,t,r,n){let i=n??((l,u)=>br(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(Es(x,p,g),u&&(h?.id!==w||h.version!==m&&!Bf(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),Wf(M.committed,u?.committed??0,g,A.final);let z=A.line+Is(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>Cs(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),br))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");Es(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function vr(e,t,r=0,n=0){let i=Object.getPrototypeOf(t),o=Object.create(i,Object.getOwnPropertyDescriptors(t));e.position(t.start+r,t.end+r,t.line+n,o);let a=js(t);return a&&Object.assign(o,{error:new Rt(a.message,e.position(a.position.start+r,a.position.end+r,a.position.line+n))}),o}function*zs(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=Is(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Rs(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Wn(e,t){let r=Object.assign(e,Uf);return r.highlight=t,r}function Ns(e){if(e.highlight==="punctuation"){let t=Os(e);if(t==="{"||t==="[")return Gf;if(t==="}"||t==="]")return Kf}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&Os(e).includes(`
`)?Yf:Vf}function*Un(e,t){let{next:r,backtrack:n}=e(t),i=0;for(;;)try{let o=r();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof Rt))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,n(f)}}function Os({source:e,start:t,end:r}){return e.slice(t,r)}function Ps({source:e,context:t}){let r=e.length,n=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:n,end:n+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;n+p<r&&!h(e.charAt(n+p));)p++;return p}function l(h,p=0){for(;n+p<r&&h(e.charAt(n+p));)p++;return p}function u(h,p,g=0){let y=n+g;for(let $=0;$<h.length;$++)if(e.charAt(y+$)!==h[$])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;n+g<r&&(h(e.charAt(n+g))||p?.(n+g,e));)e.charAt(n+g)===`
`&&o++,g++;return g}function b(h,p=0,g=n){return n+=p,a(),new Rt(h,{start:g,end:n,line:i,source:e})}function w(){for(let h=e[n];n<r;h=e[++n])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){n=h.end,o=i=h.line,a()}function x(h,p=0){for(;n+p<r&&h.test(e.charAt(n+p));)p++;return p}function v(h,p){function g(y,$){return s(y,$)}return(y=0)=>{let $=e.at(n+y),O=h;for(;$;){let E=O[$];if(!E)break;if(O=E,y++,$=e.at(n+y),O[As]&&(!$||p($)))return g(O[As],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>n+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>n+h>=r,current:(h=0)=>e.charAt(n+h)}}function zt(e,t=0){let r=t,n=e(i=>{let o=i==="	"?4-r%4:i===" "?1:0;return r+=o,!!o},t);return r-=t,{indent:r,textStart:n}}function Ds(e,t,r,n,i,o){let a=n,s=0,f=0,c=0,l=0,u=0,d;for(;d=e.current(n);){d===`
`?(f=c=0,l++,u=n):c||(d===" "?f++:d==="	"?f+=4:c=1),n++;let b=0,w=e.matchWhile(m=>m===t,n);if(i?w-n===r?b=w:n=w:w-n>=r&&(b=e.matchWhile(be,w)),b&&o(b,f,l)){s=n,n=b;break}}return{consumed:n,blockEnd:s,blockStart:a,lineStart:u,lineCount:l}}function qs(e){let{matchWhile:t,current:r,eof:n,matchString:i,matchUntil:o}=e;function a(v){let h="",p=v,g;for(;(g=r(p))&&(Xf(g)||h&&yr(g));)h+=g,p++;return{tagNameEnd:p,tagName:h}}function s(v,h){let p=v,g=!1;for(;;){let y=r(p);if(y===" "||y==="	")p++,g=!1;else if(y===`
`&&!h&&!g)p++,g=!0;else return p}}function f(v){let h=r(v);return!xr(h)&&h!=="_"&&h!==":"?-1:t(p=>xr(p)||yr(p)||p==="_"||p==="."||p===":"||p==="-",v+1)}function c(v,h){let p=r(v);if(p==='"'||p==="'"){let y=v+1;for(;r(y)&&r(y)!==p&&(!h||r(y)!==`
`);)y++;return r(y)===p?y+1:-1}let g=t(y=>!!y&&y!==" "&&y!=="	"&&y!==`
`&&y!=='"'&&y!=="'"&&y!=="="&&y!=="<"&&y!==">"&&y!=="`",v);return g===v?-1:g}function l(v,h){let p=v;for(;;){let g=p;p=s(p,h);let y=r(p);if(y===">"||y==="/"||y==="")return p;if(p===g||(p=f(p),p<0))return-1;let $=t(be,p);if(r($)==="="&&($=t(be,$+1),p=c($,h),p<0))return-1}}function u(v,h=!1){let p=r(v)==="/";p&&v++;let{tagNameEnd:g,tagName:y}=a(v);if(!y)return;let $=Ts.has(y.toLowerCase());if(p){let A=t(be,g);return r(A)!==">"?void 0:{tagName:y,tagEnd:A+1,isClosingTag:p,isRule6:$}}if(h&&($||_n.test(y))){let A=r(g);if(A!==" "&&A!=="	"&&A!==`
`&&A!==">"&&A!=="/"&&A!=="")return;let M="",z=t(I=>{let S=I!==">"&&!(I===`
`&&M===`
`);return M=I,S},g);return n(z)?{tagName:y,tagEnd:z,isClosingTag:p,isRule6:$}:r(z)===">"?{tagName:y,tagEnd:z+1,isClosingTag:p,isRule6:$}:0}let O=l(g,h);if(O<0)return;let E=O;return r(E)==="/"&&E++,r(E)===">"?{tagName:y,tagEnd:E+1,isClosingTag:p,isRule6:$}:h&&n(E)?{tagName:y,tagEnd:E,isClosingTag:p,isRule6:$}:0}function d(v,h,p=!0){for(;!n(v++);){let g=i(h,void 0,v);if(g)return p?o(Te,v):g}return 0}function b(v){if(r(v)==="!")return r(v+1)==="-"&&r(v+2)==="-"?d(v,"-->",!1):i("[CDATA[",void 0,v+1)?d(v+8,"]]>",!1):d(v+1,">",!1);if(r(v)==="?")return d(v+1,"?>",!1);let h=u(v);return h?h.tagEnd:0}function w(v){let h=t(be,v);return r(h)===`
`||r(h)===""}function m(v,h=!1){if(r(v)==="!")return r(v+1)==="-"&&r(v+2)==="-"?d(v+3,"-->"):d(v+1,">");if(r(v)==="?")return d(v+1,"?>");let p=u(v,h);if(!p)return 0;let{tagName:g,tagEnd:y,isClosingTag:$,isRule6:O}=p;if(n(y))return y;if(!O){if(_n.test(g)){if($)return 0;let A="</",M=y;for(;!n(M++);)if(i(A,void 0,M)){let z=u(M+1);if(z&&_n.test(z.tagName))return o(Te,z.tagEnd)}return M-2}else if(!w(y))return 0}let E=y;do if(r(E)===`
`&&(r(E+1)===`
`||r(E+1)===""))return E;while(!n(E++));return 0}function x(v){let h=m(v,!0);if(!h)return{end:0,isRule6:!1};let p=r(v),g=p==="/"?v+1:v,y=p==="!"||p==="?"?!0:Ts.has(a(g).tagName.toLowerCase());return{end:h,isRule6:y}}return{matchHtml:x,matchInline:b}}function Fs({matchEnclosed:e,current:t,matchWhile:r},n,i,o){o&&(i=Bn(r,i).consumed);let a=0,s="",f=t(i)==="<"?e(v=>v!==">"&&v!==`
`,n,i+1)+1:e(v=>{let h=s==="\\";if(s=h?"":v,v===" "||v==="	"||v===`
`)return!1;if(!o||h)return!0;if(v==="(")a++;else if(v===")"){if(a===0)return!1;a--}return!0},n,i);if(!o&&f===i)return;let{consumed:c,eol:l}=Bn(r,f);if(c===f&&!Te(t(c))&&!(o&&t(c)===")"))return;let u=t(c),d,b,w=u==="("?")":u==='"'||u==="'"?u:"";if(w){b=c;let v;if(d=e(h=>{let p=h!==w&&!(h===`
`&&v===`
`);return v=h,p},n,b+1),t(d++)!==w)return}let m=d??f;if(o){let v=r(be,m);return t(v)!==")"?void 0:{titleEnd:d,titleStart:b,linkEnd:f,linkStart:i,linkClose:v}}let x=r(be,m);return t(x)!==`
`&&t(x)!==""?l?{linkEnd:f,linkStart:i}:void 0:{titleEnd:d,titleStart:b,linkEnd:f,linkStart:i}}function Hs(e){let t=Ps({source:e}),{current:r,tk:n,matchWhile:i,backtrack:o,eof:a,matchEnclosed:s,matchUntil:f,skip:c}=t,{matchInline:l}=qs(t);function u(x){let v=i(y=>y===x),{consumed:h,blockEnd:p,blockStart:g}=Ds(t,x,v,v,!0,()=>!0);return p?{...n("code",h),blockEnd:p,blockStart:g}:n("text",v)}function d(){let x=i(Ls,1),v=r(x);if(x-1>1&&v===":"||v==="@"){let p=i(g=>g!==">"&&g!==" "&&g!=="<",x+1);if(r(p)===">")return{...n("autolink",p+1),type:v}}let h=l(1);return h?n("html",h):n("text",x)}function b(x){let v=x==="!";if(v&&r(1)!=="[")return n("text",1);let h=v?2:1,p=0,g="",y=s(z=>{let I=g==="\\";if(g=I?"":z,I)return!0;if(z==="[")return p++,!0;if(z==="]"){if(p===0)return!1;p--}return!0},gt,h);if(r(y)!=="]")return n("text",1);let $=v?"img":"a",O=y+1;if(r(O)==="("){let z=Fs(t,gt,O+1,!0);if(z)return{...n($,(z.linkClose??z.titleEnd??z.linkEnd)+1),linkTextEnd:y,linkTextStart:h,refStart:0,refEnd:0,...z}}let E=O,A=0,M=0;if(r(O)==="["){let z=s(I=>I!=="]",gt,O+1);r(z)==="]"&&(A=O+1,M=z,E=z+1)}return{...n($,E),linkTextEnd:y,linkTextStart:h,refStart:A,refEnd:M,linkStart:0,titleEnd:0,titleStart:0,linkEnd:0}}function w(){let{indent:x,textStart:v}=zt(i),h=r(v);if(v>=2&&h===`
`)return n("br",v+1);if(x>=4&&h!==`
`&&h!=="")return{...n("tabsBlock",f(Te,v)),textStart:v,indent:x};let p=s(Qf,gt,(h===`
`?1:0)+v),g=r(p),y=p;if(g===`
`&&r(p-1)==="\\"&&(p--,y--),g!==`
`&&g!=="")return n("text",p);for(;p>v&&be(r(p-1));)p--;let $=n("text",p);return(g===""||y-p===1||r(y)==="\\")&&c(y-p),$}function m(){if(a())return n("eof",0);let x=r();switch(x){case"\\":if(r(1)===`
`)return n("br",2);break;case"`":return u(x);case"_":case"*":{let v=i(h=>h===x);return{...n("delim",v),ch:x,count:v}}case"<":return d();case"!":case"[":return b(x)}return w()}return{next:m,backtrack:o}}function Bn(e,t){let r=0,n=0,i=e(o=>be(o)?(n++,!0):o===`
`&&r++<1,t);return{spaces:n,consumed:i,eol:r}}function _s(e){let t=Ps({source:e}),{current:r,tk:n,matchWhile:i,backtrack:o,eof:a,matchUntil:s,matchEnclosed:f}=t,{matchHtml:c}=qs(t);function l($,O=1){let E=i(be,O),A=1,M=E;for(;M=i(be,M),r(M)===$;)A++,M++;let z=i(be,M);if(A>=3&&(Te(r(z))||r(z)===""))return z}function u($){let O=0,E=i(A=>A===`
`?(O++,!0):be(A),$);for(;r(E)!==`
`;)E--;return{...n("eol",E+1),count:O}}function d($,O,E){if($>=4||E!=="`"&&E!=="~")return;let A=i(k=>k===E,O),M=A-O,z=s(Te,A);if(M<3||E==="`"&&i(k=>k!=="`",A)<z)return;let I,S=!1,R=0,N=A;do{if(I=Ds(t,E,M,N,!1,(k,T)=>(r(k)===`
`||r(k)==="")&&T<4),N=I.consumed,S||(R=I.blockStart),a(N))break;S=!0}while(!I.lineCount);if(!(!I.lineCount||a(N)&&S))return{...n("block",N),blockEnd:I.blockEnd?I.lineStart+1:N,blockStart:R,indent:$}}function b($,O){return{...n("tabsBlock",s(Te,O)),textStart:O,indent:$,textIndent:$,blockIndent:$-4,blockStart:O}}function w($,O){let E=i(yr,O+1),A=r(E);if(E-O>=10||A!=="."&&A!==")"||!Hn(r(E+1)))return;let{indent:M,textStart:z}=zt(i,E+1),I=E-O+1,S=s(Te,z),R=$+I+1,N=$+I+M;return r(z)===`
`&&(N++,R++),{...n("ol",S),indent:$,textStart:z,blockStart:O,markerStart:O,dot:A,markerEnd:E,blockIndent:N-R>=4?R:N,textIndent:N}}function m($,O,E){if(E!=="-"&&E!=="*"&&E!=="+"||!Hn(r(O+1)))return;let{indent:A,textStart:M}=zt(i,O+1),z=$+1+A,I=$+2;return r(M)===`
`&&(z=2,I=2),{...n("li",s(Te,M)),indent:$,blockStart:O,textStart:M,bullet:E,textIndent:z,blockIndent:z-I>=4?I:z}}function x($){let O=i(Zf,$+1),E=i(be,O),A=O-$;if(E<=O&&r(O)!==`
`||A>6)return;let M=s(Te,E),z=M;for(;be(r(z-1));)z--;let I=z;for(;r(z-1)==="#";)z--;if(!be(r(z-1)))z=I;else for(;be(r(z-2));)z--;return{...n("heading",M),level:A,textStart:E,textEnd:Math.max(E,z),textIndent:0}}function v($){let O=f(M=>M!=="]"&&M!=="[",gt,$+1);if(![...e.slice($+1,O)].some(M=>!Hn(M))||r(O)!=="]"||r(O+1)!==":")return;let{consumed:E}=Bn(i,O+2),A=Fs(t,gt,E);return A?{...n("linkdef",A.titleEnd??A.linkEnd),...A,linkTextStart:$+1,linkTextEnd:O}:void 0}function h($,O){let{textStart:E,indent:A}=zt(i,O+1),M=O+1===E?0:1;return{...n("blockquote",s(Te,O+1)),indent:$,textStart:E,textIndent:$+2+A-M,blockIndent:$+1+M}}function p($){let O=i(Ls,$+1),E=r(O);if(E===":"||E==="@")return;let{end:A,isRule6:M}=c($+1);return A?{...n("html",A),isRule6:M}:void 0}function g($,O){let E=s(Te);if(r(E)===`
`){let A=i(be,E+1),M=r(A);if(A-E-1<4&&(M==="="||M==="-")){let z=i(S=>S===M,A+1),I=i(be,z);if(r(I)===`
`)return{...n("setext",I),level:M==="="?1:2,length:I-A,textStart:O,textEnd:E}}}return{...n("text",E),indent:$,textIndent:$,textStart:O,blockStart:0,blockIndent:0}}function y(){if(a())return n("eof",0);let{textStart:$,indent:O}=zt(i),E=r($);if(E===`
`)return u($);let A=d(O,$,E);if(A)return A;if(O>=4)return b(O,$);if(yr(E)){let z=w(O,$);if(z)return z}if(E==="*"||E==="-"||E==="_"){let z=l(E);if(z)return{...n("hr",z),indent:O,textStart:$}}let M=m(O,$,E);if(M)return M;if(E==="#"){let z=x($);if(z)return z}if(E==="["){let z=v($);if(z)return z}if(E===">")return h(O,$);if(E==="<"){let z=p($);if(z)return z}return g(O,$)}return{next:y,backtrack:o}}var Uf,Vf,Gf,Kf,Yf,As,Rt,l0,Te,be,gt,Hn,xr,Xf,Ls,Zf,Qf,yr,Ts,_n,Bs=fe(()=>{"use strict";Uf={highlight:"text",foldStart:0,foldEnd:0};Vf=[0,0],Gf=[1,0],Kf=[0,1],Yf=[1,1];As=Symbol("TrieMatch"),Rt=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};l0=String.raw`declare double @strtod(ptr, ptr)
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
`&&t.charAt(e-1)==="\\"&&t.charAt(e-2)!=="\\",Hn=e=>be(e)||Te(e),xr=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",Xf=e=>xr(e)||e==="-",Ls=e=>xr(e)||e==="-"||e==="+",Zf=e=>e==="#",Qf=e=>e!=="`"&&e!==`
`&&e!=="_"&&e!=="*"&&e!=="<"&&e!=="["&&e!=="!",yr=e=>e>="0"&&e<="9";Ts=new Set("address article aside base basefont blockquote body caption center col colgroup dd details dialog dir div dl dt fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hr html iframe legend li link main menu menuitem nav noframes ol optgroup option p param search section summary table tbody td tfoot th thead title tr track ul".split(" ")),_n=/pre|script|style|textarea/i});var Ys={};Ce(Ys,{highlight:()=>ep});function Vs(e){let t=e.text.indexOf(`
`),r=t<0?e.text:e.text.slice(0,t+1);if(e.mode="normal",e.marker=e.closing="",e.label=!1,e.linkUrl=e.linkDone=!1,e.linkTitle="",/^[ \t]*\n/.test(r))e.mode="eol";else{let n=/^ {0,3}(`{3,}|~{3,})(.*)/.exec(r);n?.[1]&&(n[1][0]==="~"||!n[2]?.includes("`"))?(e.mode="fence",e.marker=n[1]):/^ {0,3}<(?:[!?]|\/?[A-Za-z])/.test(r)&&!/^ {0,3}<[A-Za-z+-]+[:@]/.test(r)?(e.mode="html",/^ {0,3}<!--/.test(r)?e.closing="-->":/^ {0,3}<\?/.test(r)?e.closing="?>":/^ {0,3}<!/.test(r)?e.closing=">":/^ {0,3}<[a-z-]*(?:pre|script|style|textarea)[a-z-]*[ \t>\n/]/i.test(r)&&(e.closing="</")):/^ {0,3}\[/.test(r)&&(e.mode="link",e.label=!0,e.linkDone=Gs(e,r.slice(r.indexOf("[")+1)))}return e.mode}function Vn(e,t,r=0){for(let n=r;n<e.length;n++)if(e.charAt(n)===t&&(e.charAt(n-1)!=="\\"||e.charAt(n-2)==="\\"))return n;return-1}function Gs(e,t){if(/^[ \t]*\n$/.test(t)&&!e.label)return!0;if(e.linkTitle)return Vn(t,e.linkTitle)>=0;if(e.label){let o=Vn(t,"]");if(o<0)return!1;if(t.charAt(o+1)!==":")return!0;e.label=!1,t=t.slice(o+2)}let r=t.replace(/^[ \t\n]+/,"");if(!r)return!1;let n=r;if(!e.linkUrl&&(e.linkUrl=!0,n=/^(?:<[^>\n]*>|[^ \t\n]+)[ \t\n]+(.*)/s.exec(r)?.[1]??"",!n))return!1;let i=n.charAt(0);return i!=="("&&i!=='"'&&i!=="'"?!0:(e.linkTitle=i==="("?")":i,Vn(n,e.linkTitle,1)>=0)}function Jf(e,t){switch(e.mode){case"normal":return e.text.length-t.length;case"eol":return/^[ \t]*\n$/.test(t)?0:e.text.length-t.length;case"fence":return Ks(e.marker,t)?1:0;case"html":return e.closing==="</"?/<\/[a-z-]*(?:pre|script|style|textarea)[a-z-]*[ \t]*>/i.test(t)?1:0:e.closing?t.includes(e.closing)?1:0:t===`
`?1:0;case"link":return e.linkDone||Gs(e,t)?1:0;default:return 0}}function ep(e){let t=e?.resolveLanguage;return Ms(()=>({buffer:{start:0,line:0,fragment:void 0},text:"",start:0,line:0,mode:void 0,marker:"",closing:"",label:!1,linkUrl:!1,linkTitle:"",linkDone:!1,pending:void 0,indented:!1,sections:[],embedded:void 0}),function*(r,n){let i={...n,sections:[...n.sections],embedded:n.embedded?{...n.embedded}:void 0};i.pending&&(i.pending=vr(r,i.pending));let o=zs(r,i.buffer,a=>a===`
`,!0);for(;;){let a=o.next();if(a.done){i.buffer=a.value;break}let s=a.value.text;if(i.embedded){Ks(i.marker,s)&&(yield*Ws(r,i,!0),yield*Gn(i,Object.assign(r.position(a.value.start,a.value.start+s.length,a.value.line),{kind:"block",highlight:"code",foldStart:0,foldEnd:i.embedded.folds+1})),i.embedded=void 0,i.mode=void 0),i.start=a.value.start+s.length,i.line=a.value.line+Number(s.endsWith(`
`));continue}let f=i.mode!=="fence";i.text+=s;let c=0;i.mode===void 0?Vs(i)==="html"&&i.closing&&i.closing!=="</"&&s.includes(i.closing)&&(c=1):c=Jf(i,s),c&&(yield*Us(r,i,c)),f&&i.mode==="fence"&&(yield*tp(r,i,t))}return yield*Ws(r,i,r.final),r.final&&(i.text&&(yield*Us(r,i,1/0)),i.pending&&(i.pending.foldEnd+=i.sections.length+Number(i.indented)+(i.embedded?i.embedded.folds+1:0),yield i.pending,i.pending=void 0)),{state:i,committed:r.final?r.start+r.text.length:rp(i)}},(r,n)=>({...r,buffer:Rs(r.buffer,n),pending:r.pending?n.position(r.pending):void 0,start:r.start+n.offset,line:r.line+n.line,embedded:r.embedded?{...r.embedded,start:r.embedded.start+n.offset,line:r.embedded.line+n.line}:void 0}),(r,n,i)=>{let{embedded:o,...a}=r,{embedded:s,...f}=n;return i(a,f)&&(o&&s?o.highlighter===s.highlighter&&o.folds===s.folds&&(o.checkpoint&&s.checkpoint?o.highlighter.equivalent(o.checkpoint,s.checkpoint):o.checkpoint===s.checkpoint):o===s)})}function*tp(e,t,r){let n=t.text.slice(t.text.indexOf(t.marker)+t.marker.length).trim().split(/\s/)[0],i=n?r?.(n):void 0;i&&(t.indented&&t.pending&&t.pending.foldEnd++,t.indented=!1,yield*Gn(t,Object.assign(e.position(t.start,t.start+t.text.length,t.line),{kind:"block",highlight:"code",foldStart:1,foldEnd:0})),t.start+=t.text.length,t.line+=Number(t.text.endsWith(`
`)),t.text="",t.embedded={highlighter:i,checkpoint:void 0,start:t.start,line:t.line,version:e.source.version,folds:0})}function rp(e){return Math.min(e.pending?.start??e.start,e.embedded?e.embedded.start+(e.embedded.checkpoint?.committed??0):e.start)}function Ks(e,t){let r=/^ {0,3}(`{3,}|~{3,})[ \t]*(?:\r?\n)?$/.exec(t)?.[1];return r!==void 0&&r.length>=e.length&&r.charAt(0)===e.charAt(0)}function*Gn(e,t){let r=e.pending;e.pending=t,r&&(yield r)}function*Ws(e,t,r){let n=t.embedded;if(!n)return;let{source:i}=e,{start:o,line:a,checkpoint:s}=n,f=t.start-o;if(!r&&f===(s?.offset??0))return;let c,l=r?f:i.length-o;function u(w,m){return o+w>=0?i.read(o+w,o+m):" ".repeat(Math.min(m,-o)-w)+i.read(0,Math.max(0,o+m))}let d={id:i.id,version:i.version,length:l,read:u,text:()=>c??=u(0,l)},b=function*(){n.checkpoint=yield*n.highlighter.resume({source:d,end:f,edit:s&&n.version!==i.version?{previousVersion:n.version,start:s.offset}:void 0},s),n.version=i.version};for(let w of b()){let m=vr(e,w,o,a);m.foldEnd=Math.min(m.foldEnd,n.folds+m.foldStart),n.folds+=m.foldStart-m.foldEnd,yield*Gn(t,m)}}function*Us(e,t,r){let n={...e,text:t.text,start:t.start,line:t.line,final:e.final&&t.start+t.text.length===e.start+e.text.length},i=yield*np(n,t,r);for(let o=0;o<i;o++)t.text.charAt(o)===`
`&&t.line++;t.start+=i,t.text=t.text.slice(i),t.mode=void 0,t.text&&Vs(t)}function*np(e,t,r){let n=e.text,i=0,o=0,{pending:a,indented:s}=t,{sections:f}=t,c=0,l=0;function u(d){for(;i<d;i++)n.charAt(i)===`
`&&o++;return o}for(let d of Un(_s,n)){if(d.kind==="eol"&&!e.final&&/^[ \t\n]*$/.test(n.slice(d.start)))break;if(d.kind==="tabsBlock"&&!s?(s=!0,c=1):s&&d.kind!=="tabsBlock"&&d.kind!=="eol"&&(a&&a.foldEnd++,s=!1),d.kind==="heading"||d.kind==="setext"){for(;f.length&&(f.at(-1)??0)>=d.level;)f.pop(),a&&a.foldEnd++;f.push(d.level),c=1}for(let b of ip(d,u)){[b.foldStart,b.foldEnd]=Ns(b),b.foldStart+=c,c=0;let w=a;a=vr(e,b,e.start,e.line),w&&(yield w)}if(l=d.end,l>=r)break}return Object.assign(t,{pending:a,indented:s}),l}function*ip(e,t){let r=e.source;if(e.kind==="tokenizer-error"){e.line=t(e.start),yield Wn(e,"error");return}let n="text";switch(e.kind){case"block":case"tabsBlock":n="code";break;case"heading":case"setext":n="heading";break;case"li":case"ol":n="list";break;case"blockquote":n="blockquote";break;case"hr":n="separator";break;case"linkdef":n="link";break;case"html":n="tag";break;default:break}if(e.kind!=="text"&&e.kind!=="heading"&&e.kind!=="setext"&&e.kind!=="li"&&e.kind!=="ol"&&e.kind!=="blockquote"){e.line=t(e.start),yield Wn(e,n);return}let i=e.start+e.textStart,o=e.kind==="heading"||e.kind==="setext"?e.start+e.textEnd:e.end;i>e.start&&(yield{...e,highlight:n,foldStart:0,foldEnd:0,end:i,line:t(e.start)});for(let a of Un(Hs,r.slice(i,o))){let s=n==="heading"?n:"text";switch(a.kind){case"tokenizer-error":s="error";break;case"code":case"tabsBlock":s="code";break;case"delim":s=a.count>1?"strong":"emphasis";break;case"a":case"img":case"autolink":s="link";break;case"html":s="tag";break;default:break}yield{kind:a.kind,highlight:s,foldStart:0,foldEnd:0,start:i+a.start,end:i+a.end,line:t(i+a.start),source:r}}o<e.end&&(yield{...e,highlight:n,foldStart:0,foldEnd:0,start:o,line:t(o)})}var Xs=fe(()=>{"use strict";Bs()});function ap(e,t){let r=Object.assign(e,op);return r.highlight=t,r}function tl(e){if(e.highlight==="punctuation"){let t=Qs(e);if(t==="{"||t==="[")return lp;if(t==="}"||t==="]")return cp}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&Qs(e).includes(`
`)?up:sp}function*rl(e,t){let{next:r,backtrack:n}=e(t),i=0;for(;;)try{let o=r();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof Nt))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,n(f)}}function Qs({source:e,start:t,end:r}){return e.slice(t,r)}function dp(...e){let t={};for(let r of e){let n=t;for(let i of r)n=n[i]??={};n[Yn]=r}return t}function il(...e){let t=dp(...e),r=[t];for(let n=0;n<r.length;n++){let i=r[n];if(i)for(let[o,a]of Object.entries(i))a&&(i[o.toLowerCase()]=a,i[o.toUpperCase()]=a,r.push(a))}return t}function ol({source:e,context:t}){let r=e.length,n=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:n,end:n+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;n+p<r&&!h(e.charAt(n+p));)p++;return p}function l(h,p=0){for(;n+p<r&&h(e.charAt(n+p));)p++;return p}function u(h,p,g=0){let y=n+g;for(let $=0;$<h.length;$++)if(e.charAt(y+$)!==h[$])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;n+g<r&&(h(e.charAt(n+g))||p?.(n+g,e));)e.charAt(n+g)===`
`&&o++,g++;return g}function b(h,p=0,g=n){return n+=p,a(),new Nt(h,{start:g,end:n,line:i,source:e})}function w(){for(let h=e[n];n<r;h=e[++n])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){n=h.end,o=i=h.line,a()}function x(h,p=0){for(;n+p<r&&h.test(e.charAt(n+p));)p++;return p}function v(h,p){function g(y,$){return s(y,$)}return(y=0)=>{let $=e.at(n+y),O=h;for(;$;){let E=O[$];if(!E)break;if(O=E,y++,$=e.at(n+y),O[Yn]&&(!$||p($)))return g(O[Yn],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>n+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>n+h>=r,current:(h=0)=>e.charAt(n+h)}}function Js(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof Nt)}function kr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return kr([...n],[...i],r)}if(!Js(e)||!Js(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!kr(e[n],t[n],r)))return!1;return!0}function fp(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function al(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=fp(e);return a&&Object.assign(o,{error:new Nt(a.message,al(a.position,t,r,n))}),o}function el(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function pp(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function hp(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function sl(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function ll(e,t,r,n){let i=n??((l,u)=>kr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(el(x,p,g),u&&(h?.id!==w||h.version!==m&&!pp(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),hp(M.committed,u?.committed??0,g,A.final);let z=A.line+sl(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>al(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),kr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");el(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*cl(e,t,r,n,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=ap(c,r(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new Nt(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return n}function*ul(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=sl(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function dl(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}var op,sp,lp,cp,up,Yn,nl,Xn,Kn,Zs,Zn,Nt,Qn=fe(()=>{"use strict";op={highlight:"text",foldStart:0,foldEnd:0};sp=[0,0],lp=[1,0],cp=[0,1],up=[1,1];Yn=Symbol("TrieMatch"),nl=e=>e>="a"&&e<="z"||e>="A"&&e<="Z",Xn=e=>e>="0"&&e<="9",Kn=e=>nl(e)||Xn(e),Zs=e=>e>="0"&&e<="9"||e>="a"&&e<="f"||e>="A"&&e<="F",Zn={alpha:nl,digit:Xn,alnum:Kn,hexDigit:Zs,digitUnderscore:e=>e==="_"||Xn(e),hexDigitUnderscore:e=>e==="_"||Zs(e),binaryDigit:e=>e==="0"||e==="1",binaryDigitUnderscore:e=>e==="0"||e==="1"||e==="_",octalDigit:e=>e>="0"&&e<="7",ident:e=>e==="_"||Kn(e),notIdent:e=>e!=="_"&&!Kn(e),eol:e=>e===`
`,lineBreak:e=>e==="\r"||e===`
`,notLineBreak:e=>e!=="\r"&&e!==`
`,horizontalSpace:e=>e===" "||e==="	"},Nt=class{constructor(e,t){this.message=e,this.position=t}message;position;stack}});function hl(e,t){let r=ol({source:e,context:t}),{backtrack:n,createTrieMatcher:i,current:o,eof:a,error:s,lineToken:f,matchEnclosed:c,matchWhile:l,skip:u,tk:d}=r,b=i(gp,pl),w=!0;function m(k,T){return w=!1,d(k,T)}function x(){let k=o()==="\r"&&o(1)===`
`?2:1;return w=!0,f("eol",k)}function v(){let k=1;for(;ei(o(k));)k++;return o(k)==="\r"&&k++,o(k)!==`
`?0:k+1}function h(k){f("continuation",k)}function p(){let k=1;for(;;){if(k=c(T=>T!=='"'&&!wr(T),void 0,k),o(k)!=='"')return m("string",k);if(o(k+1)==='"'){k+=2;continue}if(o(k-1)==="\\"){let T=k+1;for(;!a(T)&&!wr(o(T))&&o(T)!=='"';)T++;if(o(T)==='"'){k++;continue}}return m("string",k+1)}}function g(k,T){let X=k;for(;T(o(X));)X++;return X}function y(){let k=o(1).toLowerCase(),T=k==="h"?bp:k==="o"?xp:Zn.binaryDigit,X=k==="h"?"hexadecimal":k==="o"?"octal":"binary",Z=g(2,T);if(Z===2)throw s(`Expected ${X} digit`,2);if(o(Z)==="&"&&Z++,bt(o(Z))||xt(o(Z)))throw s(`Invalid ${X} number`,Z+1);return m("number",Z)}function $(k){let T=g(k?1:0,mt);if(k&&T===1)return m(".",1);!k&&o(T)==="."&&(T=g(T+1,mt));let X=o(T).toLowerCase();if(X==="e"||X==="d"){let Z=T+1;(o(Z)==="+"||o(Z)==="-")&&Z++;let J=g(Z,mt);if(J===Z)throw s("Expected exponent digit",Z);T=J}if(xt(o(T))&&T++,bt(o(T))||xt(o(T)))throw s("Invalid decimal number",T+1);return m("number",T)}function O(){let k=l(bt,1);return xt(o(k))&&k++,m("ident",k)}function E(){return o().toLowerCase()==="r"&&o(1).toLowerCase()==="e"&&o(2).toLowerCase()==="m"&&pl(o(3))}function A(){let k=o();if(k==="'")return m("comment",l(fl,1));if(w&&(Jn(k)||k==="_")){let T=l(bt,1),X="";for(let Z=0;Z<T;Z++)X+=o(Z);if(o(T)===":"&&!$r.some(Z=>Z===X.toLowerCase()))return m("label",T+1)}if(w&&mt(k)){let T=g(0,mt);if(ei(o(T))||wr(o(T))||a(T))return m("label",T)}if(E())return m("comment",l(fl,3))}function M(k,T){switch(k){case"<":return T==="="?m("<=",2):T===">"?m("<>",2):m("<",1);case">":return T==="="?m(">=",2):m(">",1);case"=":return T===">"?m("=>",2):m("=",1)}}function z(k){switch(k){case"+":case"-":case"*":case"/":case"\\":case"^":case"(":case")":case"[":case"]":case"{":case"}":case",":case";":case":":case"#":return m(k,1)}}function I(k,T){let X=M(k,T);if(X)return X;if(k==='"')return p();if(k==="&")return T==="h"||T==="H"||T==="o"||T==="O"||T==="b"||T==="B"?y():m("&",1);if(k===".")return $(!0);if(k==="?")return m("print",1);let Z=z(k);if(Z)return Z;if(k==="$"&&(Jn(T)||T==="_")){let J=l(bt,2);return xt(o(J))&&J++,m("ident",J)}}function S(){let k=b();return k?(w=!1,k):O()}function R(){for(;;){let J=l(ei);if(J&&u(J),a())return d("eof",0);if(wr(o()))return x();let H=o()==="_"?v():0;if(!H)break;h(H)}let k=o(),T=o(1),X=A();if(X)return X;let Z=I(k,T);if(Z)return Z;if(mt(k))return $(!1);if(Jn(k)||k==="_")return S();throw s(`Invalid character "${k}"`,1)}function N(k){n(k);let T=e.lastIndexOf(`
`,Math.max(0,k.end-1))+1;w=e.slice(T,k.end).trim().length===0}return{next:R,backtrack:N}}var $r,gp,Jn,mp,mt,bp,ei,wr,fl,xp,bt,xt,pl,gl=fe(()=>{"use strict";Qn();$r=["and","any","as","beep","bload","bsave","call","case","circle","clear","close","cls","color","common","const","data","declare","def","defdbl","defint","deflng","defsng","defstr","defseg","dim","do","draw","else","elseif","end","eqv","erase","error","exit","field","for","function","get","go","gosub","goto","if","imp","input","is","let","line","locate","lock","loop","lprint","lset","mod","next","not","on","open","option","or","out","paint","palette","pcopy","play","poke","preset","print","pset","put","randomize","read","redim","rem","reset","restore","resume","return","rset","run","screen","seek","select","shared","shell","sleep","sound","static","step","stop","sub","swap","system","then","timer","to","type","unlock","until","view","wait","wend","while","width","window","write","xor"],gp=il(...$r),{alpha:Jn,alnum:mp,digit:mt,hexDigit:bp,horizontalSpace:ei,lineBreak:wr,notLineBreak:fl,octalDigit:xp}=Zn,bt=e=>e==="_"||mp(e),xt=e=>e==="$"||e==="%"||e==="&"||e==="!"||e==="#"||e==="@",pl=e=>!bt(e)&&!xt(e)});var ml={};Ce(ml,{highlight:()=>Ep});function*Ap(e,t){let{previous:r,blockIf:n}=t,i=e.text;for(let o of cl(e,rl(a=>hl(a,t.scanner),e.text),wp,void 0,tl,0)){let a=o.kind;if(a==="eol"||a===":")n=!1;else if(a==="if")n=r!=="end";else if(a==="elseif")n=!1;else if(a==="then"){let s=i.slice(o.end-e.start).split(/[\r\n]/,1)[0]?.trim();n&&(!s||/^(?:'|rem(?:\s|$))/i.test(s))&&(o.foldStart=1),n=!1}else $p.has(a)&&r!=="end"&&r!=="exit"&&r!=="declare"&&!(a==="while"&&(r==="do"||r==="loop"))&&(o.foldStart=1);o.foldEnd+=Op(o,e),r=a,yield o}t.previous=r,t.blockIf=n}function Op(e,t){switch(e.kind){case"end":{let r=/^[ \t]+([a-z]+)/i.exec(t.text.slice(e.end-t.start))?.[1]?.toLowerCase();return r&&Sp.has(r)?1:0}case"next":return 1+(t.text.slice(e.end-t.start).split(/[\r\n:']|\brem\b/i,1)[0]?.match(/,/g)?.length??0);case"loop":case"wend":return 1;default:return 0}}var yp,vp,kp,wp,$p,Sp,Ep,bl=fe(()=>{"use strict";gl();Qn();yp=new Set($r),vp=new Set("and or xor eqv imp not mod".split(" ")),kp=new Set(["(",")",",",";",":"]),wp=e=>{let t=e.kind;if(vp.has(t))return"operator";if(yp.has(t))return"keyword";if(kp.has(t))return"punctuation";switch(t){case"ident":return"identifier";case"number":case"label":case"string":case"comment":return t;case"eol":return"text";default:return"operator"}},$p=new Set(["for","do","while","sub","function","select","type"]),Sp=new Set(["if","sub","function","select","type"]),Ep=e=>ll(()=>({scanner:{line:0,endLine:0},buffer:{start:0,line:0,fragment:void 0},previous:"",blockIf:!1,tail:""}),function*(t,r){let n={...r,scanner:{...r.scanner}},i=ul(t,n.buffer,o=>{if(o===`
`){let a=n.tail==="_";return n.tail="",!a}return o!==" "&&o!=="	"&&o!=="\r"&&(n.tail=o),!1});for(;;){let o=i.next();if(o.done)return n.buffer=o.value,{state:n,committed:n.buffer.start};yield*Ap(o.value,n)}},(t,r)=>({...t,buffer:dl(t.buffer,r),scanner:{line:t.scanner.line+r.line,endLine:t.scanner.endLine+r.line}}))});function Lt(e){return e.startsWith("/")}function Ar(e,t){return t&&!Lt(e)&&!["#","##","%","%%"].includes(e)}function Cp(e,t,r){let n=i=>({error:i,end:t});if(Pt(e.charAt(t))){for(;/\w/.test(e.charAt(t));)t++;if(r&&e[t]==="["){let i=/^(?:\d+|[A-Za-z_]\w*|[@*])\]/.exec(e.slice(t+1));if(!i)return n('Expected static array subscript followed by "]"');t+=i[0].length+1}}else if(/\d/.test(e.charAt(t))){if(t++,r)for(;/\d/.test(e.charAt(t));)t++}else if(e[t]&&Sr(e.charAt(t)))t++;else return n("Expected parameter name");return t}function Or(e,t){let r=t+1,n=e[r]==="{";n&&r++;let i=e.charAt(r+1),o=n&&e[r]==="!"&&Pt(i),a=n&&e[r]==="#"&&(Pt(i)||/\d/.test(i)||Sr(i)&&e[r+2]==="}");(o||a)&&r++;let s=r,f=d=>({error:d,end:r}),c=Cp(e,r,n&&!o);if(typeof c!="number")return c;r=c;let l=r,u=a?"#":"";if(n&&e[r]!=="}"){if(a)return f("Unexpected operator after parameter length");let d=jp.find(b=>e.startsWith(b,r));if(!d)return f("Expected parameter expansion operator");if(o&&d!==":-")return f("Unsupported indirect parameter expansion operator");u=d,r+=u.length}return{error:void 0,end:r,nameStart:s,nameEnd:l,operator:u,braced:n,indirect:o}}var Tp,jp,Pt,Sr,Er,ti=fe(()=>{"use strict";Tp=["//","/#","/%","/"],jp=[":-",":=",":?",":+","%%","##","-","=","?","+","%","#",...Tp],Pt=e=>/[A-Za-z_]/.test(e),Sr=e=>"@*#?$!-0123456789".includes(e),Er=(e,t=!1)=>(t?"$`\\\n":'$`"\\\n').includes(e)});function xl(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof je)}function jr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return jr([...n],[...i],r)}if(!xl(e)||!xl(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!jr(e[n],t[n],r)))return!1;return!0}function Tl(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function jl(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=Tl(e);return a&&Object.assign(o,{error:new je(a.message,jl(a.position,t,r,n))}),o}function yl(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function Ip(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function Mp(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function Cl(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function Il(e,t,r,n){let i=n??((l,u)=>jr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(yl(x,p,g),u&&(h?.id!==w||h.version!==m&&!Ip(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),Mp(M.committed,u?.committed??0,g,A.final);let z=A.line+Cl(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>jl(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),jr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");yl(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function Ml(e,t,r=0,n=0){let i=Object.getPrototypeOf(t),o=Object.create(i,Object.getOwnPropertyDescriptors(t));e.position(t.start+r,t.end+r,t.line+n,o);let a=Tl(t);return a&&Object.assign(o,{error:new je(a.message,e.position(a.position.start+r,a.position.end+r,a.position.line+n))}),o}function*zl(e,t,r,n,i,o=e.line){let a=c=>c.kind!=="tokenizer-error",s=0,f=e.text.indexOf(`
`);for(let c of t){for(;f>=0&&f<c.start;)s++,f=e.text.indexOf(`
`,f+1);if(c.line=s,a(c)){let l=Rp(c,r(c));i&&([l.foldStart,l.foldEnd]=i(l)),(e.start||!e.final)&&e.position(l.start+e.start,l.end+e.start,l.line+e.line,l),yield l}else{let l=Object.assign(e.position(c.start+e.start,c.end+e.start,s+e.line),{kind:c.kind,highlight:"error",foldStart:0,foldEnd:0,error:new je(c.error.message,e.position(c.error.position.start+e.start,c.error.position.end+e.start,c.error.position.line+o))});c.line+=e.line,yield l}}return n}function*Rl(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=Cl(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Nl(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Rp(e,t){let r=Object.assign(e,zp);return r.highlight=t,r}function Pl(e){if(e.highlight==="punctuation"){let t=$e(e);if(t==="{"||t==="[")return Pp;if(t==="}"||t==="]")return Lp}return(e.highlight==="comment"||e.highlight==="string"||e.highlight==="template"||e.highlight==="code")&&$e(e).includes(`
`)?Dp:Np}function*li(e,t){let{next:r,backtrack:n}=e(t),i=0;for(;;)try{let o=r();if(o.kind==="eof")return;i=Math.max(i,o.end),yield o}catch(o){if(!(o instanceof je))throw o;let a=Math.max(i,o.position.start),s=Math.min(t.length,Math.max(a+1,o.position.end)),f={kind:"tokenizer-error",start:a,end:s,line:o.position.line,source:t,error:o};if(yield f,s<=i||s>=t.length)return;i=s,n(f)}}function $e({source:e,start:t,end:r}){return e.slice(t,r)}function qp(){let e=[],t=(i,o)=>new je(i,o);function r(i){if(e.push(i),e.length>100)throw e.push(new je("Too many errors. Aborting compilation",{start:0,end:0,line:0,source:""})),"TOO_MANY_ERRORS"}function n(i,o){try{return i()}catch(a){if(a instanceof je)return r(a),o();throw a}}return{catchAndRecover:n,errors:e,error:t,pushError:r}}function Fp(e){let{error:t,errors:r,catchAndRecover:n,pushError:i}=qp(),o,a,s=()=>o,f={current:s,error:t,pushError:i,errors:r,catchAndRecover:n,consume:g,expectNode:O,expectNodeKind:$,expectNodeParser:(z,I)=>()=>O(z(),I),next:u,node:m,optional:w,skipWhile:b,enclosed:x,skipUntil:v,parseUntil:p,parseUntilKind:E,parseList:M,parseListWithEmpty:A,peekKind:d,start:c,backtrack:l,parseWhile:h};function c(z){a=e(z),r.length=0,u()}function l(z){a.backtrack(z),o=z}function u(){return n(()=>o=a.next(),u)}function d(z){let I=o,S=r.length;try{return u().kind===z}finally{l(I),r.length=S}}function b(z){for(;o.kind===z;)u()}function w(z){if(z===o.kind){let I=o;return u(),I}}function m(z){return{...o,kind:z}}function x(z,I,S){let R=g(z),N=I(),k=g(S);return N.start=R.start,N.end=k.end,N}function v(z){for(;!z();)u()}function h(z){let I=[];for(;o.kind!=="eof";){let S=z();if(S)I.push(S);else break}return I}function p(z,I){let S=[];return n(()=>{for(;!I()&&o.kind!=="eof";){let R=z();if(R)S.push(R);else throw t(`Unexpected token "${o.kind}"`,s())}},()=>v(I)),S}function g(z){if(z!==o.kind)throw t(`Expected "${z}" but got "${o.kind}"`,o);let I=o;return u(),I}function y(z,I){return z}function $(z,I,S){if(z?.kind!==I)throw t(S,z||o);return y(z,I)}function O(z,I){if(!z)throw t(I,o);return z}function E(z,I){return p(z,()=>s().kind===I)}function A(z,I,S){let R=[];do{if(s().kind===I){R.push(void 0);continue}let N=z();if(!N||!S(N)||(R.push(N),!w(I)))break}while(o.kind!=="eol");return R}function M(z,I,S){let R=[],N=typeof I=="function";for(;;){let k=z();if(!k||!S(k)||(R.push(k),!(N?I(k):w(I))))break}return R}return f}function Hp(e){return e.children}function _p({source:e,context:t}){let r=e.length,n=0,i=t?.line??0,o=t?.endLine??0;function a(){t&&Object.assign(t,{line:i,endLine:o})}function s(h,p){return a(),{kind:h,start:n,end:n+=p,line:i,source:e}}function f(h,p){let g=s(h,p);return i=o=g.line+1,a(),g}function c(h,p=0){for(;n+p<r&&!h(e.charAt(n+p));)p++;return p}function l(h,p=0){for(;n+p<r&&h(e.charAt(n+p));)p++;return p}function u(h,p,g=0){let y=n+g;for(let $=0;$<h.length;$++)if(e.charAt(y+$)!==h[$])return 0;return p?.(e.charAt(y+h.length))?0:g+h.length}function d(h,p,g=1){for(;n+g<r&&(h(e.charAt(n+g))||p?.(n+g,e));)e.charAt(n+g)===`
`&&o++,g++;return g}function b(h,p=0,g=n){return n+=p,a(),new je(h,{start:g,end:n,line:i,source:e})}function w(){for(let h=e[n];n<r;h=e[++n])if(h===`
`)o++;else if(h!=="\r"&&h!==" "&&h!=="	")break;i=o}function m(h){n=h.end,o=i=h.line,a()}function x(h,p=0){for(;n+p<r&&h.test(e.charAt(n+p));)p++;return p}function v(h,p){function g(y,$){return s(y,$)}return(y=0)=>{let $=e.at(n+y),O=h;for(;$;){let E=O[$];if(!E)break;if(O=E,y++,$=e.at(n+y),O[vl]&&(!$||p($)))return g(O[vl],y)}}}return{createTrieMatcher:v,tk:s,lineToken:f,matchWhile:l,matchUntil:c,matchString:u,matchEnclosed:d,matchWhileRegex:x,error:b,skip:(h=1)=>n+=h,skipWhitespace:w,backtrack:m,eof:(h=0)=>n+h>=r,current:(h=0)=>e.charAt(n+h)}}function Up(e,t){let r=t+2,n=0;for(;/[0-9A-Fa-f]/.test(e.charAt(r));)n=n*16+parseInt(e.charAt(r++),16)&255;return e[r]==="}"&&r++,{value:"\\x",end:t+1,replacementValue:String.fromCharCode(n),replacementEnd:r}}function Vp(e,t,r){let n=r&&e.startsWith("\\\\",t+1);return{value:String.fromCharCode(e.charCodeAt(t+1)%32),end:t+(n?3:2)}}function El(e,t,r=!1){let n=e[t];if(!n)return{value:"\\",end:t};let i={a:"\x07",b:"\b",e:"\x1B",E:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v","\\":"\\","'":"'",'"':'"',"?":"?"};if(n in i)return{value:i[n],end:t+1};if(/[0-7]/.test(n)){let s=t+1;for(;s<t+3&&/[0-7]/.test(e.charAt(s));)s++;let f=parseInt(e.slice(t,s),8);return{value:String.fromCharCode(f),replacementValue:r&&f>255?String.fromCharCode(f&255):void 0,end:s}}if(r&&n==="x"&&e[t+1]==="{")return Up(e,t);let o=n==="x"?2:n==="u"?4:n==="U"?8:0,a=t+1;for(;a<t+1+o&&/[0-9A-Fa-f]/.test(e.charAt(a));)a++;if(a>t+1){let s=parseInt(e.slice(t+1,a),16);return s>1114111?{value:void 0,end:a}:{value:String.fromCodePoint(s),end:a}}return n==="c"&&e[t+1]?Vp(e,t,r):{value:`\\${n}`,end:t+1}}function ii(e){let t="",r={hasParameterExpansion:!1,hasCommandSubstitution:!1,hasBackticks:!1,hasNonliteralConstruct:!1};function n(i){for(let o of i)switch(o.kind){case"literal":case"escape":t+=o.value;break;case"quoted":o.quote==='$"'&&(r.hasNonliteralConstruct=!0),n(o.children);break;case"parameterExpansion":r.hasParameterExpansion=r.hasNonliteralConstruct=!0;for(let a of o.children)a.kind==="word"&&(r.hasCommandSubstitution||=a.hasCommandSubstitution,r.hasBackticks||=a.hasBackticks);break;case"commandSubstitution":r.hasCommandSubstitution=r.hasNonliteralConstruct=!0,r.hasBackticks||=o.backticks;break;case"arithmeticExpansion":r.hasNonliteralConstruct=!0,r.hasParameterExpansion||=o.body.hasParameterExpansion,r.hasCommandSubstitution||=o.body.hasCommandSubstitution,r.hasBackticks||=o.body.hasBackticks;break;case"pattern":case"processSubstitution":r.hasNonliteralConstruct=!0}}return n(e),{value:r.hasNonliteralConstruct?void 0:t,literal:!r.hasNonliteralConstruct,hasExpansion:r.hasNonliteralConstruct,...r}}function ql(e,t,r){let n=0,i=e.length;for(;n<i;){let o=Math.floor((n+i)/2),a=e[o];a!==void 0&&r(a)<=t?n=o+1:i=o}return n-1}function Gp(e,t){let r=[t];for(let n=e.indexOf(`
`,t);n>=0;n=e.indexOf(`
`,n+1))r.push(n+1);return r}function Be(e,t){for(;e.startsWith(`\\
`,t);)t+=2;return t}function Hl(e,t,r,n,i,o){let{source:a}=e,s=o!==void 0,f=n==="heredoc",c=e.start,l=!1,u=-1,d=e.start,b=f?Gp(a,e.start):void 0,w=(H,K=c)=>({start:H,end:K,source:a,line:e.line+(b?ql(b,H,W=>W):a.slice(e.start,H).split(`
`).length-1)});function m(H){throw new je(H,w(d))}let x=(H,K,W=c)=>({kind:"literal",...w(H,W),value:K});function v(){let H=Cr(a,void 0,n==="highlight"?n:"word");H.backtrack(w(c));let K={pending:void 0},W=1;for(;;){let U=H.next();if(c=U.end,U.kind==="eof"&&m("Unterminated () expansion"),U.kind==="("&&W++,U.kind===")"&&!--W)return;let ee=di(U,K,H.word);ee&&H.queueHereDocument(ee),U.kind==="newline"&&H.consumeHereDocuments(U.end,U.line,a.length)}}function h(H){let K=c,W=a.charAt(c),U=H===void 0;c=U?K+1:H+1;let ee=W==="$"&&s&&a[c]==="\\"?Be(a,c):c;if(W==="$"&&a[ee]==="("){c=ee+1;let te=X("))",!1,!0);return a.startsWith("))",c)||m("Unterminated () expansion"),c+=2,{kind:"arithmeticExpansion",...w(K),body:te,children:[te]}}let ne=c,ie;if(U){for(;c<a.length&&a[c]!=="`";)c+=a[c]==="\\"&&a[c+1]?2:1;a[c]!=="`"&&m("Unterminated string"),c++}else if(s&&r){let te=Wl(a,void 0,o),ae=te.parseSubstitution(w(ne));c=ae.end,ae.body||m("Unterminated () expansion"),ie=ae.body;for(let le of te.errors)i(le)}else v();return ie??={kind:"root",...w(ne,c-1),children:[]},W==="<"||W===">"?{kind:"processSubstitution",...w(K),operator:W,body:ie,children:[ie]}:{kind:"commandSubstitution",...w(K),backticks:U,body:ie,children:[ie]}}function p(H,K){let W=H==="//"?c+1:c,U=X(()=>a[c]==="}"||c>=W&&a[c]==="/");if(a[c]!=="/")return{operand:U};c++;let ee=l;l||=K;let ne=X("}");return l=ee,{operand:U,replacement:ne}}function g(H,K){return Lt(H)?p(H,K&&!f):{operand:X("}",Ar(H,K),!1,!0)}}function y(H=!1){let K=c,W=Or(a,K);if(c=W.end,W.error!==void 0){f||m(W.error);let Le=X("}",!1,!1,!0);return a[c]!=="}"&&m("Unterminated {} expansion"),c++,Le.children}let{nameStart:U,nameEnd:ee,operator:ne,braced:ie,indirect:te}=W,ae=x(U,a.slice(U,ee),ee),le=W.end>ee?g(ne,H):void 0;ie&&(a[c]!=="}"&&m("Unterminated {} expansion"),c++);let de=[ae];le&&(de.push(le.operand),le.replacement&&de.push(le.replacement));let pe={kind:"parameterExpansion",...w(K),name:ae,braced:ie,operator:ne,...le,children:de};return te&&(pe.indirect=!0),pe}function $(H){if(a[H]!=="$")return;let K=Be(a,H+1);if(a[K]==="'")return K}function O(H){for(;;){H=Be(a,H);let K=$(H);if(K===void 0)return a.charAt(H);H=K+1;let W=a.charAt(H);if(W==="'")H++;else if(W==="\\"){let U=El(a,H+1,!0);return(U.replacementValue??U.value??"").charAt(0)}else return W}}function E(H,K,W){if(Tr.test(a.slice(H,K).replaceAll(`\\
`,"")))return!0;let U=W.endsWith("\\");if(H===u&&(W="\\"+W),Al.test(W))return!0;if(W.endsWith("$")){let pe=O(K+1);return Tr.exec("$"+pe)?.index===0&&Al.test(W+pe)}if(!W.endsWith("\\"))return!1;let ee=W.length-1;for(;W[ee-1]==="\\";)ee--;let ne=(W.length-ee)%2!==0,ie=Be(a,K+1),te=ie,ae=!1;for(;a.startsWith("\\\\",te);){let pe=te+2;te=Be(a,pe),ae||=te!==pe}let le=$(te);le!==void 0&&ne&&(u=le+1);let de=a[te]==="\\";return de&&te++,te===ie?!1:a[te]!=="$"?U&&!ae&&Tr.test(a.charAt(te)):ne!==de?!1:Tr.exec("$"+O(te+1))?.index===0}function A(H){let K=c,W=[],U=l&&H,ee="",ne=K;for(;c<a.length&&a[c]!=="'";){let ie=c;if(H&&a[c]==="\\"){let te=El(a,c+1,U);c=te.end,te.value===void 0&&i(new je("Out-of-range Unicode escape in ANSI-C quote",w(ie)));let ae=te.value??a.slice(ie,c);U&&(ee+=te.replacementValue??ae,ne=te.replacementEnd??c),W.push({kind:"escape",...w(ie),value:ae})}else{for(;c<a.length&&a[c]!=="'"&&!(H&&a[c]==="\\");)c++;let te=a.slice(ie,c);U&&(ee+=a.slice(Math.max(ne,ie),c)),W.push(x(ie,te))}}return a[c]==="'"&&l&&(H?E(K,c,ee):Kp.test(a.slice(K,c)))&&m("Ambiguous single quotes in double-quoted Bash replacement"),W}function M(H){let K=c,W=H!==K;c=H+1;let U=a[H]==="'"?"'":'"',ee=W?U==="'"?"$'":'$"':U,ne=U==='"'?X('"',!0).children:A(W);return a[c]!==U&&m("Unterminated string"),c++,{kind:"quoted",...w(K),quote:ee,children:ne}}function z(H,K){let W=c++,U=a.charAt(c);U&&(!H||Er(U,K))&&c++;let ee=U===`
`?"":c>W+1?U:"\\";return{kind:"escape",...w(W),value:ee}}function I(){return s&&a[c+1]==="\\"?Be(a,c+1):c+1}function S(H){let K=a[c];if(K==="$"||!H&&(K==="<"||K===">")){let W=I();if(a[W]==="(")return W}}function R(H,K){let W=a[c];if(W==='"'&&K)return c;if(H)return;if(W==="'"||W==='"')return c;if(W!=="$")return;let U=a[c+1];if(U==="'"||U==='"')return c+1;if(U==="\\"&&(s||l))return $(c)}function N(H,K,W=!1){let U=c,ee=a.charAt(c),ne=a.charAt(c+1);if(ee==="\\")return z(H,W);let ie=R(H,K);if(ie!==void 0)return M(ie);let te=S(H);if(te!==void 0||ee==="`"){let ae=h(te);return r?ae:x(U,a.slice(U,c))}if(ee==="$"){if(ne==="{"&&!r)return c+=2,X("}"),a[c]!=="}"&&m("Unterminated {} expansion"),c++,x(U,a.slice(U,c));if(r&&(ne==="{"||ne&&(Pt(ne)||Sr(ne))))return y(H)}}function k(H,K,W,U){return r&&!W&&!U&&("*?[]{}".includes(H)||H==="~"&&c===K+1)}function T(H,K){return H?!K&&(typeof H=="string"?a.startsWith(H,c):H()):t&&":,=?".includes(a.charAt(c))}function X(H,K=!1,W=!1,U=!1){let ee=c,ne=[],ie=0;for(;c<a.length&&!T(H,ie);){let te=c,ae=N(K,U);if(Array.isArray(ae))ne.push(...ae);else if(ae)ne.push(ae);else{let le=a.charAt(c);if(!H&&Dl(le))break;c++,W&&le==="("&&ie++,W&&le===")"&&ie&&ie--;let de=k(le,ee,K,W),pe=ne.at(-1);pe?.kind==="literal"&&!de&&pe.end===te?(pe.value+=le,pe.end=c):ne.push(de?{kind:"pattern",...w(te),value:le}:x(te,le))}}return{kind:"word",...w(ee),children:ne,...ii(ne)}}if(!f)return X();let Z=[];function J(H){(H.kind==="commandSubstitution"||H.kind==="parameterExpansion"&&H.children.some(K=>K.kind==="word"&&K.hasCommandSubstitution)||H.kind==="arithmeticExpansion"&&H.body.hasCommandSubstitution||H.kind==="quoted"&&ii(H.children).hasCommandSubstitution)&&Z.push(H)}for(;c<a.length;){d=c;let H=N(!0,!1,!0);H?Array.isArray(H)?H.forEach(J):J(H):c++}return{kind:"word",...w(e.start),children:Z,...ii(Z)}}function ai(e,t,r=!1){let n=t(e,r&&e.kind==="heredoc");if(r&&e.kind==="heredoc"){let i=e.terminator&&e.value?t({start:e.start,end:e.end-e.terminator.length,line:e.line}).end:e.terminator?n.start:n.end;e.value=n.source.slice(n.start,i),e.terminator=n.source.slice(i,n.end)}if(Object.assign(e,n),e.children)for(let i of e.children)ai(i,t,r)}function Yp(e,t){let{source:r}=e,n={index:0,offset:e.start,line:e.line},i=[n],o=[],a=e.start,s=0,f=e.line;for(let u of t)o.push(r.slice(a,u.start)),s+=u.start-a,f+=r.slice(u.start,u.end).split(`
`).length-1,i.push({index:s,offset:u.end-s,line:f}),a=u.end;o.push(r.slice(a,e.end-e.terminator.length));function c(u){return i[ql(i,u,d=>d.index)]??n}let l=(u,d=!1)=>{let b=c(u.start-Number(d)),w=b.offset+u.start;return{start:w,end:u.end>u.start?c(u.end-1).offset+u.end:w,line:b.line+u.line,source:r}};return{input:o.join(""),original:l}}function _l(e,t){return{delimiter:e.value??$e(e),stripTabs:t,quoted:e.children.some(r=>r.kind==="quoted"||r.kind==="escape"&&r.value!=="")}}function Cr(e,t,r="word",n=!1,i,o){let a=i!==void 0,{current:s,eof:f,tk:c,lineToken:l,matchString:u,matchUntil:d,error:b,skip:w,backtrack:m}=_p({source:e,context:t}),x=[],v=new WeakMap,h=!1,p=!1;function g(I){let S=v.get(I);return S?.kind==="wordWithDiagnostics"?S.word:S}function y(){let I=c("word",0),S,R;try{S=Hl(I,p,!n,r,k=>{(R??=[]).push(k)},o)}catch(k){throw k instanceof je?b(k.message,k.position.end-I.start):k}n=!1;let N=c("word",S.end-S.start);return m({...N,line:N.line+$e(N).split(`
`).length-1}),v.set(N,R?{kind:"wordWithDiagnostics",word:S,diagnostics:R}:S),h||=R!==void 0,N}function $(){return s()!=="<"&&s()!==">"?!1:s(1)==="("?!0:a&&s(1)==="\\"&&e[Be(e,c("word",0).start+1)]==="("}function O(){for(;;){let I=s();if(ci(I))w();else if(I==="\\"&&a&&s(1)===`
`)l("continuation",2);else return}}function E(I){let{start:S}=c(I,0),R=S+1;for(let N=1;N<I.length;N++)if(R=Be(e,R),e[R++]!==I[N])return 0;return R-S}function A(I,S){let R=c(I,S);return n=I==="<<"||I==="<<-",m({...R,line:R.line+(S-I.length)/2}),R}function M(){let I=i&&(s(1)==="\\"||s(2)==="\\");if(i&&s()===";"){if(u(i))return n=!1,c(i,2);let S=I?E(i):0;if(S)return A(i,S)}for(let S of Bp){let R=u(S);if(R)return n=S==="<<"||S==="<<-",c(S,R);if(I&&s()===S[0]){let N=E(S);if(N)return A(S,N)}}}function z(){if(O(),f())return c("eof",0);if(s()===`
`)return c("newline",1);if(s()==="#")return c("comment",d(I=>I===`
`));if(p){let I=u("...");if(I)return c("...",I);if(s()===":")return c(":",1);if(s()===",")return c(",",1);if(s()==="=")return c("=",1);if(s()==="?")return c("?",1)}return $()||s()==="{"&&!Dl(s(1))?y():M()??y()}return{next:z,backtrack:m,queueHereDocument(I){x.push(I)},consumeHereDocuments(I,S,R,N){let k=I,T=S+1,X=[],Z=[];for(let J of x.splice(0)){let H=k,K=T,W=[],U="";for(;k<R;){let ne=k,ie=W.length;if(J.stripTabs){for(;e[k]==="	";)k++;N&&!J.quoted&&k!==ne&&W.push({start:ne,end:k})}let te="";for(;;){let ae=e.indexOf(`
`,k),le=ae<0?e.length:ae,de=e.slice(k,le),pe=le;if(r!=="highlight"&&!J.quoted&&ae>=0)for(;pe>k&&e[pe-1]==="\\";)pe--;if(k=ae<0?le:ae+1,ae>=0&&T++,(le-pe)%2)te+=de.slice(0,-1),N&&W.push({start:ae-1,end:k});else{te+=de;break}}if(te.replace(/\r$/,"")===J.delimiter){U=e.slice(ne,k),W.length=ie;break}}U||X.push(J.delimiter);let ee={kind:"heredoc",value:e.slice(H,k-U.length),terminator:U,start:H,end:k,line:K,source:e};N?.(ee,J,W),Z.push(ee)}return m({start:k,end:k,line:T,source:e}),{missing:X,bodies:Z}},word:g,diagnostics(I){let S=h?v.get(I):void 0;return S?.kind==="wordWithDiagnostics"?S.diagnostics:void 0},setSignature(I){p=I}}}function di(e,t,r){if(e.kind==="word"&&t.pending!==void 0){let n=_l(r(e),t.pending);return t.pending=void 0,n}e.kind==="<<"||e.kind==="<<-"?t.pending=e.kind==="<<-":e.kind!=="comment"&&(t.pending=void 0)}function Ir(e,t){let r=[],n={pending:void 0},i=Cr(e,void 0,"highlight",t);for(let o of li(()=>i,e)){if(o.kind==="tokenizer-error")continue;let a=di(o,n,i.word);a&&r.push({delimiter:a.delimiter,stripTabs:a.stripTabs})}return r}function Bl(e,t){let r=Cr(e,t,"highlight"),n={pending:void 0},i=!1,o=[],a=0;function s(){let f=o[a];if(f)return a++,f;let c=r.next(),l=di(c,n,r.word);return l&&(r.queueHereDocument(l),i=!0),i&&c.kind==="newline"&&(o=r.consumeHereDocuments(c.end,c.line,e.length).bodies,a=0,i=!1),c}return{next:s,backtrack:r.backtrack}}function oi(e){return e===">"||e===">>"||e==="<"||e==="<>"||e===">|"||e==="<<"||e==="<<-"||e==="<<<"||e==="<&"||e===">&"}function Xp(e){return/^\((?:\\\n)*\(/.test($e(e))}function si(e){switch(e?.kind){case"|":case"&&":case"||":return si(e.children[1]);case"case":case"if":case"for":case"while":return!e.redirects?.length;case"function":return!!e.body&&!e.redirects.length;case"command":return!e.redirects.length&&e.parts.length===1&&e.parts[0]?.kind==="group";default:return!1}}function Wl(e,t={},r){let n,i=t.dialect??"posix",o=Fp(()=>n);function a(j){n=Cr(e,void 0,"word",!1,r?";;":void 0,r),j&&n.backtrack(j),o.start(e)}let s=new Set,f=!1,{current:c,next:l,consume:u,error:d,errors:b,catchAndRecover:w,pushError:m,backtrack:x}=o;function v(){let j=c(),C=n.diagnostics(j);if(C)for(let P of C)m(P);let L=j.kind==="newline"?h(j.end,j.line):[];return l(),L}function h(j,C,L=e.length){let P=[],{missing:q}=n.consumeHereDocuments(j,C,L,(V,Q,re)=>{let se=Q.redirect,oe={...V,quoted:Q.quoted,children:[]};if(!Q.quoted&&/[$`]/.test(oe.value)){let{input:ce,original:he}=Yp(V,re);if(/\$\((?!\()|`/.test(ce))try{let xe=Hl({kind:"word",start:0,end:ce.length,line:0,source:ce},!1,!0,"heredoc",Ee=>m(d(Ee.message,he(Ee.position))),r);oe.children=xe.children,p(oe.children,ce,he);for(let Ee of oe.children)ai(Ee,he,!0)}catch(xe){if(!(xe instanceof je))throw xe;m(d(xe.message,he(xe.position)))}}se.body=oe,se.children.push(oe),P.push(oe)});for(let V of q)m(d(`Unterminated here document "${V}"`,{start:L,end:L,line:L<e.length?C:e.split(`
`).length-1,source:e}));return P}function p(j,C=e,L){function P(q){if(q.kind==="commandSubstitution"||q.kind==="processSubstitution"){let Q=function(ge){return{start:oe[ge.start]??re+ge.start,end:oe[ge.end]??re+ge.end,line:Ee+ge.line,source:C}};var V=Q;if(r&&(q.kind==="processSubstitution"||!q.backticks))return;let re=q.body.start,se=q.body.end,oe=[],ce=C.slice(re,se);if(q.kind==="commandSubstitution"&&q.backticks){ce="";for(let ge=re;ge<se;ge++)oe.push(ge),C[ge]==="\\"&&"$`\\".includes(C.charAt(ge+1))&&ge++,ce+=C.charAt(ge);oe.push(se)}let he=Wl(ce,t,r),xe=he.parse(),Ee=q.body.line;ai(xe,Q),q.body=xe,q.children=[xe];for(let ge of he.errors){let Ue=Q(ge.position);m(d(ge.message,L?.(Ue)??Ue))}}else if(q.kind==="quoted")q.children.forEach(P);else if(q.kind==="parameterExpansion")for(let Q of q.children)Q.kind==="word"&&Q.children.forEach(P);else q.kind==="arithmeticExpansion"&&q.body.children.forEach(P)}j.forEach(P)}function g(){let j=c();if(j.kind!=="word")throw d("Expected shell word",j);v();let C=n.word(j);return p(C.children),C}function y(j){let C=$e(j);return r?ni(C):C}function $(j){let C=c();return C.kind==="word"&&y(C)===j}function O(j){let C=c();if(!$(j))throw d(`Expected "${j}"`,C);return v(),C}function E(j){let C=!1;for(;c().kind==="newline"||c().kind==="comment";){c().kind==="newline"&&(C=!0);let L=v();L.length&&j?.push(...L)}return C}function A(){if(c().kind!=="newline"&&c().kind!=="comment")return;let j=[];return E(j),j.length?j:void 0}function M(){let j=c(),C=j.kind,L=C==="("?")":"}";v();let P=ve(),q=w(()=>u(L),()=>{});return{...j,kind:"group",opener:C==="("?"(":"{",closer:L,children:[P],end:q?.end??P.end}}function z(j,C){let L=c();v();let P=g(),q={...L,kind:"redirect",operator:j,io:C,target:P,children:C?[C,P]:[P],start:C?.start??L.start,end:P.end};return(j==="<<"||j==="<<-")&&(f=!0,n.queueHereDocument({..._l(P,L.kind==="<<-"),redirect:q})),q}function I(j){return ri.test($e(j))}function S(){let j=c();if(j.kind!=="word")throw d("Expected type name",j);let C=$e(j);if(!ri.test(C))throw d("Expected type name",j);return v(),{...j,kind:"type",name:C}}function R(){let j=c();if(j.kind!=="word")return!1;let C=j.end;for(;ci(e.charAt(C));)C++;if(e.charAt(C)!=="(")return!1;let L=e.indexOf(")",C+1);if(L<0)return!1;let P=e.slice(C+1,L).trim();return P===""||i==="ide"&&P.includes(":")}function N(){return i==="ide"&&c().kind==="word"&&$e(c())==="type"&&/^[ \t]+\S+[ \t]*=/.test(e.slice(c().end))}function k(){let j,C,L;n.setSignature(!0);try{if(j=g(),C=g(),!I(C))throw d("Expected type alias name",C);u("="),L=S()}finally{n.setSignature(!1)}let P=$e(C);return s.has(P)?m(d(`Duplicate type alias "${P}"`,C)):s.add(P),{...j,kind:"typealias",name:C,target:L,children:[C,L],end:L.end}}function T(){let j=g(),C=$e(j);if(!(i==="ide"?Wp.test(C):ri.test(C)))throw d(i==="ide"?"Expected IDE command name":"Expected portable function name",j);return j}function X(j,C){let L=c(),P=c().kind==="...";P&&v();let q=g();if(!I(q))throw d("Expected parameter name",q);let V=c().kind==="?";V&&v(),P&&V&&m(d("Rest parameter cannot be optional",q)),!V&&!P&&C&&m(d("Required parameter cannot follow optional parameter",q)),u(":");let Q=S(),re=$e(q);return j.has(re)?m(d(`Duplicate parameter "${re}"`,q)):j.add(re),{parameter:{...q,kind:"parameter",start:L.start,name:q,type:Q,optional:V,rest:P,children:[q,Q],end:Q.end},optionalSeen:C||V}}function Z(){let j=[],C;n.setSignature(!0);try{u("(");let L=new Set,P=!1;for(;c().kind!==")";){let V=X(L,P);if(j.push(V.parameter),P=V.optionalSeen,c().kind!==",")break;V.parameter.rest&&m(d("Rest parameter must be last",V.parameter.name)),v()}let q=u(")");return c().kind===":"&&(v(),C=S()),{parameters:j,returnType:C,end:C?.end??q.end}}finally{n.setSignature(!1)}}function J(){let j=c();if(j.kind==="("||j.kind==="{")return M();if(j.kind==="word"&&r&&y(j)==="case")return te(j,r,!1)}function H(){let j=J();if(j)return j;if(c().kind==="newline"||c().kind==="comment"){let C=c();E();let L=J();if(L)return L;if(i==="ide"){x(C);return}}if(!(i==="ide"&&["eof",";","&",")","}"].includes(c().kind)))throw d("Expected function body",c())}function K(){let j=[];for(;;){let C=c();if(oi(C.kind)){j.push(z(C.kind));continue}if(C.kind!=="word"||!W(C))break;let L=g(),P=c();if(!oi(P.kind)||L.end!==P.start){x(C);break}j.push(z(P.kind,L))}return j}function W(j){return/^\d+$/.test(y(j))}function U(){let j=T(),{parameters:C,returnType:L,end:P}=Z(),q=H(),V=q?K():[];if(L&&r)throw r.legacySyntaxChanged=!0,d("Unsupported function return annotation in shell script containing a case statement",L);return{...j,kind:"function",name:j,parameters:C,returnType:L,body:q,redirects:V,children:[j,...C,...L?[L]:[],...q?[q]:[],...V],end:V.at(-1)?.end??q?.end??P}}function ee(j){v();let C=g();if(!I(C))throw d("Expected portable loop variable",C);let L=[],P=E(L),q=$("in"),V=q?[]:void 0;if(V)for(v();c().kind!=="eof"&&c().kind!==";"&&c().kind!=="newline"&&c().kind!=="comment";)V.push(g());let Q=c().kind===";";Q&&v();let re=[],se=E(re);if(!Q&&!se&&(q||!P))throw d('Expected ";" or newline before "do"',c());O("do");let oe=ve(["done"]);oe.children.length||m(d("Expected loop body",c()));let ce=O("done"),he=K();return{...j,kind:"for",variable:C,words:V,...L.length&&{hereDocumentsBeforeIn:L},...re.length&&{hereDocumentsBeforeDo:re},body:oe,...he.length&&{redirects:he},children:[C,...V??[],oe,...he],end:he.at(-1)?.end??ce.end}}function ne(j){v();let C=ve(["do"]);C.children.length||m(d("Expected loop condition",c())),O("do");let L=ve(["done"]);L.children.length||m(d("Expected loop body",c()));let P=O("done"),q=K();return{...j,kind:"while",condition:C,body:L,redirects:q,children:[C,L,...q],end:q.at(-1)?.end??P.end}}function ie(j,C=!1){v();let L=ve(["then"]);L.children.length||m(d("Expected conditional condition",c())),O("then");let P=ve(["elif","else","fi"]);P.children.length||m(d("Expected conditional body",c()));let q,V;$("elif")?(q=ie(c(),!0),V=q.end):($("else")&&(v(),q=ve(["fi"]),q.children.length||m(d("Expected conditional body",c()))),V=O("fi").end);let Q=C?[]:K();return{...j,kind:"if",condition:L,body:P,alternate:q,redirects:Q,children:[L,P,...q?[q]:[],...Q],end:Q.at(-1)?.end??V}}function te(j,C,L=!0){C.status==="absent"&&(C.status="encountered"),v();let P=g(),q=[];E(q),O("in"),E(q);let V=[];for(;!$("esac");){c().kind==="("&&v();let se=[g()];for(;c().kind==="|";)v(),se.push(g());u(")");let oe=ve(["esac"],";;"),ce={patterns:se,body:oe};if(V.push(ce),c().kind!==";;")break;v(),ce.followingHereDocuments=A()}let Q=O("esac").end,re=L?K():[];return C.status="parsed",{...j,kind:"case",selector:P,arms:V,redirects:re,...q.length&&{headerHereDocuments:q},children:[P,...V.flatMap(({patterns:se,body:oe})=>[...se,oe]),...re],end:re.at(-1)?.end??Q}}function ae(j){let C=c(),L=[],P=[],q=[];for(;!Ol.has(c().kind);){let Q=c().kind;if(oi(Q)){let se=L.at(-1),oe=se?.kind==="word"&&se.end===c().start&&W(se)?se:void 0,ce=w(()=>z(Q,oe),()=>{});if(!ce)break;oe&&(L.pop(),q.pop()),P.push(ce),q.push(ce);continue}let re=Q==="("||Q==="{"?M():g();if(L.push(re),q.push(re),r&&re.kind==="group"&&q.length===1&&j.some($)){r.legacySyntaxChanged=!0;break}}let V=q.at(-1);if(!V)throw d("Expected command",C);return{...C,kind:"command",end:V.end,parts:L,redirects:P,children:q}}function le(j){let C=()=>{let P=c();if(i==="posix"&&P.kind==="word"){let q=y(P);switch(q){case"if":return ie(P);case"while":return ne(P);case"for":return ee(P);case"case":if(r)return te(P,r);break;case"esac":if(r)throw d(`Unexpected "${q}"`,P);break;case"then":case"elif":case"else":case"fi":case"do":case"done":throw d(`Unexpected "${q}"`,P)}}return N()?k():R()?U():ae(j)},L=C();for(;;){let P=c();if(P.kind!=="|"&&P.kind!=="|&")break;v();let q=A(),V=w(()=>C(),()=>{});if(!V)break;L={...P,kind:"|",start:L.start,end:V.end,children:[L,V],...P.kind==="|&"&&{stderr:!0},...q&&{hereDocuments:q}}}return L}function de(j){let C=le(j);for(;c().kind==="&&"||c().kind==="||";){let L=c(),P=L.kind==="&&"?"&&":"||";v();let q=A(),V=w(()=>le(j),()=>{});if(!V)break;C={...L,kind:P,start:C.start,end:V.end,children:[C,V],...q&&{hereDocuments:q}}}return C}function pe(j,C){let L=c();i!=="posix"||Ol.has(L.kind)||(j.some($)?r&&!si(C)&&(r.legacySyntaxChanged=!0,m(d(`Expected command separator before "${$e(L)}"`,L))):m(d("Expected command separator",L)))}function Le(j){let C=c().kind;return C==="eof"||C===")"||C==="}"||C===j}function rt(j,C){if(!r||r.combinedRedirect)return;let L=Be(e,j.end);e[L]===">"&&(r.combinedRedirect=C??j)}function ve(j=[],C){let L=c(),P=[],q=[],V=[],Q;for(;!Le(C)&&!j.some($);){if(c().kind==="comment"){v();continue}if(c().kind==="newline"){let ce=v();ce.length&&(V.at(-1)??(Q??=[])).push(...ce);continue}let se=w(()=>de(j),()=>{for(;!Le(C)&&c().kind!==";"&&c().kind!=="&"&&c().kind!=="newline";)v()});se&&(P.push(se),V.push([]),pe(j,se)),c().kind==="comment"&&v();let oe=c().kind;if(oe===";"||oe==="&"||oe==="newline"){oe==="&"&&rt(c(),se),q.push(oe);let ce=v();se&&ce.length&&(V[V.length-1]=ce)}}let re=P.at(-1)??L;return{...L,kind:"list",children:P,separators:q,hereDocuments:V,...Q&&{leadingHereDocuments:Q},start:P[0]?.start??L.start,end:re.end}}function G(j=!1){a();let C=ve();for(;c().kind!=="eof";){let V=c();m(d(`Unexpected "${V.kind}"`,V)),v();let Q=ve();Q.children.length&&(C.children.length&&C.separators.push("newline"),C.children.push(...Q.children),C.separators.push(...Q.separators),C.hereDocuments?.push(...Q.hereDocuments??[]),C.end=Q.end)}let L=c(),P=D(C,L,0,0),q=r?.combinedRedirect;return j&&r?.status==="parsed"&&(F(P),q&&m(d("Unsupported Bash combined-output redirect in script containing a case statement",q.source===e?q:P))),P}function D(j,C,L,P){h(C.start,C.line,C.start);let q={kind:"root",children:j.children.length?[j]:[],source:e,start:L,line:P,end:C.start};return f&&Ul(q),q}function F(j){if(j.kind==="command"){B(j),_(j);let C=j.parts.find(L=>L.kind==="group");C&&(j.parts.length>1||j.children[0]!==C)&&m(d("Expected command separator around compound group in script containing a case statement",C))}else if(j.kind==="group"){let C=j.children[0];C.kind==="list"&&(C.children.length?j.opener==="{"&&C.children.length>C.separators.length&&!si(C.children.at(-1))?m(d('Expected command separator before "}" in script containing a case statement',j)):j.opener==="("&&Xp(j)&&m(d("Unsupported Bash arithmetic command in script containing a case statement",j)):m(d("Expected compound group body in script containing a case statement",j)))}for(let C of Hp(j)??[])F(C)}function _(j){for(let[C,L]of j.children.entries()){if(L.kind!=="redirect")continue;let P=j.children[C-1];P?.kind==="word"&&P.end===L.start&&/^\{[A-Za-z_]\w*(?:\[[^\]]+\])?\}$/.test(ni($e(P)))&&m(d("Unsupported Bash variable-descriptor redirect in script containing a case statement",P))}}function B(j){for(let C of j.parts){if(C.kind!=="word")return;let L=$e(C);if(/^[A-Za-z_]\w*=/.test(L))continue;let P=ni(L);/^[A-Za-z_]\w*(?:\[[^\]]+\])?\+?=/.test(P)?m(d("Unsupported shell assignment prefix in script containing a case statement",C)):P==="[["?m(d("Unsupported Bash conditional command in script containing a case statement",C)):(P==="!"||P==="time"||P==="coproc")&&m(d("Unsupported shell pipeline prefix in script containing a case statement",C));return}}function Y(j){a(j);let C=ve(),L=c();if(L.kind!==")")return{end:L.end};for(let P of b)P.position.start===L.start&&(P.position={...P.position,end:L.start});return{body:D(C,L,j.start,j.line),end:L.end}}return{parse:G,parseSubstitution:Y,errors:b}}function Ul(e){if(!e.children||e.kind==="word")return e.end;for(let t of e.children)e.end=Math.max(e.end,Ul(t));return e.end}var zp,Np,Pp,Lp,Dp,vl,je,v0,Ll,kl,wl,$l,Sl,Re,Dt,Bp,ci,Dl,ri,Wp,ni,ui,Tr,Fl,Al,Kp,Ol,k0,w0,Vl=fe(()=>{"use strict";ti();zp={highlight:"text",foldStart:0,foldEnd:0};Np=[0,0],Pp=[1,0],Lp=[0,1],Dp=[1,1];vl=Symbol("TrieMatch"),je=class{constructor(e,t){this.message=e,this.position=t}message;position;stack};v0=String.raw`declare double @strtod(ptr, ptr)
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
}`,Ll=["for","in","do","done","if","then","elif","else","fi"];(function(e){e[e.Word=0]="Word",e[e.Redirect=1]="Redirect",e[e.Command=2]="Command",e[e.Type=3]="Type",e[e.Parameter=4]="Parameter",e[e.TypeAlias=5]="TypeAlias",e[e.Function=6]="Function",e[e.Group=7]="Group",e[e.Pipe=8]="Pipe",e[e.And=9]="And",e[e.Or=10]="Or",e[e.List=11]="List",e[e.For=12]="For",e[e.If=13]="If",e[e.Literal=14]="Literal",e[e.Escape=15]="Escape",e[e.Pattern=16]="Pattern",e[e.Quoted=17]="Quoted",e[e.ParameterExpansion=18]="ParameterExpansion",e[e.CommandSubstitution=19]="CommandSubstitution",e[e.ArithmeticExpansion=20]="ArithmeticExpansion",e[e.ProcessSubstitution=21]="ProcessSubstitution",e[e.While=22]="While",e[e.Case=23]="Case"})(kl||(kl={}));(function(e){e[e.ParameterExpansion=1]="ParameterExpansion",e[e.CommandSubstitution=2]="CommandSubstitution",e[e.Backticks=4]="Backticks",e[e.Other=8]="Other"})(wl||(wl={}));(function(e){e[e.Optional=1]="Optional",e[e.Rest=2]="Rest"})($l||($l={}));(function(e){e[e.Parenthesis=0]="Parenthesis",e[e.Brace=1]="Brace"})(Sl||(Sl={}));(function(e){e[e.Write=0]="Write",e[e.Append=1]="Append",e[e.Read=2]="Read",e[e.ReadWrite=3]="ReadWrite",e[e.Clobber=4]="Clobber",e[e.HereDocument=5]="HereDocument",e[e.HereDocumentStrip=6]="HereDocumentStrip",e[e.DuplicateInput=7]="DuplicateInput",e[e.DuplicateOutput=8]="DuplicateOutput",e[e.HereString=9]="HereString"})(Re||(Re={}));(function(e){e[e.Semicolon=0]="Semicolon",e[e.Background=1]="Background",e[e.Newline=2]="Newline"})(Dt||(Dt={}));Bp=["<<-","&&","||",">>","<<<","<<","<>",">|","<&",">&","|&","|",";","&",">","<","(",")","{","}"],ci=e=>e===" "||e==="	"||e==="\r",Dl=e=>e===""||e===`
`||ci(e)||"|&;()<>".includes(e),ri=/^[A-Za-z_]\w*$/,Wp=/^[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*!?$/,ni=e=>e.replace(/\\\n/g,"");ui=e=>new RegExp(/["`]/.source+"|"+e.source+/[\w{([@*#?$!-]/.source),Tr=ui(/\$/),Fl=/(?:^|[^\\])(?:\\\\)*\$/,Al=ui(Fl),Kp=ui(new RegExp(Fl.source+/(?:\\\n)*/.source));Ol=new Set(["eof","comment","newline",";",";;","&","|","|&","&&","||",")","}"]);k0={">":Re.Write,">>":Re.Append,"<":Re.Read,"<>":Re.ReadWrite,">|":Re.Clobber,"<<":Re.HereDocument,"<<-":Re.HereDocumentStrip,"<<<":Re.HereString,"<&":Re.DuplicateInput,">&":Re.DuplicateOutput},w0={";":Dt.Semicolon,"&":Dt.Background,newline:Dt.Newline}});var Ql={};Ce(Ql,{highlight:()=>mh});function Gl(e,t){let r=e.probe;if(r!==void 0){if(` 	\r
`.includes(t)){(r==="name"||r==="optional")&&(e.probe="space");return}if((r==="start"||r==="rest")&&/[A-Za-z_]/.test(t))e.probe="name";else{if(r==="name"&&/\w/.test(t))return;r==="name"&&t==="?"?e.probe="optional":r==="start"&&t==="."?e.probe="dot":r==="dot"&&t==="."?e.probe="dots":r==="dots"&&t==="."?e.probe="rest":e.probe=void 0}}}function nh(e,t){let r=e.documents[0];return r?t===`
`?(e.line.replace(/\r$/,"")===r.delimiter&&e.documents.shift(),e.line="",e.documents.length===0):(!(r.stripTabs&&!e.line&&t==="	")&&e.line.length<=r.delimiter.length+1&&(e.line+=t),!1):!1}function pi(e,t){return t?.literalParameters||(t??e).hereWord==="word"}function qt(e,t,r=!1){let n={kind:t,escape:!1,ansi:r,last:""};if(t==='"'){let i=e.frames.at(-1);i?.continuedAnsi&&(n.continuedAnsi=!0),pi(e,i)&&(n.literalParameters=!0)}return e.frames.push(n),n}function Mr(e,t){let r={kind:"}",escape:!1,ansi:!1,last:"",parameterPrefix:"${",doubleQuoted:t},n=e.frames.at(-1);n?.continuedAnsi&&(r.continuedAnsi=!0),pi(e,n)&&(r.literalParameters=!0,r.parameterPrefix=void 0,r.doubleQuoted=!1),e.frames.push(r)}function zr(e,t){let r={kind:")",escape:!1,ansi:!1,last:"",commandWord:!1};if(t==="$")r.arithmeticProbe=!0;else if(t!=="<"&&t!==">"){let n=e.frames.length-1;r.hereOwner=e.frames[n]?.hereOwner??n}e.frames.push(r)}function ih(e,t,r,n){let i=r+n;if(!`
'"\`\\{}(`.includes(n))return t.parameterPrefix=i,t.last=n,!1;let o=Or(i,0);if(o.error!==void 0)return e.header.length-i.length+o.end;if(t.parameterPrefix=void 0,t.last==="$"){let a=i.length-1,s=a;for(;s>o.end&&i[s-1]==="$";)s--;(a-s)%2===0&&(t.last="")}if(!t.continuedAnsi&&t.doubleQuoted&&Lt(o.operator)){let a=o.end+ +(o.operator==="//");t.continuedAnsi=i.indexOf("/",a)>=0}return t.doubleQuoted=Ar(o.operator,t.doubleQuoted===!0),!0}function oh(e,t,r,n){let{last:i}=t;r==='"'||r==="`"||r==="'"&&!n?qt(e,r,i==="$"||i===`$
`):r==="{"&&i==="$"?Mr(e,n):r==="("&&i==="$"||r==="("&&!n&&(i==="<"||i===">")?zr(e,i):r==="/"&&t.continuedAnsi===!1&&(t.continuedAnsi=!0)}function Kl(e,t){return t.hereOwner===void 0?t:e.frames[t.hereOwner]??t}function Yl({hereWord:e}){return e==="pending"||e==="<<"?"pending":void 0}function ah(e,t){let r=Kl(e,t);r.processHere!==void 0&&(e.documents=Ir(e.header.slice(r.processHere))),r.processHere=void 0,t.hereWord=Yl(t),t.commandWord=t.comment=!1,t.last=`
`}function sh(e,t,r){if(t.arithmeticProbe&&(t.arithmeticProbe=!1,r==="(")){t.arithmetic="expansion",t.commandWord=void 0;let n=e.frames.at(-2);return n?.continuedAnsi&&(t.continuedAnsi=!0),t.literalParameters=pi(e,n),!0}if(r===`
`&&!t.escape)return ah(e,t),!0;if(t.comment||r==="#"&&!t.commandWord)return t.comment=!0,!0;if(!t.escape&&(r==="<"||t.hereWord!==void 0)){if(Zl(t,r,t.commandWord))return!0;t.hereWord==="<<"&&(Kl(e,t).processHere??=e.header.length-2)}return t.commandWord=t.escape===!0||(r==="}"?t.commandWord:!" 	\r();&|<>".includes(r))||r==="("&&fi(t.last),!1}function lh(e,t,r){if(r==='"'||r==="'"||r==="`")qt(e,r,t.last==="$"||t.last===`$
`);else if(r==="{"&&t.last==="$")Mr(e,!1);else if(r==="("&&(t.commandWord!==void 0||fi(t.last)))zr(e,t.last);else if(r==="("){let n=qt(e,")");n.arithmetic="group",n.continuedAnsi=t.continuedAnsi,n.literalParameters=t.literalParameters}}function ch(e,t,r){if(t.escape==="controlBackslash")return t.escape=!1,r==="\\";if(t.escape==="control")return t.escape=r==="\\"&&e.frames.at(-2)?.continuedAnsi?"controlBackslash":!1,!0;if(r==="c"&&t.kind==="'"&&t.ansi){let n=e.frames.at(-2);if(n?.doubleQuoted===!1||n?.commandWord!==void 0||n?.arithmetic)return t.escape="control",!0}}function uh(e,t,r){if(!t.escape)return!1;let n=ch(e,t,r);return n!==void 0?n:(t.escape=!1,r===`
`&&t.continuedAnsi&&(t.doubleQuoted===!1||t.arithmetic)&&(t.last==="$"||t.last===`$
`)?(t.last=`$
`,!0):(t.last="",!t.doubleQuoted||Er(r)))}function dh(e){return e.last!=="$"||e.literalParameters||e.hereWord==="word"?!1:(e.last="",!0)}function fh(e,t){return t===e.kind&&(e.arithmetic!=="expansion"||e.last===")")}function ph(e,t,r){if(t.parameterPrefix!==void 0){let n=ih(e,t,t.parameterPrefix,r);if(typeof n=="number")return n;if(!n)return}if(!(t.commandWord!==void 0&&sh(e,t,r))&&!(uh(e,t,r)||r==="$"&&dh(t))){if(r==="\\"&&(t.kind!=="'"||t.ansi)){t.escape=!0;return}else if(fh(t,r)){e.frames.pop();return}else t.doubleQuoted!==void 0?oh(e,t,r,t.doubleQuoted):t.kind===")"?lh(e,t,r):t.kind==='"'&&(r==="`"?qt(e,r):t.last==="$"&&r==="("?zr(e,t.last):t.last==="$"&&r==="{"&&Mr(e,!0));t.last=r}}function Xl(e,t){if(e.documents.length){let n=e.frames.length!==0;return n&&(e.header+=t),nh(e,t)&&!n&&e.hereWord!=="pending"}e.header+=t;let r=e.frames.at(-1);if(r){let n=ph(e,r,t);if(n===void 0)return!1;let i=e.header.slice(n);e.header=e.header.slice(0,n),e.frames.length=0,e.word=!1,e.hereWord==="word"&&(e.hereWord="pending");for(let o=0;o<i.length;o++)if(Xl(e,i.charAt(o)))return!0;return!1}return e.escape?(e.escape=!1,e.last="",!1):e.comment&&t!==`
`?!1:t===`
`?(e.comment=!1,e.word=!1,e.last="",e.hereWord=Yl(e),Gl(e,t),e.probe!==void 0?!1:(e.documents=Ir(e.header,e.headerDelimiter),e.header="",e.headerDelimiter=e.hereWord==="pending",e.documents.length===0&&!e.headerDelimiter)):(hh(e,t),!1)}function hh(e,t){if(Gl(e,t),t==="#"&&!e.word){e.comment=!0;return}if(!((t==="<"||e.hereWord!==void 0)&&Zl(e,t,e.word))){if(t==="\\")e.escape=!0,e.word=!0;else if(t==='"'||t==="'"||t==="`")qt(e,t,e.last==="$"),e.word=!0;else if(t==="("&&fi(e.last))zr(e,e.last),e.word=!0;else if(t==="$"&&e.last==="$"&&e.hereWord!=="word"){e.last="";return}else t==="{"&&e.last==="$"?Mr(e,!1):t==="("?(e.probe="start",e.word=!1):e.word=!" 	\r();&|<>".includes(t)&&(e.word||t!=="}");e.last=t}}function gh(e){return e.hereWord==="process"||e.last==="$"}function Zl(e,t,r){let n=e.hereWord;if(t==="("&&gh(e))e.hereWord="word";else if("<>".includes(t)&&(n==="pending"||n==="word"))e.hereWord="process";else if(t==="<")n==="<"||n==="process"&&e.last==="<"?e.hereWord="<<":e.hereWord=n==="<<"?void 0:"<";else if(t===">"&&n==="<<")e.hereWord="process";else if((r?">();&|":">();&|}").includes(t))e.hereWord=void 0;else{if(n==="<<"&&t==="-")return e.hereWord="pending",e.last=t,!0;n==="pending"||n==="<<"?e.hereWord=" 	\r".includes(t)?"pending":"word":(n!=="word"||" 	\r".includes(t))&&(e.hereWord=void 0)}}function*bh(e,t,r){let n=e.text,i=[],o;for(let a of xh(e,t)){let s=a.kind;if(s==="heredoc"){let f=i.shift(),c=f===void 0?void 0:r?.(f.toLowerCase());c?yield*yh(e,a,c):yield a;continue}if(r&&s==="word"&&o!==void 0){let f=Ir(n.slice(o,a.end-e.start))[0];f&&i.push(f.delimiter)}s!=="comment"&&(o=s==="<<"||s==="<<-"?a.start-e.start:void 0),yield a}}function*xh(e,t){let{commandStart:r,redirectTarget:n,commandName:i}=t,{parentheses:o}=t,a=e.text;for(let s of zl(e,li(f=>Bl(f,t.scanner),e.text),Jp,void 0,Pl,0)){s.kind==="tokenizer-error"&&(s.error.position.line=e.line+a.slice(0,s.error.position.start-e.start).split(`
`).length-1);let f=s.kind;if(f==="("){let c=!(i&&/^(?:$|\)|(?:\.\.\.[ \t\r\n]*)?[A-Za-z_]\w*\??[ \t\r\n]*:)/.test(a.slice(s.end-e.start).trimStart()))&&o.at(-1)!==!1;o.push(c),s.foldStart=Number(c),r=c,n=i=!1}else if(f===")"){let c=o.pop();s.foldEnd=+(c===!0),r=c===!1,i=!1}else if(o.at(-1)===!1){yield s;continue}else if(eh.has(f)||f==="{")r=!0,n=i=!1;else if(th.has(f))n=!0;else if(f==="word"){let c=a.slice(s.start-e.start,s.end-e.start);i=!1,n?n=!1:r&&!(/^\d+$/.test(c)&&/[<>]/.test(a.charAt(s.end-e.start)))&&(c==="if"||c==="for"?s.foldStart=1:(c==="fi"||c==="done")&&(s.foldEnd=1),r=rh.has(c)||/^[A-Za-z_]\w*=/.test(c),i=!r)}else f==="}"&&(r=i=!1);yield s}Object.assign(t,{commandStart:r,redirectTarget:n,commandName:i})}function*yh(e,t,r){let n=t.value,i={id:{},version:e.source.version,length:n.length,read:(s,f)=>n.slice(s,f),text:()=>n},o,a=0;for(let s of r.resume({source:i})){let f=Ml(e,s,t.start,t.line);f.foldEnd=Math.min(f.foldEnd,a+f.foldStart),a+=f.foldStart-f.foldEnd,o?yield o:f.foldStart+=t.foldStart,o=f}t.terminator?(o&&(yield o),yield{...t,start:t.start+n.length,line:t.line+n.split(`
`).length-1,foldStart:o?0:t.foldStart,foldEnd:a+t.foldEnd}):o?(o.foldEnd+=a+t.foldEnd,yield o):yield t}var Zp,Qp,Jp,eh,th,rh,fi,mh,Jl=fe(()=>{"use strict";Vl();ti();Zp=new Set(Ll),Qp=new Set(["(",")","{","}",";",",","..."]),Jp=e=>{if(Qp.has(e.kind))return"punctuation";switch(e.kind){case"comment":return"comment";case"heredoc":return"string";case"newline":return"text";case"word":{let t=$e(e);return Zp.has(t)?"keyword":t.startsWith('"')||t.startsWith("'")?"string":/^\d+(\.\d+)?$/.test(t)?"number":"identifier"}default:return"operator"}},eh=new Set(["newline",";","&","|","|&","&&","||"]),th=new Set([">",">>","<","<>",">|","<<","<<-","<<<","<&",">&"]),rh=new Set(["if","then","elif","else","do"]),fi=e=>e==="$"||e==="<"||e===">";mh=e=>Il(()=>({scanner:{line:0,endLine:0},buffer:{start:0,line:0,fragment:void 0},frames:[],escape:!1,word:!1,comment:!1,last:"",probe:void 0,header:"",headerDelimiter:!1,line:"",documents:[],commandStart:!0,redirectTarget:!1,commandName:!1,parentheses:[]}),function*(t,r){let n={...r,scanner:{...r.scanner},frames:r.frames.map(o=>({...o})),documents:[...r.documents],parentheses:[...r.parentheses]},i=Rl(t,n.buffer,o=>Xl(n,o));for(;;){let o=i.next();if(o.done)return n.buffer=o.value,{state:n,committed:n.buffer.start};yield*bh(o.value,n,e?.resolveLanguage)}},(t,r)=>({...t,buffer:Nl(t.buffer,r)}))});function ec(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof ic)}function Pr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return Pr([...n],[...i],r)}if(!ec(e)||!ec(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!Pr(e[n],t[n],r)))return!1;return!0}function vh(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function rc(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=vh(e);return a&&Object.assign(o,{error:new ic(a.message,rc(a.position,t,r,n))}),o}function tc(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function kh(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function wh(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function nc(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function $h(e,t,r,n){let i=n??((l,u)=>Pr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(tc(x,p,g),u&&(h?.id!==w||h.version!==m&&!kh(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),wh(M.committed,u?.committed??0,g,A.final);let z=A.line+nc(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>rc(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),Pr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");tc(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*Sh(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=nc(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Eh(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Oh(e,t){let r=Object.assign(e,Ah);return r.highlight=t,r}function Nh(e,t){return e.mode==="comment"?t===`
`&&(e.mode="code"):e.mode==="open"&&t===e.quote?++e.count===3&&(e.mode="triple",e.count=0):(e.mode==="open"&&(e.mode=e.count===2?"code":"single"),e.mode==="code"?t==="#"?e.mode="comment":(t==='"'||t==="'")&&(e.mode="open",e.quote=t,e.count=1):e.escape?t!=="\r"&&(e.escape=!1):t==="\\"?(e.escape=!0,e.count=0):e.mode==="single"?(t===e.quote||t===`
`||t==="\r")&&(e.mode="code"):t===e.quote?++e.count===3&&(e.mode="code",e.count=0):e.count=0),t===`
`&&e.mode==="code"}function Nr(e,t,r){return e.lastIndex=r,e.exec(t)}function Ph(e,t,r,n){for(;t<e.length;){if(e.startsWith(n,t))return{index:t+n.length,line:r,closed:!0};let i=e.charAt(t);if(n.length===1&&(i===`
`||i==="\r"))break;i===`
`&&r++,t++,i==="\\"&&t<e.length&&(e.charAt(t)==="\r"&&e.charAt(t+1)===`
`&&t++,e.charAt(t)===`
`&&r++,t++)}return{index:t,line:r,closed:!1}}function Lh(e,t){let r=Nr(Mh,e,t);if(r)return["number",r[0].length];let n=Nr(Ch,e,t)?.[0];if(n)return[jh.has(n)?"literal":Th.has(n)?"keyword":"identifier",n.length];let i=Nr(Rh,e,t);if(i)return["operator",i[0].length];if(e.startsWith("...",t))return["punctuation",3];let o=e.charAt(t);return"()[]{}:;,.".includes(o)?["punctuation",1]:[o==="\\"&&/^\r?\n/.test(e.slice(t+1))?"text":"error",1]}function*Dh(e){let t=e.text,r=0,n=e.line;for(;r<t.length;){let i=t.charAt(r);if(/\s/.test(i)){i===`
`&&n++,r++;continue}let o=r,a=n,s,f=Nr(zh,t,r);if(f){let l=Ph(t,r+f[0].length,n,f[1]??'"');r=l.index,n=l.line,s=l.closed?"string":"error"}else if(i==="#"){for(;r<t.length&&!`\r
`.includes(t.charAt(r));)r++;s="comment"}else{let l=Lh(t,r);s=l[0],r+=l[1]}let c=Oh(Object.assign(e.position(e.start+o,e.start+r,a),{kind:s}),s);s==="punctuation"?(c.foldStart=Number("[{".includes(i)),c.foldEnd=Number("]}".includes(i))):s==="string"&&n>a&&(c.foldStart=c.foldEnd=1),yield c}}var Ah,ic,O0,Th,jh,Ch,Rr,Ih,Mh,zh,Rh,oc,ac=fe(()=>{"use strict";Ah={highlight:"text",foldStart:0,foldEnd:0};ic=class{constructor(e,t){this.message=e,this.position=t}message;position;stack},O0=String.raw`declare double @strtod(ptr, ptr)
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
}`,Th=new Set("and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ")),jh=new Set(["True","False","None"]),Ch=/[_\p{XID_Start}][_\p{XID_Continue}]*/uy,Rr=String.raw`\d(?:_?\d)*`,Ih=`(?:${Rr}(?:\\.(?:${Rr})?)?|\\.${Rr})(?:[eE][+-]?${Rr})?[jJ]?`,Mh=new RegExp(`0[xX](?:_?[\\da-fA-F])+|0[bB](?:_?[01])+|0[oO](?:_?[0-7])+|${Ih}`,"y"),zh=/(?:br|rb|fr|rf|tr|rt|[rubft])?("""|'''|"|')/iy,Rh=/(?:\*\*|\/\/|<<|>>|[+\-*/%@&|^])=|\*\*|\/\/|<<|>>|:=|==|!=|<=|>=|->|[+\-*/%@&|^~<>=]/y;oc=e=>$h(()=>({buffer:{start:0,line:0,fragment:void 0},mode:"code",quote:"",count:0,escape:!1}),function*(t,r){let n={...r},i=Sh(t,n.buffer,o=>Nh(n,o),!0);for(;;){let o=i.next();if(o.done)return n.buffer=o.value,{state:n,committed:n.buffer.start};yield*Dh(o.value)}},(t,r)=>({...t,buffer:Eh(t.buffer,r)}))});var sc={};Ce(sc,{highlight:()=>oc});var lc=fe(()=>{"use strict";ac()});function cc(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof pc)}function Dr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return Dr([...n],[...i],r)}if(!cc(e)||!cc(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!Dr(e[n],t[n],r)))return!1;return!0}function qh(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function dc(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=qh(e);return a&&Object.assign(o,{error:new pc(a.message,dc(a.position,t,r,n))}),o}function uc(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function Fh(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function Hh(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function fc(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function _h(e,t,r,n){let i=n??((l,u)=>Dr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(uc(x,p,g),u&&(h?.id!==w||h.version!==m&&!Fh(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),Hh(M.committed,u?.committed??0,g,A.final);let z=A.line+fc(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>dc(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),Dr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");uc(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*Bh(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=fc(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function Wh(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function Vh(e,t){let r=Object.assign(e,Uh);return r.highlight=t,r}function eg(e,t){return e.mode==="slash"&&(e.mode=t==="/"?"comment":t==="*"?"block":"code",e.mode!=="code")?(e.previous="",!1):(e.mode==="comment"?t===`
`&&(e.mode="code"):e.mode==="block"?e.previous==="*"&&t==="/"?(e.mode="code",e.previous=""):e.previous=t:e.mode==="string"?e.quote==="`"?t==="`"&&(e.mode="code"):t===`
`||t==="\r"?(e.mode="code",e.escape=!1):e.escape?e.escape=!1:t==="\\"?e.escape=!0:t===e.quote&&(e.mode="code"):t==="/"?e.mode="slash":"\"'`".includes(t)&&(e.mode="string",e.quote=t),t===`
`&&e.mode==="code")}function hi(e,t,r){return e.lastIndex=r,e.exec(t)?.[0]}function tg(e,t,r){for(;t<e.length;){let n=e.charAt(t);if(r!=="`"&&(n===`
`||n==="\r"))break;if(t++,n===r)return{index:t,closed:!0};r!=="`"&&n==="\\"&&t<e.length&&!`\r
`.includes(e.charAt(t))&&t++}return{index:t,closed:!1}}function rg(e,t){let r=hi(Qh,e,t);if(r)return["number",r.length];let n=hi(Xh,e,t);if(n)return[Kh.has(n)?"literal":Gh.has(n)?"keyword":Yh.has(n)?"type":"identifier",n.length];let i=hi(Jh,e,t);if(i)return["operator",i.length];if(e.startsWith("...",t))return["punctuation",3];let o=e.charAt(t);return"()[]{}:;,.".includes(o)?["punctuation",1]:["error",String.fromCodePoint(e.codePointAt(t)??0).length]}function*ng(e){let t=e.text,r=0,n=e.line;for(;r<t.length;){let i=t.charAt(r);if(` 	\r
`.includes(i)||e.start+r===0&&i==="\uFEFF"){i===`
`&&n++,r++;continue}let o=r,a=n,s;if(t.startsWith("//",r)){for(;r<t.length&&t.charAt(r)!==`
`;)r++;s="comment"}else if(t.startsWith("/*",r)){let c=t.indexOf("*/",r+2);r=c<0?t.length:c+2,s=c<0?"error":"comment"}else if("\"'`".includes(i)){let c=tg(t,r+1,i);r=c.index,s=c.closed?"string":"error"}else{let c=rg(t,r);s=c[0],r+=c[1]}for(let c=o;c<r;c++)t.charAt(c)===`
`&&n++;let f=Vh(Object.assign(e.position(e.start+o,e.start+r,a),{kind:s}),s);s==="punctuation"?(f.foldStart=Number("[{".includes(i)),f.foldEnd=Number("]}".includes(i))):(s==="string"||s==="comment")&&n>a&&(f.foldStart=f.foldEnd=1),yield f}}var Uh,pc,I0,Gh,Kh,Yh,Xh,Ft,Lr,Zh,Qh,Jh,hc,gc=fe(()=>{"use strict";Uh={highlight:"text",foldStart:0,foldEnd:0};pc=class{constructor(e,t){this.message=e,this.position=t}message;position;stack},I0=String.raw`declare double @strtod(ptr, ptr)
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
}`,Gh=new Set("break default func interface select case defer go map struct chan else goto package switch const fallthrough if range type continue for import return var".split(" ")),Kh=new Set(["true","false","nil","iota"]),Yh=new Set("any bool byte comparable complex64 complex128 error float32 float64 int int8 int16 int32 int64 rune string uint uint8 uint16 uint32 uint64 uintptr".split(" ")),Xh=/[_\p{L}][_\p{L}\p{Nd}]*/uy,Ft=String.raw`\d(?:_?\d)*`,Lr=String.raw`[\da-fA-F](?:_?[\da-fA-F])*`,Zh=`[eE][+-]?${Ft}`,Qh=new RegExp(`(?:0[xX]_?(?:${Lr}(?:\\.(?:${Lr})?)?|\\.${Lr})[pP][+-]?${Ft}|0[xX]_?${Lr}|0[bB]_?[01](?:_?[01])*|0[oO]_?[0-7](?:_?[0-7])*|(?:${Ft}(?:\\.(?:${Ft})?)?|\\.${Ft})(?:${Zh})?)i?`,"y"),Jh=/<<=|>>=|&\^=|<<|>>|&\^|&&|\|\||<-|\+\+|--|:=|[+\-*/%&|^!=<>]=|[+\-*/%&|^!<>=~]/y;hc=e=>_h(()=>({buffer:{start:0,line:0,fragment:void 0},mode:"code",quote:"",previous:"",escape:!1}),function*(t,r){let n={...r},i=Bh(t,n.buffer,o=>eg(n,o),!0);for(;;){let o=i.next();if(o.done)return n.buffer=o.value,{state:n,committed:n.buffer.start};yield*ng(o.value)}},(t,r)=>({...t,buffer:Wh(t.buffer,r)}))});var mc={};Ce(mc,{highlight:()=>hc});var bc=fe(()=>{"use strict";gc()});function xc(e){let t=Object.getPrototypeOf(e);return!Object.getOwnPropertySymbols(e).length&&(t===Object.prototype||t===null||Array.isArray(e)||e instanceof wc)}function Hr(e,t,r=new WeakMap){if(Object.is(e,t))return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(r.has(e))return r.get(e)===t;if(r.set(e,t),Array.isArray(e)&&Array.isArray(t)&&e.length!==t.length)return!1;if(e instanceof Map&&t instanceof Map){let n=e,i=t;return Hr([...n],[...i],r)}if(!xc(e)||!xc(t)||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(Object.hasOwn(e,n)&&(!Object.hasOwn(t,n)||!Hr(e[n],t[n],r)))return!1;return!0}function ig(e){let t=e.error;return t?.position&&typeof t.message=="string"?t:void 0}function vc(e,t,r,n){let i=Object.getPrototypeOf(e),o=Object.create(i,Object.getOwnPropertyDescriptors(e));o.start+=t,o.end+=t,o.line+=r,Object.defineProperty(o,"source",{enumerable:!0,configurable:!0,get:n});let a=ig(e);return a&&Object.assign(o,{error:new wc(a.message,vc(a.position,t,r,n))}),o}function yc(e,t,r){if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(r)||r<t||r>e)throw new RangeError("Invalid highlight window")}function og(e,t,r,n){return e?e.previousVersion===t&&Number.isSafeInteger(e.start)&&e.start>=r&&e.start<=n:!1}function ag(e,t,r,n){if(!Number.isSafeInteger(e)||e<t||e>r||n&&e!==r)throw new Error("Invalid committed highlight boundary")}function kc(e){let t=0;for(let r=e.indexOf(`
`);r>=0;r=e.indexOf(`
`,r+1))t++;return t}function sg(e,t,r,n){let i=n??((l,u)=>Hr(l,u)),o=new WeakMap;function*a(l,u){let{source:d,edit:b}=l,{id:w,version:m,length:x}=d;function v(){if(d.id!==w||d.version!==m||d.length!==x)throw new Error("Highlight source changed")}let h=u?o.get(u):void 0,p=u?.offset??0,g=l.end??x;if(yc(x,p,g),u&&(h?.id!==w||h.version!==m&&!og(b,h.version,p,x)||u.done))throw new Error("Invalid highlight checkpoint");let y=d.read(p,g);if(v(),y.length!==g-p)throw new RangeError("Incomplete highlight read");let $={enumerable:!0,configurable:!0,get:()=>d.text()},O=Object.prototype,E=p===0&&g===x,A={source:d,text:y,start:p,line:u?.line??0,final:g===x,position(S,R,N,k){if(E&&!k)return{start:S,end:R,line:N,source:y};let T=k??Object.create(O);return T.start=S,T.end=R,T.line=N,Object.defineProperty(T,"source",E?{value:y,enumerable:!0,configurable:!0,writable:!0}:$),T}},M=yield*t(A,h?h.state:e());v(),ag(M.committed,u?.committed??0,g,A.final);let z=A.line+kc(y),I=Object.freeze({offset:g,line:z,committed:M.committed,done:A.final});return A.final||o.set(I,{state:M.state,id:w,version:m,source:d}),I}function s(l,u,d,b){if(!r)throw new Error("Checkpoint relocation is unavailable");return r(l,{offset:u,line:d,position:w=>vc(w,u,d,b)})}function f(l,u){let d=o.get(l),b=o.get(u);return!!(r&&d&&d.id===b?.id&&!l.done&&!u.done&&l.offset-l.committed===u.offset-u.committed&&d.source.read(l.committed,l.offset)===b.source.read(u.committed,u.offset)&&i(s(d.state,-l.offset,-l.line,()=>""),s(b.state,-u.offset,-u.line,()=>""),Hr))}function c(l,u,d,b){let w=o.get(l),m=l.offset+d;if(w?.id!==u.id||l.done||!Number.isSafeInteger(d)||!Number.isSafeInteger(b)||l.line+b<0||l.committed+d<0)throw new Error("Invalid highlight rebase");yc(u.length,0,m);let x=s(w.state,d,b,()=>u.text()),v=Object.freeze({offset:m,line:l.line+b,committed:l.committed+d,done:!1});return o.set(v,{state:x,id:u.id,version:u.version,source:u}),v}return{resume:a,equivalent:f,rebase:c}}function*lg(e,t,r,n=!1){let{start:i,line:o,fragment:a}=t,s=0,f=e.line;function c(l){let u=[e.text.slice(s,l)];for(let d=a;d;d=d.previous)u.push(d.text);return{...e,text:u.toReversed().join(""),start:i,line:o,final:e.final&&l===e.text.length}}if(e.final&&!n)return f+=kc(e.text),(e.text||a)&&(yield c(e.text.length)),{start:e.start+e.text.length,line:f,fragment:void 0};for(let l=0;l<e.text.length;l++){let u=e.text.charAt(l);if(u===`
`&&f++,r(u)){let d=c(l+1);s=l+1,i=e.start+s,o=f,a=void 0,yield d}}if(e.final&&(s<e.text.length||a)){let l=c(e.text.length);i=e.start+e.text.length,o=f,a=void 0,yield l}else if(s<e.text.length)return{start:i,line:o,fragment:{text:e.text.slice(s),previous:a}};return{start:i,line:o,fragment:a}}function cg(e,t){return{...e,start:e.start+t.offset,line:e.line+t.line}}function dg(e,t){let r=Object.assign(e,ug);return r.highlight=t,r}function We(e,t,r){return e.lastIndex=r,e.exec(t)}function $g(e,t,r){if(r.kind==="comment"){qr.lastIndex=t;for(let n=qr.exec(e);n;n=qr.exec(e))if(r.depth+=n[0]==="/*"?1:-1,!r.depth)return qr.lastIndex}else if(r.delimiter!==void 0){let n=e.indexOf(r.delimiter,t);if(n>=0)return n+r.delimiter.length}else{Ht.lastIndex=t;for(let n=Ht.exec(e);n;n=Ht.exec(e)){if(n[0]==='"')return Ht.lastIndex;Ht.lastIndex++}}return-1}function Sg(e,t,r){if(r==="'"||r==="b"){let a=We(bg,e,t)?.[0];if(a)return["string",a.length];let s=We(hg,e,t)?.[0];if(s)return["label",s.length]}if(r>="0"&&r<="9"){let a=We(mg,e,t)?.[0];if(a)return["number",a.length]}let n=We(pg,e,t)?.[0];if(n)return[n==="true"||n==="false"?"literal":fg.has(n)?"keyword":"identifier",n.length];let i=We(vg,e,t)?.[0];if(i)return["operator",i.length];let o=We(kg,e,t)?.[0];return o?["punctuation",o.length]:["error",(e.codePointAt(t)??0)>65535?2:1]}function gi(e,t,r,n,i){return dg(Object.assign(e.position(t,r,n),{kind:i}),i)}function*Eg(e,t){let{text:r,start:n,line:i}=e,o=0;for(;o<r.length;){let a=t.open;if(a){let m=$g(r,o,a);if(m<0)return;let x=gi(e,a.start,n+m,a.line,a.kind);a.line<i&&(x.foldStart=x.foldEnd=1),t.open=void 0,o=m,yield x;continue}let s=We(wg,r,o)?.[0];if(s){o+=s.length;continue}let f=r.charAt(o),c=n+o;if(r.startsWith("/*",o)){t.open={kind:"comment",start:c,line:i,depth:1},o+=2;continue}let l='"bcr'.includes(f)&&We(xg,r,o);if(l){let m=l[1];t.open={kind:"string",start:c,line:i,delimiter:m===void 0?void 0:'"'+m},o+=l[0].length;continue}let u=f==="/"&&We(yg,r,o)?.[0],[d,b]=u?["comment",u.length]:Sg(r,o,f),w=gi(e,c,c+b,i,d);d==="punctuation"&&(w.foldStart=Number("[{".includes(f)),w.foldEnd=Number("]}".includes(f))),o+=b,yield w}}var ug,wc,N0,fg,mi,pg,hg,Fr,gg,mg,bg,xg,Ht,qr,yg,vg,kg,wg,$c,Sc=fe(()=>{"use strict";ug={highlight:"text",foldStart:0,foldEnd:0};wc=class{constructor(e,t){this.message=e,this.position=t}message;position;stack},N0=String.raw`declare double @strtod(ptr, ptr)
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
}`,fg=new Set("as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait type unsafe use where while abstract become box do final gen macro override priv try typeof unsized virtual yield".split(" ")),mi="[_\\p{XID_Start}][_\\p{XID_Continue}]*",pg=new RegExp("(?:r#)?"+mi,"uy"),hg=new RegExp("'(?:r#)?"+mi,"uy"),Fr="\\d[\\d_]*",gg="[eE][+-]?_*"+Fr,mg=new RegExp(Fr+"\\.(?![._\\p{XID_Start}\\d])|(?:0x[\\da-fA-F_]+|0o[0-7_]+|0b[01_]+|"+Fr+"(?:\\."+Fr+")?(?:"+gg+")?)(?:"+mi+")?","uy"),bg=/b?'(?:[^'\\\r\n\t]|\\(?:[nrt0\\"']|x[\da-fA-F]{2}|u\{(?:[\da-fA-F]_*){1,6}\}))'/uy,xg=/(?:(?:[bc]?r)(#{0,255})|[bc]?)"/y,Ht=/[\\"]/g,qr=/\/\*|\*\//g,yg=/\/\/[^\r\n]*/y,vg=/<<=|>>=|<<|>>|&&|\|\||->|=>|[+\-*/%&|^!=<>]=|[+\-*/%&|^!=<>]/y,kg=/\.\.=|\.\.\.|\.\.|::|[()[\]{}:;,.#@$?]/y,wg=/\s+/y;$c=e=>sg(()=>({buffer:{start:0,line:0,fragment:void 0},open:void 0}),function*(t,r){let n={...r,open:r.open&&{...r.open}},i=lg(t,n.buffer,o=>o===`
`,!0);for(;;){let o=i.next();if(o.done){n.buffer=o.value;break}yield*Eg(o.value,n)}return t.final&&n.open&&(yield gi(t,n.open.start,n.buffer.start,n.open.line,"error"),n.open=void 0),{state:n,committed:n.open?.start??n.buffer.start}},(t,r)=>({buffer:cg(t.buffer,r),open:t.open&&{...t.open,start:t.open.start+r.offset,line:t.open.line+r.line}}))});var Ec={};Ce(Ec,{highlight:()=>$c});var Ac=fe(()=>{"use strict";Sc()});var Oe=Symbol("undefined");function vt(e){if(e===Oe)throw new Error("Value not initialized");return e}function Ti(e,t){let r=!1,n={error:i,unsubscribe:o,get closed(){return r},signal:new De,next(a){if(!r)try{e.next?.(a)}catch(s){i(s)}},complete(){if(!r)try{e.complete?.()}finally{o()}}};e.signal?.subscribe(o);function i(a){if(r)throw a;if(!e.error)throw o(),a;try{e.error(a)}finally{o()}}function o(){r||(r=!0,n.signal.next())}try{t?.(n)}catch(a){i(a)}return n}var ue=class{__subscribe;constructor(e){this.__subscribe=e}then(e,t){return Ii(this).then(e,t)}pipe(...e){return e.reduce((t,r)=>r(t),this)}subscribe(e){return Ti(!e||typeof e=="function"?{next:e}:e,this.__subscribe)}},Se=class extends ue{closed=!1;signal=new De;observers=new Set;constructor(){super(e=>{this.onSubscribe(e)})}next(e){if(!this.closed)for(let t of Array.from(this.observers))t.closed||t.next(e)}error(e){if(!this.closed){this.closed=!0;let t=!1,r;for(let n of Array.from(this.observers))try{n.error(e)}catch(i){t=!0,r=i}if(t)throw r}}complete(){this.closed||(this.closed=!0,Array.from(this.observers).forEach(e=>e.complete()),this.observers.clear())}onSubscribe(e){this.closed?e.complete():(this.observers.add(e),e.signal.subscribe(()=>this.observers.delete(e)))}},De=class extends ue{closed=!1;observers=new Set;constructor(){super(e=>{this.closed?(e.next(),e.complete()):this.observers.add(e)})}next(){if(!this.closed){this.closed=!0;for(let e of Array.from(this.observers))e.closed||(e.next(),e.complete());this.observers.clear()}}},Gr=class extends Se{queue=[];emitting=!1;next(e){if(!this.closed)if(this.emitting)this.queue.push(e);else{for(this.emitting=!0,super.next(e);this.queue.length;)for(let t of this.queue.splice(0))super.next(t);this.emitting=!1}}},Wt=class extends Se{currentValue;constructor(e){super(),this.currentValue=e}get value(){return this.currentValue}next(e){this.currentValue=e,super.next(e)}onSubscribe(e){let t=super.onSubscribe(e);return this.closed||e.next(this.currentValue),t}},Ut=class extends Se{bufferSize;buffer=[];lastError=Oe;constructor(e=1/0){super(),this.bufferSize=e}error(e){this.lastError=e,super.error(e)}next(e){return this.buffer.length===this.bufferSize&&this.buffer.shift(),this.buffer.push(e),super.next(e)}onSubscribe(e){this.observers.add(e),this.buffer.forEach(t=>e.next(t)),this.lastError!==Oe?e.error(vt(this.lastError)):this.closed&&e.complete(),e.signal.subscribe(()=>this.observers.delete(e))}},ji=class extends Se{$value=Oe;get hasValue(){return this.$value!==Oe}get value(){if(this.$value===Oe)throw new Error("Reference not initialized");return vt(this.$value)}next(e){return this.$value=e,super.next(e)}onSubscribe(e){!this.closed&&this.$value!==Oe&&e.next(vt(this.$value)),super.onSubscribe(e)}},Ci=class extends Error{message="No elements in sequence"};function Vt(...e){return new ue(t=>{let r=0,n;function i(){let o=e[r++];o&&!t.closed?(n?.next(),o.subscribe({next:t.next,error:t.error,complete:i,signal:n=new De})):t.complete()}t.signal.subscribe(()=>n?.next()),i()})}function Ze(e){return new ue(t=>{e().subscribe(t)})}function Kr(e){return new ue(t=>{e.then(r=>{t.closed||t.next(r),t.complete()}).catch(r=>t.error(r))})}function Yr(e){return Ze(()=>Kr(e()))}function Xr(e){return new ue(t=>{for(let r of e)t.closed||t.next(r);t.complete()})}function kt(e){return e instanceof ue?e:e instanceof Promise?Kr(e):Xr(e)}function Ve(...e){return Xr(e)}function Lc(e){return new Promise((t,r)=>{let n=Oe;e.subscribe({next:i=>n=i,error:r,complete:()=>t(n)})})}function Ii(e){return Lc(e).then(t=>t===Oe?void 0:vt(t))}function Ge(e,t){return Ae(r=>({next:e(r),unsubscribe:t}))}function Ae(e){return t=>new ue(r=>{let n=e(r,t);n.unsubscribe&&r.signal.subscribe(()=>n.unsubscribe?.()),n.error||(n.error=r.error),n.complete||(n.complete=r.complete),n.signal=r.signal,t.subscribe(n)})}function Gt(e){return Ge(t=>r=>t.next(e(r)))}function Mi(e){let t=Oe;return Ge(r=>n=>{let i=e(n);i!==t&&(t=i,r.next(i))})}function zi(e,t){return Ae(r=>{let n=t,i=0;return{next(o){n=e(n,o,i++)},complete(){r.next(n),r.complete()}}})}function Ri(e){return Ae(t=>{let r=!0,n;return{next(i){r&&(r=!1,t.next(i),n=setTimeout(()=>r=!0,e))},unsubscribe:()=>clearTimeout(n)}})}function Ni(e){return new ue(t=>{let r=setTimeout(()=>{t.next(),t.complete()},e);t.signal.subscribe(()=>clearTimeout(r))})}function Pi(e,t=Ni){return Zr(r=>t(e).map(()=>r))}function Li(e){return Ae(t=>{let r,n=!1,i=Oe,o=()=>{r=void 0,!(!n||t.closed)&&(n=!1,t.next(vt(i)),i=Oe)};return{next(a){i=a,n=!0,r===void 0&&(r=setTimeout(o,e))},complete(){r!==void 0&&(clearTimeout(r),o()),t.complete()},unsubscribe(){r!==void 0&&clearTimeout(r)}}})}function Di(e){if(e<0)throw new Error("Invalid period");return Ae(t=>{let r=[],n=setInterval(()=>{if(t.closed)return;let i=r;r=[],t.next(i)},e);return{next(i){r.push(i)},complete(){clearInterval(n),t.next(r),t.complete()},unsubscribe(){clearInterval(n)}}})}function Zr(e){return t=>Ne(r=>{let n=!1,i=!1,o,a=()=>{o?.next(),n=!1,i&&r.complete()},s=new De;r.signal.subscribe(()=>{a(),s.next()}),t.subscribe({next(f){a(),o=new De,n=!0,kt(e(f)).subscribe({next:r.next,error:r.error,complete:a,signal:o})},error:r.error,complete(){i=!0,n||r.complete()},signal:s})})}function qi(e){return t=>Ne(r=>{let n=r.signal,i=0,o=0,a=!1;function s(){o++,a&&o===i&&r.complete()}t.subscribe({next:f=>{i++,kt(e(f)).subscribe({next:r.next,error:r.error,complete:s,signal:n})},error:r.error,complete(){a=!0,o===i&&r.complete()},signal:n})})}function Fi(e){return Ae(t=>{let r=new De,n,i,o=[],a=!1,s=!1,f=()=>{n?.next(),n=void 0,i=void 0,s=!1,o.length&&!t.closed?o.splice(0,1).forEach(c):a&&t.complete()},c=l=>{s=!0,n=new De,i=kt(e(l)).subscribe({next:t.next,error:t.error,complete:f,signal:n})};return t.signal.subscribe(()=>{n?.next(),r.next()}),{next(l){s?o.push(l):c(l)},error:t.error,complete(){a=!0,!s&&o.length===0&&t.complete()},signal:r,unsubscribe:()=>i?.unsubscribe()}})}function Hi(e){return Ae(t=>{let r=!0;return{next(n){r&&(r=!1,kt(e(n)).subscribe({next:t.next,error:t.error,complete:()=>r=!0,signal:t.signal}))}}})}function Kt(e){return Ge(t=>r=>{e(r)&&t.next(r)})}function _i(e){return Ge(t=>r=>{e-- >0&&!t.closed&&t.next(r),(e<=0||t.closed)&&t.complete()})}function Bi(e){return Ge(t=>r=>{!t.closed&&e(r)?t.next(r):t.complete()})}function Wi(){let e=!1;return Ae(t=>({next(r){e||(e=!0,t.next(r),t.complete())},complete(){t.closed||t.error(new Ci)}}))}function Yt(e){return Ge(t=>r=>{e(r),t.next(r)})}function Ui(e){return Ae((t,r)=>{let n,i={next:t.next,error(o){try{if(t.closed)return;let a=e(o,r);n?.next(),n=new De,a.subscribe({...i,signal:n})}catch(a){t.error(a)}},unsubscribe:()=>n?.next()};return i})}function Vi(){return Ge(e=>{let t=Oe;return r=>{r!==t&&(t=r,e.next(r))}})}function Gi(){return e=>{let t=new Ut(1),r=!1;return Ne(n=>{t.subscribe(n),r||(r=!0,e.subscribe(t))})}}function Ki(){return e=>{let t,r=0;function n(){--r===0&&t.signal.next()}return Ne(i=>{i.signal.subscribe(n),r++===0?(t=Xt(),t.subscribe(i),e.subscribe(t)):t.subscribe(i)})}}function Yi(){return e=>{let t=new Se,r,n,i=!1,o=!1;return Ne(a=>{o?(a.next(n),a.complete()):t.subscribe(a),r??=e.subscribe({next:s=>{i=!0,n=s},error:a.error,complete(){o=!0,i&&t.next(n),t.complete()},signal:a.signal})})}}function ye(...e){return e.length===1?e[0]:new ue(t=>{let r=e.length;for(let n of e)t.closed||n.subscribe({next:t.next,error:t.error,complete(){r--===1&&t.complete()},signal:t.signal})})}function Xi(e){return Ae(t=>({next:t.next,unsubscribe:e}))}function Zi(){return Ae(()=>({next(){}}))}var qe=new ue(e=>{e.complete()});function Qr(e){return new Wt(e)}function Ne(e){return new ue(e)}function Xt(){return new ji}var Vr={auditTime:Li,bufferTime:Di,catchError:Ui,concatMap:Fi,debounceTime:Pi,distinctUntilChanged:Vi,exhaustMap:Hi,filter:Kt,finalize:Xi,first:Wi,ignoreElements:Zi,map:Gt,mergeMap:qi,publishLast:Yi,reduce:zi,select:Mi,share:Ki,shareLatest:Gi,switchMap:Zr,take:_i,takeWhile:Bi,tap:Yt,throttleTime:Ri};for(let e in Vr)ue.prototype[e]=function(...t){return this.pipe(Vr[e](...t))};function me(e,t,r){return new ue(n=>{let i=n.next.bind(n);e.addEventListener(t,i,r),n.signal.subscribe(()=>e.removeEventListener(t,i,r))})}function wt(e,t={attributes:!0,childList:!0}){return new ue(r=>{let n=new MutationObserver(i=>i.forEach(o=>{for(let a of o.addedNodes)r.next({type:"added",target:e,value:a});for(let a of o.removedNodes)r.next({type:"removed",target:e,value:a});o.type==="characterData"?r.next({type:"characterData",target:e}):o.attributeName&&r.next({type:"attribute",target:e,value:o.attributeName})}));n.observe(e,t),r.signal.subscribe(()=>n.disconnect())})}function Qi(e,t){return new ue(r=>{let n=new IntersectionObserver(i=>{for(let o of i)r.next(o)},t);n.observe(e),r.signal.subscribe(()=>n.disconnect())})}function Jr(e){return Qi(e).map(t=>t.isIntersecting)}function Ji(e){let t;return function(...r){t&&cancelAnimationFrame(t),t=requestAnimationFrame(()=>{e.apply(this,r),t=0})}}function en(e){return Ae(t=>{let r=Ji(i=>{t.closed||(e&&e(i),t.next(i),n&&t.complete())}),n=!1;return{next:r,complete:()=>n=!0}})}function Qe(...e){return new ue(t=>{let r=new ResizeObserver(n=>n.forEach(i=>t.next(i)));for(let n of e)r.observe(n);t.signal.subscribe(()=>r.disconnect())})}function Zt(e,t,r){return n=>Vt(Ve(e?n.matches(e):!1),me(n,t).switchMap(()=>ye(Ve(!0),me(n,r).map(()=>e?n.matches(e):!1))))}var qc=Zt("","animationstart","animationend"),Fc=Zt("","mouseenter","mouseleave"),tn=Zt(":focus,:focus-within","focusin","focusout");var _c=Yt(e=>console.trace(e));ue.prototype.log=function(){return this.pipe(_c)};ue.prototype.raf=function(e){return this.pipe(en(e))};var Ie=Symbol("bindings"),Bc={},Fe=Symbol("augments"),eo=Symbol("specialize"),Je=Symbol("parser"),to=class{bindings;messageHandlers;internals;attributes$=new Gr;wasConnected=!1;wasInitialized=!1;subscriptions;prebind;addMessageHandler(e){(this.messageHandlers??=new Set).add(e)}removeMessageHandler(e){this.messageHandlers?.delete(e)}message(e,t){let r=!1;if(this.messageHandlers)for(let n of this.messageHandlers)n.type===e&&(n.next(t),r||=n.stopPropagation);return r}add(e){if(this.wasConnected)throw new Error("Cannot bind connected component.");this.wasInitialized?(this.bindings??=[]).push(e):(this.prebind??=[]).push(e)}connect(){if(this.wasConnected=!0,!this.subscriptions&&(this.prebind||this.bindings)){let e=this.subscriptions=[];if(this.bindings)for(let t of this.bindings)e.push(t.subscribe());if(this.prebind)for(let t of this.prebind)e.push(t.subscribe())}}disconnect(){this.subscriptions?.forEach(e=>e.unsubscribe()),this.subscriptions=void 0}},$t=Symbol("css"),ot=class extends HTMLElement{static observedAttributes;static[Fe];static[Je];[Ie]=new to;[$t];connectedCallback(){this[Ie].wasInitialized=!0,this[Ie].wasConnected||this.constructor[Fe]?.forEach(e=>e(this)),this[Ie].connect()}disconnectedCallback(){this[Ie].disconnect()}attributeChangedCallback(e,t,r){let n=this.constructor[Je]?.[e]??Wc;t!==r&&(this[e]=n(r,this[e]))}};function Wc(e,t){let r=t===!1||t===!0;return e===""?r?!0:"":e===null?r?!1:void 0:e}function ro(e,t){Object.prototype.hasOwnProperty.call(e,Fe)||(e[Fe]=e[Fe]?.slice(0)??[]),e[Fe]?.push(t)}var Uc={mode:"open"};function Jt(e){return e.shadowRoot??e.attachShadow(Uc)}function no(e,t){t instanceof Node?Jt(e).appendChild(t):e[Ie].add(t)}function Vc(e,t){t.length&&ro(e,r=>{for(let n of t){let i=n.call(e,r);i&&i!==r&&no(r,i)}})}function Gc(e,t){Bc[e]=t,customElements.define(e,t)}function St(e,{init:t,augment:r,tagName:n}){if(e[Fe]&&(e[Fe]=e[Fe].map(i=>i[eo]?.(e.prototype)??i)),t)for(let i of t)i(e);r&&Vc(e,r),n&&Gc(n,e)}function io(e,t){return e[Ie].attributes$.pipe(Kt(r=>r.attribute===t),Gt(()=>e[t]))}function Ke(e,t){return ye(io(e,t),Ze(()=>Ve(e[t])))}function Kc(e){let t=e.observedAttributes;return t&&!Object.prototype.hasOwnProperty.call(e,"observedAttributes")&&(t=e.observedAttributes?.slice(0)),e.observedAttributes=t||[]}function Yc(e,t,r){Object.prototype.hasOwnProperty.call(e,Je)||(e[Je]={...e[Je]}),e[Je]&&(e[Je][t]=r)}function Et(e,t){return r=>{t?.observe!==!1&&Kc(r).push(e),t?.parse&&Yc(r,e,t.parse);let n=(i,o=Object.getOwnPropertyDescriptor(i,e))=>{let a=`$$${e}`;o&&Object.defineProperty(i,a,o);let s=t?.persist,f={enumerable:!0,configurable:!1,get(){return this[a]},set(l){this[a]!==l?(this[a]=l,s?.(this,e,l),this[Ie].attributes$.next({target:this,attribute:e,value:l})):o?.set&&(s?.(this,e,l),this[a]=l)}},c=l=>{if(o||(l[a]=l[e]),Object.defineProperty(l,e,f),s?.(l,e,l[e]),t?.render){let u=t.render(l);u&&no(l,u)}};return c[eo]=l=>{let u=l;for(;u!==i;){let d=Object.getOwnPropertyDescriptor(u,e);if(d)return n(l,d);u=Object.getPrototypeOf(u)}return c},c};ro(r,n(r.prototype))}}function He(e){return Et(e,{observe:!1})}function oo(e,t){let r=document.createTextNode("");return e[Ie].add(t.tap(n=>r.textContent=String(n))),r}var rn=document.createDocumentFragment();function Qt(e,t,r=e){if(t!=null)if(Array.isArray(t)){for(let n of t)Qt(e,n,rn);r!==rn&&r.appendChild(rn)}else e instanceof ot&&t instanceof ue?r.appendChild(oo(e,t)):t instanceof Node?r.appendChild(t):e instanceof ot&&typeof t=="function"?Qt(e,t(e),r):r.appendChild(document.createTextNode(String(t)))}function nn(e,t,r){e[t]=r}function Xc(e){return typeof e=="function"}function Zc(e,t){for(let r in t){let n=t[r];if(e instanceof ot)if(n instanceof ue)e[Ie].add(r==="$"?n:n.tap(i=>nn(e,r,i)));else if(r==="$"&&Xc(n)){let i=n(e);i instanceof ue&&e[Ie].add(i)}else nn(e,r,n);else nn(e,r,n)}}function ke(e,t,...r){let n=typeof e=="string"?document.createElement(e):new e;return t&&Zc(n,t),r.length&&Qt(n,r),n}var Jc=_e(":host{display:contents}"),eu=_e(":host{position:absolute;display:block;width:0;height:0;overflow:hidden}");var at=Xt(),tu=Qr(""),ru=_e(`:host([disabled]) {
	cursor: default;
	pointer-events: var(--cxl-override-pointer-events, none);
}`),nu=`
	box-sizing: border-box;
	position: relative;
	display: flex;
	padding: 4px 16px;
	min-height: 56px;
	align-items: center;
	column-gap: 16px;
	${go("body-medium")}
`,iu=(()=>{for(let e of Array.from(document.fonts.keys()))if(e.family==="Roboto")return!0;return!1})(),uo={primary:"#186584","on-primary":"#FFFFFF","primary-container":"#C1E8FF","on-primary-container":"#004D67",secondary:"#4E616C","on-secondary":"#FFFFFF","secondary-container":"#D1E6F3","on-secondary-container":"#364954",tertiary:"#5F5A7D","on-tertiary":"#FFFFFF","tertiary-container":"#E5DEFF","on-tertiary-container":"#474364",error:"#BA1A1A","on-error":"#FFFFFF","error-container":"#FFDAD6","on-error-container":"#93000A",background:"#F6FAFE","on-background":"#171C1F",surface:"#F6FAFE","on-surface":"#171C1F","surface-variant":"#DCE3E9","on-surface-variant":"#40484D",outline:"#71787D","outline-variant":"#C0C7CD",scrim:"rgb(29 27 32 / 0.5)","inverse-surface":"#2C3134","on-inverse-surface":"#EDF1F5","inverse-primary":"#8ECFF2","primary-fixed":"#C1E8FF","on-primary-fixed":"#001E2B","primary-fixed-dim":"#8ECFF2","on-primary-fixed-variant":"#004D67","secondary-fixed":"#D1E6F3","on-secondary-fixed":"#091E28","secondary-fixed-dim":"#B5C9D7","on-secondary-fixed-variant":"#364954","tertiary-fixed":"#E5DEFF","on-tertiary-fixed":"#1B1736","tertiary-fixed-dim":"#C9C2EA","on-tertiary-fixed-variant":"#474364","surface-dim":"#D6DADE","surface-bright":"#F6FAFE","surface-container-lowest":"#FFFFFF","surface-container-low":"#F0F4F8","surface-container":"#EAEEF2","surface-container-high":"#E5E9ED","surface-container-highest":"#DFE3E7",warning:"#DD2C00","on-warning":"#FFFFFF","warning-container":"#FFF4E5","on-warning-container":"#8C1D18",success:"#2E7D32","on-success":"#FFFFFF","success-container":"#81C784","on-success-container":"#000000"};function ou(e=uo){return Object.entries(e).map(([t,r])=>`--cxl-color--${t}:${r};--cxl-color-${t}:var(--cxl-color--${t});`).join("")}var Pe={name:"",animation:{flash:{kf:{opacity:[1,0,1,0,1]},options:{easing:"ease-in"}},spin:{kf:{rotate:["0deg","360deg"]}},pulse:{kf:{rotate:["0deg","360deg"]},options:{easing:"steps(8)"}},openY:{kf:e=>({height:["0",`${e.scrollHeight}px`]})},closeY:{kf:e=>({height:[`${e.scrollHeight}px`,"0"]})},expand:{kf:{scale:[0,1]}},expandX:{kf:{scale:["0 1","1 1"]}},expandY:{kf:{scale:["1 0","1 1"]}},zoomIn:{kf:{scale:[.3,1]}},zoomOut:{kf:{scale:[1,.3]}},scaleUp:{kf:{scale:[1,1.25]}},fadeIn:{kf:[{opacity:0},{opacity:1}]},fadeOut:{kf:[{opacity:1},{opacity:0}]},shakeX:{kf:{translate:["0","-10px","10px","-10px","10px","-10px","10px","-10px","10px","0"]}},shakeY:{kf:{translate:["0","0 -10px","0 10px","0 -10px","0 10px","0 -10px","0 10px","0 -10px","0 10px","0"]}},slideOutLeft:{kf:{translate:["0","-100% 0"]}},slideInLeft:{kf:{translate:["-100% 0","0"]}},slideOutRight:{kf:{translate:["0","100% 0"]}},slideInRight:{kf:{translate:["100% 0","0"]}},slideInUp:{kf:{translate:["0 100%","0"]}},slideInDown:{kf:{translate:["0 -100%","0"]}},slideOutUp:{kf:{translate:["0","0 -100%"]}},slideOutDown:{kf:{translate:["0","0 100%"]}},focus:{kf:[{offset:.1,filter:"brightness(150%)"},{filter:"brightness(100%)"}],options:{duration:500}}},easing:{emphasized:"cubic-bezier(0.2, 0.0, 0, 1.0)",emphasized_accelerate:"cubic-bezier(0.05, 0.7, 0.1, 1.0)",emphasized_decelerate:"cubic-bezier(0.3, 0.0, 0.8, 0.15)",standard:"cubic-bezier(0.2, 0.0, 0, 1.0)",standard_accelerate:"cubic-bezier(0, 0, 0, 1)",standard_decelerate:"cubic-bezier(0.3, 0, 1, 1)"},breakpoints:{xsmall:0,small:600,medium:905,large:1240,xlarge:1920,xxlarge:2560},disableAnimations:!1,prefersReducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches,colors:uo,imports:iu?void 0:["https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;700&family=Roboto:wght@300;400;500;700&display=swap"],globalCss:`:root{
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
`}var au=_e(fo());var ao,su;function po(e){let t;return at.tap(r=>{let n=r?.theme.override?.[e.tagName];n?t?t.replace(n).catch(i=>console.error(i)):e.shadowRoot?.adoptedStyleSheets.push(t??=At(n)):t&&t.replaceSync("")})}function At(e){let t=new CSSStyleSheet;return e&&t.replaceSync(e),t}function _e(e){let t;return r=>{let n=Jt(r);if(n.adoptedStyleSheets.push(t??=At(e)),!r[$t])return Pe.css&&n.adoptedStyleSheets.unshift(su??=At(Pe.css)),r[$t]=!0,po(r)}}var ho=["background","primary","primary-container","primary-fixed-dim","primary-fixed","secondary","secondary-container","tertiary","tertiary-container","surface","surface-container","surface-container-low","surface-container-lowest","surface-container-highest","surface-container-high","error","error-container","success","success-container","warning","warning-container","inverse-surface","inverse-primary"],lu=[...ho,"inherit"];function so(e,t="surface"){return`--cxl-color-${t}: var(--cxl-color--${e});
--cxl-color-on-${t}: var(--cxl-color--on-${e}, var(--cxl-color--on-surface));
--cxl-color-surface-variant: var(--cxl-color--${e==="surface"?"surface-variant":e});
--cxl-color-on-surface-variant: ${e.includes("surface")?"var(--cxl-color--on-surface-variant)":`color-mix(in srgb, var(--cxl-color--on-${e}) 80%, transparent)`};
`}function cu(){let e={inherit:"color:inherit;background-color:inherit;",transparent:"color:inherit;background-color:transparent;"};for(let t of ho)e[t]=`
${so(t)}
${t==="inverse-surface"?so("inverse-primary","primary"):""}
`;return e}var uu=cu();function go(e){return`font:var(--cxl-font-${e});letter-spacing:var(--cxl-letter-spacing-${e});`}var du=requestAnimationFrame(()=>xo());var lo=document.createElement("template"),co={};function mo(e){return function(t){let r=e(t),n=co[r];if(n){let a=n.cloneNode(!0);if(a instanceof SVGSVGElement)return a}let i=document.createElementNS("http://www.w3.org/2000/svg","svg"),o=()=>(i.dispatchEvent(new ErrorEvent("error")),"");return fetch(r).then(a=>a.ok?a.text():o(),o).then(a=>{if(!a)return;lo.innerHTML=a;let s=lo.content.children[0];if(!(s instanceof SVGSVGElement))return;let f=s.getAttribute("viewBox");f?i.setAttribute("viewBox",f):s.hasAttribute("width")&&s.hasAttribute("height")&&i.setAttribute("viewBox",`0 0 ${s.getAttribute("width")} ${s.getAttribute("height")}`);for(let c of s.childNodes)i.append(c);co[t.name]=i}).catch(a=>console.error(a)),i.setAttribute("fill","currentColor"),i}}var rm=mo(({name:e,width:t,fill:r})=>(t!==20&&t!==24&&t!==40&&t!==48&&(t=48),`https://cdn.jsdelivr.net/gh/google/material-design-icons@941fa95/symbols/web/${e}/materialsymbolsoutlined/${e}_${r?"fill1_":""}${t}px.svg`));var on,bo=new Promise(e=>{on=()=>{at.next(void 0),e()}});function xo(e){cancelAnimationFrame(du),ao||(e&&(e.colors&&(Pe.colors=e.colors),e.globalCss&&(Pe.globalCss+=e.globalCss)),document.adoptedStyleSheets.push(ao=At(`html{${ou(Pe.colors)}}${Pe.globalCss}`)),Pe.imports?Promise.allSettled(Pe.imports.map(t=>{let r=document.createElement("link");return r.rel="stylesheet",r.href=t,document.head.append(r),new Promise((n,i)=>(r.onload=n,r.onerror=i))})).then(on,t=>console.error(t)):on())}function an(){return Yr(async()=>{await bo,await document.fonts.ready})}function er(e,t,r){let n=e[t];return r?-n:n}function fu(e,t,r,n){e[t]=r?-n:n}function pu(e,t){return e==="x"&&getComputedStyle(t).direction==="rtl"}function sn(e,t){return Number.isFinite(e)&&e>0?e:t}function ln(e,t){if(!Number.isSafeInteger(e)||e<0)throw new Error(`${t} must be a non-negative safe integer.`)}function hu(e){let t=e.estimateSize??50;if(!Number.isFinite(t)||t<=0)throw new Error("estimateSize must be a positive finite number.");let r=e.overscan??0;if(!Number.isFinite(r)||r<0)throw new Error("overscan must be a non-negative finite number.");return ln(e.dataLength,"dataLength"),{estimateSize:t,overscan:r}}function yo(e){let t=e>>>0;if(t!==0)return(t&-t)>>>0;let r=Math.floor(e/4294967296);return((r&-r)>>>0)*4294967296}var gu=class{length;estimate;tree=new Map;measured=new Map;totalDelta=0;constructor(e,t){this.length=e,this.estimate=t}get totalSize(){return this.length*this.estimate+this.totalDelta}get(e){return this.measured.get(e)??this.estimate}update(e,t){if(e<0||e>=this.length||!Number.isFinite(t)||t<=0)return!1;let r=this.get(e);if(r===t)return!1;t===this.estimate?this.measured.delete(e):this.measured.set(e,t);let n=t-r;return this.totalDelta+=n,this.add(e,n),!0}offsetOf(e){e=Math.max(Math.min(e,this.length),0);let t=0;for(let r=e;r>0;r-=yo(r))t+=this.tree.get(r)??0;return e*this.estimate+t}find(e){if(this.length===0)return{index:0,offset:0};e=Math.max(Math.min(e,this.totalSize),0);let t=0,r=0,n=1;for(;n*2<=this.length;)n*=2;for(;n>=1;n/=2){let i=t+n;if(i>this.length)continue;let o=r+n*this.estimate+(this.tree.get(i)??0);o<=e&&(t=i,r=o)}return t>=this.length?{index:this.length-1,offset:this.get(this.length-1)}:{index:t,offset:e-r}}resize(e){if(e!==this.length){this.length=e;for(let t of this.measured.keys())t>=e&&this.measured.delete(t);this.rebuild()}}reset(e=0){for(let t of this.measured.keys())t>=e&&this.measured.delete(t);this.rebuild()}add(e,t){for(let r=e+1;r<=this.length;r+=yo(r)){let n=(this.tree.get(r)??0)+t;Math.abs(n)<1e-9?this.tree.delete(r):this.tree.set(r,n)}}rebuild(){this.tree.clear(),this.totalDelta=0;for(let[e,t]of this.measured){let r=t-this.estimate;this.totalDelta+=r,this.add(e,r)}}};function mu(e,t,r,n=!1){function i(){J=g[E];let G=getComputedStyle(g);K=parseFloat(G[I])||0,W=parseFloat(G[S])||0,H=Math.max(J-K-W,0),U=p==="x"&&G.direction==="rtl",ne=!1}function o(G){let D=G[A];return U?-D:D}function a(G){throw console.error(`Faulty element detected: 
The provided element has an invalid or unmeasurable size. Check that the "${E}" of the element is not zero or negative. Make sure the element is styled properly and any necessary dimensions are set correctly before rendering.`),console.log(G),new Error("Rendered element size returned invalid value.")}function s(G,D){let F=G[E],_=G[A];if((!Number.isFinite(F)||F<=0||!Number.isFinite(_)||!Number.isFinite(_+F))&&a(G),G instanceof Element){le.add(G);let B=de.get(G);B?(B.index=D,B.rect=G,B.size=F):(de.set(G,{index:D,rect:G,size:F}),ae?.observe(G))}return G}function f(){for(let G of de.keys())le.has(G)||(ae?.unobserve(G),de.delete(G))}function c(G,D,F,_,B){let Y=[],j=-D,C=G,L=k.get(G);for(;C<N&&(C<=_||j<F);)Y.push(y(C,B++,"on")),j+=Math.min(k.get(C++),L);return C<N&&Y.push(y(C,B,"post")),Y}function l(G,D,F,_){let B=-D,Y=0,j=0,C,L=0,P,q=0,V,Q=0,re=_?.index??G,se=G>0?1:0,oe=se?y(G-1,0,"pre"):void 0,ce=c(G,D,F,re,se),he=G,xe;oe&&(s(oe,G-1),L=oe[E],B=-(k.get(G-1)+D),C=o(oe));for(let Ee=0;Ee<ce.length;Ee++){let ge=ce[Ee];if(!ge)break;let Ue=G+Ee,Ei=s(ge,Ue),nt=o(Ei),Ai=Ei[E];if(Q===0&&(Y=nt,C!==void 0)){let it=nt-C,Oi=sn(it,L);k.update(G-1,Oi),B=-(Oi+D)}if(P!==void 0&&V!==void 0){let it=nt-P;k.update(V,sn(it,q))}if(_&&Ue===re){let it=nt-Y+_.offset;B+=D-it,D=it}if(P=nt,q=Ai,V=Ue,j=nt+Ai,Q++,he=Ue+1,Ue>=re&&j-Y-D>=F){xe=ce[Ee+1];break}}if(he===N&&V!==void 0)k.update(V,q);else if(xe&&V!==void 0&&P!==void 0){let Ee=s(xe,he),ge=o(Ee)-P;k.update(V,sn(ge,q))}return{count:se+Q+(xe?1:0),endPos:j,index:he,offset:B,rendered:Q,start:G,startPos:Y}}function u(G,D,F,_,B){let Y=G,j=l(Y,D,F,B);for(;_&&Y>0&&j.endPos-j.startPos<H;){let C=H-(j.endPos-j.startPos),L=Math.max(Math.ceil(C/t),j.rendered,1),P=Math.max(Y-L,0);if(P===Y)break;Y=P,j=l(Y,0,F)}return j}function d(){return Math.max(g[z]-J,0)}function b(G,D){return D>0&&G>0&&G>=D-1}function w(G,D,F,_){let B=Math.max(F-H,0);return _?B:D<=0?0:Math.max(Math.min(G/D,1),0)*B}function m(G){let D=r/2;return G>0?D=r/4:G<0&&(D=r-r/4),{before:D,after:r-D}}function x(G,D,F){return Math.min(F,k.find(Math.max(G-D,0)).index)}function v(G,{before:D,after:F},_,B){let Y=B??k.find(G),j=x(G,D,Y.index),C=G-k.offsetOf(j),L=_?1/0:H+F,P=Y.index,q=Y.offset,V=u(j,C,L,_,B);if(!_){for(;P<N-1&&q>=k.get(P);)q-=k.get(P++);if(P!==Y.index){let Q=B?k.offsetOf(P)+q:G,re=r===0?P:x(Q,D,P);V=u(re,r===0?q:Q-k.offsetOf(re),L,!1,B&&{index:P,offset:q})}}return{range:V,anchorIndex:P,anchorIntra:q}}function h(){le.clear(),ne&&i();let G=er(g,M,U),D=G-ie;ie=G;let F=d(),_=!ee&&b(G,F),B=!_&&Z?.physicalScroll===G?Z:void 0;Z=void 0;let Y=B?k.offsetOf(B.index)+B.offset:w(G,F,n&&!ee&&!_?Math.min(X,T):T,_),{range:j,anchorIndex:C,anchorIntra:L}=v(Y,m(D),_,B),{count:P}=j,{offset:q}=j;O?.(P);let V=k.get(C),Q=Math.min(L,V);!_&&j.start===C&&(q+=L-Q),j.rendered>0&&_&&(q=H-j.endPos,q>0&&(q=0));let re=k.offsetOf(C)+Q;if(_||re===0)T=k.totalSize;else{let ce=k.totalSize;T=Math.max(ce,re+H+(re+H>=ce?1:0))}let se=Math.max(T-H,0);_&&(re=se);let oe=Math.min(Math.ceil(T),R);return X=T,ee=!1,f(),{dataLength:N,start:j.start,end:j.index,totalSize:oe,count:j.rendered,offset:q,atEnd:_,scrollRatio:se>0?re/se:0}}let{axis:p,scrollElement:g,render:y,refresh:$,remove:O}=e,E=p==="x"?"offsetWidth":"offsetHeight",A=p==="x"?"offsetLeft":"offsetTop",M=p==="x"?"scrollLeft":"scrollTop",z=p==="x"?"scrollWidth":"scrollHeight",I=p==="x"?"paddingLeft":"paddingTop",S=p==="x"?"paddingRight":"paddingBottom",R=5e6,N=e.dataLength,k=new gu(N,t),T=k.totalSize,X=0,Z,J=0,H=0,K=0,W=0,U=!1,ee=!0,ne=!0,ie=NaN,te=!1,ae,le=new Set,de=new Map,pe=new ue(G=>{ae=new ResizeObserver(D=>{if(!te)return;let F=!1;for(let _ of D){let B=de.get(_.target);if(!B)continue;let Y=B.rect[E];if(!Number.isFinite(Y)||Y<=0||Y===B.size)continue;let j=k.get(B.index)+Y-B.size;B.size=Y,F=k.update(B.index,j)||F}F&&(T=k.totalSize,ie=NaN,G.next())}),G.signal.subscribe(()=>{ae?.disconnect(),ae=void 0,de.clear()})}),Le=me(g,"scroll",{passive:!0});function rt(){if(!n||ee||Z)return;let G=er(g,M,U);if(G<=0)return;let D=d();if(!D||b(G,D))return;let F=w(G,D,X,!1);Z={...k.find(F),physicalScroll:G}}let ve=ye($?.tap(G=>{G?.dataLength!==void 0&&(ln(G.dataLength,"dataLength"),G.resetFrom!==void 0&&(ln(G.resetFrom,"resetFrom"),rt()),N=G.dataLength,Z&&Z.index>=N&&(Z=void 0),k.resize(N),G.resetFrom!==void 0&&k.reset(Math.max(Math.min(G.resetFrom,N),0)),T=k.totalSize,ne=!0),ie=NaN})??qe,Jr(g).tap(G=>{te=G,G&&(ne=!0)}),Qe(g).tap(()=>ne=!0),pe,Le).filter(()=>te);return new ue(G=>{let D=0;ve.subscribe({next(){D||(D=requestAnimationFrame(()=>{if(D=0,!(!te||!ne&&ie===er(g,M,U)||!g.checkVisibility()))try{G.next(h())}catch(F){G.error(F)}}))},error:G.error,signal:G.signal}),G.signal.subscribe(()=>{D&&cancelAnimationFrame(D)})})}function cn(e){let{axis:t,host:r,translate:n=!0}=e,i=e.scrollElement||r.parentElement;if(!i)throw"scrollElement option could not be resolved.";let{estimateSize:o,overscan:a}=hu(e),s=t==="x"?"scrollLeft":"scrollTop",f=t==="x"?"scrollWidth":"scrollHeight",c=t==="x"?"clientWidth":"clientHeight",l=t==="x"?"width":"height";return Ze(()=>{let u=r.style.position,d=r.style.top,b=r.style.left,w=r.style.translate,m=document.createElement("div");m.style.position="absolute",m.style.width=m.style.height="1px",m.style.top=m.style.left="0",(e.scrollContainer??i).appendChild(m),r.style.position="sticky",r.style.top=r.style.left="0";let x=r.style.position,v=r.style.top,h=r.style.left,p=r.style.translate;n&&(r.style.translate="0 0",p=r.style.translate);let g=0,y=!1,$=NaN,O=e.dataLength,E=!1,A=pu(t,i),M=()=>er(i,s,A),z=I=>fu(i,s,A,I);return mu({...e,scrollElement:i},o,a,!0).tap(({dataLength:I,totalSize:S,offset:R,atEnd:N,scrollRatio:k})=>{let T=M();g!==S&&(m.style[l]=`${S}px`,g=S);let X=Number.isNaN($)?0:T-$,Z=X<-1,J=X>1,H=I!==O;if(Z&&!H&&(E=!1),n){if(R!==0){let ee=A?-R:R;r.style.translate=t==="x"?`${ee}px 0`:`0 ${ee}px`,y=!0}else y&&(r.style.translate="0 0",y=!1);p=r.style.translate}let K=Math.max(i[f]-i[c],0),W=N&&(H||E||J||Number.isNaN($));W&&(n&&(r.style.translate="0 0",y=!1,p=r.style.translate),E=!0);let U=W?K:k*K;Math.abs(M()-U)>.5&&z(U),O=I,$=M()}).finalize(()=>{m.remove(),r.style.position===x&&(r.style.position=u),r.style.top===v&&(r.style.top=d),r.style.left===h&&(r.style.left=b),n&&r.style.translate===p&&(r.style.translate=w)})}).share()}var un;(function(e){e[e.Null=0]="Null",e[e.Int=1]="Int",e[e.Float=2]="Float",e[e.Str=3]="Str",e[e.True=4]="True",e[e.False=5]="False",e[e.Big=6]="Big",e[e.Ref=7]="Ref",e[e.Ext=8]="Ext",e[e.Arr=9]="Arr",e[e.Mod=10]="Mod",e[e.TypeExt=11]="TypeExt",e[e.TypeMod=12]="TypeMod"})(un||(un={}));var vo;(function(e){e[e.Null=0]="Null",e[e.Int=1]="Int",e[e.Float=2]="Float",e[e.Str=3]="Str",e[e.True=4]="True",e[e.False=5]="False",e[e.Big=6]="Big",e[e.Ref=7]="Ref",e[e.Ext=8]="Ext",e[e.Arr=9]="Arr",e[e.Mod=10]="Mod",e[e.TypeExt=11]="TypeExt",e[e.TypeMod=12]="TypeMod",e[e.RefArr=13]="RefArr"})(vo||(vo={}));var st=class{message;position;stack;constructor(t,r){this.message=t,this.position=r}};var tr;(function(e){e[e.None=0]="None",e[e.Variable=1]="Variable",e[e.Export=2]="Export",e[e.External=16]="External",e[e.Intrinsic=32]="Intrinsic",e[e.Module=64]="Module"})(tr||(tr={}));function we(e,t){let r=e[t];if(r===void 0)throw new RangeError("Index out of bounds");return r}function lt(e,t){let r=0,n=e.length;for(;r<n;){let i=r+n>>1;we(e,i)<t?r=i+1:n=i}return r}var et=class e{#e=[];#t="";#i=[];#r=[0];#n=[0];#o="";#s=[];#u=0;#g={table:[],original:"",add:"",length:0,generation:0};#d=!1;get length(){return this.#r.at(-1)??0}snapshot(){let t=new e;return t.#e=this.#e.map(r=>({...r})),t.#o=this.#o,t.#t=this.#t,t.#s=this.#s,t.#i=this.#i.slice(),t.#r=this.#r,t.#n=this.#n,t}mark(){this.#g={table:this.#e.map(t=>({...t})),original:this.#o,add:this.#t,length:this.length,generation:this.#u},this.#d=!1}dirty(){return this.#d??=this.#a()}getLineCount(){return(this.#n.at(-1)??0)+1}getLine(t){if(t<0||t>=this.getLineCount())return"";let[r,n]=this.#p(t);return this.getText(r,n)}getText(t=0,r=this.length){if(t=this.#c(t),r=Math.max(t,this.#c(r)),t===r)return"";let n=this.#f(t),i=this.#f(r),o=[],a=Math.min(i.piece,this.#e.length-1);for(let s=n.piece;s<=a;s++){let f=we(this.#e,s),c=s===n.piece?n.offset:0,l=s===i.piece?i.offset:f.length;if(l<=c)continue;let u=this.#k(f);o.push(u.slice(f.start+c,f.start+l))}return o.join("")}charAt(t){if(t<0||t>=this.length)return"";let{piece:r,offset:n}=this.#f(t),i=we(this.#e,r);return this.#k(i).charAt(i.start+n)}wordRange(t){t=this.#c(t);let r=this.positionAt(t).line,[n,i]=this.#p(r);if(t=Math.min(t,i),n===i)return{start:n,end:i};this.#h(t)<t&&t++;let o=this.getText(t>n?this.#h(t-1):t,t>n?t:Math.min(i,t+2)),a=String.fromCodePoint(o.codePointAt(0)??0),s=/[\p{L}\p{N}\p{M}_$]/u.test(a)?/[\p{L}\p{N}\p{M}_$]+/u:/\s/u.test(a)?/\s+/u:/[^\p{L}\p{N}\p{M}_$\s]+/u,f=new RegExp(`${s.source}$`,"u"),c=new RegExp(`^${s.source}`,"u"),l=t,u=t;for(;l>n;){let d=this.#h(Math.max(n,l-256)),b=this.getText(d,l).match(f)?.[0].length??0;if(l-=b,l!==d)break}for(;u<i;){let d=this.#h(Math.min(i,u+256)),b=this.getText(u,d).match(c)?.[0].length??0;if(u+=b,u!==d)break}return{start:l,end:u}}positionAt(t){t=this.#c(t);let r=this.#y(t),n=r?this.#b(r-1)+1:0;return{line:r,ch:t-n}}indexAt({line:t,ch:r}){t=this.#m(t);let[n,i]=this.#p(t),o=r===1/0?i-n:Number.isFinite(r)?Math.max(0,Math.trunc(r)):0;return Math.min(n+o,i)}lineRange(t,r=t){return t=this.#m(t),r=this.#m(r),t>r&&([t,r]=[r,t]),{start:this.#p(t)[0],end:this.#p(r)[1]}}insert(t,r){return this.replace(t,t,r)}delete(t,r){return this.replace(t,r,"")}replace(t,r,n){t=this.#c(t),r=Math.max(t,this.#c(r));let i=this.getLineCount(),o=this.positionAt(t).line,a=this.positionAt(r).line,s=this.getText(t,r),f=this.#f(t),c=this.#f(r),l=[];for(let d=0;d<f.piece;d++)l.push(we(this.#e,d));if(f.offset){let d=we(this.#e,f.piece);l.push(this.#x(d.source,d.start,f.offset))}if(n){let d=this.#t.length;this.#t+=n,this.#l(this.#i,n,d),l.push(this.#x("add",d,n.length))}if(c.piece<this.#e.length){let d=we(this.#e,c.piece);c.offset<d.length&&l.push(this.#x(d.source,d.start+c.offset,d.length-c.offset))}for(let d=c.piece+1;d<this.#e.length;d++)l.push(we(this.#e,d));this.#e=this.#v(l),this.#$(),this.#d=void 0;let u=this.positionAt(t+n.length).line;return{start:t,end:r,text:n,removed:s,lineStart:o,lineEnd:Math.max(a,u),lineDelta:this.getLineCount()-i}}reset(t){this.#u++,this.#d=void 0,this.#o=t,this.#s=[],this.#l(this.#s,t,0),this.#t="",this.#i=[],this.#e=t.length?[this.#x("original",0,t.length)]:[],this.#$()}#a(){let t=this.#g;if(this.length!==t.length)return!0;let r=0,n=0;for(let i of this.#e){let o=0;for(;o<i.length;){let a=we(t.table,r),s=Math.min(i.length-o,a.length-n),f=i.start+o,c=a.start+n;if((t.generation!==this.#u||i.source!==a.source||f!==c)&&this.#k(i).slice(f,f+s)!==(a.source==="original"?t.original:t.add).slice(c,c+s))return!0;o+=s,n+=s,n===a.length&&(r++,n=0)}}return!1}#l(t,r,n){let i=r.indexOf(`
`);for(;i!==-1;)t.push(n+i),i=r.indexOf(`
`,i+1)}#f(t){let r=lt(this.#r,t);if(we(this.#r,r)===t)return{piece:r,offset:0};let n=r-1;return{piece:n,offset:t-we(this.#r,n)}}#c(t){return t===1/0?this.length:Number.isFinite(t)?Math.max(0,Math.min(Math.trunc(t),this.length)):0}#h(t){return/[\uDC00-\uDFFF]/u.test(this.charAt(t))&&/[\uD800-\uDBFF]/u.test(this.charAt(t-1))?t-1:t}#m(t){return t===1/0?this.getLineCount()-1:Number.isFinite(t)?Math.max(0,Math.min(Math.trunc(t),this.getLineCount()-1)):0}#y(t){if(t<=0)return 0;if(t>=this.length)return this.#n.at(-1)??0;let r=this.#f(t),n=we(this.#e,r.piece),i=this.#w(n);return we(this.#n,r.piece)+lt(i,n.start+r.offset)-lt(i,n.start)}#b(t){let r=0,n=this.#e.length-1;for(;r<n;){let f=r+n>>1;we(this.#n,f+1)>t?n=f:r=f+1}let i=we(this.#e,r),o=this.#w(i),a=lt(o,i.start),s=t-we(this.#n,r);return we(this.#r,r)+we(o,a+s)-i.start}#p(t){let r=t?this.#b(t-1)+1:0,n=t<this.getLineCount()-1?this.#b(t):this.length;return n>r&&this.charAt(n-1)==="\r"&&n--,[r,n]}#v(t){let r=[];for(let n of t){let i=r.at(-1);i?.source===n.source&&i.start+i.length===n.start?(i.length+=n.length,i.lineBreaks+=n.lineBreaks):r.push(n)}return r}#x(t,r,n){let i=this.#w({source:t}),o=lt(i,r+n)-lt(i,r);return{source:t,start:r,length:n,lineBreaks:o}}#$(){this.#r=[0],this.#n=[0];for(let t of this.#e)this.#r.push((this.#r.at(-1)??0)+t.length),this.#n.push((this.#n.at(-1)??0)+t.lineBreaks)}#k(t){return t.source==="original"?this.#o:this.#t}#w(t){return t.source==="original"?this.#s:this.#i}};function ko(e,t,r=0,n=0){let i={};for(let a in e)a!=="source"&&Object.hasOwn(e,a)&&(i[a]=e[a]);let o={...i,kind:e.kind,start:e.start+r,end:e.end+r,line:e.line+n,get source(){return t.text()}};if(e.error){let a=e.error.position,s={start:a.start+r,end:a.end+r,line:a.line+n,get source(){return t.text()}};o.error=new st(e.error.message,s)}return o}var rr=class{constructor(t){this.changed=t}changed;#e=0;#t=new Map;#i;#r=[];#n=[];#o=0;#s={};#u=[];#g;#d=!1;#a;#l;reset(t,r,n=0,i=0){this.#i=void 0,this.#d=!1,this.#a=void 0,this.#u=[],this.#g=r,this.#n=this.#n.filter(o=>o.end<=n),this.#r=this.#n.filter(o=>o.start>=0&&o.end>o.start);for(let o of this.#t.keys())o>=i&&this.#t.delete(o);this.#h(t,r)}replace(t,r,n){let i=n&&n===this.#g?this.#f(t,r):void 0;if(i&&(this.#t=new Map),!n||typeof n=="function"||n!==this.#g||!this.#d){this.reset(t,n,r.start,r.lineStart),this.#i=i;return}this.#i=i;let o=this.#a,a=(s,f)=>!o||s<=o.start?s:s>=o.end+o.delta?s-o.delta:f?o.end:o.start;this.#a={start:Math.min(o?.start??r.start,a(r.start,!1)),end:Math.max(o?.end??r.end,a(r.end,!0)),delta:(o?.delta??0)+r.text.length-(r.end-r.start),lines:(o?.lines??0)+r.lineDelta},this.#h(t,n)}getLine(t){return this.#i?.get(t)??this.#t.get(t)??[]}getNavigationTokens(){let t=this.#a?.start;return t!==void 0&&(this.#r=this.#r.filter(r=>r.end<=t)),this.#r}getTokenAt(t){if(this.#a&&t>=this.#a.start)return;let r=0,n=this.#n.length-1;for(;r<=n;){let i=r+n>>1,o=this.#n[i];if(!o)return;if(t<o.start)n=i-1;else if(t>o.end)r=i+1;else return o}}#f(t,r){let n=this.#i??this.#t,i=r.lineEnd-Math.max(r.lineDelta,0),o=n.get(r.lineStart)??[],a=n.get(i)??[],s=r.lineDelta?new Map:n,f=r.start-t.lineRange(r.lineStart).start,c=r.lineStart===i?f+r.removed.length:r.removed.length-r.removed.lastIndexOf(`
`)-1,l=t.positionAt(r.start+r.text.length),u=(b,w)=>{if(w.end<=w.start)return;let m=s.get(b)??[],x=m.at(-1);x?.kind===w.kind&&x.end===w.start?x.end=w.end:m.push(w),s.set(b,m)};if(r.lineDelta)for(let[b,w]of n)(b<r.lineStart||b>i)&&s.set(b>i?b+r.lineDelta:b,w);else for(let b=r.lineStart;b<=i;b++)s.delete(b);for(let b of o)u(r.lineStart,{...b,end:Math.min(b.end,f)});let d=o.find(b=>b.start<f&&b.end>=f)??o.find(b=>b.start===f);if(d)for(let b=r.lineStart;b<=l.line;b++)u(b,{start:b===r.lineStart?f:0,end:b===l.line?l.ch:t.getLine(b).length,kind:d.kind});for(let b of a)u(l.line,{...b,start:l.ch+Math.max(b.start-c,0),end:l.ch+b.end-c});return s}#c(){let t=this.#l;this.#l=void 0;try{t?.return()}catch{return}}#h(t,r){let n=++this.#o;if(cancelAnimationFrame(this.#e),this.#e=0,this.#c(),n!==this.#o)return;if(!r){this.#n=[],this.#r=[],this.#t.clear(),this.changed(!0,this.#n,!1);return}let i,o=[],a=[],s=!!this.#a,f={line:-1,start:0,end:0},c=()=>{if(n!==this.#o)return;let l,u=!1;try{if(!this.#l){let b;t instanceof et?b=t:(b=new et,b.reset(typeof t=="string"?t:t()));let w=b.snapshot();i=w;let m,x={id:this.#s,version:n,length:w.length,read:(v,h)=>w.getText(v,h),text:()=>m??=w.getText()};this.#l=typeof r=="function"?r(x.text()):this.#b(x,r,a),s||(this.#n=o,this.#r=[],this.#t.clear())}let d=performance.now()+4;do{let b=this.#l.next();if(l=!!b.done,b.done)break;if(b.value){let w=b.value;o.push(w),!s&&i&&this.#p(i,w,f)}}while(performance.now()<d)}catch{l=!0,u=!0,this.#c()}if(n===this.#o){if(!l){s||this.changed(!1,o,!1),this.#e=requestAnimationFrame(c);return}if(this.#e=0,this.#l=void 0,this.#d=!u,this.#i=void 0,this.#a=void 0,this.#u=u?[]:a,this.#n=o,(s||u)&&(this.#r=[],this.#t.clear(),f.line=-1,i))for(let d of o)this.#p(i,d,f);this.changed(!0,o,u)}};this.#e=requestAnimationFrame(c)}#m(t,r,n){let i=this.#a,o;if(i)for(let a of this.#u){if(a.offset>=i.start)break;o=r.rebase(a,t,0,0),n.push(o)}return o}#y(t,r,n,i){for(;r<t.length;r++){let o=t[r];if(o&&o.offset+i.delta>n&&o.committed>=i.end)break}return r}*#b(t,r,n){let i=this.#a,o=this.#u,a=this.#m(t,r,n);if(a)for(let f of this.#n)f.end<=a.committed&&(yield ko(f,t));let s=0;for(;;){let f=a?.offset??0,c=Math.min(t.length,f+4096);if(i){s=this.#y(o,s,f,i);let u=o[s];u&&(c=Math.min(c,u.offset+i.delta))}if(a=yield*r.resume({source:t,end:c},a),a.done)return;n.push(a),yield void 0;let l=o[s];if(i&&l&&a.offset===l.offset+i.delta&&a.committed>=i.end+i.delta&&r.equivalent(a,l)){for(let u of this.#n)u.start>=l.committed&&(yield ko(u,t,i.delta,i.lines));for(let u=s+1;u<o.length;u++){let d=o[u];d&&n.push(r.rebase(d,t,i.delta,i.lines))}return}}}#p(t,r,n){r.start>=0&&r.end>r.start&&r.end<=t.length&&this.#r.push(r),this.#v(t,r,n)}#v(t,r,n){let i=Math.max(0,r.start),o=r.line,a=Math.min(t.length,r.end);for(;i<a;){n.line!==o&&Object.assign(n,{line:o,...t.lineRange(o)});let s=n,f=Math.min(a,s.end);if(f>i){let l=this.#t.get(o)??[];l.push({start:i-s.start,end:f-s.start,kind:r.highlight??r.kind}),this.#t.set(o,l)}if(s.end>=a)break;let c=t.lineRange(++o).start;if(c<=i)break;i=c}}};var nr={keyword:"var(--cxl-source-keyword, #0d47a1)",operator:"var(--cxl-source-operator, #1976d2)",literal:"var(--cxl-source-literal, #d32f2f)",number:"var(--cxl-source-number, #c2410c)",comment:"var(--cxl-source-comment, #546e7a)",string:"var(--cxl-source-string, #c2410c)",template:"var(--cxl-source-template, var(--cxl-source-string, #c2410c))",regex:"var(--cxl-source-regex, #b33554)",type:"var(--cxl-source-type, #6d4c41)",tag:"var(--cxl-source-tag, #6d4c41)",attribute:"var(--cxl-source-attribute, #0d47a1)",heading:"var(--cxl-source-heading, var(--cxl-source-keyword, #0d47a1))",code:"var(--cxl-source-code, var(--cxl-source-string, #c2410c))",link:"var(--cxl-source-link, var(--cxl-source-keyword, #0d47a1))",blockquote:"var(--cxl-source-blockquote, var(--cxl-source-comment, #546e7a))",emphasis:"var(--cxl-source-emphasis, var(--cxl-source-operator, #1976d2))",strong:"var(--cxl-source-strong, var(--cxl-source-operator, #1976d2))",list:"var(--cxl-source-list, var(--cxl-source-operator, #1976d2))",separator:"var(--cxl-source-separator, var(--cxl-source-operator, #1976d2))",directive:"var(--cxl-source-directive, var(--cxl-source-keyword, #0d47a1))"};var Ot=class{constructor(t=1e3){this.capacity=t}capacity;map=new Map;get(t){return this.map.get(t)}set(t,r){let n=this.map;if(!n.has(t)&&n.size>=this.capacity){let i=n.keys().next().value;i!==void 0&&n.delete(i)}return n.set(t,r),r}[Symbol.iterator](){return this.map.values()}find(t){for(let r of this.map.values())if(t(r))return r}deleteWhere(t){for(let[r,n]of this.map)t(n,r)&&this.map.delete(r)}clear(){this.map.clear()}};function dn(e){return e.endPosition??{line:e.position.line,ch:e.position.ch+e.end-e.start}}function bu(e){let t=e.spans?.at(-1);return t?.endPosition?.line??t?.position.line??e.row}function Ye(e,t){return e.line-t.line||e.ch-t.ch}function wo(e,t,r){return Ye(e,t)<0?t:Ye(e,r)>0?r:e}function ct(){let e=document.createElement("canvas"),t=window.devicePixelRatio||1;e.style.width=`${e.width/t}px`,e.style.height=`${e.height/t}px`;let r=e.getContext("2d");if(!r)throw new Error("Could not acquire context");return{canvas:e,context:r}}function $o(e){function t(){let D=getComputedStyle(e),F=e.getRootNode(),_=F instanceof ShadowRoot?F.host:e;return`${e.clientWidth}:${e.clientHeight}:${T.offsetLeft}:${_.scrollTop}:${_.scrollLeft}:${D.font}:${D.lineHeight}:${D.tabSize}:${D.letterSpacing}:${D.wordSpacing}`}function r(D,F,_,B){let Y=J.toString(),j=R.measureText("Mg"),L=(F-(j.fontBoundingBoxAscent+j.fontBoundingBoxDescent))/2+j.fontBoundingBoxAscent;return{text:Y,baseline:L,y:D,height:F,chars:_,hasTabs:Y.includes("	"),endIndex:J.endOffset-1,startIndex:J.startOffset,lineIndex:B}}function n(D,F){let _=k.length;J.setStart(k,0),J.setEnd(k,_);let B=J.getClientRects(),Y=0;F+=T.getBoundingClientRect().y;for(let q of B){if(F<q.bottom)break;Y++}let j=0,C=_-1,L=0,P=B.item(Y);if(!P){D.wrapped=B[0]?.top!==B[B.length-1]?.top;return}for(;j<=C;){let q=j+C>>1,V=o(q);if(V.bottom<P.top)j=q+1;else if(V.top>P.bottom)C=q-1;else if(0<V.left)C=q-1;else if(0>V.right)j=q+1;else break}return j<=_-1&&(L=j),[L,Y]}function i(D,F){for(let _ of D.lines)if(_.y<=F&&_.y+_.height>F)return[_.startIndex,_.lineIndex];return n(D,F)}function o(D){return Z.setStart(k,D),Z.setEnd(k,D+1),Z.getBoundingClientRect()}function a(D,F,_,B){ae||(ve=e.getBoundingClientRect(),G=T.getBoundingClientRect(),ae=!0);let Y=-1,j=-1,C=0,L,P=D,q=[];J.setStart(k,D);do{L=o(P),L.height>C&&(C=L.height);let V=L.x-ve.x;if(j===-1)j=L.y,Y=j-G.y;else if(L.y!==j)break;q.push({y:Y,x:V,width:L.width,height:L.height,line:_})}while(++P<F);return J.setEnd(k,P),r(Y,C,q,B)}function s(D,F){let{text:_,lines:B}=D;k.textContent=_||" ";let Y=e.offsetHeight+F,j=F?i(D,F):[0,0];if(!j)return;let C=j[0],L=j[1],P=_.length,q=[],V=C;for(;V<P;){let Q=B.get(L);if(Q){if(Q.y+Q.height>F&&q.push(Q),Q.y>Y)break;V=Q.endIndex+1,L++;continue}let re=a(V,P,D.row,L);if(q.push(B.set(L,re)),re.y>Y)break;V=re.endIndex+1,L++}return q}function f(D,F){let _=H.get(F);if(_?.text===D)return _;let B=new Ot;return k.textContent=D||" ",H.set(F,{lines:B,tokens:[],height:T.offsetHeight,width:T.offsetWidth,text:D,row:F,offsetTop:0})}function c(D,F,_=[],B){let Y=f(F,D);Y.tokens=_,Y.spans=B;let j=U;return Y.offsetTop=j,K.push(Y),U+=Y.height,{offsetLeft:0,offsetWidth:Y.width,offsetHeight:Y.height,offsetTop:j}}function l(D){ee=!1,U=0,ie=D,K.length=0}function u(){let D=window.devicePixelRatio||1,F=e.clientWidth*D,_=e.clientHeight*D;F!==R.canvas.width||_!==R.canvas.height?(S.style.width=`${F/D}px`,S.style.height=`${_/D}px`,R.canvas.width=F,R.canvas.height=_,R.scale(D,D)):R.clearRect(0,0,S.width,S.height),I(),ve=e.getBoundingClientRect(),G=T.getBoundingClientRect(),ae=!0,te=!1}function d(D,F,_,B){R.fillStyle=!pe&&B?Le[B]??de:de,R.fillText(D,F,_)}function b(D,F,_){let B=_+F.y+F.baseline;function Y(L,P,q){let V=D.text.slice(L,P),Q=0;if(F.hasTabs){let re;for(;(re=V.indexOf("	",Q))!==-1;)re>Q&&d(V.slice(Q,re),m(F,L+Q),B,q),Q=re+1}Q<V.length&&d(V.slice(Q),m(F,L+Q),B,q)}let j=F.startIndex,C=F.endIndex+1;for(let L of D.tokens){if(L.end<=j)continue;if(L.start>=C)break;let P=Math.max(j,L.start);P>j&&Y(j,P);let q=Math.min(C,L.end);Y(P,q,L.kind),j=q}j<C&&Y(j,C)}function w(D){let F=le=D;W.clear(),X.replaceChildren(),ae=!1,te?u():R.clearRect(0,0,S.width,S.height);let _=R.canvas.height;for(let B of K){let Y=s(B,-D);if(F+B.height>0&&F<e.clientHeight&&W.set(B,Y?.filter(j=>F+j.y+j.height>0&&F+j.y<e.clientHeight)??[]),D=0,Y)for(let j of Y)b(B,j,F);for(let j of B.spans??[]){if(!j.endPosition)continue;let C=Y?.find(q=>j.start>=q.startIndex&&j.start<=q.endIndex),L=C?.chars[j.start-C.startIndex];if(!L||F+L.y+L.height<=0||F+L.y>=e.clientHeight)continue;let P=ke("span");P.setAttribute("part","fold-placeholder"),P.setAttribute("role","img"),P.setAttribute("aria-label",`Collapsed code at line ${j.position.line+1}`),P.textContent="\u2026",P.style.cssText=`position:absolute;left:${L.x}px;top:${F+L.y}px;width:${L.width}px;height:${L.height}px`,X.append(P)}if(F+=B.height,F>_)break}ne=t(),ee=!0}function m(D,F){let _=F-D.startIndex;if(_<=0)return D.chars[0]?.x??0;if(_>=D.chars.length){let B=D.chars[D.chars.length-1];return B?B.x+B.width:0}return D.chars[_]?.x??0}function x(D,F){let _=F-D.startIndex;return D.chars[Math.min(Math.max(_,0),D.chars.length-1)]?.width??1}function v(D,F){if(!D.spans)return{line:D.row,ch:F};if(F<D.text.length){for(let B of D.spans)if(F>=B.start&&F<B.end)return B.endPosition?B.position:{line:B.position.line,ch:B.position.ch+F-B.start}}let _=D.spans.at(-1);return _?dn(_):{line:D.row,ch:0}}function h(D,F){if(!D.spans)return D.row===F.line?F.ch:void 0;for(let _ of D.spans){let B=dn(_);if(Ye(F,_.position)>=0&&Ye(F,B)<=0)return _.endPosition?Ye(F,B)===0?_.end:_.start:_.start+F.ch-_.position.ch}}function p(D,F,_,B,Y){return{x:_?m(_,F):B,y:D.offsetTop+(Y?(_?.lineIndex??0)*Y:_?.y??0),width:_?x(_,F):R.measureText(" ").width,height:Y??_?.height??D.height,line:D.row}}function g(D,F,_){for(let B of K){let Y=h(B,D);if(Y===void 0)continue;let j=_&&Y>0?Y-1:Y,C=Y===B.text.length,L=B.lines.find(P=>j>=P.startIndex&&(j<=P.endIndex||C&&Y===P.endIndex+1));if(!L&&B.text.length){k.textContent=B.text;let P=o(Math.min(j,B.text.length-1)),q=P.y-T.getBoundingClientRect().y;return{x:P.x-e.getBoundingClientRect().x+(C||j!==Y?P.width:0),y:B.offsetTop+(F?Math.floor((q+P.height/2)/F)*F:q),width:P.width,height:F??P.height,line:D.line}}return{...p(B,Y,L,T.offsetLeft,F),line:D.line}}}function y(D){for(let[F,_]of W){let B=h(F,D);if(B===void 0)continue;let Y=_.find(j=>B>=j.startIndex&&(B<=j.endIndex||B===F.text.length&&B===j.endIndex+1));return!Y&&F.text.length?void 0:p(F,B,Y,T.offsetLeft)}}function $(D,F){let _=[...W];if(F){let P=y(F);if(!P)return;for(let[q,V]of _){if(h(q,F)===void 0)continue;let Q=V.find(oe=>q.offsetTop+oe.y===P.y);if(!Q)return v(q,0);let re=T.offsetLeft+(e.clientWidth-T.offsetLeft)*D,se=Q.chars.findIndex(oe=>oe.x+oe.width/2>=re);return v(q,se<0?Q.endIndex+1:Q.startIndex+se)}return}let B=_.filter(([P])=>P.offsetTop+le>=0&&P.offsetTop+le+P.height<=e.clientHeight),Y=(B.length?B:_).flatMap(([P,q])=>q.length?q.map(V=>({row:P,start:V.startIndex,end:V.endIndex+1,y:P.offsetTop+V.y+le,height:V.height})):[{row:P,start:0,end:0,y:P.offsetTop+le,height:P.height}]),j=Y.filter(P=>P.y>=0&&P.y+P.height<=e.clientHeight),C=j.length?j:Y,L=D===0?C[0]:D===1?C.at(-1):C.reduce((P,q)=>!P||Math.abs(q.y+q.height/2-e.clientHeight/2)<Math.abs(P.y+P.height/2-e.clientHeight/2)?q:P,void 0);return L&&v(L.row,D===1?L.end:L.start)}function O(D,F,_=K,B=j=>j.lines,Y=0){let j=[];if(Ye(D,F)===0)return j;for(let C of _){if(C.row>F.line||bu(C)<D.line)continue;if(!C.text.length&&C.row>=D.line&&C.row<=F.line){j.push({x:Y,y:C.offsetTop,width:2,height:C.height,line:C.row,start:0,end:0});continue}let L=C.spans??[{start:0,end:C.text.length,position:{line:C.row,ch:0}}];for(let P of L){let q=dn(P);if(Ye(F,P.position)<=0||Ye(D,q)>=0)continue;let V=P.endPosition?P.start:P.start+(D.line===P.position.line?Math.max(0,D.ch-P.position.ch):0),Q=P.endPosition?P.end:P.start+(F.line===P.position.line?Math.min(P.end-P.start,F.ch-P.position.ch):P.end-P.start);for(let re of B(C)){let se=Math.max(V,re.startIndex),oe=Math.min(Q,re.endIndex+1);if(oe<=se)continue;let ce=m(re,se),he=wo(v(C,se),D,F),xe=wo(v(C,oe),D,F);j.push({x:ce,y:C.offsetTop+re.y,width:Math.max(2,m(re,oe)-ce),height:re.height,line:he.line,start:he.ch,end:xe.ch,...he.line!==xe.line?{endLine:xe.line}:{}})}}}return j}function E(D,F,_){M(),H.deleteWhere((B,Y)=>_?Y>=D:Y>=D&&Y<=F)}function A(){M(),te=!0,H.clear()}function M(){ee=!1}function z(D){rt=D,I()}function I(){let D=getComputedStyle(e);R.font=D.font,de=D.color,pe=matchMedia("(forced-colors: active)").matches,R.fillStyle=de,R.textBaseline="alphabetic",Le=Object.fromEntries(Object.entries({...nr,...rt}).map(([F,_])=>(N.style.color="",N.style.color=_,[F,getComputedStyle(N).color||de])))}let{canvas:S,context:R}=ct();S.setAttribute("part","text");let N=ke("span");N.style.display="none",e.append(N);let k=new Text,T=ke("div",{id:"measure"},k),X=ke("div");X.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden";let Z=document.createRange(),J=document.createRange(),H=new Ot,K=[],W=new Map,U=0,ee=!1,ne="",ie=0,te=!0,ae=!1,le=0,de="",pe=!1,Le={},rt={},ve,G;return{begin:l,canvas:R.canvas,commit:w,getCaret:g,getVisibleCaret:y,getVisibleParts:D=>W.get(D),getVisiblePosition:$,getVisibleSelectionRects:(D,F)=>O(D,F,W.keys(),_=>W.get(_)??[],T.offsetLeft),getPosition:v,getSelectionRects:O,invalidate:E,invalidateGeometry:M,measureElement:T,foldHost:X,resize:A,setTokenColors:z,updateStyles:I,renderLine:c,lineCache:H,toRender:K,get firstVisibleLine(){return ie},get offsetY(){return le},get measured(){return ee&&ne===t()}}}function So(e,t){function r(){b.clearRect(0,0,b.canvas.width,b.canvas.height),b.fillStyle=p;for(let A of g)b.fillRect(A.x,A.y,A.width,A.height);if($){b.fillStyle=v;for(let A of y){if(b.fillRect(A.x,A.y,A.width,A.height),m.type!=="block"||!A.width||!A.height)continue;let M=window.devicePixelRatio||1;w.canvas.width=Math.ceil(A.width*M),w.canvas.height=Math.ceil(A.height*M),w.drawImage(t,A.x*M,A.y*M,w.canvas.width,w.canvas.height,0,0,w.canvas.width,w.canvas.height),w.globalCompositeOperation="source-in",w.fillStyle=h,w.fillRect(0,0,w.canvas.width,w.canvas.height),b.drawImage(w.canvas,A.x,A.y,A.width,A.height)}}}function n(A,M,z){l(),y=A.map(I=>{let S=(m.type==="block"?I.width:x)|0,R=I.x|0;return{x:z?Math.min(R,Math.max(0,Math.floor(d.width/(window.devicePixelRatio||1))-S)):R,y:I.y+M|0,width:S,height:I.height|0,line:I.line}}),E=y.at(-1)??E,y.length&&c()}function i(A,M){g=A.map(z=>({...z,y:z.y+M})),r()}function o(A=e.clientWidth,M=e.clientHeight){let z=window.devicePixelRatio||1,I=A*z,S=M*z;(I!==b.canvas.width||S!==b.canvas.height)&&(d.style.width=`${A}px`,d.style.height=`${M}px`,b.canvas.width=I,b.canvas.height=S,b.scale(z,z)),s(),r()}function a(A){let M=m.interval;Object.assign(m,A),A.interval&&A.interval!==M&&O&&c()}function s(){let A=getComputedStyle(e);v=A.caretColor==="auto"?A.color:A.caretColor,w.canvas.width=w.canvas.height=1,w.fillStyle=v,w.fillRect(0,0,1,1);let[M=0,z=0,I=0]=Array.from(w.getImageData(0,0,1,1).data).slice(0,3).map(S=>{let R=S/255;return R<=.04045?R/12.92:((R+.055)/1.055)**2.4});h=.2126*M+.7152*z+.0722*I>.179?"black":"white",p=A.getPropertyValue("--cxl-source-selection")||"rgba(0, 120, 215, 0.35)"}function f(){$=!$,r()}function c(){l(),$=!0,r(),O=window.setInterval(f,m.interval)}function l(){O&&clearInterval(O),O=void 0,$=!1,r()}function u(){g=[],y=[],l()}let{canvas:d,context:b}=ct(),{context:w}=ct();d.setAttribute("part","cursor");let m={type:"text",interval:500},x=window.devicePixelRatio>=2?2:1,v="currentColor",h="white",p="rgba(0, 120, 215, 0.35)",g=[],y=[],$=!1,O,E={x:0,y:0,width:0,height:0,line:0};return s(),{canvas:d,resize:o,setPositions:n,setSelection:i,setOptions:a,updateStyles:s,clear:u,hideCaret:l,get bounds(){let A=e.getBoundingClientRect();return new DOMRect(A.left+E.x,A.top+E.y,E.width,E.height)},get line(){return E.line}}}var ir=class{constructor(t){this.textCanvas=t}textCanvas;getCharacterAtPosition(t,r){let n=this.#e(r-this.textCanvas.offsetY);if(!n?.part)return;let i=n.part.chars.find(o=>t<o.x+o.width);return i&&{char:i,lineData:n.sourceLine,y:n.top+i.y}}getCaretAtPosition(t,r,n=!1){let{canvas:i,offsetY:o}=this.textCanvas,a=n&&t>=0&&r>=0&&t<i.offsetWidth?i.offsetHeight:-1/0,s=r<a,f=this.#e(r-o,s?a-o:void 0);if(!f)return;let{part:c,sourceLine:l,top:u}=f;if(!c){let v=this.textCanvas.getPosition(l,l.text.length),h=this.textCanvas.getCaret(v);return{position:v,x:h?.x??0,y:h?.y??u,height:l.height,line:l.row}}let d=c.chars.findIndex(v=>t<v.x+v.width),b=d===-1?c.chars.length-1:d,w=c.chars[b];if(!w)return;let m=t<w.x+w.width/2,x=c.startIndex+b+(m?0:1);return{position:this.textCanvas.getPosition(l,x),x:m?w.x:w.x+w.width,y:u+c.y,height:w.height,line:l.row,wrapEnd:s&&x===c.endIndex+1&&x<l.text.length}}#e(t,r){for(let i of this.textCanvas.toRender){let o=i.offsetTop;if(t<o)return this.#i(i,!0);if(t<o+i.height){let a=t-o;if(r!==void 0){let f=this.#t(i,a,o+i.height>r);if(f)return f}return{part:i.lines.find(f=>a>=f.y&&a<=f.y+f.height),sourceLine:i,top:o}}if(o+this.textCanvas.offsetY>this.textCanvas.canvas.offsetHeight)return this.#i(i,!1)}let n=this.textCanvas.toRender.at(-1);return n&&this.#i(n,!1)}#t(t,r,n){let i=t.offsetTop,o=t.lines.find(()=>!0);if(!(o?o.startIndex!==0||o.endIndex+1<t.text.length:t.wrapped))return o&&n?{part:o,sourceLine:t,top:i}:void 0;let s=this.textCanvas.getVisibleParts(t);if(!s?.length){let l=this.textCanvas.toRender,u=l.indexOf(t);for(let[d,b]of[[l[u-1],-1],[l[u+1],0]]){if(!d)continue;let w=this.textCanvas.getVisibleParts(d);if(!w)continue;let m=w.at(b);if(m||!d.text.length)return{part:m,sourceLine:d,top:d.offsetTop}}}let f,c=1/0;for(let l of s??[]){let u=Math.max(0,l.y-r,r-l.y-l.height);if(u<c&&(f=l,c=u,!u))break}return{part:f,sourceLine:t,top:i}}#i(t,r){let n=[...t.lines];return{part:n[r?0:n.length-1],sourceLine:t,top:t.offsetTop}}};function Eo(e,t,r,n){let i=a=>Number.isSafeInteger(a)&&a>=0&&a<=e.length;function o(a,s,f=!1){let c=Math.max(a.x,0),l=Math.max(a.y+t.offsetY,0),u=Math.min(a.x+(f?0:a.width),r.clientWidth),d=Math.min(a.y+t.offsetY+a.height,r.clientHeight);if(!(d<=l||(f?u<c:u<=c)))return{x:s.x+c,y:s.y+l,width:u-c,height:d-l}}return{caret(a){if(!i(a))return{status:"invalid"};if(n.hiddenAt(a))return{status:"folded"};if(!r.isConnected||!t.measured||!r.clientWidth||!r.clientHeight)return{status:"unmeasured"};let s=t.getVisibleCaret(e.positionAt(a)),f=s&&o(s,r.getBoundingClientRect(),!0);return f?{status:"visible",bounds:f}:{status:"offscreen"}},fragments({start:a,end:s}){if(!i(a)||!i(s)||!r.isConnected||!t.measured)return[];a>s&&([a,s]=[s,a]);let f=r.getBoundingClientRect();return t.getVisibleSelectionRects(e.positionAt(a),e.positionAt(s)).flatMap(c=>{let l=o(c,f);return l?[{...l,start:e.indexAt({line:c.line,ch:c.start}),end:e.indexAt({line:c.endLine??c.line,ch:c.end})}]:[]})}}}function xu(e){return Ne(t=>{let r=n=>t.next({start:n.updateRangeStart,end:n.updateRangeEnd,text:n.text,selectionStart:n.selectionStart,selectionEnd:n.selectionEnd});e.addEventListener("textupdate",r),t.signal.subscribe(()=>e.removeEventListener("textupdate",r))})}function yu(e,t){return Ne(r=>{let n=()=>r.next(t());e.addEventListener("input",n),r.signal.subscribe(()=>e.removeEventListener("input",n))})}function vu(e,t,r){let n=new r,i=Ao(t);i.tabIndex=-1,i.setAttribute("aria-hidden","true");let o=0,a="";return e.editContext=n,{clipboardElement:i,element:e,kind:"edit-context",connect(){e.editContext=n,t.append(i)},dispose(){e.editContext===n&&(e.editContext=null),i.remove()},updates:xu(n).map(s=>(a=a.slice(0,s.start)+s.text+a.slice(s.end),{start:o+s.start,end:o+s.end,text:s.text,selectionStart:o+s.selectionStart,selectionEnd:o+s.selectionEnd})),focus:()=>e.focus(),setBounds(s){n.updateControlBounds(s),n.updateSelectionBounds(s)},sync(s,f,c,l){a!==s&&n.updateText(0,a.length,s),a=s,o=l,n.updateSelection(f,c)}}}function Ao(e){let t=document.createElement("textarea");return t.id="input",t.autocapitalize="off",t.setAttribute("autocorrect","off"),t.autocomplete="off",t.spellcheck=!1,e.append(t),t}function ku(e){let t=Ao(e);t.setAttribute("aria-label","Source editor");let r=0,n="";return{clipboardElement:t,element:t,kind:"textarea",connect:()=>e.append(t),dispose:()=>t.remove(),updates:yu(t,()=>{let i=t.value,o=0;for(;o<n.length&&o<i.length&&n.charCodeAt(o)===i.charCodeAt(o);)o++;let a=n.length,s=i.length;for(;a>o&&s>o&&n.charCodeAt(a-1)===i.charCodeAt(s-1);)a--,s--;let f={start:r+o,end:r+a,text:i.slice(o,s),selectionStart:r+t.selectionStart,selectionEnd:r+t.selectionEnd};return n=i,f}),focus:()=>t.focus({preventScroll:!0}),setBounds(i){t.style.left=`${i.left}px`,t.style.top=`${i.top}px`},sync(i,o,a,s){n=i,r=s,t.value!==n&&(t.value=n),t.setSelectionRange(o,a)}}}function Oo(e,t){let r=window.EditContext;return r?vu(e,t,r):ku(t)}var bi={javascript:()=>Promise.resolve().then(()=>(xn(),bn)),typescript:()=>Promise.resolve().then(()=>(En(),Sn)),jsx:()=>Promise.resolve().then(()=>(xn(),bn)),tsx:()=>Promise.resolve().then(()=>(En(),Sn)),html:()=>Promise.resolve().then(()=>(Ea(),Sa)),xml:()=>Promise.resolve().then(()=>(Ua(),Wa)),json:()=>Promise.resolve().then(()=>(is(),ns)),gb:()=>Promise.resolve().then(()=>($s(),ws)),markdown:()=>Promise.resolve().then(()=>(Xs(),Ys)),basic:()=>Promise.resolve().then(()=>(bl(),ml)),shell:()=>Promise.resolve().then(()=>(Jl(),Ql)),python:()=>Promise.resolve().then(()=>(lc(),sc)),go:()=>Promise.resolve().then(()=>(bc(),mc)),rust:()=>Promise.resolve().then(()=>(Ac(),Ec))},xi=new Map,Ag={js:"javascript",mjs:"javascript",cjs:"javascript",node:"javascript",ecmascript:"javascript",ts:"typescript",md:"markdown",sh:"shell",bash:"shell",cmd:"shell",py:"python",golang:"go"};function yi(e){if(!Object.hasOwn(bi,e))return Promise.resolve(void 0);if(!xi.size){let t=new Map,r=i=>{let o=i.toLowerCase();return t.get(Ag[o]??o)},n=Promise.all(Object.entries(bi).map(async([i,o])=>{let a={resolveLanguage:r,jsx:i==="jsx"||i==="tsx"};t.set(i,(await o()).highlight(a))}));for(let i of Object.keys(bi))xi.set(i,n.then(()=>t.get(i)))}return xi.get(e)??Promise.resolve(void 0)}var _t=class e extends ot{mode="text";highlighter;tokenColors={};activeHighlighter;buffer=new et;highlight=new rr((t,r,n)=>this.highlighted(t,r,n));initialized=!1;tokens=[];modeVersion=0;explicitText=!1;static{St(e,{tagName:"c-code",init:[Et("mode"),He("highlighter"),He("tokenColors")],augment:[_e(`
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
`),t=>{let r=t.initializeRenderer();return t.initialized=!0,t.resetRenderer(),t.highlight.reset(t.buffer,t.activeHighlighter),t.setAttribute("role","code"),ye(r??qe,ye(Ve(void 0),wt(t,{childList:!0,subtree:!0,characterData:!0})).takeWhile(()=>!t.explicitText).tap(()=>t.resetText(t.textContent)),Ke(t,"mode").tap(()=>t.updateHighlighter()),Ke(t,"highlighter").tap(()=>t.updateHighlighter()),Ke(t,"tokenColors").tap(()=>t.colorsChanged()))}]})}getText(t,r){return t===void 0?this.buffer.getText():r===void 0?this.buffer.getText(t):this.buffer.getText(t,r)}setText(t){this.explicitText=!0,this.resetText(t)}getTokenAt(t){return this.highlight.getTokenAt(t)}initializeRenderer(){this.content=ke("code"),this.pre=ke("pre",{},this.content),this.shadowRoot?.append(this.pre)}resetRenderer(){this.content.textContent=this.buffer.getText()}replaced(t){this.resetRenderer()}highlighted(t,r,n=!1){this.tokens=r,t&&this.activeHighlighter&&this.renderTokens(r)}colorsChanged(){this.activeHighlighter&&this.renderTokens(this.tokens)}renderTokens(t){let r=this.buffer.getText(),n=document.createDocumentFragment(),i=0,o=a=>{let s=n.lastChild;s instanceof Text?s.appendData(a):n.append(document.createTextNode(a))};for(let a of t){let s=Math.max(i,a.start),f=Math.min(r.length,a.end);if(s>i&&o(r.slice(i,s)),f>s){let c=r.slice(s,f),l=this.tokenColors[a.highlight??a.kind]??nr[a.highlight??a.kind];if(l){let u=ke("span");u.style.color=l,u.textContent=c,n.append(u)}else o(c)}i=Math.max(i,f)}i<r.length&&o(r.slice(i)),this.content.replaceChildren(n)}rendered(){}reset(){}replace(t,r,n){this.explicitText=!0;let i=this.buffer.replace(t,r,n);return this.replaced(i),this.highlight.replace(this.buffer,i,this.activeHighlighter),i}resetText(t){this.buffer.reset(t),this.reset(),this.initialized&&(this.resetRenderer(),this.highlight.reset(this.buffer,this.activeHighlighter))}updateHighlighter(){let t=++this.modeVersion;this.activeHighlighter=this.highlighter,this.resetRenderer(),this.highlight.reset(this.buffer,this.activeHighlighter),!(this.highlighter||this.mode==="text")&&yi(this.mode).then(r=>{t!==this.modeVersion||!this.isConnected||(this.activeHighlighter=r,this.resetRenderer(),this.highlight.reset(this.buffer,r))},()=>{})}};var Tc=new WeakSet;function jc(e){return Tc.has(e)}function wi(e){return Tc.add(e),e}function tt(e,...t){let r=ke("div",void 0,...t);return r.setAttribute("part",e),r}var vi=class{element=tt("gutter line-numbers");constructor(){this.element.ariaHidden="true"}render({lines:t,lineCount:r,offset:n}){this.element.style.width=`${String(r).length+1}ch`,this.element.replaceChildren(...t.map(i=>{let o=tt("gutter-element line-number");return o.textContent=String(i.row+1),$i(o,i,n),o}))}},ki=class{element=tt("gutter-group markers");changes;#e=new WeakMap;#t=new Map;#i=new Map;#r=new Map;#n=new Se;constructor(){this.changes=this.#n}lineInfo(t){t=Oc(t);let r=this.#r.get(t);return{line:t,gutterMarkers:r?Object.fromEntries(r):void 0}}setGutterMarker(t,r,n){t=Oc(t);let i=this.#r.get(t),o=i?.get(r);if(!(n?o===n:!o)){if(o&&this.#e.get(o)?.remove(),n){let a=i??new Map;o||this.#i.set(r,(this.#i.get(r)??0)+1),a.set(r,n),this.#r.set(t,a)}else i&&(i.delete(r),this.#s(r),i.size||this.#r.delete(t));this.#n.next()}}render({lines:t,offset:r,viewportHeight:n}){this.element.replaceChildren();for(let i of this.#i.keys()){let o=this.#o(i);for(let a of t){let s=this.#r.get(a.row)?.get(i);if(!s)continue;let f=this.#e.get(s);f||(f=tt("gutter-element",s),this.#e.set(s,f)),$i(f,a,r,n),o.append(f)}this.element.append(o)}}replaced(t){let r=t.lineStart+Og(t.removed),n=new Map;for(let[i,o]of this.#r){if(i>t.lineStart&&i<=r){for(let a of o.keys())this.#s(a);continue}n.set(i>r?i+t.lineDelta:i,o)}this.#r.clear();for(let[i,o]of n)this.#r.set(i,o)}reset(){this.#t.clear(),this.#i.clear(),this.#r.clear(),this.element.replaceChildren()}#o(t){let r=this.#t.get(t);return r||(r=tt(`gutter ${t}`),r.dataset.gutter=t,this.#t.set(t,r)),r.replaceChildren(),r}#s(t){let r=this.#i.get(t);!r||r===1?(this.#i.delete(t),this.#t.get(t)?.remove(),this.#t.delete(t)):this.#i.set(t,r-1)}};function Og(e){let t=0;for(let r of e)r===`
`&&t++;return t}function Oc(e){return Number.isFinite(e)?Math.max(0,Math.trunc(e)):0}function $i(e,t,r,n=1/0){let i=t.offsetTop+r;e.style.top=`${i}px`,e.style.height=`${t.height}px`,e.inert=i>=n||i+t.height<=0}function Tg(){return wi(new vi)}function jg(){return wi(new ki)}function Cg(e){let t=tt("gutter fold-gutter");t.className="source-fold-gutter";let r=new Map;return wi({element:t,changes:e.onChange,render({lines:n,offset:i,viewportHeight:o}){let a=new Map;for(let s of n){let f=e.range(s.row);if(!f)continue;let c=r.get(s.row);if(!c){let u=ke("button",{type:"button"});u.onpointerdown=d=>d.stopPropagation(),u.onkeydown=d=>d.stopPropagation(),u.onclick=()=>e.toggle(s.row),c=tt("gutter-element fold-toggle",u)}let l=c.firstElementChild;l&&(l.textContent=f.closed?"\u25B8":"\u25BE",l.setAttribute("aria-expanded",String(!f.closed)),l.setAttribute("aria-label",`${f.closed?"Expand":"Collapse"} fold at line ${s.row+1}`)),$i(c,s,i,o),a.set(s.row,c)}for(let[s,f]of r)a.has(s)||f.remove();for(let s of a.values())s.parentElement!==t&&t.append(s);r=a},reset(){r.clear(),t.replaceChildren()}})}function Cc(e,t){return Number.isSafeInteger(e)&&e>=0&&e<=t}var _r=class{constructor(t,r,n){this.buffer=t;this.cursorLine=r;this.changed=n}buffer;cursorLine;changed;onChange=new Se;#e=[];#t=[];get ranges(){return this.#e.map(t=>({...t}))}get hasHiddenLines(){return this.#t.length>0}get visibleCount(){return this.buffer.getLineCount()-(this.#t.at(-1)?.removed??0)}lineAt(t){t=Math.max(0,Math.min(Math.trunc(t),this.visibleCount-1));let r=0,n=this.#t.length;for(;r<n;){let i=r+n>>1;(this.#t[i]?.row??1/0)<t?r=i+1:n=i}return t+(this.#t[r-1]?.removed??0)}rowAt(t){let r=0,n=this.#t.length;for(;r<n;){let o=r+n>>1;(this.#t[o]?.start??1/0)<=t?r=o+1:n=o}let i=this.#t[r-1];return i&&t<=i.end?i.row:t-(i?.removed??0)}hiddenAt(t){let r=this.#t[this.#i(t)-1];return r&&t<r.to?r:void 0}spans(t){if(!this.#t.length)return;let r=this.buffer.indexAt({line:t,ch:0}),n=r+this.buffer.getLine(t).length,i=this.#i(r);if((this.#t[i]?.from??1/0)>n)return;let o=[];for(let a=this.#t[i];a&&a.from<=n;a=this.#t[++i])a.from>r&&o.push({start:r,end:a.from}),o.push({start:a.from,end:a.to,folded:!0}),r=a.to,n=this.buffer.indexAt({line:this.buffer.positionAt(r).line,ch:1/0});return r<n&&o.push({start:r,end:n}),o}indexAt(t,r){let n=this.spans(t);if(!n)return this.buffer.indexAt({line:t,ch:r});r=Math.max(0,r);for(let i of n){let o=i.folded?1:i.end-i.start;if(r<o)return i.start+(i.folded?0:r);r-=o}return n.at(-1)?.end??0}columnAt(t){let r=this.buffer.positionAt(t),n=this.spans(this.lineAt(this.rowAt(r.line)));if(!n)return r.ch;let i=0;for(let o of n){if(t<=o.end)return i+(o.folded?+(t===o.end):t-o.start);i+=o.folded?1:o.end-o.start}return i}reveal(t){this.hiddenAt(t)&&this.#n(r=>r.closed&&t>r.start&&t<r.end,!1)}range(t){let r=this.#r(t);return r&&{...r}}toggle(t=this.cursorLine()){let r=this.#r(t);r&&this.#n(n=>n===r,!r.closed)}open(t=this.cursorLine()){this.#n(r=>r.closed&&t>=r.line&&t<=r.endLine,!1)}close(t=this.cursorLine()){let r=this.#r(t);r&&this.#n(n=>n===r,!0)}openAll(){this.#n(()=>!0,!1)}closeAll(){this.#n(()=>!0,!0)}update(t){let r=[],n=new Map(this.#e.map(a=>[`${a.start}:${a.end}`,a.closed])),i=new Set,o=[];for(let a of t){if(!Number.isSafeInteger(a.start)||!Number.isSafeInteger(a.end)||a.start<0||a.end<a.start||a.end>this.buffer.length)continue;let s=a.foldStart??0,f=a.foldEnd??0;if(!(!Cc(s,t.length)||!Cc(f,t.length))){for(let c=0;c<s;c++)r.push(a);for(let c=0;c<f;c++){let l=r.pop();if(!l)break;let u=this.buffer.positionAt(l.start).line,d=this.buffer.positionAt(Math.max(a.start,a.end-1)).line;if(d<=u)continue;let b=l===a?l.start:l.end,w=l===a?a.end:a.start;if(w<=b)continue;let m=`${b}:${w}`;i.has(m)||(i.add(m),o.push({start:b,end:w,line:u,endLine:d,closed:n.get(m)??!1}))}}}o.sort((a,s)=>a.start-s.start||s.end-a.end),!(o.length===this.#e.length&&o.every((a,s)=>{let f=this.#e[s];return f?.start===a.start&&f.end===a.end&&f.line===a.line&&f.endLine===a.endLine&&f.closed===a.closed}))&&(this.#e=o,this.#o())}replaced(t){let r=t.text.length-(t.end-t.start);this.#e=this.#e.flatMap(n=>{if(!n.closed&&t.start>=n.start&&t.end<=n.end){let i=n.endLine+t.lineDelta;return i>n.line?[{...n,end:n.end+r,endLine:i}]:[]}return t.start<n.end&&t.end>=n.start?[]:t.end<n.start?[{...n,start:n.start+r,end:n.end+r,line:n.line+t.lineDelta,endLine:n.endLine+t.lineDelta}]:[n]}),this.#o()}reset(){this.#e=[],this.#o(!0)}#i(t){let r=0,n=this.#t.length;for(;r<n;){let i=r+n>>1;(this.#t[i]?.from??1/0)<t?r=i+1:n=i}return r}#r(t){if(!Number.isSafeInteger(t))return;let r=0,n=this.#e.length;for(;r<n;){let o=r+n>>1;(this.#e[o]?.line??1/0)<t?r=o+1:n=o}let i=this.#e[r];return i?.line===t?i:void 0}#n(t,r){let n=this.#e.map(i=>!t(i)||i.closed===r?i:{...i,closed:r});n.some((i,o)=>i!==this.#e[o])&&(this.#e=n,this.#o())}#o(t=!1){let r=this.#t;this.#t=[];let n=0;for(let s of this.#e){if(!s.closed)continue;let f=this.#t.at(-1),c=this.buffer.positionAt(s.end).line;if(f&&s.start<f.to){f.to=Math.max(f.to,s.end),c>f.end&&(n+=c-f.end,f.end=c,f.removed=n);continue}let l=s.line-n;n+=c-s.line,this.#t.push({start:s.line+1,end:c,row:l,removed:n,from:s.start,to:s.end})}let i=r.findIndex((s,f)=>{let c=this.#t[f];return c?.from!==s.from||s.to!==c.to||s.start!==c.start||s.end!==c.end||s.row!==c.row||s.removed!==c.removed}),o=i<0?r.length:i,a=Math.min(r[o]?.row??1/0,this.#t[o]?.row??1/0);(t||a!==1/0)&&this.changed(t?0:a),this.onChange.next()}};var Ig=/[\u{1100}-\u{115e}\u{231a}-\u{231b}\u{2329}-\u{232a}\u{23e9}-\u{23ec}\u{23f0}\u{23f3}\u{25fd}-\u{25fe}\u{2614}-\u{2615}\u{2630}-\u{2637}\u{2648}-\u{2653}\u{267f}\u{268a}-\u{268f}\u{2693}\u{26a1}\u{26aa}-\u{26ab}\u{26bd}-\u{26be}\u{26c4}-\u{26c5}\u{26ce}\u{26d4}\u{26ea}\u{26f2}-\u{26f3}\u{26f5}\u{26fa}\u{26fd}\u{2705}\u{270a}-\u{270b}\u{2728}\u{274c}\u{274e}\u{2753}-\u{2755}\u{2757}\u{2795}-\u{2797}\u{27b0}\u{27bf}\u{2b1b}-\u{2b1c}\u{2b50}\u{2b55}\u{2e80}-\u{2e99}\u{2e9b}-\u{2ef3}\u{2f00}-\u{2fd5}\u{2ff0}-\u{3029}\u{3030}-\u{303e}\u{3041}-\u{3096}\u{309b}-\u{30ff}\u{3105}-\u{312f}\u{3131}-\u{3163}\u{3165}-\u{318e}\u{3190}-\u{31e5}\u{31ef}-\u{321e}\u{3220}-\u{3247}\u{3250}-\u{a48c}\u{a490}-\u{a4c6}\u{a960}-\u{a97c}\u{ac00}-\u{d7a3}\u{f900}-\u{faff}\u{fe10}-\u{fe19}\u{fe30}-\u{fe52}\u{fe54}-\u{fe66}\u{fe68}-\u{fe6b}\u{ff01}-\u{ff60}\u{ffe0}-\u{ffe6}\u{16fe0}-\u{16fe3}\u{16ff2}-\u{16ff6}\u{17000}-\u{18cd5}\u{18cff}-\u{18d1e}\u{18d80}-\u{18df2}\u{1aff0}-\u{1aff3}\u{1aff5}-\u{1affb}\u{1affd}-\u{1affe}\u{1b000}-\u{1b122}\u{1b132}\u{1b150}-\u{1b152}\u{1b155}\u{1b164}-\u{1b167}\u{1b170}-\u{1b2fb}\u{1d300}-\u{1d356}\u{1d360}-\u{1d376}\u{1f004}\u{1f0cf}\u{1f18e}\u{1f191}-\u{1f19a}\u{1f200}-\u{1f202}\u{1f210}-\u{1f23b}\u{1f240}-\u{1f248}\u{1f250}-\u{1f251}\u{1f260}-\u{1f265}\u{1f300}-\u{1f320}\u{1f32d}-\u{1f335}\u{1f337}-\u{1f37c}\u{1f37e}-\u{1f393}\u{1f3a0}-\u{1f3ca}\u{1f3cf}-\u{1f3d3}\u{1f3e0}-\u{1f3f0}\u{1f3f4}\u{1f3f8}-\u{1f43e}\u{1f440}\u{1f442}-\u{1f4fc}\u{1f4ff}-\u{1f53d}\u{1f54b}-\u{1f54e}\u{1f550}-\u{1f567}\u{1f57a}\u{1f595}-\u{1f596}\u{1f5a4}\u{1f5fb}-\u{1f64f}\u{1f680}-\u{1f6c5}\u{1f6cc}\u{1f6d0}-\u{1f6d2}\u{1f6d5}-\u{1f6d8}\u{1f6dc}-\u{1f6df}\u{1f6eb}-\u{1f6ec}\u{1f6f4}-\u{1f6fc}\u{1f7e0}-\u{1f7eb}\u{1f7f0}\u{1f90c}-\u{1f93a}\u{1f93c}-\u{1f945}\u{1f947}-\u{1f9ff}\u{1fa70}-\u{1fa7c}\u{1fa80}-\u{1fa8a}\u{1fa8e}-\u{1fac6}\u{1fac8}\u{1facd}-\u{1fadc}\u{1fadf}-\u{1faea}\u{1faef}-\u{1faf8}\u{20000}-\u{2fffd}\u{30000}-\u{3fffd}]/u;function Ic(e){let t=e.replace(/[\p{Mark}\p{Default_Ignorable_Code_Point}]/gu,"");return t?Ig.test(t)||/\p{Emoji_Presentation}/u.test(t)||/\p{Emoji}/u.test(t)&&/[\uFE0F\u20E3]/u.test(e)?2:1:0}function zc(e,t,r){let n=Mc("decorations-behind"),i=Mc("decorations-above"),o=[];function a(){c()}function s(d){let b=[],w=[],m=!1,x=!1;function v(y,$=!0){if(y.removed)return;y.removed=!0;let O=b.indexOf(y);O!==-1&&b.splice(O,1),x=!1,$&&a()}function h(){if(x)return;b.sort(($,O)=>$.decoration.range.start-O.decoration.range.start),w.length=b.length;let y=0;for(let[$,O]of b.entries())y=Math.max(y,O.decoration.range.end),w[$]=y;x=!0}function p(y){let $={decoration:Br(y),removed:!1};return b.push($),x=!1,a(),{update(O){$.removed||($.decoration=Br(O),x=!1,a())},invalidate:a,remove:()=>v($)}}let g={layer:d.layer,order:d.order??0,paint(y){h();let $=r(),O=0,E=w.length;for(;O<E;){let A=O+E>>1;(w[A]??0)<=$.start?O=A+1:E=A}for(let A=O;A<b.length;A++){let M=b[A];if(!M||M.decoration.range.start>=$.end)break;let z=t(M.decoration.range).filter(I=>I.y+I.height>0&&I.y<e.clientHeight&&I.x+I.width>0&&I.x<e.clientWidth);if(z.length){y.save(),y.beginPath(),y.rect(0,0,e.clientWidth,e.clientHeight),y.clip();try{d.paint({context:y,fragments:z,value:M.decoration.value})}finally{y.restore()}}}},replaced(y){let $=y.text.length-(y.end-y.start);for(let O of[...b]){let{range:E,value:A}=O.decoration;if(!(E.end<=y.start))if(E.start>=y.end){if(!$)continue;O.decoration={range:{start:E.start+$,end:E.end+$},value:A}}else v(O,!1)}x=!1},reset(){for(let y of b)y.removed=!0;b.length=0,x=!1}};return o.push(g),{add:p,replaceRange(y,$){let O=0;for(let E of b){let A=E.decoration.range.start;A>=y.start&&A<y.end?E.removed=!0:b[O++]=E}b.length=O;for(let E of $)b.push({decoration:Br(E),removed:!1});x=!1,a()},replaceAll(y){g.reset();for(let $ of y)b.push({decoration:Br($),removed:!1});a()},clear(){g.reset(),a()},dispose(){if(m)return;m=!0,g.reset();let y=o.indexOf(g);y!==-1&&o.splice(y,1),a()}}}function f(d,b){let w=Mg(d);for(let m of o.filter(x=>x.layer===b).sort((x,v)=>x.order-v.order))m.paint(w)}function c(){f(n,"behind-text"),f(i,"above-text")}function l(d){for(let b of o)b.replaced(d)}function u(){for(let d of o)d.reset();c()}return{aboveCanvas:i.canvas,behindCanvas:n.canvas,create:s,render:c,replaced:l,reset:u}}function Br(e){return{range:{start:Math.min(e.range.start,e.range.end),end:Math.max(e.range.start,e.range.end)},value:e.value}}function Mc(e){let{canvas:t,context:r}=ct();return t.setAttribute("part",e),t.setAttribute("aria-hidden","true"),{canvas:t,context:r}}function Mg({canvas:e,context:t}){let r=e.parentElement,n=window.devicePixelRatio||1,i=(r?.clientWidth??0)*n,o=(r?.clientHeight??0)*n;return e.width!==i||e.height!==o?(e.style.width=`${i/n}px`,e.style.height=`${o/n}px`,e.width=i,e.height=o,t.scale(n,n)):t.clearRect(0,0,e.width,e.height),t}var Si=new Intl.Segmenter(void 0,{granularity:"grapheme"}),zg=["keyword","operator","variable","comment","tag","type","attribute","selection","block","link","cmd","error","number","string","property","unknown","regexp","dom","argument"],Rg=1e3,Bt=50,Ng=16*1024*1024,Rc="rgba(255, 210, 0, 0.35)",Wr={anchor:0,head:0};function*Ur(e,t,r){if(typeof t=="string"){if(!t)return;t=new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),r?"":"i")}let n=t.flags.replace(/[gy]/g,"");r===!0?n=n.replace(/i/g,""):r===!1&&!n.includes("i")&&(n+="i");let i=new RegExp(t.source,`${n}g`),o=i.unicode||i.unicodeSets,a=i.exec(e);for(;a;){if(yield{start:a.index,end:a.index+a[0].length},!a[0]){let s=e.codePointAt(i.lastIndex);i.lastIndex+=o&&(s??0)>65535?2:1}a=i.exec(e)}}function yt({anchor:e,head:t}){return{start:Math.min(e,t),end:Math.max(e,t)}}function Pg(e,t){return e.start<t.end||e.start===e.end&&e.start>=t.start&&e.start<=t.end||t.start===t.end&&t.start>=e.start&&t.start<=e.end}var Nc=class e extends _t{fatCursor=!1;tabSize=4;indentWithTabs=!0;gutters=[];changes;token={current:new Wt(void 0),at:(t=this.selectionHead)=>this.tokenAt(t),wordRange:(t=this.selectionHead)=>this.buffer.wordRange(t)};cursor=(()=>{let t=this;return t.cursorFeature({get index(){return t.selectionHead},go:r=>t.goTo(r,t.preferredIndex!==void 0),...t.visibleTargets(r=>t.buffer.indexAt(r)),indexAt:r=>t.clampSelection(r),range:(r=t.selectionHead,n=r)=>({start:t.clampSelection(Math.min(r,n)),end:t.clampSelection(Math.max(r,n))}),goStart:()=>t.goTo(0),goEnd:()=>t.goTo(1/0),next:(r=1)=>t.repeatNavigation(r,()=>t.moveHorizontal(1)),previous:(r=1)=>t.repeatNavigation(r,()=>t.moveHorizontal(-1)),nextPage:(r=1)=>t.repeatNavigation(r,()=>t.moveHorizontal(1,10)),previousPage:(r=1)=>t.repeatNavigation(r,()=>t.moveHorizontal(-1,10))})})();cursorX=(()=>{let t=this;return t.cursorFeature({get index(){return t.displayColumn(t.selectionHead)},go:r=>t.goColumn(r),indexAt:r=>t.displayColumn(t.clampSelection(r)),...t.visibleTargets(r=>t.displayColumn(t.buffer.indexAt(r)),!0),range:(r=t.cursorX.index,n=r)=>{let i=t.displayIndex(r),o=r===n?i:t.displayIndex(n);return{start:Math.min(i,o),end:Math.max(i,o)}},goStart:()=>t.goColumn(0),goEnd:()=>t.goColumn(1/0),next:(r=1)=>t.repeatNavigation(r,()=>t.moveColumn(1)),previous:(r=1)=>t.repeatNavigation(r,()=>t.moveColumn(-1)),nextPage:(r=1)=>t.repeatNavigation(r,()=>t.goColumn(t.cursorX.index+10)),previousPage:(r=1)=>t.repeatNavigation(r,()=>t.goColumn(t.cursorX.index-10))})})();cursorY=(()=>{let t=this;return t.cursorFeature({get index(){return t.buffer.positionAt(t.selectionHead).line},go:r=>t.goLine(r),indexAt:r=>t.buffer.positionAt(t.clampSelection(r)).line,...t.visibleTargets(r=>r.line),range:(r=t.cursorY.index,n=r)=>t.buffer.lineRange(r,n),goStart:()=>t.goLine(0),goEnd:()=>t.goLine(1/0),next:(r=1)=>t.repeatNavigation(r,()=>t.moveVertical(1)),previous:(r=1)=>t.repeatNavigation(r,()=>t.moveVertical(-1)),nextLogical:(r=1)=>t.repeatNavigation(r,()=>t.moveLogical(1)),previousLogical:(r=1)=>t.repeatNavigation(r,()=>t.moveLogical(-1)),nextPage:(r=1)=>t.repeatNavigation(r,()=>t.movePage(1)),previousPage:(r=1)=>t.repeatNavigation(r,()=>t.movePage(-1))})})();cursorToken=(()=>{let t=this;return t.cursorFeature({get index(){return t.tokenIndex()},go:r=>t.goToken(r),indexAt:r=>t.tokenIndex(t.clampSelection(r)),...t.visibleTargets(r=>t.tokenIndex(t.buffer.indexAt(r))),range:(r=t.tokenIndex(),n=r)=>t.tokenRange(r,n),goStart:()=>t.goToken(0),goEnd:()=>t.goToken(1/0),next:(r=1)=>t.repeatNavigation(r,()=>t.goToken(t.tokenIndex()+1,1)),previous:(r=1)=>t.repeatNavigation(r,()=>t.goToken(t.tokenIndex()-1,-1)),nextPage:(r=1)=>t.repeatNavigation(r,()=>t.goToken(t.tokenIndex()+10,1)),previousPage:(r=1)=>t.repeatNavigation(r,()=>t.goToken(t.tokenIndex()-10,-1))})})();scrollX=this.scrollCursor("x");scrollY=this.scrollCursor("y");selection=(()=>{let t=this;return{get onChange(){return t.selectionSubject},range:()=>yt(this.activeSelection),ranges:()=>this.selectionState.map(yt),selections:()=>this.selectionSnapshot(),setSelections:r=>{this.blockAnchor=void 0,this.setSelectionsState(r,!0)},set:(r,n=r)=>{this.blockAnchor=void 0,this.selectionExtending?this.setActiveSelectionState(this.selectionAnchor,n,!0):this.setSelectionState(r,n,!0)},block:(r,n=r)=>this.setBlockSelectionState(r,n,!0),add:(...r)=>{r.length&&(this.blockAnchor=void 0,this.setSelectionsState([...this.selectionState,...r.map(n=>({anchor:n.start,head:n.end}))],!0))},begin:()=>{this.blockAnchor=void 0,this.selectionExtending=!0},end:()=>{this.selectionExtending=!1},clear:()=>{this.blockAnchor=void 0,this.setSelectionsState([{anchor:this.selectionAnchor,head:this.selectionAnchor}],!0)},somethingSelected:()=>this.selectionState.some(({anchor:r,head:n})=>r!==n)}})();edit={insertLine:()=>this.editLines("insert"),removeLine:()=>this.editLines("remove"),indentMore:()=>this.editLines("more"),indentLess:()=>this.editLines("less"),indentAuto:()=>this.editLines("auto"),replace:(t,r)=>r?this.applyEdit(t,r):this.applySelectionEdit(t)};input=(()=>{let t=this;return{get enabled(){return t.inputEnabled},enable:()=>{this.inputEnabled=!0,this.selectionSync?.(!1)},disable:()=>{this.inputEnabled=!1,this.selectionSync?.(!1)},insert:r=>{if(!this.input.enabled)return;let n=typeof r=="string"?r:new TextDecoder().decode(r);this.applyInput(()=>n)},backspace:()=>this.deleteInput(-1),del:()=>this.deleteInput(1),enter:()=>this.applyInput(r=>{let n=this.buffer.positionAt(r.start);return`
`+(this.buffer.getLine(n.line).slice(0,n.ch).match(/^[\t ]*/)?.[0]??"")}),tab:()=>this.applyInput(r=>{if(this.indentWithTabs)return"	";let n=Number.isInteger(this.tabSize)&&this.tabSize>0&&this.tabSize<=256?this.tabSize:4,i=this.buffer.positionAt(r.start),o=this.buffer.getLine(i.line).slice(0,i.ch),a=0;for(let s of o)a+=s==="	"?n-a%n:1;return" ".repeat(n-a%n)})}})();checkpoint={mark:()=>this.buffer.mark(),dirty:()=>this.buffer.dirty()};history={undo:()=>{let t=this.undoRecords.pop();t&&(this.undoSize-=this.historyRecordSize(t),this.replayHistory(t,!0),this.redoRecords.push(t),this.redoSize=this.trimHistory(this.redoRecords,this.redoSize+this.historyRecordSize(t)))},redo:()=>{let t=this.redoRecords.pop();t&&(this.redoSize-=this.historyRecordSize(t),this.replayHistory(t,!1),this.undoRecords.push(t),this.undoSize=this.trimHistory(this.undoRecords,this.undoSize+this.historyRecordSize(t)))}};search={find:(t=this.search.lastSearch,r=this.search.lastOptions)=>this.findSearch(t,r),findAll:(t=this.search.lastSearch,r=this.search.lastOptions)=>this.findAllSearch(t,r),findNext:()=>this.findSearch(this.search.lastSearch,{...this.search.lastOptions,reverse:!1}),findPrevious:()=>this.findSearch(this.search.lastSearch,{...this.search.lastOptions,reverse:!0}),highlight:(t,r)=>this.highlightSearch(t,r),replaceNext:(t=this.search.lastSearch,r=this.search.lastReplace,n=this.search.lastOptions)=>{if(r===void 0)return;this.search.lastReplace=r;let i=this.activeMatch(t,n?.caseSensitive)??this.findSearch(t,n);i&&this.edit.replace(r,i)},replaceAll:(t=this.search.lastSearch,r=this.search.lastReplace,n=this.search.lastOptions)=>{if(r===void 0)return;this.search.lastReplace=r;let i=this.findAllSearch(t,n).reverse();for(let o of i)this.edit.replace(r,o)}};folding=new _r(this.buffer,()=>this.cursorY.index,t=>{this.text.invalidateGeometry(),this.refresh.next({dataLength:this.folding.visibleCount,resetFrom:t});let r=this.selectionSnapshot().map(({anchor:n,head:i})=>({anchor:this.foldBoundary(n),head:this.foldBoundary(i)}));this.setSelectionsState(r,!1)});activeSearch;blockAnchor;changeSubject=new Se;selectionExtending=!1;selectionState=[Wr];selectionSubject=new Se;gutterHost=(()=>{let t=ke("div",{id:"gutters"});return t.setAttribute("part","gutters"),t})();host=ke("div",{id:"body"});scrollMeasure=ke("div",{id:"scroll-measure"});offsetY=0;rowHeights=new Map;redoRecords=[];redoSize=0;refresh=new Ut(1);selectionSync;text=$o(this.host);hitTest=new ir(this.text);geometryFeature=Eo(this.buffer,this.text,this.host,this.folding);preferredX;preferredIndex;revealSelection;revealPending=!1;decorationRenderer=zc(this.host,t=>{let r=this.cursor.range(t.start,t.end),n=this.buffer.positionAt(r.start),i=this.buffer.positionAt(r.end);return this.text.getSelectionRects(n,i).map(o=>({...o,y:o.y+this.offsetY,start:this.buffer.indexAt({line:o.line,ch:o.start}),end:this.buffer.indexAt({line:o.endLine??o.line,ch:o.end})}))},()=>{let t=this.text.toRender.at(0),r=this.text.toRender.at(-1);return{start:t?this.buffer.indexAt({line:t.row,ch:0}):0,end:r?this.buffer.indexAt(this.text.getPosition(r,r.text.length)):0}});searchDecorations=this.decorationRenderer.create({layer:"behind-text",paint:({context:t,fragments:r})=>{t.fillStyle=this.searchDecorationColor,t.globalAlpha=this.searchDecorationAlpha;for(let n of r)t.fillRect(n.x,n.y,n.width,n.height)}});searchDecorationAlpha=1;searchDecorationColor=Rc;searchRanges=[];searchHighlightTimer;searchHighlight;undoRecords=[];undoSize=0;inputEnabled=!0;wrapEnd=!1;static{St(e,{tagName:"c-source",init:[He("tabSize"),He("indentWithTabs"),He("fatCursor"),He("gutters")],augment:[_e(`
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
`),t=>{let{buffer:r}=t,n=t.host,i=t.text,o=So(n,i.canvas),a=t.hitTest,s=Oo(t,n),f=s.element===s.clipboardElement?me(s.element,"paste"):ye(me(s.clipboardElement,"paste"),me(s.element,"paste").filter(k=>k.composedPath()[0]===s.element)),c=s.element===s.clipboardElement?me(s.element,"copy"):ye(me(s.clipboardElement,"copy"),me(s.element,"copy").filter(k=>k.composedPath()[0]===s.element)),l=s.element===s.clipboardElement?me(s.element,"cut"):ye(me(s.clipboardElement,"cut"),me(s.element,"cut").filter(k=>k.composedPath()[0]===s.element)),u=2048,d=0,b=0,w,m=!1;n.insertBefore(o.canvas,i.measureElement),t.tabIndex=s.kind==="edit-context"?0:-1,t.setAttribute("role","textbox"),t.setAttribute("aria-multiline","true"),t.autocapitalize="off",t.setAttribute("autocorrect","off"),t.spellcheck=!1,t.hasAttribute("aria-label")||t.setAttribute("aria-label","Source editor");function x(){s.element.setAttribute("aria-readonly",String(!t.input.enabled));let{selectionAnchor:k,selectionHead:T}=t;(!d||T<b+u/4||T>d-u/4)&&(b=Math.max(0,T-u),d=Math.min(r.length,T+u)),d=Math.min(d,r.length);let X=d-b;s.sync(r.getText(b,d),Math.max(0,Math.min(k-b,X)),Math.max(0,Math.min(T-b,X)),b)}function v(){let k=t.selectionState,T=i.firstVisibleLine,X=i.toRender.at(-1),Z=X?i.getPosition(X,X.text.length).line:T,J=k.flatMap(U=>{let{start:ee,end:ne}=yt(U),ie=r.positionAt(ee),te=r.positionAt(ne);return te.line<T||ie.line>Z?[]:[{selection:U,startPosition:ie,endPosition:te}]});if(o.setSelection(J.flatMap(({startPosition:U,endPosition:ee})=>i.getSelectionRects(U,ee)),t.offsetY),!t.matches(":focus-within")){o.hideCaret();return}let H=t.fatCursor?parseFloat(getComputedStyle(t.scrollMeasure).height):void 0,K=J.flatMap(({selection:U,startPosition:ee,endPosition:ne})=>{let ie=U.head<U.anchor?ee:ne,te=i.getCaret(ie,H,t.wrapEnd);return te?[te]:[]});o.setPositions(K,t.offsetY,t.wrapEnd),i.getCaret(r.positionAt(t.selectionHead))&&s.setBounds(o.bounds)}let h="nearest";function p(){let k=r.positionAt(t.selectionHead),T=i.getCaret(k,void 0,t.wrapEnd);if(T){let X=T.y+t.offsetY,Z=(W,U,ee,ne)=>ne==="start"?W:ne==="middle"?W-(ee-U)/2:ne==="end"?W+U-ee:W<0?W:Math.max(0,W+U-ee),J=Z(X,T.height,t.clientHeight,h),H=i.measureElement.offsetLeft,K=Z(T.x-t.scrollLeft-H,T.width,t.clientWidth-H,"nearest");Math.abs(J)>.5&&(t.scrollTop+=J),Math.abs(K)>.5&&(t.scrollLeft+=K)}else t.scrollToRow(t.folding.rowAt(k.line),h);return!T||!i.measured}function g(k,T=!1){t.blockAnchor=void 0,t.setSelectionState(T?t.selectionAnchor:k,k,!0)}function y(k){return k.start===t.selectionHead-1&&/^\. ?$/.test(k.text)?{...k,text:k.text.replace("."," ")}:k}function $(k){let T=t.selection.ranges().filter(({start:X,end:Z})=>X!==Z);return!T.length||!k.clipboardData?!1:(k.preventDefault(),k.clipboardData.setData("text/plain",T.map(({start:X,end:Z})=>r.getText(X,Z)).join(`
`)),!0)}function O(k){if(k.isComposing||(k.key==="Backspace"||k.key==="Delete")&&(k.ctrlKey||k.altKey||k.metaKey))return!1;let T={Enter:t.input.enter,Tab:t.input.tab,Backspace:t.input.backspace,Delete:t.input.del}[k.key];return T?(k.preventDefault(),T(),!0):!1}function E(k){if(s.kind!=="edit-context"||!k.ctrlKey&&!k.metaKey)return;let T=k.key.toLowerCase();T!=="c"&&T!=="x"&&T!=="v"||T!=="v"&&!t.selection.somethingSelected()||(s.clipboardElement.removeAttribute("aria-hidden"),s.clipboardElement.focus({preventScroll:!0}))}function A(){s.clipboardElement!==s.element&&(s.clipboardElement.setAttribute("aria-hidden","true"),s.focus())}function M(k,T,X,Z,J,H){k[T](),Z?t.setBlockSelectionState(H,t.selectionHead,!0):X&&t.setSelectionState(J,t.selectionHead,!0,k===t.cursorY)}function z(k){return!k.ctrlKey&&!k.metaKey||k.key!=="a"?!1:(k.preventDefault(),t.blockAnchor=void 0,t.setSelectionState(0,r.length,!1),!0)}function I(k){let T=k.shiftKey,X=k.altKey&&T,{selectionAnchor:Z,selectionHead:J}=t,H=t.blockAnchor??Z,K,W,U;if(E(k),!O(k)&&!z(k)){if(k.key==="ArrowLeft")!T&&Z!==J?K=Math.min(Z,J):(W=t.cursorX,U="previous");else if(k.key==="ArrowRight")!T&&Z!==J?K=Math.max(Z,J):(W=t.cursorX,U="next");else if(k.key==="ArrowUp")W=t.cursorY,U="previous";else if(k.key==="ArrowDown")W=t.cursorY,U="next";else if(k.key==="Home")W=t.cursorX,U="goStart";else if(k.key==="End")W=t.cursorX,U="goEnd";else if(k.key==="PageUp"||k.key==="PageDown")W=t.cursorY,U=k.key==="PageUp"?"previousPage":"nextPage";else return;k.preventDefault(),W&&U?M(W,U,T,X,Z,H):K!==void 0&&g(K,T),t.cursor.reveal()}}function S(k,T){let X=n.getBoundingClientRect(),Z=k.clientX-X.left,J=k.clientY-X.top,H=a.getCaretAtPosition(Z,J,T);if(!H)return;let K=T&&!k.shiftKey?a.getCaretAtPosition(Z,J):void 0,W=r.indexAt(H.position);return{index:W,dragAnchor:K?r.indexAt(K.position):W,wrapEnd:H.wrapEnd}}function R(k){k&&t.hasPointerCapture(k.pointerId)&&t.releasePointerCapture(k.pointerId),t.blockAnchor=void 0,w=void 0,m=!1}function N(){t.folding.reset(),t.clearHistory(),t.highlightSearch(t.searchHighlight?.query,t.searchHighlight),t.blockAnchor=void 0,t.selectionExtending=!1,d=b=0,t.setSelectionsState(t.selectionSnapshot(),!1)}return t.revealSelection=k=>{h=k,i.measured?t.revealPending=p():(t.revealPending=!0,t.refresh.next({dataLength:t.folding.visibleCount}))},t.selectionSync=k=>{t.revealPending=!1,x(),k&&t.cursor.reveal(),v()},t.rendered=()=>{t.revealPending&&(t.revealPending=p()),v()},t.reset=N,N(),ye(Ne(k=>{s.connect(),x(),k.signal.subscribe(()=>s.dispose())}),Qe(n).raf(()=>o.resize()),tn(t).tap(k=>k?v():o.hideCaret()),Ke(t,"fatCursor").tap(k=>{o.setOptions({type:k?"block":"text"}),v()}),s.updates.tap(k=>{if(!t.input.enabled){x();return}if(k=y(k),![k.start,k.end,k.selectionStart,k.selectionEnd].every(Number.isInteger)||k.start<0||k.end<k.start||k.end>r.length){x();return}t.applySelectionEdit(()=>k.text,{start:k.start,end:k.end},{anchor:k.selectionStart,head:k.selectionEnd},!0),x()}),me(s.element,"keydown").tap(I),c.tap(k=>{$(k),A()}),l.tap(k=>{k.preventDefault(),$(k)&&t.input.insert(""),A()}),f.tap(k=>{let T=k.clipboardData?.getData("text/plain");T!==void 0&&(k.preventDefault(),t.input.insert(T),A())}),me(t,"pointerdown").tap(k=>{if(k.button!==0||k.composedPath().includes(t.gutterHost))return;let T=S(k,!k.altKey);if(!T)return;k.preventDefault(),s.focus();let X=k.shiftKey?t.selectionAnchor:T.index;w=k.shiftKey?X:T.dragAnchor,m=k.altKey,t.setPointerCapture(k.pointerId),m?t.setBlockSelectionState(w,T.index,!1):(t.blockAnchor=void 0,t.setSelectionState(X,T.index,!1,!1,T.wrapEnd))}),me(t,"pointermove").tap(k=>{if(w===void 0)return;if(!(k.buttons&1)){R(k);return}let T=S(k);T&&(m?t.setBlockSelectionState(w,T.index,!0):t.setSelectionState(w,T.index,!0))}),me(t,"pointerup").tap(R),me(t,"pointercancel").tap(R),me(t,"lostpointercapture").tap(()=>R()),at.tap(()=>{o.updateStyles()}),Ke(t,"gutters").tap(k=>{t.gutterHost.replaceChildren(...k.map(T=>T.element)),t.refresh.next({dataLength:t.folding.visibleCount})}).switchMap(k=>{let T=k.flatMap(X=>X.changes?[X.changes]:[]);return T.length?ye(...T):qe}).tap(()=>t.refresh.next({dataLength:t.folding.visibleCount})))}]})}constructor(){super(),this.changes=this.changeSubject}get geometry(){return this.geometryFeature}get decorations(){return this.decorationRenderer}get fold(){return this.folding}get selectionAnchor(){return this.activeSelection.anchor}get selectionHead(){return this.activeSelection.head}get activeSelection(){return this.selectionState.at(-1)??Wr}cursorFeature(t){return{get index(){return t.index},go:t.go,range:t.range,indexAt:t.indexAt,reveal:t.reveal??((r="nearest")=>{this.isConnected&&this.revealSelection?.(r)}),goStart:t.goStart,goEnd:t.goEnd,next:t.next,previous:t.previous,nextLogical:t.nextLogical??t.next,previousLogical:t.previousLogical??t.previous,nextPage:t.nextPage,previousPage:t.previousPage,getVisibleFirst:t.getVisibleFirst,getVisibleMiddle:t.getVisibleMiddle,getVisibleLast:t.getVisibleLast}}visibleTargets(t,r=!1){let n=i=>{if(!this.isConnected||!this.host.clientWidth||!this.host.clientHeight||!this.text.measured)return;let o=this.text.getVisiblePosition(i,r?this.buffer.positionAt(this.selectionHead):void 0);return o&&t(o)};return{getVisibleFirst:()=>n(0),getVisibleMiddle:()=>n(.5),getVisibleLast:()=>n(1)}}scrollCursor(t){let r=this,n=t==="x"?"scrollLeft":"scrollTop",i=()=>parseFloat(getComputedStyle(r.scrollMeasure)[t==="x"?"width":"height"])||0,o=()=>t==="x"?r.clientWidth:r.clientHeight,a=b=>{let w=i();return w?b/w:0},s=()=>a(r[n]),f=()=>a(o()),c=()=>a(Math.max(0,(t==="x"?r.scrollWidth:r.scrollHeight)-o())),l=b=>Number.isNaN(b)?s():Math.max(0,Math.min(b,c())),u=b=>{r.revealPending=!1;let w=i();w&&(r[n]=l(b)*w)},d=b=>r.isConnected&&f()>0?s()+f()*b:void 0;return r.cursorFeature({get index(){return s()},go:u,indexAt:l,reveal:()=>u(s()),range:(b=s(),w=b)=>({start:Math.min(l(b),l(w)),end:Math.max(l(b),l(w))}),goStart:()=>u(0),goEnd:()=>u(1/0),next:(b=1)=>u(s()+b),previous:(b=1)=>u(s()-b),nextPage:(b=1)=>u(s()+f()*b),previousPage:(b=1)=>u(s()-f()*b),getVisibleFirst:()=>d(0),getVisibleMiddle:()=>d(.5),getVisibleLast:()=>d(1)})}goTo(t,r=!1){r&&(this.preferredIndex??=this.selectionHead),this.blockAnchor=void 0,this.selectionExtending?this.setActiveSelectionState(this.selectionAnchor,t,!1,r):this.setSelectionState(t,t,!1,r)}repeatNavigation(t,r){if(!(!Number.isSafeInteger(t)||t<0))for(let n=0;n<Math.min(t,this.buffer.length+1);n++)r()}goColumn(t){this.goTo(this.cursorX.range(t).start)}*displayPositions(t){let{line:r}=this.buffer.positionAt(t),n=this.folding.lineAt(this.folding.rowAt(r)),i=this.buffer.indexAt({line:n,ch:0}),o=this.folding.spans(n)??[{start:i,end:i+this.buffer.getLine(n).length}],a=Number.isInteger(this.tabSize)&&this.tabSize>0&&this.tabSize<=256?this.tabSize:4,s=0;yield{index:i,column:s};for(let f of o){if(f.folded){yield{index:f.end,column:++s};continue}for(let{segment:c,index:l}of Si.segment(this.buffer.getText(f.start,f.end)))s+=c==="	"?a-s%a:Ic(c),yield{index:f.start+l+c.length,column:s}}}displayColumn(t){let r=0;for(let n of this.displayPositions(t)){if(n.index>t)break;r=n.column}return r}displayIndex(t){t=this.normalizeOrdinal(t,1/0);let r=0;for(let n of this.displayPositions(this.selectionHead))if(n.column>t||(r=n.index,n.column===t))break;return r}moveColumn(t){let r=this.buffer.positionAt(this.selectionHead),n=Si.segment(this.buffer.getLine(r.line)).containing(r.ch-(t<0?1:0));if(!n)return this.moveHorizontal(t);let i=this.selectionHead-r.ch+n.index+(t>0?n.segment.length:0),o=this.folding.hiddenAt(i);o&&(i=t>0?o.to:o.from),this.goTo(i)}moveHorizontal(t,r=1){let n=this.selectionHead;for(let i=0;i<r;i++){n=this.stepIndex(n,t);let o=this.folding.hiddenAt(n);o&&(n=t===1?o.to:o.from)}this.goTo(n)}goLine(t){this.goTo(this.buffer.indexAt({line:t,ch:0}))}moveVertical(t){let r=this.preferredIndex??=this.selectionHead,n=this.buffer.positionAt(this.selectionHead),i=this.text.getCaret(n),o=this.preferredX??this.text.getCaret(this.buffer.positionAt(r))?.x,a;if(i&&o!==void 0){this.preferredX=o;let s=this.hitTest.getCaretAtPosition(o,i.y+this.offsetY+t*i.height+i.height/2);s&&(a=this.buffer.indexAt(s.position))}(a===void 0||a===this.selectionHead)&&(a=this.folding.indexAt(this.folding.lineAt(this.folding.rowAt(n.line)+t),this.folding.columnAt(r))),this.goTo(a,!0)}moveLogical(t){let r=this.preferredIndex??=this.selectionHead,{line:n}=this.buffer.positionAt(this.selectionHead),i=this.folding.lineAt(this.folding.rowAt(n)+t),o=this.folding.indexAt(i,this.folding.columnAt(r)),a=this.buffer.positionAt(o),s=Si.segment(this.buffer.getLine(a.line)).containing(a.ch);this.goTo(s?o-a.ch+s.index:o,!0)}movePage(t){let r=this.buffer.positionAt(this.selectionHead),n=this.text.measureElement.offsetHeight||16,i=Math.max(1,Math.floor(this.clientHeight/n)),o=this.folding.indexAt(this.folding.lineAt(this.folding.rowAt(r.line)+t*i),this.folding.columnAt(this.selectionHead)),a=o>0&&(this.buffer.getText(o-1,o+1).codePointAt(0)??0)>65535;this.goTo(a?o-1:o,!0)}tokenAt(t){t=this.clampSelection(t);let r=this.getTokenAt(t),n=this.selection.somethingSelected(),{start:i,end:o}=r??(n?this.selection.range():this.buffer.wordRange(t));return{start:i,end:o,value:this.getText(i,o),type:n?"selection":zg.find(a=>a===r?.kind)??"unknown",cursor:{start:t,end:t,value:this.getText(i,t)},getBox:()=>{let a=this.geometry.caret(i);if(a.status!=="visible")return;let{x:s,y:f,width:c,height:l}=a.bounds;return{left:s,top:f,right:s+c,bottom:f+l}},getStyle:()=>{let a=getComputedStyle(this);return`font:${a.font};tab-size:${a.tabSize};letter-spacing:${a.letterSpacing}`}}}tokenIndex(t=this.selectionHead){let r=this.highlight.getNavigationTokens(),n=0,i=r.length;for(;n<i;){let o=n+i>>1,a=r[o];a&&a.end<=t?n=o+1:i=o}return n}tokenRange(t,r){let n=this.highlight.getNavigationTokens();return n.length?(t=this.normalizeOrdinal(t,n.length),r=this.normalizeOrdinal(r,n.length),t>r&&([t,r]=[r,t]),{start:n[t]?.start??this.buffer.length,end:n[r]?.end??this.buffer.length}):{start:this.selectionHead,end:this.selectionHead}}goToken(t,r){let n=this.highlight.getNavigationTokens();if(n.length){if(t=this.normalizeOrdinal(t,n.length),r){for(;t>=0&&t<n.length;){let i=n[t];if(i&&!this.folding.hiddenAt(i.start))break;t+=r}if(t<0||t>=n.length){let i=t<0?0:this.buffer.length;this.folding.hiddenAt(i)||this.goTo(i);return}}this.goTo(n[t]?.start??this.buffer.length)}}normalizeOrdinal(t,r){return t===1/0?r:Number.isFinite(t)?Math.max(0,Math.min(Math.trunc(t),r)):0}editLines(t){let r=this.selectionSnapshot(),n=r.map((m,x)=>{let v=yt(m),h=this.buffer.positionAt(v.start).line,p=this.buffer.positionAt(v.end);return{first:h,last:p.line-(v.end>v.start&&p.ch===0?1:0),indexes:[x]}}).sort((m,x)=>m.first-x.first||m.last-x.last),i=[];for(let m of n){let x=i.at(-1);x&&m.first<=x.last+(t==="remove"?1:0)?(x.last=Math.max(x.last,m.last),x.indexes.push(...m.indexes)):i.push(m)}let o=Number.isInteger(this.tabSize)&&this.tabSize>0&&this.tabSize<=256?this.tabSize:4,a=m=>{let x=0;for(let v of m)x+=v==="	"?o-x%o:1;return x},s=m=>this.indentWithTabs?"	".repeat(Math.floor(m/o))+" ".repeat(m%o):" ".repeat(m),f=m=>this.buffer.getLine(m).match(/^[\t ]*/)?.[0]??"",c=[],l,u=m=>{let x=f(m),v=a(x);if(t==="more")v+=o;else if(t==="less")v=Math.max(0,Math.floor((v-1)/o)*o);else if(v=0,this.buffer.getLine(m).trim()){let p=m-1;for(;p>=0&&!this.buffer.getLine(p).trim();)p--;p>=0&&(v=l?.line===p?l.column:a(f(p))),l={line:m,column:v}}let h=this.buffer.lineRange(m).start;c.push({start:h,end:h+x.length,text:s(v)})},d=({last:m,indexes:x},v)=>{let h=this.buffer.lineRange(m+1).start,p=m+1<this.buffer.getLineCount(),g=p?this.buffer.getText(v.end,h):m>0?this.buffer.getText(this.buffer.lineRange(m-1).end,this.buffer.lineRange(m).start):`
`,y=s(a(f(m))),$=p?h:v.end;c.push({start:$,end:$,text:p?y+g:g+y,indexes:x,caret:p?y.length:g.length+y.length})};for(let m of i){let x=this.buffer.lineRange(m.first,m.last);if(t==="insert")d(m,x);else if(t==="remove"){let v=m.last+1<this.buffer.getLineCount();c.push({start:!v&&m.first>0?this.buffer.lineRange(m.first-1).end:x.start,end:v?this.buffer.lineRange(m.last+1).start:x.end,text:""})}else for(let v=m.first;v<=m.last;v++)u(v)}let b=r,w=[];c.reverse();for(let m of c){if(this.buffer.getText(m.start,m.end)===m.text)continue;let x=this.replace(m.start,m.end,m.text);if(w.push(x),b=b.map(v=>{let h=this.mapSelection(v,x);if(t==="insert"||t==="remove")return h;let p=(g,y)=>g>x.start&&g<x.end?Math.max(x.start,g+x.text.length-x.removed.length):y;return{anchor:p(v.anchor,h.anchor),head:p(v.head,h.head)}}),m.indexes)for(let v of m.indexes){let h=m.start+(m.caret??0);b[v]={anchor:h,head:h}}this.changeSubject.next(x)}w.length&&(this.blockAnchor=void 0,this.setSelectionsState(b,!1),this.recordHistory({changes:w,before:r,after:this.selectionSnapshot()},!1))}applyEdit(t,r){let n=this.selectionSnapshot(),i=Math.min(r.start,r.end),o=this.replace(i,Math.max(r.start,r.end),t),a=o.start+t.length,s=n.map(f=>this.mapSelection(f,o));return s[s.length-1]={anchor:a,head:a},this.setSelectionsState(s,!1),this.recordHistory({changes:[o],before:n,after:this.selectionSnapshot()},!1),this.changeSubject.next(o),o}applySelectionEdit(t,r,n,i=!1,o){let a=this.selectionSnapshot(),s=a.length-1,f=a[s]??Wr,c=f.head,l=a.map((x,v)=>{let h=o?.(x)??yt(x);return r&&v===s?h=r:r&&x.anchor===x.head&&f.anchor===f.head&&(h={start:x.head+r.start-c,end:x.head+r.end-c}),{index:v,range:this.cursor.range(h.start,h.end)}});l.sort((x,v)=>x.range.start-v.range.start||x.range.end-v.range.end);let u=[];for(let x of l){let v=u.at(-1);v&&Pg(x.range,v.range)?(v.range={start:Math.min(v.range.start,x.range.start),end:Math.max(v.range.end,x.range.end)},v.indexes.push(x.index)):u.push({indexes:[x.index],range:x.range})}let d=a.map(x=>({...x})),b=[],w;u.reverse();for(let x of u){let v=typeof t=="string"?t:t(x.range);if(typeof t!="string"&&v.length===x.range.end-x.range.start&&this.buffer.getText(x.range.start,x.range.end)===v)continue;let h=this.replace(x.range.start,x.range.end,v);b.push(h);for(let[g,y]of d.entries())d[g]=this.mapSelection(y,h);let p=h.start+v.length;for(let g of x.indexes)d[g]=g===s&&n?{...n}:{anchor:p,head:p},g===s&&(w=h);this.changeSubject.next(h)}if(!b.length)return;this.blockAnchor=void 0,this.setSelectionsState(d,!1),this.recordHistory({changes:b,before:a,after:this.selectionSnapshot()},i);let m=w??b[0];if(!m)throw new Error("Selection edit failed");return m}replayHistory(t,r){let n=r?[...t.changes].reverse():t.changes;for(let i of n){let o=r?i.removed:i.text,a=r?i.text.length:i.removed.length;this.changeSubject.next(this.replace(i.start,i.start+a,o))}this.blockAnchor=void 0,this.setSelectionsState(r?t.before:t.after,!1)}clearHistory(){this.redoRecords.length=0,this.redoSize=0,this.undoRecords.length=0,this.undoSize=0}findAllSearch(t,r={}){return t===void 0?[]:(this.search.lastSearch=t,this.search.lastOptions={...r},[...Ur(this.getText(),t,r.caseSensitive)])}activeMatch(t,r){let n=this.activeSearch;if(!n||n.caseSensitive!==r||n.query!==t&&!(n.query instanceof RegExp&&t instanceof RegExp&&n.query.source===t.source&&n.query.flags===t.flags))return;let{start:i,end:o}=this.selection.range();if(i===n.range.start&&(o===i||o===n.range.end))return n.range}findSearch(t,{select:r=!0,...n}={}){if(t===void 0)return;let i=this.activeMatch(t,n.caseSensitive),o=i??this.selection.range(),a=n.reverse??!1,s=a?o.start:o.end;i&&i.start===i.end&&(s+=a?-1:1);let f,c,l;for(let u of Ur(this.getText(),t,n.caseSensitive))if(f??=u,c=u,a)u.end<=s&&(l=u);else if(u.start>=s){l=u;break}if(l??=a?c:f,this.search.lastSearch=t,this.search.lastOptions=n,!l){r?this.selection.set(this.cursor.index):this.activeSearch=void 0;return}return r?this.selection.set(l.start,l.end):(this.selection.end(),this.selection.set(l.start)),this.activeSearch={query:t,caseSensitive:n.caseSensitive,range:l},l}highlightSearch(t,r={}){if(clearTimeout(this.searchHighlightTimer),this.searchHighlightTimer=void 0,t===void 0||t===""){this.searchRanges=[],this.searchHighlight=void 0,this.searchDecorations.clear();return}this.updateSearchDecorationStyle(),this.searchHighlight={query:t,caseSensitive:r.caseSensitive},this.searchRanges=[...Ur(this.getText(),t,r.caseSensitive)],this.searchDecorations.replaceAll(this.searchRanges.map(n=>({range:n,value:void 0})))}updateSearchHighlights(t){let r=this.searchHighlight;if(!r)return;if(typeof r.query!="string"){this.searchHighlightTimer===void 0&&(this.searchHighlightTimer=window.setTimeout(()=>{this.highlightSearch(r.query,r)},0));return}let n=this.searchRanges,i=r.query.length,o=t.text.length-(t.end-t.start),a=t.start+t.text.length,s=0,f=n.length;for(;s<f;){let d=s+f>>1;(n[d]?.end??0)<=t.start?s=d+1:f=d}let c=s;for(;c<n.length&&(n[c]?.start??1/0)<t.end;)c++;for(let d=c;o&&d<n.length;d++){let b=n[d];b&&(b.start+=o,b.end+=o)}let l=Math.max(n[s-1]?.end??0,t.start-i+1),u=this.scanSearchHighlights(l,c,a,r.query,r.caseSensitive);this.searchRanges=n.slice(0,s).concat(u.updated,n.slice(u.right)),this.searchDecorations.replaceRange({start:l,end:u.end},u.updated.map(d=>({range:d,value:void 0})))}scanSearchHighlights(t,r,n,i,o){let a=this.searchRanges,s=i.length,f=[],c=t,l=n;for(;c<this.buffer.length;){let u=Math.min(this.buffer.length,c+4096+s-1),d=this.buffer.getText(c,u),b=c;for(let w of Ur(d,i,o)){let m={start:c+w.start,end:c+w.end};for(;r<a.length&&(a[r]?.start??1/0)<m.start;)l=Math.max(l,a[r]?.end??0),r++;if(m.start>=n&&a[r]?.start===m.start)return{updated:f,right:r,end:m.start};f.push(m),b=m.end}for(c=Math.max(b,u-s+1),u===this.buffer.length&&(c=u);r<a.length&&(a[r]?.start??1/0)<c;)l=Math.max(l,a[r]?.end??0),r++;if(c>=n+s&&c>=l)return{updated:f,right:r,end:c}}return{updated:f,right:r,end:this.buffer.length+1}}historyRecordSize(t){return t.changes.reduce((r,n)=>r+n.text.length+n.removed.length,0)}updateSearchDecorationStyle(){let t=matchMedia("(forced-colors: active)").matches;this.searchDecorationColor=getComputedStyle(this).getPropertyValue("--cxl-source-search-highlight").trim()||(t?"Highlight":Rc),this.searchDecorationAlpha=t?.35:1}recordHistory(t,r){this.redoRecords.length=0,this.redoSize=0;let n=this.undoRecords.at(-1),i=t.before.at(-1),o=t.after.at(-1),a=t.changes[0],s=n?.changes[0];r&&n&&a&&s&&t.changes.length===1&&n.changes.length===1&&this.selectionsEqual(n.after,t.before)&&t.before.length===1&&i?.anchor===i?.head&&o?.anchor===o?.head&&!a.removed&&a.start===s.start+s.text.length?(this.undoSize-=this.historyRecordSize(n),n.changes[0]={...s,text:s.text+a.text,lineEnd:Math.max(s.lineEnd,a.lineEnd),lineDelta:s.lineDelta+a.lineDelta},n.after=t.after,this.undoSize+=this.historyRecordSize(n)):(this.undoRecords.push(t),this.undoSize+=this.historyRecordSize(t)),this.undoSize=this.trimHistory(this.undoRecords,this.undoSize)}selectionSnapshot(){return this.selectionState.map(t=>({...t}))}setSelectionState(t,r,n,i,o){this.setSelectionsState([{anchor:t,head:r}],n,i,o)}setBlockSelectionState(t,r,n){t=this.clampSelection(t),r=this.clampSelection(r);let i=this.buffer.positionAt(t),o=this.buffer.positionAt(r);this.folding.reveal(t),this.folding.reveal(r);let a=this.folding.hasHiddenLines,s=a?this.folding.rowAt(i.line):i.line,f=a?this.folding.rowAt(o.line):o.line,c=s<=f?1:-1,l=[],u=a?this.folding.columnAt(t):i.ch,d=a?this.folding.columnAt(r):o.ch;for(let b=s;;b+=c){let w=a?this.folding.lineAt(b):b;if(l.push({anchor:this.folding.indexAt(w,u),head:this.folding.indexAt(w,d)}),b===f)break}this.blockAnchor=t,this.setSelectionsState(l,n)}setActiveSelectionState(t,r,n,i=!1){let o=this.selectionSnapshot();o[o.length-1]={anchor:t,head:r},this.setSelectionsState(o,n,i)}setSelectionsState(t,r,n=!1,i=!1){this.activeSearch=void 0,n||(this.preferredX=this.preferredIndex=void 0);let o=(t.length?t:[Wr]).map(({anchor:s,head:f})=>({anchor:this.clampSelection(s),head:this.clampSelection(f)}));if(this.folding.hasHiddenLines)for(let s of o)this.folding.reveal(s.anchor),this.folding.reveal(s.head);let a=!this.selectionsEqual(this.selectionState,o);this.selectionState=o,this.wrapEnd=i,this.selectionSync?.(r),a&&this.selectionSubject.next()}mapSelection(t,r){let n=r.text.length-(r.end-r.start),i=o=>o<=r.start?o:o>=r.end?o+n:r.start+r.text.length;return{anchor:i(t.anchor),head:i(t.head)}}selectionsEqual(t,r){return t.length===r.length&&t.every((n,i)=>{let o=r[i];return o?.anchor===n.anchor&&o.head===n.head})}trimHistory(t,r){for(;t.length>Rg||r>Ng;){let n=t.shift();n&&(r-=this.historyRecordSize(n))}return r}initializeRenderer(){let{decorationRenderer:t,gutterHost:r,host:n,refresh:i,text:o}=this;this.rowHeights.clear();let a=new Map,s=new Se,f=parseInt(n.style.getPropertyValue("--source-gutter-width"),10)||0,c=f,l=this.scrollTop,u,d=new Set,b=y=>{let $=this.folding.spans(y);return $?this.renderFoldedLine(y,$):o.renderLine(y,this.buffer.getLine(y),this.highlight.getLine(y))},w=(y,$)=>{let O=this.folding.lineAt(y);$===0&&(this.scrollTop!==l&&(u=void 0),c!==f&&(f=c,n.style.setProperty("--source-gutter-width",`${f}px`),o.resize()),o.begin(O));let E=b(O);return a.set(y,E.offsetHeight),E},m=()=>{let y=o.toRender,$=y[0],O=y.at(-1);if(!$||!O||!u)return y;let E=this.folding.rowAt($.row),A=this.folding.rowAt(O.row);if(E>u.end||A<u.start||E<=u.start&&A>=u.end)return y;let M=y.length;for(let S=A+1;S<=u.end;S++)b(this.folding.lineAt(S));let z=y.splice(M),I=$.offsetTop;for(let S=E-1;S>=u.start;S--){let{offsetHeight:R}=b(this.folding.lineAt(S)),N=y.at(-1);I-=R,N&&(N.offsetTop=I)}return[...y.splice(M).reverse(),...y,...z]},x=()=>{r.style.width&&(r.style.width="");for(let y of d)y.inert=!1;d.clear()},v=y=>{y.inert=!0,d.add(y)},h=()=>{r.style.width=`${f}px`;let y=r.getBoundingClientRect(),$=r.querySelectorAll(':scope > :not([part~="gutter-group"]), :scope > [part~="gutter-group"] > *');for(let O of $){if(O.inert)continue;let E=O.getBoundingClientRect();(!y.width||!E.width||E.left>=y.right||E.right<=y.left)&&v(O)}},p=()=>{let y=this.gutters.filter(k=>!jc(k));if(!y.length)return;let $=r.getBoundingClientRect(),O=getComputedStyle(r),E=parseFloat(O.borderTopWidth),A=parseFloat(O.borderBottomWidth),M=parseFloat(O.height),z=O.boxSizing==="border-box"?M:M+E+A+parseFloat(O.paddingTop)+parseFloat(O.paddingBottom),I=z>0?$.height/z:0,S=$.top+E*I,R=$.bottom-A*I,N=[];for(let k of y){let{element:T,focusTargets:X}=k,Z=X?X.call(k):[T,...T.querySelectorAll("*")];for(let J of Z){if(!(J instanceof HTMLElement)||J.inert||!X&&J.tabIndex<0&&!J.hasAttribute("tabindex")&&!J.hasAttribute("contenteditable")&&!J.part.contains("gutter-element")&&!J.shadowRoot&&!J.localName.includes("-"))continue;let H=J.getBoundingClientRect();(H.width||H.height)&&(S>=R||H.top>=R||H.bottom<=S)&&N.push(J)}}for(let k of N)v(k)},g=(y,$)=>{let O=m(),E={lines:O,lineCount:this.buffer.getLineCount(),offset:y,viewportHeight:$};x();for(let z of this.gutters)z.render(E);c=r.offsetWidth;let A=O[0],M=O.at(-1);c>f&&A&&M&&(u={start:this.folding.rowAt(A.row),end:this.folding.rowAt(M.row)}),c!==f&&h(),p()};return n.append(r,t.behindCanvas,o.canvas,t.aboveCanvas,o.foldHost,o.measureElement,this.scrollMeasure),this.shadowRoot?.append(n),this.updateSearchDecorationStyle(),i.next({dataLength:this.folding.visibleCount}),ye(wt(this,{attributes:!0,attributeFilter:["style","class"]}).raf(()=>this.resetRenderer()),Qe(n).raf(()=>{u=void 0,n.clientHeight>0&&n.clientWidth>0&&o.resize()}),Qe(r).raf(()=>{r.offsetWidth!==f&&this.resetRenderer()}),cn({host:n,scrollElement:this,scrollContainer:this.shadowRoot??void 0,estimateSize:Bt,refresh:ye(i.tap(()=>{u=void 0}),s).tap(({dataLength:y,resetFrom:$=y})=>{for(let O of this.rowHeights.keys())(O>=$||O>=y)&&this.rowHeights.delete(O)}),render:w,dataLength:this.folding.visibleCount,translate:!1}).tap(y=>{l=this.scrollTop;let $=o.toRender.at(-1);if(!$)return;let O=this.folding.rowAt($.row),E=O>=y.end||y.end===y.dataLength?y.end:y.end-1;for(let[I,S]of a)(y.atEnd||I>=y.start-1&&I<E)&&this.rowHeights.set(I,S);let A=n.clientHeight,M=y.offset+$.offsetTop+$.height,z=O+1<y.dataLength&&M<A;for(let I=O+1;I<y.dataLength&&M<A;I++){let S=w(I,1);M=y.offset+S.offsetTop+S.offsetHeight}a.clear(),g(y.offset,A),c!==f?s.next({dataLength:y.dataLength,resetFrom:0}):z&&s.next({dataLength:y.dataLength}),this.offsetY=y.offset,o.commit(y.offset),t.render(),this.rendered()}),an().tap(()=>this.resetRenderer()),at.tap(()=>{o.updateStyles(),this.updateSearchDecorationStyle(),this.resetRenderer()})).finalize(x)}resetRenderer(){this.text.resize(),this.refresh.next({dataLength:this.folding.visibleCount,resetFrom:0})}scrollToRow(t,r){let n=t*Bt,i=this.folding.visibleCount*Bt;for(let[l,u]of this.rowHeights){let d=u-Bt;i+=d,l<t&&(n+=d)}let o=this.host.clientHeight,a=i-o,s=this.rowHeights.get(t)??Bt,f=this.scrollTop/Math.max(1,this.scrollHeight-this.clientHeight)*a,c=r==="start"?n:r==="middle"?n-(o-s)/2:r==="end"?n+s-o:n<f?n:Math.max(f,n+s-o);this.scrollTop=a>0?Math.ceil(Math.max(c,0)/a*(this.scrollHeight-this.clientHeight)):0}replaced(t){let r=t.lineDelta?this.folding.rowAt(t.lineStart):void 0;this.folding.replaced(t);for(let n of this.gutters)n.replaced?.(t);this.text.invalidate(t.lineStart,t.lineEnd,t.lineDelta),this.decorationRenderer.replaced(t),this.updateSearchHighlights(t),this.refresh.next({dataLength:this.folding.visibleCount,resetFrom:r})}highlighted(t,r,n=!1){t&&this.folding.update(n?[]:r),this.refresh.next({dataLength:this.folding.visibleCount})}colorsChanged(){this.text.setTokenColors(this.tokenColors),this.refresh.next({dataLength:this.folding.visibleCount})}rendered(){}reset(){this.folding.reset(),this.clearHistory(),this.selectionExtending=!1;for(let t of this.gutters)t.reset?.();this.decorationRenderer.reset(),this.searchHighlight&&this.highlightSearch(this.searchHighlight.query,this.searchHighlight),this.setSelectionsState(this.selectionSnapshot(),!1)}applyInput(t,r){this.input.enabled&&this.applySelectionEdit(t,void 0,void 0,!1,r)}stepIndex(t,r){let n=r<0?t-2:t,i=this.buffer.getText(n,n+2),o=i===`\r
`||(i.codePointAt(0)??0)>65535;return this.clampSelection(t+r*(o?2:1))}deleteInput(t){this.applyInput(()=>"",r=>{let n=yt(r);if(n.start!==n.end)return n;let i=n.start,o=this.stepIndex(i,t);return t<0?{start:o,end:i}:{start:i,end:o}})}renderFoldedLine(t,r){let n="",i=[],o=[];for(let a of r){let s=this.buffer.positionAt(a.start),f=n.length;if(n+=a.folded?"\u2026":this.buffer.getText(a.start,a.end),o.push({start:f,end:n.length,position:s,endPosition:a.folded?this.buffer.positionAt(a.end):void 0}),!a.folded)for(let c of this.highlight.getLine(s.line)){let l=Math.max(c.start,s.ch),u=Math.min(c.end,s.ch+n.length-f);l<u&&i.push({start:f+l-s.ch,end:f+u-s.ch,kind:c.kind})}}return this.text.renderLine(t,n,i,o)}foldBoundary(t){return this.folding.hiddenAt(t)?.from??t}clampSelection(t){return t===1/0?this.buffer.length:Number.isFinite(t)?Math.max(0,Math.min(Math.trunc(t),this.buffer.length)):0}};Pe.imports=[];export{_t as Code,Nc as Source,Cg as foldGutter,jg as gutterMarkers,Tg as lineNumbers,yi as loadSourceHighlighter};
