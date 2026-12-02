(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.iE(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.ev(b)
return new s(c,this)}:function(){if(s===null)s=A.ev(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.ev(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
eB(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ew(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ez==null){A.it()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.d(A.f1("Return interceptor for "+A.u(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.dG
if(o==null)o=$.dG=A.dW(n)
p=q[o]}if(p!=null)return p
p=A.iy(a)
if(p!=null)return p
if(typeof a=="function")return B.Y
s=Object.getPrototypeOf(a)
if(s==null)return B.J
if(s===Object.prototype)return B.J
if(typeof q=="function"){o=$.dG
if(o==null)o=$.dG=A.dW(n)
Object.defineProperty(q,o,{value:B.B,enumerable:false,writable:true,configurable:true})
return B.B}return B.B},
eM(a,b){if(a<0||a>4294967295)throw A.d(A.aJ(a,0,4294967295,"length",null))
return J.h8(new Array(a),b)},
ed(a,b){if(a<0)throw A.d(A.d2("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
ec(a,b){if(a<0)throw A.d(A.d2("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
h8(a,b){var s=A.e(a,b.h("j<0>"))
s.$flags=1
return s},
ay(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bt.prototype
return J.cy.prototype}if(typeof a=="string")return J.b4.prototype
if(a==null)return J.bu.prototype
if(typeof a=="boolean")return J.cx.prototype
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ar.prototype
if(typeof a=="symbol")return J.by.prototype
if(typeof a=="bigint")return J.bw.prototype
return a}if(a instanceof A.m)return a
return J.ew(a)},
d1(a){if(typeof a=="string")return J.b4.prototype
if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ar.prototype
if(typeof a=="symbol")return J.by.prototype
if(typeof a=="bigint")return J.bw.prototype
return a}if(a instanceof A.m)return a
return J.ew(a)},
ch(a){if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ar.prototype
if(typeof a=="symbol")return J.by.prototype
if(typeof a=="bigint")return J.bw.prototype
return a}if(a instanceof A.m)return a
return J.ew(a)},
K(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ay(a).C(a,b)},
aa(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.iw(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.d1(a).j(a,b)},
fK(a,b,c){return J.ch(a).i(a,b,c)},
e8(a,b){return J.ch(a).k(a,b)},
fL(a,b){return J.ch(a).X(a,b)},
e9(a,b){return J.ch(a).H(a,b)},
af(a){return J.ay(a).gv(a)},
fM(a){return J.d1(a).gt(a)},
fN(a){return J.ch(a).gu(a)},
az(a){return J.ch(a).gq(a)},
aX(a){return J.d1(a).gm(a)},
fO(a){return J.ay(a).gB(a)},
ci(a){return J.ay(a).l(a)},
cv:function cv(){},
cx:function cx(){},
bu:function bu(){},
bx:function bx(){},
as:function as(){},
cL:function cL(){},
bX:function bX(){},
ar:function ar(){},
bw:function bw(){},
by:function by(){},
j:function j(a){this.$ti=a},
cw:function cw(){},
dd:function dd(a){this.$ti=a},
aA:function aA(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bv:function bv(){},
bt:function bt(){},
cy:function cy(){},
b4:function b4(){}},A={ee:function ee(){},
fU(a,b,c){if(t.V.b(a))return new A.c1(a,b.h("@<0>").A(c).h("c1<1,2>"))
return new A.aB(a,b.h("@<0>").A(c).h("aB<1,2>"))},
h9(a){return new A.bB("Field '"+a+"' has not been initialized.")},
av(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
en(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
ih(a,b,c){return a},
eA(a){var s,r
for(s=$.Z.length,r=0;r<s;++r)if(a===$.Z[r])return!0
return!1},
em(a,b,c,d){A.ek(b,"start")
if(c!=null){A.ek(c,"end")
if(b>c)A.al(A.aJ(b,0,c,"start",null))}return new A.bT(a,b,c,d.h("bT<0>"))},
hd(a,b,c,d){if(t.V.b(a))return new A.br(a,b,c.h("@<0>").A(d).h("br<1,2>"))
return new A.aI(a,b,c.h("@<0>").A(d).h("aI<1,2>"))},
bs(){return new A.bc("No element")},
eL(){return new A.bc("Too many elements")},
be:function be(){},
bn:function bn(a,b){this.a=a
this.$ti=b},
aB:function aB(a,b){this.a=a
this.$ti=b},
c1:function c1(a,b){this.a=a
this.$ti=b},
aC:function aC(a,b){this.a=a
this.$ti=b},
d6:function d6(a,b){this.a=a
this.b=b},
d5:function d5(a){this.a=a},
bB:function bB(a){this.a=a},
dq:function dq(){},
f:function f(){},
F:function F(){},
bT:function bT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
a4:function a4(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aI:function aI(a,b,c){this.a=a
this.b=b
this.$ti=c},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
bF:function bF(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a5:function a5(a,b,c){this.a=a
this.b=b
this.$ti=c},
a7:function a7(a,b,c){this.a=a
this.b=b
this.$ti=c},
c_:function c_(a,b,c){this.a=a
this.b=b
this.$ti=c},
c0:function c0(a,b){this.a=a
this.$ti=b},
aM:function aM(a,b){this.a=a
this.$ti=b},
v:function v(){},
bP:function bP(a,b){this.a=a
this.$ti=b},
cp(a,b,c){var s,r,q,p,o,n,m,l=A.i(a),k=A.at(new A.V(a,l.h("V<1>")),!0,b),j=k.length,i=0
for(;;){if(!(i<j)){s=!0
break}r=k[i]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++i}if(s){q={}
for(p=0,i=0;i<k.length;k.length===j||(0,A.z)(k),++i,p=o){r=k[i]
c.a(a.j(0,r))
o=p+1
q[r]=p}n=A.at(new A.bE(a,l.h("bE<2>")),!0,c)
m=new A.N(q,n,b.h("@<0>").A(c).h("N<1,2>"))
m.$keys=k
return m}return new A.bp(A.ha(a,b,c),b.h("@<0>").A(c).h("bp<1,2>"))},
h_(){throw A.d(A.bZ("Cannot modify constant Set"))},
fx(a){var s=A.fw(a)
if(s!=null)return s
return"minified:"+a},
iw(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
u(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ci(a)
return s},
bN(a){var s,r=$.eU
if(r==null)r=$.eU=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
cM(a){var s,r,q,p
if(a instanceof A.m)return A.Y(A.ak(a),null)
s=J.ay(a)
if(s===B.X||s===B.Z||t.ak.b(a)){r=B.D(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.Y(A.ak(a),null)},
eV(a){var s,r,q
if(a==null||typeof a=="number"||A.es(a))return J.ci(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.an)return a.l(0)
if(a instanceof A.a8)return a.b0(!0)
s=$.fJ()
for(r=0;r<1;++r){q=s[r].c_(a)
if(q!=null)return q}return"Instance of '"+A.cM(a)+"'"},
O(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.d.b_(s,10)|55296)>>>0,s&1023|56320)}throw A.d(A.aJ(a,0,1114111,null,null))},
b(a,b){if(a==null)J.aX(a)
throw A.d(A.fs(a,b))},
fs(a,b){var s,r="index"
if(!A.et(b))return new A.am(!0,b,r,null)
s=J.aX(a)
if(b<0||b>=s)return A.ea(b,s,a,r)
return A.ej(b,r)},
d(a){return A.L(a,new Error())},
L(a,b){var s
if(a==null)a=new A.bW()
b.dartException=a
s=A.iF
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
iF(){return J.ci(this.dartException)},
al(a,b){throw A.L(a,b==null?new Error():b)},
aW(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.al(A.hP(a,b,c),s)},
hP(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.bY("'"+s+"': Cannot "+o+" "+l+k+n)},
z(a){throw A.d(A.T(a))},
ah(a){var s,r,q,p,o,n
a=A.iB(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.e([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.dE(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
dF(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
f0(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
ef(a,b){var s=b==null,r=s?null:b.method
return new A.cz(a,r,s?null:b.receiver)},
eD(a){if(a==null)return new A.dn(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.aV(a,a.dartException)
return A.ie(a)},
aV(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
ie(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.d.b_(r,16)&8191)===10)switch(q){case 438:return A.aV(a,A.ef(A.u(s)+" (Error "+q+")",null))
case 445:case 5007:A.u(s)
return A.aV(a,new A.bL())}}if(a instanceof TypeError){p=$.fz()
o=$.fA()
n=$.fB()
m=$.fC()
l=$.fF()
k=$.fG()
j=$.fE()
$.fD()
i=$.fI()
h=$.fH()
g=p.S(s)
if(g!=null)return A.aV(a,A.ef(A.aj(s),g))
else{g=o.S(s)
if(g!=null){g.method="call"
return A.aV(a,A.ef(A.aj(s),g))}else if(n.S(s)!=null||m.S(s)!=null||l.S(s)!=null||k.S(s)!=null||j.S(s)!=null||m.S(s)!=null||i.S(s)!=null||h.S(s)!=null){A.aj(s)
return A.aV(a,new A.bL())}}return A.aV(a,new A.cT(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bS()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aV(a,new A.am(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bS()
return a},
eC(a){if(a==null)return J.af(a)
if(typeof a=="object")return A.bN(a)
return J.af(a)},
ii(a){if(typeof a=="number")return B.p.gv(a)
if(a instanceof A.d0)return A.bN(a)
if(a instanceof A.a8)return a.gv(a)
return A.eC(a)},
im(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
fZ(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cP().constructor.prototype):Object.create(new A.aY(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.eJ(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.fV(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.eJ(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
fV(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.fQ)}throw A.d("Error in functionType of tearoff")},
fW(a,b,c,d){var s=A.eI
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
eJ(a,b,c,d){if(c)return A.fY(a,b,d)
return A.fW(b.length,d,a,b)},
fX(a,b,c,d){var s=A.eI,r=A.fR
switch(b?-1:a){case 0:throw A.d(new A.cO("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
fY(a,b,c){var s,r
if($.eG==null)$.eG=A.eF("interceptor")
if($.eH==null)$.eH=A.eF("receiver")
s=b.length
r=A.fX(s,c,a,b)
return r},
ev(a){return A.fZ(a)},
fQ(a,b){return A.cf(v.typeUniverse,A.ak(a.a),b)},
eI(a){return a.a},
fR(a){return a.b},
eF(a){var s,r,q,p=new A.aY("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.d(A.d2("Field name "+a+" not found."))},
dW(a){return v.getIsolateTag(a)},
iy(a){var s,r,q,p,o,n=A.aj($.ft.$1(a)),m=$.dS[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.e1[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fh($.fq.$2(a,n))
if(q!=null){m=$.dS[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.e1[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.e3(s)
$.dS[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.e1[n]=s
return s}if(p==="-"){o=A.e3(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.fu(a,s)
if(p==="*")throw A.d(A.f1(n))
if(v.leafTags[n]===true){o=A.e3(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.fu(a,s)},
fu(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.eB(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
e3(a){return J.eB(a,!1,null,!!a.$iU)},
iA(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.e3(s)
else return J.eB(s,c,null,null)},
it(){if(!0===$.ez)return
$.ez=!0
A.iu()},
iu(){var s,r,q,p,o,n,m,l
$.dS=Object.create(null)
$.e1=Object.create(null)
A.is()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.fv.$1(o)
if(n!=null){m=A.iA(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
is(){var s,r,q,p,o,n,m=B.N()
m=A.bl(B.O,A.bl(B.P,A.bl(B.E,A.bl(B.E,A.bl(B.Q,A.bl(B.R,A.bl(B.S(B.D),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.ft=new A.dZ(p)
$.fq=new A.e_(o)
$.fv=new A.e0(n)},
bl(a,b){return a(b)||b},
ik(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iB(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
ai:function ai(a){this.a=a},
ad:function ad(a,b){this.a=a
this.b=b},
c8:function c8(a,b){this.a=a
this.b=b},
bp:function bp(a,b){this.a=a
this.$ti=b},
bo:function bo(){},
N:function N(a,b,c){this.a=a
this.b=b
this.$ti=c},
c2:function c2(a,b){this.a=a
this.$ti=b},
aN:function aN(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bq:function bq(){},
ap:function ap(a,b){this.a=a
this.$ti=b},
bR:function bR(){},
dE:function dE(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bL:function bL(){},
cz:function cz(a,b,c){this.a=a
this.b=b
this.c=c},
cT:function cT(a){this.a=a},
dn:function dn(a){this.a=a},
an:function an(){},
cl:function cl(){},
cm:function cm(){},
cQ:function cQ(){},
cP:function cP(){},
aY:function aY(a,b){this.a=a
this.b=b},
cO:function cO(a){this.a=a},
a0:function a0(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
df:function df(a,b){this.a=a
this.b=b},
de:function de(a){this.a=a},
dj:function dj(a,b){this.a=a
this.b=b
this.c=null},
V:function V(a,b){this.a=a
this.$ti=b},
aG:function aG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bE:function bE(a,b){this.a=a
this.$ti=b},
bD:function bD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a3:function a3(a,b){this.a=a
this.$ti=b},
bC:function bC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bz:function bz(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dZ:function dZ(a){this.a=a},
e_:function e_(a){this.a=a},
e0:function e0(a){this.a=a},
a8:function a8(){},
aQ:function aQ(){},
bg:function bg(){},
b6:function b6(){},
bI:function bI(){},
cC:function cC(){},
b7:function b7(){},
bG:function bG(){},
bH:function bH(){},
cD:function cD(){},
cE:function cE(){},
cF:function cF(){},
cG:function cG(){},
cH:function cH(){},
cI:function cI(){},
cJ:function cJ(){},
bJ:function bJ(){},
cK:function cK(){},
c4:function c4(){},
c5:function c5(){},
c6:function c6(){},
c7:function c7(){},
el(a,b){var s=b.c
return s==null?b.c=A.cd(a,"eK",[b.x]):s},
eX(a){var s=a.w
if(s===6||s===7)return A.eX(a.x)
return s===11||s===12},
hf(a){return a.as},
ae(a){return A.dL(v.typeUniverse,a,!1)},
aR(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.aR(a1,s,a3,a4)
if(r===s)return a2
return A.f9(a1,r,!0)
case 7:s=a2.x
r=A.aR(a1,s,a3,a4)
if(r===s)return a2
return A.f8(a1,r,!0)
case 8:q=a2.y
p=A.bk(a1,q,a3,a4)
if(p===q)return a2
return A.cd(a1,a2.x,p)
case 9:o=a2.x
n=A.aR(a1,o,a3,a4)
m=a2.y
l=A.bk(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.ep(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bk(a1,j,a3,a4)
if(i===j)return a2
return A.fa(a1,k,i)
case 11:h=a2.x
g=A.aR(a1,h,a3,a4)
f=a2.y
e=A.ib(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.f7(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bk(a1,d,a3,a4)
o=a2.x
n=A.aR(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.eq(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.d(A.ck("Attempted to substitute unexpected RTI kind "+a0))}},
bk(a,b,c,d){var s,r,q,p,o=b.length,n=A.dM(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aR(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
ic(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.dM(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aR(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
ib(a,b,c,d){var s,r=b.a,q=A.bk(a,r,c,d),p=b.b,o=A.bk(a,p,c,d),n=b.c,m=A.ic(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.cW()
s.a=q
s.b=o
s.c=m
return s},
e(a,b){a[v.arrayRti]=b
return a},
fr(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.iq(s)
return a.$S()}return null},
iv(a,b){var s
if(A.eX(b))if(a instanceof A.an){s=A.fr(a)
if(s!=null)return s}return A.ak(a)},
ak(a){if(a instanceof A.m)return A.i(a)
if(Array.isArray(a))return A.y(a)
return A.er(J.ay(a))},
y(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
i(a){var s=a.$ti
return s!=null?s:A.er(a)},
er(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.hW(a,s)},
hW(a,b){var s=a instanceof A.an?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.hE(v.typeUniverse,s.name)
b.$ccache=r
return r},
iq(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.dL(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
ip(a){return A.aS(A.i(a))},
eu(a){var s
if(a instanceof A.a8)return A.il(a.$r,a.aq())
s=a instanceof A.an?A.fr(a):null
if(s!=null)return s
if(t.dm.b(a))return J.fO(a).a
if(Array.isArray(a))return A.y(a)
return A.ak(a)},
aS(a){var s=a.r
return s==null?a.r=new A.d0(a):s},
il(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.b(q,0)
s=A.cf(v.typeUniverse,A.eu(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.b(q,r)
s=A.fc(v.typeUniverse,s,A.eu(q[r]))}return A.cf(v.typeUniverse,s,a)},
a9(a){return A.aS(A.dL(v.typeUniverse,a,!1))},
hV(a){var s=this
s.b=A.ia(s)
return s.b(a)},
ia(a){var s,r,q,p,o
if(a===t.K)return A.i1
if(A.aT(a))return A.i5
s=a.w
if(s===6)return A.hT
if(s===1)return A.fm
if(s===7)return A.hX
r=A.i9(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aT)){a.f="$i"+q
if(q==="h")return A.i_
if(a===t.m)return A.hZ
return A.i4}}else if(s===10){p=A.ik(a.x,a.y)
o=p==null?A.fm:p
return o==null?A.fg(o):o}return A.hR},
i9(a){if(a.w===8){if(a===t.S)return A.et
if(a===t.i||a===t.o)return A.i0
if(a===t.N)return A.i3
if(a===t.y)return A.es}return null},
hU(a){var s=this,r=A.hQ
if(A.aT(s))r=A.hM
else if(s===t.K)r=A.fg
else if(A.bm(s)){r=A.hS
if(s===t.h6)r=A.ff
else if(s===t.dk)r=A.fh
else if(s===t.fQ)r=A.bj
else if(s===t.cg)r=A.dN
else if(s===t.cD)r=A.hI
else if(s===t.z)r=A.hK}else if(s===t.S)r=A.G
else if(s===t.N)r=A.aj
else if(s===t.y)r=A.hG
else if(s===t.o)r=A.hL
else if(s===t.i)r=A.hH
else if(s===t.m)r=A.hJ
s.a=r
return s.a(a)},
hR(a){var s=this
if(a==null)return A.bm(s)
return A.ix(v.typeUniverse,A.iv(a,s),s)},
hT(a){if(a==null)return!0
return this.x.b(a)},
i4(a){var s,r=this
if(a==null)return A.bm(r)
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.ay(a)[s]},
i_(a){var s,r=this
if(a==null)return A.bm(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.ay(a)[s]},
hZ(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.m)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
fl(a){if(typeof a=="object"){if(a instanceof A.m)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hQ(a){var s=this
if(a==null){if(A.bm(s))return a}else if(s.b(a))return a
throw A.L(A.fi(a,s),new Error())},
hS(a){var s=this
if(a==null||s.b(a))return a
throw A.L(A.fi(a,s),new Error())},
fi(a,b){return new A.cb("TypeError: "+A.f2(a,A.Y(b,null)))},
f2(a,b){return A.cr(a)+": type '"+A.Y(A.eu(a),null)+"' is not a subtype of type '"+b+"'"},
a2(a,b){return new A.cb("TypeError: "+A.f2(a,b))},
hX(a){var s=this
return s.x.b(a)||A.el(v.typeUniverse,s).b(a)},
i1(a){return a!=null},
fg(a){if(a!=null)return a
throw A.L(A.a2(a,"Object"),new Error())},
i5(a){return!0},
hM(a){return a},
fm(a){return!1},
es(a){return!0===a||!1===a},
hG(a){if(!0===a)return!0
if(!1===a)return!1
throw A.L(A.a2(a,"bool"),new Error())},
bj(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.L(A.a2(a,"bool?"),new Error())},
hH(a){if(typeof a=="number")return a
throw A.L(A.a2(a,"double"),new Error())},
hI(a){if(typeof a=="number")return a
if(a==null)return a
throw A.L(A.a2(a,"double?"),new Error())},
et(a){return typeof a=="number"&&Math.floor(a)===a},
G(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.L(A.a2(a,"int"),new Error())},
ff(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.L(A.a2(a,"int?"),new Error())},
i0(a){return typeof a=="number"},
hL(a){if(typeof a=="number")return a
throw A.L(A.a2(a,"num"),new Error())},
dN(a){if(typeof a=="number")return a
if(a==null)return a
throw A.L(A.a2(a,"num?"),new Error())},
i3(a){return typeof a=="string"},
aj(a){if(typeof a=="string")return a
throw A.L(A.a2(a,"String"),new Error())},
fh(a){if(typeof a=="string")return a
if(a==null)return a
throw A.L(A.a2(a,"String?"),new Error())},
hJ(a){if(A.fl(a))return a
throw A.L(A.a2(a,"JSObject"),new Error())},
hK(a){if(a==null)return a
if(A.fl(a))return a
throw A.L(A.a2(a,"JSObject?"),new Error())},
fn(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.Y(a[q],b)
return s},
i8(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.fn(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.Y(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
fj(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.e([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.k(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.b(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.Y(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.Y(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.Y(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.Y(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.Y(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
Y(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.Y(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.Y(a.x,b)+">"
if(l===8){p=A.id(a.x)
o=a.y
return o.length>0?p+("<"+A.fn(o,b)+">"):p}if(l===10)return A.i8(a,b)
if(l===11)return A.fj(a,b,null)
if(l===12)return A.fj(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.b(b,n)
return b[n]}return"?"},
id(a){var s=A.fw(a)
if(s!=null)return s
return"minified:"+a},
hF(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
hE(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.dL(a,b,!1)
else if(typeof m=="number"){s=m
r=A.ce(a,5,"#")
q=A.dM(s)
for(p=0;p<s;++p)q[p]=r
o=A.cd(a,b,q)
n[b]=o
return o}else return m},
hD(a,b){return A.fd(a.tR,b)},
hC(a,b){return A.fd(a.eT,b)},
dL(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.fb(a,null,b,!1)
r.set(b,s)
return s},
cf(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.fb(a,b,c,!0)
q.set(c,r)
return r},
fc(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.ep(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
fb(a,b,c,d){return A.hv(A.hp(a,b,c,d))},
ax(a,b){b.a=A.hU
b.b=A.hV
return b},
ce(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.a6(null,null)
s.w=b
s.as=c
r=A.ax(a,s)
a.eC.set(c,r)
return r},
f9(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.hA(a,b,r,c)
a.eC.set(r,s)
return s},
hA(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aT(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.bm(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.a6(null,null)
q.w=6
q.x=b
q.as=c
return A.ax(a,q)},
f8(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.hy(a,b,r,c)
a.eC.set(r,s)
return s},
hy(a,b,c,d){var s,r
if(d){s=b.w
if(A.aT(b)||b===t.K)return b
else if(s===1)return A.cd(a,"eK",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.a6(null,null)
r.w=7
r.x=b
r.as=c
return A.ax(a,r)},
hB(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.a6(null,null)
s.w=13
s.x=b
s.as=q
r=A.ax(a,s)
a.eC.set(q,r)
return r},
cc(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
hx(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cd(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cc(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.a6(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.ax(a,r)
a.eC.set(p,q)
return q},
ep(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cc(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.a6(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.ax(a,o)
a.eC.set(q,n)
return n},
fa(a,b,c){var s,r,q="+"+(b+"("+A.cc(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.a6(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.ax(a,s)
a.eC.set(q,r)
return r},
f7(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cc(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cc(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.hx(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.a6(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.ax(a,p)
a.eC.set(r,o)
return o},
eq(a,b,c,d){var s,r=b.as+("<"+A.cc(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.hz(a,b,c,r,d)
a.eC.set(r,s)
return s},
hz(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.dM(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aR(a,b,r,0)
m=A.bk(a,c,r,0)
return A.eq(a,n,m,c!==m)}}l=new A.a6(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.ax(a,l)},
hp(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
hv(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.hr(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.f4(a,r,l,k,!1)
else if(q===46)r=A.f4(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.aP(a.u,a.e,k.pop()))
break
case 94:k.push(A.hB(a.u,k.pop()))
break
case 35:k.push(A.ce(a.u,5,"#"))
break
case 64:k.push(A.ce(a.u,2,"@"))
break
case 126:k.push(A.ce(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.ht(a,k)
break
case 38:A.hs(a,k)
break
case 63:p=a.u
k.push(A.f9(p,A.aP(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.f8(p,A.aP(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.hq(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.f5(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.hw(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.aP(a.u,a.e,m)},
hr(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
f4(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.hF(s,o.x)[p]
if(n==null)A.al('No "'+p+'" in "'+A.hf(o)+'"')
d.push(A.cf(s,o,n))}else d.push(p)
return m},
ht(a,b){var s,r=a.u,q=A.f3(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cd(r,p,q))
else{s=A.aP(r,a.e,p)
switch(s.w){case 11:b.push(A.eq(r,s,q,a.n))
break
default:b.push(A.ep(r,s,q))
break}}},
hq(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.f3(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.aP(p,a.e,o)
q=new A.cW()
q.a=s
q.b=n
q.c=m
b.push(A.f7(p,r,q))
return
case-4:b.push(A.fa(p,b.pop(),s))
return
default:throw A.d(A.ck("Unexpected state under `()`: "+A.u(o)))}},
hs(a,b){var s=b.pop()
if(0===s){b.push(A.ce(a.u,1,"0&"))
return}if(1===s){b.push(A.ce(a.u,4,"1&"))
return}throw A.d(A.ck("Unexpected extended operation "+A.u(s)))},
f3(a,b){var s=b.splice(a.p)
A.f5(a.u,a.e,s)
a.p=b.pop()
return s},
aP(a,b,c){if(typeof c=="string")return A.cd(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.hu(a,b,c)}else return c},
f5(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.aP(a,b,c[s])},
hw(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.aP(a,b,c[s])},
hu(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.d(A.ck("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.d(A.ck("Bad index "+c+" for "+b.l(0)))},
ix(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.H(a,b,null,c,null)
r.set(c,s)}return s},
H(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aT(d))return!0
s=b.w
if(s===4)return!0
if(A.aT(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.H(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.H(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.H(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.H(a,b.x,c,d,e))return!1
return A.H(a,A.el(a,b),c,d,e)}if(s===6)return A.H(a,p,c,d,e)&&A.H(a,b.x,c,d,e)
if(q===7){if(A.H(a,b,c,d.x,e))return!0
return A.H(a,b,c,A.el(a,d),e)}if(q===6)return A.H(a,b,c,p,e)||A.H(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.h)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.H(a,j,c,i,e)||!A.H(a,i,e,j,c))return!1}return A.fk(a,b.x,c,d.x,e)}if(q===11){if(b===t.h)return!0
if(p)return!1
return A.fk(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.hY(a,b,c,d,e)}if(o&&q===10)return A.i2(a,b,c,d,e)
return!1},
fk(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.H(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.H(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.H(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.H(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.H(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
hY(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cf(a,b,r[o])
return A.fe(a,p,null,c,d.y,e)}return A.fe(a,b.y,null,c,d.y,e)},
fe(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.H(a,b[s],d,e[s],f))return!1
return!0},
i2(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.H(a,r[s],c,q[s],e))return!1
return!0},
bm(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aT(a))if(s!==6)r=s===7&&A.bm(a.x)
return r},
aT(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
fd(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
dM(a){return a>0?new Array(a):v.typeUniverse.sEA},
a6:function a6(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cW:function cW(){this.c=this.b=this.a=null},
d0:function d0(a){this.a=a},
cV:function cV(){},
cb:function cb(a){this.a=a},
f6(a,b,c){return 0},
ca:function ca(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bh:function bh(a,b){this.a=a
this.$ti=b},
eO(a,b){return new A.a0(a.h("@<0>").A(b).h("a0<1,2>"))},
a1(a,b,c){return b.h("@<0>").A(c).h("eg<1,2>").a(A.im(a,new A.a0(b.h("@<0>").A(c).h("a0<1,2>"))))},
o(a,b){return new A.a0(a.h("@<0>").A(b).h("a0<1,2>"))},
eQ(a){return new A.aO(a.h("aO<0>"))},
cB(a){return new A.aO(a.h("aO<0>"))},
eo(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
ha(a,b,c){var s=A.eO(b,c)
a.J(0,new A.dk(s,b,c))
return s},
eP(a,b,c){var s=A.eO(b,c)
s.X(0,a)
return s},
hb(a,b){var s=A.eQ(b)
s.X(0,a)
return s},
eh(a){var s,r
if(A.eA(a))return"{...}"
s=new A.bd("")
try{r={}
B.a.k($.Z,a)
s.a+="{"
r.a=!0
a.J(0,new A.dm(r,s))
s.a+="}"}finally{if(0>=$.Z.length)return A.b($.Z,-1)
$.Z.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
aO:function aO(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
d_:function d_(a){this.a=a
this.c=this.b=null},
c3:function c3(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
dk:function dk(a,b,c){this.a=a
this.b=b
this.c=c},
t:function t(){},
r:function r(){},
dl:function dl(a){this.a=a},
dm:function dm(a,b){this.a=a
this.b=b},
cg:function cg(){},
b5:function b5(){},
aL:function aL(a,b){this.a=a
this.$ti=b},
au:function au(){},
c9:function c9(){},
bi:function bi(){},
i7(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.eD(r)
q=String(s)
throw A.d(new A.d8(q))}q=A.dO(p)
return q},
dO(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.cY(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.dO(a[s])
return a},
eN(a,b,c){return new A.bA(a,b)},
hO(a){return a.O()},
hn(a,b){return new A.dH(a,[],A.ij())},
ho(a,b,c){var s,r=new A.bd(""),q=A.hn(r,b)
q.af(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
cY:function cY(a,b){this.a=a
this.b=b
this.c=null},
cZ:function cZ(a){this.a=a},
cn:function cn(){},
cq:function cq(){},
bA:function bA(a,b){this.a=a
this.b=b},
cA:function cA(a,b){this.a=a
this.b=b},
dg:function dg(){},
di:function di(a){this.b=a},
dh:function dh(a){this.a=a},
dI:function dI(){},
dJ:function dJ(a,b){this.a=a
this.b=b},
dH:function dH(a,b,c){this.c=a
this.a=b
this.b=c},
eR(a,b,c,d){var s,r=c?J.ed(a,d):J.eM(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
at(a,b,c){var s,r=A.e([],c.h("j<0>"))
for(s=J.az(a);s.n();)B.a.k(r,c.a(s.gp()))
if(b)return r
r.$flags=1
return r},
ag(a,b){var s,r
if(Array.isArray(a))return A.e(a.slice(0),b.h("j<0>"))
s=A.e([],b.h("j<0>"))
for(r=J.az(a);r.n();)B.a.k(s,r.gp())
return s},
hc(a,b,c){var s,r=J.ed(a,c)
for(s=0;s<a;++s)B.a.i(r,s,b.$1(s))
return r},
q(a,b){var s=A.at(a,!1,b)
s.$flags=3
return s},
eZ(a,b,c){var s=J.az(b)
if(!s.n())return a
if(c.length===0){do a+=A.u(s.gp())
while(s.n())}else{a+=A.u(s.gp())
while(s.n())a=a+c+A.u(s.gp())}return a},
h1(a,b,c){var s,r
for(s=0;s<3;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.fP(b,"name","No enum value with that name"))},
h0(a,b){var s,r,q=A.o(t.N,b)
for(s=0;s<2;++s){r=a[s]
q.i(0,r.b,r)}return q},
cr(a){if(typeof a=="number"||A.es(a)||a==null)return J.ci(a)
if(typeof a=="string")return JSON.stringify(a)
return A.eV(a)},
ck(a){return new A.cj(a)},
d2(a){return new A.am(!1,null,null,a)},
fP(a,b,c){return new A.am(!0,a,b,c)},
eW(a){var s=null
return new A.ba(s,s,!1,s,s,a)},
ej(a,b){return new A.ba(null,null,!0,a,b,"Value not in range")},
aJ(a,b,c,d,e){return new A.ba(b,c,!0,a,d,"Invalid value")},
he(a,b,c){if(0>a||a>c)throw A.d(A.aJ(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.aJ(b,a,c,"end",null))
return b}return c},
ek(a,b){if(a<0)throw A.d(A.aJ(a,0,null,b,null))
return a},
ea(a,b,c,d){return new A.cu(b,!0,a,d,"Index out of range")},
bZ(a){return new A.bY(a)},
f1(a){return new A.cS(a)},
eY(a){return new A.bc(a)},
T(a){return new A.co(a)},
h7(a,b,c){var s,r
if(A.eA(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.e([],t.s)
B.a.k($.Z,a)
try{A.i6(a,s)}finally{if(0>=$.Z.length)return A.b($.Z,-1)
$.Z.pop()}r=A.eZ(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
eb(a,b,c){var s,r
if(A.eA(a))return b+"..."+c
s=new A.bd(b)
B.a.k($.Z,a)
try{r=s
r.a=A.eZ(r.a,a,", ")}finally{if(0>=$.Z.length)return A.b($.Z,-1)
$.Z.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
i6(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.n())return
s=A.u(l.gp())
B.a.k(b,s)
k+=s.length+2;++j}if(!l.n()){if(j<=5)return
if(0>=b.length)return A.b(b,-1)
r=b.pop()
if(0>=b.length)return A.b(b,-1)
q=b.pop()}else{p=l.gp();++j
if(!l.n()){if(j<=4){B.a.k(b,A.u(p))
return}r=A.u(p)
if(0>=b.length)return A.b(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gp();++j
for(;l.n();p=o,o=n){n=l.gp();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.b(b,-1)
k-=b.pop().length+2;--j}B.a.k(b,"...")
return}}q=A.u(p)
r=A.u(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.k(b,m)
B.a.k(b,q)
B.a.k(b,r)},
eS(a,b,c,d,e){return new A.aC(a,b.h("@<0>").A(c).A(d).A(e).h("aC<1,2,3,4>"))},
eT(a,b,c,d){var s
if(B.k===c){s=B.d.gv(a)
b=J.af(b)
return A.en(A.av(A.av($.e6(),s),b))}if(B.k===d){s=B.d.gv(a)
b=J.af(b)
c=J.af(c)
return A.en(A.av(A.av(A.av($.e6(),s),b),c))}s=B.d.gv(a)
b=J.af(b)
c=J.af(c)
d=J.af(d)
d=A.en(A.av(A.av(A.av(A.av($.e6(),s),b),c),d))
return d},
cU:function cU(){},
w:function w(){},
cj:function cj(a){this.a=a},
bW:function bW(){},
am:function am(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ba:function ba(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cu:function cu(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bY:function bY(a){this.a=a},
cS:function cS(a){this.a=a},
bc:function bc(a){this.a=a},
co:function co(a){this.a=a},
bS:function bS(){},
d8:function d8(a){this.a=a},
c:function c(){},
E:function E(a,b,c){this.a=a
this.b=b
this.$ti=c},
bK:function bK(){},
m:function m(){},
bd:function bd(a){this.a=a},
cX:function cX(){},
bf:function bf(){this.b=this.a=0},
ig(a,b,c,d,e,f){return new A.dP(e,c,b,a,d).$3(a,f,d)},
iD(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.ag(a1,t.l),c=A.ag(a,t.R)
for(s=A.y(c),r=s.h("l(1)"),s=s.h("a7<1>"),q=s.h("c.E"),p=b,o=a2;;){n={}
m=A.ex(d)
if(m!=null)return m.a
while(l=c.length,l<4){if(!(o>=0&&o<4))return A.b(a0,o)
k=a0[o]
if(p!=null&&p.a===o){j=B.a.aD(k,p.b)
p=null}else j=A.ey(k,c,d,o)
B.a.k(c,new A.ad(o,B.a.b8(k,j)))
o=B.d.E(o+1,4)}i=n.a=-2
for(h=0;h<l;++h,i=g){g=Math.max(i,c[h].b)
n.a=g}f=A.ag(new A.a7(c,r.a(new A.e4(n)),s),q)
l=A.y(f)
e=new A.a5(f,l.h("x(1)").a(new A.e5()),l.h("a5<1,x>")).aJ(0)
B.a.k(d,e.a===1?e.ga3(0):null)
o=B.a.gK(f).a
B.a.G(c)}},
ey(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=new A.dY(a)
if(a.length===1)return 0
s=(d&1)===0?B.b:B.c
if(c.length!==0)r=B.a.gK(c)!==s||c.length>1
else r=!1
q=b.length
if(q===0){if(c.length!==0)return r?new A.dX(a).$0():f.$0()
return f.$0()}for(p=-2,o=-2,n=0;n<q;++n){m=b[n]
l=m.b
if(((m.a&1)===0?B.b:B.c)===s)o=Math.max(o,l)
else p=Math.max(p,l)}if(q===1)q=((B.a.gK(b).a&1)===0?B.b:B.c)!==s
else q=!1
if(q){for(q=a.length,k=-1,j=0;j<q;++j){m=a[j]
if(m>p)if(k>=0){if(!(k>=0&&k<q))return A.b(a,k)
m=m<a[k]}else m=!0
else m=!1
if(m)k=j}if(k>=0){if(!(k<q))return A.b(a,k)
q=a[k]<10||r}else q=!1
if(q)return k
return f.$0()}q=b.length
m=o>p
if(m)q=q===3||o>=8
else q=!1
if(q)return f.$0()
q=m?o:-2
i=Math.max(p,q)
for(q=a.length,h=-1,j=0;j<q;++j){m=a[j]
if(m>i)if(h>=0){if(!(h>=0&&h<q))return A.b(a,h)
m=m<a[h]}else m=!0
else m=!1
if(m)h=j}if(h>=0)return h
if(c.length!==0&&B.a.gK(c)===s){g=B.a.aD(a,p)
if(g>=0)return g}return f.$0()},
ab:function ab(a,b){this.a=a
this.b=b},
cR:function cR(a,b){this.a=a
this.b=b},
dx:function dx(){},
ds:function ds(){},
dt:function dt(){},
du:function du(a){this.a=a},
dv:function dv(a){this.a=a},
dw:function dw(a,b){this.a=a
this.b=b},
dy:function dy(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dP:function dP(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dQ:function dQ(a){this.a=a},
dR:function dR(){},
e4:function e4(a){this.a=a},
e5:function e5(){},
dY:function dY(a){this.a=a},
dX:function dX(a){this.a=a},
fS(a,b){return new A.R(a,b)},
fT(a){return new A.R(B.a.b4(B.y,new A.d3(a)),B.a.b4(B.q,new A.d4(a)))},
X:function X(a,b){this.a=a
this.b=b},
Q:function Q(a,b,c){this.c=a
this.a=b
this.b=c},
R:function R(a,b){this.a=a
this.b=b},
d3:function d3(a){this.a=a},
d4:function d4(a){this.a=a},
io(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=t.S,a6=A.o(a5,t.cq)
for(s=t.N,r=0;r<4;++r)a6.i(0,r,A.cB(s))
if(B.a.T(a7,new A.dT()))return a6
q=new A.dV(a6)
p=A.cB(t.H)
o=A.o(a5,t.L)
for(a5=a7.length,s=t._,n=!1,m=null,l=1,k=0,j=!1,i=!1,h=0;h<a7.length;a7.length===a5||(0,A.z)(a7),++h){g=a7[h]
A:{if(g instanceof A.b3){o.G(0)
m=g
l=1
k=0
j=!1
i=!1
break A}if(g instanceof A.b9){k=g.b
break A}if(g instanceof A.b2){p.k(0,(g.a&1)===0?B.b:B.c)
i=k===6
j=!0
break A}if(g instanceof A.aZ){if(l===3&&!g.c)o.i(0,g.a,g.b)
break A}if(g instanceof A.bb){l=g.a+1
break A}if(g instanceof A.aq){f=g.a
e=m!=null
if(e&&m.e==null&&g.b>1)n=!0
if(!e||f==null)continue
if(i)q.$2(f,"game_seis_burro")
e=!j
if(e&&g.b===12)q.$2(f,"game_truco_12")
if(m.f)q.$2(f,"game_iron_hand")
for(d=m.d,c=m.b,r=0;r<4;++r){if(((r&1)===0?B.b:B.c)!==f)continue
if(e&&J.K(o.j(0,r),B.G))a6.j(0,r).k(0,"game_ace_river")
b=c.length
if(b!==4)continue
if(!(r<b))return A.b(c,r)
a=c[r]
if(a.length===3&&B.a.aB(a,new A.dU()))a6.j(0,r).k(0,"game_666")
b=A.cB(s)
for(a0=a.length,a1=0;a1<a.length;a.length===a0||(0,A.z)(a),++a1){a2=a[a1]
if(a8.D(a2,d)>=10){a3=a8.D(a2,d)-10
if(!(a3>=0&&a3<4))return A.b(B.q,a3)
b.k(0,B.q[a3])}}for(a0=B.aa.gI(),a0=a0.gq(a0);a0.n();){a3=a0.gp()
a4=a3.a
if(b.bF(a3.b))a6.j(0,r).k(0,a4)}}break A}if(g instanceof A.aD||g instanceof A.b_)break A
if(g instanceof A.aF){if(!n)q.$2(g.a,"game_comadre")
e=g.a
if(p.U(0,e))q.$2(e,"game_ran_won")
break A}}}return a6},
dT:function dT(){},
dV:function dV(a){this.a=a},
dU:function dU(){},
fp(a){var s
A:{if(a instanceof A.J){s=A.o(t.N,t.X)
s.i(0,"t","play")
s.i(0,"s",a.a)
s.i(0,"c",a.b.gac())
if(a.c)s.i(0,"x",!0)
break A}if(a instanceof A.P){s=A.a1(["t","raise","s",a.a],t.N,t.X)
break A}if(a instanceof A.M){s=A.a1(["t","accept","s",a.a],t.N,t.X)
break A}if(a instanceof A.S){s=A.a1(["t","fold","s",a.a],t.N,t.X)
break A}s=null}return s},
fo(a){var s,r,q=a.j(0,"s")
q.toString
A.G(q)
s=a.j(0,"t")
A:{if("play"===s){r=a.j(0,"c")
r.toString
q=new A.J(A.fT(A.aj(r)),J.K(a.j(0,"x"),!0),q)
break A}if("raise"===s){q=new A.P(q)
break A}if("accept"===s){q=new A.M(q)
break A}if("fold"===s){q=new A.S(q)
break A}q=A.al(A.ac("unknown action "+A.u(a.j(0,"t"))))}return q},
ct:function ct(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=!1
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=$
_.Q=j
_.as=0
_.at=k
_.ay=_.ax=!1},
d9:function d9(){},
da:function da(a){this.a=a},
db:function db(a){this.a=a},
dc:function dc(a){this.a=a},
aH:function aH(a,b){this.a=a
this.b=b},
dD:function dD(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o},
f_(b3,b4,b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=new A.bM(b3,b4),b0=new A.dr(b4,b3),b1=(b4&1)===0?B.b:B.c,b2=b3.r
A:{if(B.h===b2){s=b3.ga7()===b4&&b8.$1(b4)
break A}if(B.e===b2){s=b3.CW===b1&&b8.$1(b4)
break A}s=!1
break A}r=b3.r
q=b3.as
p=b3.e
o=B.d.E(b3.at+3,4)
n=b3.f
m=b3.y
l=b3.gaC()
k=b3.ax
j=b3.ch
i=b3.CW
h=b3.cx
g=t.S
f=A.cp(b3.c,t.H,g)
e=A.e([],t.fd)
for(d=A.q(b3.z,t.F),c=d.length,b=t.fG,a=0;a<c;++a){a0=d[a]
a1=A.e([],b)
for(a2=a0.a,a3=a2.length,a4=0;a4<a3;++a4)a1.push(b0.$1(a2[a4]))
e.push(new A.cN(a1,a0.b,a0.c))}d=A.e([],b)
for(c=A.q(b3.Q,t.n),b=c.length,a=0;a<b;++a)d.push(b0.$1(c[a]))
c=a9.gR()
b=A.e([],t.t)
for(a1=t.L,a5=0;a5<4;++a5){a2=b3.w
if(!(a5<a2.length))return A.b(a2,a5)
a6=A.at(a2[a5],!1,a1)
a6.$flags=3
b.push(a6.length)}a1=a9.gaH()
a2=a9.gb7()
a3=b3.gaa()
a7=b3.b1(b4)
a8=b3.r===B.l&&b3.as===b4
return new A.aw(b4,b3.a,r,q,p,o,n,m,l,k,j,i,h,f,e,d,c,b,a1,a2,a3,a7,s,a8,b3.db,b3.fr,A.cp(b3.dy,g,t.x),b9,b5,A.cp(c0.a,g,t.N),c0.bZ(b1),c0.d,b6,b7)},
hh(){var s=t.S
return new A.bU(A.o(s,t.N),A.a1([B.b,0,B.c,0],t.H,s))},
b8:function b8(a,b,c){this.a=a
this.b=b
this.c=c},
cN:function cN(a,b,c){this.a=a
this.b=b
this.c=c},
aw:function aw(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=q
_.CW=r
_.cx=s
_.cy=a0
_.db=a1
_.dx=a2
_.dy=a3
_.fr=a4
_.fx=a5
_.fy=a6
_.go=a7
_.id=a8
_.k1=a9
_.k2=b0
_.k3=b1
_.k4=b2
_.ok=b3
_.p1=b4},
dr:function dr(a,b){this.a=a
this.b=b},
d7:function d7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bU:function bU(a,b){var _=this
_.a=a
_.b=null
_.e=_.d=_.c=!1
_.r=b},
ac(a){return new A.cs(a)},
bV(a,b,c){var s,r,q,p,o,n=t.S,m=A.a1([B.b,0,B.c,0],t.H,n),l=A.e([],t.aL),k=t.x,j=J.ec(4,k)
for(s=t.Y,r=0;r<4;++r)j[r]=A.e([],s)
q=J.ec(4,k)
for(r=0;r<4;++r)q[r]=A.e([],s)
s=A.e([],t.eF)
p=A.e([],t.cE)
o=new A.bf()
o.ak(c)
n=new A.dz(b,o,m,l,B.d.E(a+3,4),B.f,j,q,s,p,A.o(n,k))
n.ai()
return n},
hi(a,b){var s,r,q,p,o=null
A:{s=a instanceof A.J
r=!1
if(s){r=b instanceof A.J
q=a
p=b}else{q=o
p=q}if(r){r=s?p:b
t.D.a(r)
r=q.b.C(0,r.b)&&q.c===r.c&&q.a===r.a
break A}r=!1
if(a instanceof A.P){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.P
q=a}else q=o
if(r){r=s?p:b
t.bA.a(r)
r=q.a===r.a
break A}r=!1
if(a instanceof A.M){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.M
q=a}else q=o
if(r){r=s?p:b
t.q.a(r)
r=q.a===r.a
break A}r=!1
if(a instanceof A.S){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.S
q=a}else q=o
if(r){r=s?p:b
t.A.a(r)
r=q.a===r.a
break A}r=!1
break A}return r},
ir(a){var s,r,q=A.e([],t.w)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.z)(a),++r)q.push(a[r].b)
return A.ex(q)},
ex(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=0,q=0,p=0;p<s;++p){o=a[p]
if(o===B.b)++r
if(o===B.c)++q}if(r>=2)return B.ao
if(q>=2)return B.ap
if(s>=2){n=a[0]
m=a[1]
l=n==null
if(!l&&m==null)return new A.ai(n)
if(l&&m!=null)return new A.ai(m)}if(s===3){if(2>=s)return A.b(a,2)
s=a[2]
return new A.ai(s==null?a[0]:s)}return null},
ao:function ao(a,b){this.a=a
this.b=b},
a_:function a_(){},
J:function J(a,b,c){this.b=a
this.c=b
this.a=c},
P:function P(a){this.a=a},
M:function M(a){this.a=a},
S:function S(a){this.a=a},
I:function I(){},
b3:function b3(a,b,c,d){var _=this
_.b=a
_.d=b
_.e=c
_.f=d},
b0:function b0(a,b){this.a=a
this.b=b},
aZ:function aZ(a,b,c){this.a=a
this.b=b
this.c=c},
b9:function b9(a,b,c){this.a=a
this.b=b
this.c=c},
bO:function bO(a){this.a=a},
b2:function b2(a){this.a=a},
bb:function bb(a){this.a=a},
aq:function aq(a,b){this.a=a
this.b=b},
aF:function aF(a){this.a=a},
b_:function b_(){},
aD:function aD(){},
W:function W(a,b,c){this.a=a
this.b=b
this.c=c},
bQ:function bQ(a,b,c){this.a=a
this.b=b
this.c=c},
dp:function dp(a,b){this.a=a
this.b=b},
cs:function cs(a){this.a=a},
dz:function dz(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0
_.r=f
_.w=g
_.x=h
_.y=null
_.z=i
_.Q=j
_.ax=_.at=_.as=0
_.CW=_.ch=_.ay=null
_.cy=_.cx=!1
_.db=null
_.dx=!1
_.dy=k
_.fr=null},
dC:function dC(a){this.a=a},
dA:function dA(a,b){this.a=a
this.b=b},
dB:function dB(){},
bM:function bM(a,b){this.a=a
this.b=b},
x:function x(a,b){this.a=a
this.b=b},
iC(b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="forfeit",b0=t.G,b1=t.N,b2=t.X,b3=b0.a(B.F.bH(b5,a8)).M(0,b1,b2),b4=J.aa(b3,"rules")
b4.toString
b4=b0.a(b4).M(0,b1,b2)
h=A.h0(B.a1,t.d1).j(0,b4.j(0,"manilhas"))
g=A.bj(b4.j(0,"coberta"))
f=A.bj(b4.j(0,"cobertaParceiro"))
e=A.bj(b4.j(0,"ferro"))
d=A.bj(b4.j(0,"verNoTruco"))
c=A.bj(b4.j(0,"verNaMaoDeOnze"))
b=A.bj(b4.j(0,"terceiraCarta"))
a=A.dN(b4.j(0,"tempo"))
a=a==null?a8:B.p.b9(a)
b4=A.dN(b4.j(0,"lento"))
b4=b4==null?a8:B.p.b9(b4)
if(h==null)h=B.z
if(a==null)a=20
if(b4==null)b4=0
b4=new A.dD("paulista","Truco",h,B.a7,11,3,12,g!==!1,f!==!1,e!==!1,d!==!1,c!==!1,b!==!1,a,b4)
a=J.aa(b3,"seed")
a.toString
A.G(a)
b=J.aa(b3,"firstDealer")
b.toString
A.G(b)
c=J.K(J.aa(b3,"drawDealer"),!0)
d=A.e([],t.bj)
h=J.aa(b3,"bots")
h.toString
t.j.a(h)
g=h.length
f=t.r
a0=0
for(;a0<h.length;h.length===g||(0,A.z)(h),++a0){a1=h[a0]
d.push(a1==null?a8:A.h1(B.a2,A.aj(a1),f))}h=t.d
g=A.e([],h)
f=t.k.a(J.aa(b3,"log"))
if(f==null)f=B.a5
e=f.length
a0=0
for(;a0<f.length;f.length===e||(0,A.z)(f),++a0)g.push(b0.a(f[a0]).M(0,b1,b2))
f=t.S
e=A.hh()
a2=A.q(d,t.gU)
if(!c)a3=g.length!==0&&J.K(B.a.gK(g).j(0,"t"),"draw")
else a3=!0
a4=new A.ct(a3,B.r,A.o(f,f),b4,a,b,a2,A.e([],h),B.T,e,A.cB(f))
a4.be(d,c,b,g,a8,b4,a)
s=a4
r=null
q=null
a=t.fF.a(J.aa(b3,"act"))
p=a==null?a8:a.M(0,b1,b2)
try{if(A.et(J.aa(b3,a9))){b0=J.aa(b3,a9)
b0.toString
a5=s.a6(A.G(b0))}else if(J.K(J.aa(b3,"timeout"),!0)){b0=s.bW(A.ff(J.aa(b3,"missLimit")))
a5=b0}else{if(p==null){b0=s
a6=A.o(f,t.Q)
b0.Y(a6)
if(a6.a===0)b0.P(a6,0)
b0=a6}else{b4=p.j(0,"seat")
b4.toString
A.G(b4)
h=p.j(0,"action")
h.toString
b2=s.bE(b4,b0.a(h).M(0,b1,b2))
b0=b2}a5=b0}o=a5
n=A.o(f,t.W)
for(b0=o,b0=new A.a3(b0,A.i(b0).h("a3<1,2>")).gq(0);b0.n();){b2=b0.d
b2.toString
m=b2
b2=m.a
l=[]
for(b4=m.b,h=b4.length,a0=0;a0<b4.length;b4.length===h||(0,A.z)(b4),++a0){k=b4[a0]
J.e8(l,k.O())}J.fK(n,b2,l)}r=n}catch(a7){n=A.eD(a7)
if(n instanceof A.cs){j=n
q=j.a
r=B.H}else{i=n
q=A.u(i)
r=B.H}}n=s.z
n===$&&A.B()
l=t.K
b0=A.o(b1,l)
b0.i(0,"log",s.x)
b2=A.o(b1,t.W)
for(b4=r.gI(),b4=b4.gq(b4);b4.n();){h=b4.gp()
b2.i(0,""+h.a,h.b)}b0.i(0,"frames",b2)
b0.i(0,"phase",n.r.b)
b2=n.db
if(b2!=null)b0.i(0,"winner",b2.b)
b2=n.c
b0.i(0,"scores",A.e([b2.j(0,B.b),b2.j(0,B.c)],t.e))
b0.i(0,"dealer",n.e)
b2=s.gaK()
if(b2!=null)b0.i(0,"waitingFor",b2)
if(s.ga2())b0.i(0,"reveal",!0)
if(s.b)b0.i(0,"draw",!0)
b2=A.e([],t.ez)
for(b4=n.d,h=B.a.gq(b4),g=new A.aM(h,t.ay),f=t.B;g.n();){e=f.a(h.gp())
d=A.o(b1,l)
c=e.a
if(c!=null)d.i(0,"w",c.b)
d.i(0,"p",e.b)
b2.push(d)}b0.i(0,"hands",b2)
if(n.r===B.i){l=A.o(b1,t.a)
for(b1=A.io(b4,n.a),b1=new A.a3(b1,A.i(b1).h("a3<1,2>")).gq(0);b1.n();){m=b1.d
b2=m.b
if(b2.gu(b2)){b4=m.a
b2=A.ag(b2,A.i(b2).c)
l.i(0,""+b4,b2)}}b0.i(0,"feats",l)}n=n.fr
if(n!=null)b0.i(0,a9,n.b)
n=q
if(n!=null)b0.i(0,"error",n)
return B.F.bJ(b0,a8)},
iz(){var s,r=v.G.globalThis,q=new A.e2()
if(typeof q=="function")A.al(A.d2("Attempting to rewrap a JS function."))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.hN,q)
s[$.eE()]=q
r.trucoEngine=s},
e2:function e2(){},
fw(a){return v.mangledGlobalNames[a]},
iE(a){throw A.L(new A.bB("Field '"+a+"' has been assigned during initialization."),new Error())},
B(){throw A.L(A.h9(""),new Error())},
hN(a,b,c){t.Z.a(a)
if(A.G(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.ee.prototype={}
J.cv.prototype={
C(a,b){return a===b},
gv(a){return A.bN(a)},
l(a){return"Instance of '"+A.cM(a)+"'"},
gB(a){return A.aS(A.er(this))}}
J.cx.prototype={
l(a){return String(a)},
gv(a){return a?519018:218159},
gB(a){return A.aS(t.y)},
$ip:1,
$il:1}
J.bu.prototype={
C(a,b){return null==b},
l(a){return"null"},
gv(a){return 0},
$ip:1}
J.bx.prototype={$iC:1}
J.as.prototype={
gv(a){return 0},
l(a){return String(a)}}
J.cL.prototype={}
J.bX.prototype={}
J.ar.prototype={
l(a){var s=a[$.fy()]
if(s==null)s=a[$.eE()]
if(s==null)return this.bd(a)
return"JavaScript function for "+J.ci(s)},
$iaE:1}
J.bw.prototype={
gv(a){return 0},
l(a){return String(a)}}
J.by.prototype={
gv(a){return 0},
l(a){return String(a)}}
J.j.prototype={
k(a,b){A.y(a).c.a(b)
a.$flags&1&&A.aW(a,29)
a.push(b)},
b8(a,b){a.$flags&1&&A.aW(a,"removeAt",1)
if(b<0||b>=a.length)throw A.d(A.ej(b,null))
return a.splice(b,1)[0]},
bV(a,b){var s
a.$flags&1&&A.aW(a,"remove",1)
for(s=0;s<a.length;++s)if(J.K(a[s],b)){a.splice(s,1)
return!0}return!1},
X(a,b){var s,r
A.y(a).h("c<1>").a(b)
a.$flags&1&&A.aW(a,"addAll",2)
if(Array.isArray(b)){this.bh(a,b)
return}for(s=b.length,r=0;r<b.length;b.length===s||(0,A.z)(b),++r)a.push(b[r])},
bh(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.d(A.T(a))
for(r=0;r<s;++r)a.push(b[r])},
G(a){a.$flags&1&&A.aW(a,"clear","clear")
a.length=0},
bM(a,b,c,d){var s,r,q
d.a(b)
A.y(a).A(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.d(A.T(a))}return r},
b4(a,b){var s,r,q
A.y(a).h("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.d(A.T(a))}throw A.d(A.bs())},
H(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
bc(a,b,c){var s=a.length
if(b>s)throw A.d(A.aJ(b,0,s,"start",null))
if(c<b||c>s)throw A.d(A.aJ(c,b,s,"end",null))
if(b===c)return A.e([],A.y(a))
return A.e(a.slice(b,c),A.y(a))},
gK(a){if(a.length>0)return a[0]
throw A.d(A.bs())},
gbS(a){var s=a.length
if(s>0)return a[s-1]
throw A.d(A.bs())},
ga3(a){var s=a.length
if(s===1){if(0>=s)return A.b(a,0)
return a[0]}if(s===0)throw A.d(A.bs())
throw A.d(A.eL())},
T(a,b){var s,r
A.y(a).h("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.d(A.T(a))}return!1},
aB(a,b){var s,r
A.y(a).h("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.d(A.T(a))}return!0},
ah(a,b){var s,r,q,p
a.$flags&2&&A.aW(a,"shuffle")
s=a.length
while(s>1){r=b.a1(s);--s
q=a.length
if(!(s<q))return A.b(a,s)
p=a[s]
if(!(r>=0&&r<q))return A.b(a,r)
a[s]=a[r]
a[r]=p}},
aD(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.b(a,s)
if(J.K(a[s],b))return s}return-1},
U(a,b){var s
for(s=0;s<a.length;++s)if(J.K(a[s],b))return!0
return!1},
gt(a){return a.length===0},
gu(a){return a.length!==0},
l(a){return A.eb(a,"[","]")},
gq(a){return new J.aA(a,a.length,A.y(a).h("aA<1>"))},
gv(a){return A.bN(a)},
gm(a){return a.length},
i(a,b,c){A.y(a).c.a(c)
a.$flags&2&&A.aW(a)
if(!(b>=0&&b<a.length))throw A.d(A.fs(a,b))
a[b]=c},
bT(a,b){var s,r
A.y(a).h("l(1)").a(b)
s=a.length-1
if(s<0)return-1
for(r=s;r>=0;--r){if(!(r<a.length))return A.b(a,r)
if(b.$1(a[r]))return r}return-1},
$if:1,
$ic:1,
$ih:1}
J.cw.prototype={
c_(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cM(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.dd.prototype={}
J.aA.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.z(q)
throw A.d(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iA:1}
J.bv.prototype={
b9(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.d(A.bZ(""+a+".toInt()"))},
l(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gv(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
E(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
W(a,b){return(a|0)===a?a/b|0:this.bB(a,b)},
bB(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.d(A.bZ("Result of truncating division is "+A.u(s)+": "+A.u(a)+" ~/ "+b))},
b_(a,b){var s
if(a>0)s=this.bz(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bz(a,b){return b>31?0:a>>>b},
gB(a){return A.aS(t.o)},
$ik:1,
$iaU:1}
J.bt.prototype={
gB(a){return A.aS(t.S)},
$ip:1,
$ia:1}
J.cy.prototype={
gB(a){return A.aS(t.i)},
$ip:1}
J.b4.prototype={
a4(a,b,c){return a.substring(b,A.he(b,c,a.length))},
l(a){return a},
gv(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gB(a){return A.aS(t.N)},
gm(a){return a.length},
$ip:1,
$in:1}
A.be.prototype={
gq(a){var s=this.a
return new A.bn(s.gq(s),A.i(this).h("bn<1,2>"))},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
l(a){return this.a.l(0)}}
A.bn.prototype={
n(){return this.a.n()},
gp(){return this.$ti.y[1].a(this.a.gp())},
$iA:1}
A.aB.prototype={}
A.c1.prototype={$if:1}
A.aC.prototype={
M(a,b,c){return new A.aC(this.a,this.$ti.h("@<1,2>").A(b).A(c).h("aC<1,2,3,4>"))},
j(a,b){return this.$ti.h("4?").a(this.a.j(0,b))},
J(a,b){this.a.J(0,new A.d6(this,this.$ti.h("~(3,4)").a(b)))},
gL(){var s=this.$ti
return A.fU(this.a.gL(),s.c,s.y[2])},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
gI(){return this.a.gI().aG(0,new A.d5(this),this.$ti.h("E<3,4>"))}}
A.d6.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.d5.prototype={
$1(a){var s=this.a.$ti
s.h("E<1,2>").a(a)
return new A.E(s.y[2].a(a.a),s.y[3].a(a.b),s.h("E<3,4>"))},
$S(){return this.a.$ti.h("E<3,4>(E<1,2>)")}}
A.bB.prototype={
l(a){return"LateInitializationError: "+this.a}}
A.dq.prototype={}
A.f.prototype={}
A.F.prototype={
gq(a){var s=this
return new A.a4(s,s.gm(s),A.i(s).h("a4<F.E>"))},
gt(a){return this.gm(this)===0},
aG(a,b,c){var s=A.i(this)
return new A.a5(this,s.A(c).h("1(F.E)").a(b),s.h("@<F.E>").A(c).h("a5<1,2>"))},
aJ(a){var s,r=this,q=A.eQ(A.i(r).h("F.E"))
for(s=0;s<r.gm(r);++s)q.k(0,r.H(0,s))
return q}}
A.bT.prototype={
gbr(){var s=J.aX(this.a),r=this.c
if(r==null||r>s)return s
return r},
gbA(){var s=J.aX(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.aX(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
H(a,b){var s=this,r=s.gbA()+b
if(b<0||r>=s.gbr())throw A.d(A.ea(b,s.gm(0),s,"index"))
return J.e9(s.a,r)},
bY(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.d1(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.ed(0,n):J.eM(0,n)}r=A.eR(s,m.H(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.i(r,q,m.H(n,o+q))
if(m.gm(n)<l)throw A.d(A.T(p))}return r},
bX(a){return this.bY(0,!0)}}
A.a4.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=J.d1(q),o=p.gm(q)
if(r.b!==o)throw A.d(A.T(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.H(q,s);++r.c
return!0},
$iA:1}
A.aI.prototype={
gq(a){return new A.bF(J.az(this.a),this.b,A.i(this).h("bF<1,2>"))},
gm(a){return J.aX(this.a)},
gt(a){return J.fM(this.a)}}
A.br.prototype={$if:1}
A.bF.prototype={
n(){var s=this,r=s.b
if(r.n()){s.a=s.c.$1(r.gp())
return!0}s.a=null
return!1},
gp(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iA:1}
A.a5.prototype={
gm(a){return J.aX(this.a)},
H(a,b){return this.b.$1(J.e9(this.a,b))}}
A.a7.prototype={
gq(a){return new A.c_(J.az(this.a),this.b,this.$ti.h("c_<1>"))}}
A.c_.prototype={
n(){var s,r
for(s=this.a,r=this.b;s.n();)if(r.$1(s.gp()))return!0
return!1},
gp(){return this.a.gp()},
$iA:1}
A.c0.prototype={
gq(a){return new A.aM(J.az(this.a),this.$ti.h("aM<1>"))}}
A.aM.prototype={
n(){var s,r
for(s=this.a,r=this.$ti.c;s.n();)if(r.b(s.gp()))return!0
return!1},
gp(){return this.$ti.c.a(this.a.gp())},
$iA:1}
A.v.prototype={
sm(a,b){throw A.d(A.bZ("Cannot change the length of a fixed-length list"))},
k(a,b){A.ak(a).h("v.E").a(b)
throw A.d(A.bZ("Cannot add to a fixed-length list"))},
X(a,b){A.ak(a).h("c<v.E>").a(b)
throw A.d(A.bZ("Cannot add to a fixed-length list"))}}
A.bP.prototype={
gm(a){return this.a.length},
H(a,b){var s=this.a
return J.e9(s,s.length-1-b)}}
A.ai.prototype={$r:"+winner(1)",$s:1}
A.ad.prototype={$r:"+(1,2)",$s:2}
A.c8.prototype={$r:"+points,winner(1,2)",$s:3}
A.bp.prototype={}
A.bo.prototype={
M(a,b,c){var s=A.i(this)
return A.eS(this,s.c,s.y[1],b,c)},
gt(a){return this.gm(this)===0},
gu(a){return this.gm(this)!==0},
l(a){return A.eh(this)},
gI(){return new A.bh(this.bL(),A.i(this).h("bh<E<1,2>>"))},
bL(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gI(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gL(),o=o.gq(o),n=A.i(s),m=n.y[1],n=n.h("E<1,2>")
case 2:if(!o.n()){r=3
break}l=o.gp()
k=s.j(0,l)
r=4
return a.b=new A.E(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iD:1}
A.N.prototype={
gm(a){return this.b.length},
gaX(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
N(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.N(b))return null
return this.b[this.a[b]]},
J(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gaX()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gL(){return new A.c2(this.gaX(),this.$ti.h("c2<1>"))}}
A.c2.prototype={
gm(a){return this.a.length},
gt(a){return 0===this.a.length},
gu(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.aN(s,s.length,this.$ti.h("aN<1>"))}}
A.aN.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iA:1}
A.bq.prototype={
k(a,b){A.i(this).c.a(b)
A.h_()}}
A.ap.prototype={
gm(a){return this.a.length},
gt(a){return this.a.length===0},
gu(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.aN(s,s.length,this.$ti.h("aN<1>"))},
bu(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.bz(o.$ti.h("bz<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.z)(s),++q){p=s[q]
n.i(0,p,p)}o.$map=n}return n},
U(a,b){return this.bu().N(b)}}
A.bR.prototype={}
A.dE.prototype={
S(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.bL.prototype={
l(a){return"Null check operator used on a null value"}}
A.cz.prototype={
l(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cT.prototype={
l(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.dn.prototype={
l(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.an.prototype={
l(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.fx(r==null?"unknown":r)+"'"},
$iaE:1,
gc2(){return this},
$C:"$1",
$R:1,
$D:null}
A.cl.prototype={$C:"$0",$R:0}
A.cm.prototype={$C:"$2",$R:2}
A.cQ.prototype={}
A.cP.prototype={
l(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.fx(s)+"'"}}
A.aY.prototype={
C(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aY))return!1
return this.$_target===b.$_target&&this.a===b.a},
gv(a){return(A.eC(this.a)^A.bN(this.$_target))>>>0},
l(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cM(this.a)+"'")}}
A.cO.prototype={
l(a){return"RuntimeError: "+this.a}}
A.a0.prototype={
gm(a){return this.a},
gt(a){return this.a===0},
gu(a){return this.a!==0},
gL(){return new A.V(this,A.i(this).h("V<1>"))},
gI(){return new A.a3(this,A.i(this).h("a3<1,2>"))},
N(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.bN(a)},
bN(a){var s=this.d
if(s==null)return!1
return this.ad(this.aW(s,a),a)>=0},
aA(a){return new A.V(this,A.i(this).h("V<1>")).T(0,new A.df(this,a))},
X(a,b){A.i(this).h("D<1,2>").a(b).J(0,new A.de(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.bO(b)},
bO(a){var s,r,q=this.d
if(q==null)return null
s=this.aW(q,a)
r=this.ad(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.i(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.aL(s==null?q.b=q.au():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.aL(r==null?q.c=q.au():r,b,c)}else q.bP(b,c)},
bP(a,b){var s,r,q,p,o=this,n=A.i(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.au()
r=o.aE(a)
q=s[r]
if(q==null)s[r]=[o.al(a,b)]
else{p=o.ad(q,a)
if(p>=0)q[p].b=b
else q.push(o.al(a,b))}},
G(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.aY()}},
J(a,b){var s,r,q=this
A.i(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.d(A.T(q))
s=s.c}},
aL(a,b,c){var s,r=A.i(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.al(b,c)
else s.b=c},
aY(){this.r=this.r+1&1073741823},
al(a,b){var s=this,r=A.i(s),q=new A.dj(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.aY()
return q},
aE(a){return J.af(a)&1073741823},
aW(a,b){return a[this.aE(b)]},
ad(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.K(a[r].a,b))return r
return-1},
l(a){return A.eh(this)},
au(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ieg:1}
A.df.prototype={
$1(a){var s=this.a
return J.K(s.j(0,A.i(s).c.a(a)),this.b)},
$S(){return A.i(this.a).h("l(1)")}}
A.de.prototype={
$2(a,b){var s=this.a,r=A.i(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.i(this.a).h("~(1,2)")}}
A.dj.prototype={}
A.V.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aG(s,s.r,s.e,this.$ti.h("aG<1>"))}}
A.aG.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.T(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iA:1}
A.bE.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bD(s,s.r,s.e,this.$ti.h("bD<1>"))}}
A.bD.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.T(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iA:1}
A.a3.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bC(s,s.r,s.e,this.$ti.h("bC<1,2>"))}}
A.bC.prototype={
gp(){var s=this.d
s.toString
return s},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.T(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.E(s.a,s.b,r.$ti.h("E<1,2>"))
r.c=s.c
return!0}},
$iA:1}
A.bz.prototype={
aE(a){return A.ii(a)&1073741823},
ad(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.K(a[r].a,b))return r
return-1}}
A.dZ.prototype={
$1(a){return this.a(a)},
$S:2}
A.e_.prototype={
$2(a,b){return this.a(a,b)},
$S:10}
A.e0.prototype={
$1(a){return this.a(A.aj(a))},
$S:11}
A.a8.prototype={
l(a){return this.b0(!1)},
b0(a){var s,r,q,p,o,n=this.bs(),m=this.aq(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.b(m,q)
o=m[q]
l=a?l+A.eV(o):l+A.u(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
bs(){var s,r=this.$s
while($.dK.length<=r)B.a.k($.dK,null)
s=$.dK[r]
if(s==null){s=this.bn()
B.a.i($.dK,r,s)}return s},
bn(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.ec(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.i(j,q,r[s])}}return A.q(j,k)}}
A.aQ.prototype={
aq(){return[this.a,this.b]},
C(a,b){if(b==null)return!1
return b instanceof A.aQ&&this.$s===b.$s&&J.K(this.a,b.a)&&J.K(this.b,b.b)},
gv(a){return A.eT(this.$s,this.a,this.b,B.k)}}
A.bg.prototype={
aq(){return[this.a]},
C(a,b){if(b==null)return!1
return b instanceof A.bg&&this.$s===b.$s&&J.K(this.a,b.a)},
gv(a){return A.eT(this.$s,this.a,B.k,B.k)}}
A.b6.prototype={
gB(a){return B.au},
$ip:1}
A.bI.prototype={}
A.cC.prototype={
gB(a){return B.av},
$ip:1}
A.b7.prototype={
gm(a){return a.length},
$iU:1}
A.bG.prototype={$if:1,$ic:1,$ih:1}
A.bH.prototype={$if:1,$ic:1,$ih:1}
A.cD.prototype={
gB(a){return B.aw},
$ip:1}
A.cE.prototype={
gB(a){return B.ax},
$ip:1}
A.cF.prototype={
gB(a){return B.ay},
$ip:1}
A.cG.prototype={
gB(a){return B.az},
$ip:1}
A.cH.prototype={
gB(a){return B.aA},
$ip:1}
A.cI.prototype={
gB(a){return B.aC},
$ip:1}
A.cJ.prototype={
gB(a){return B.aD},
$ip:1}
A.bJ.prototype={
gB(a){return B.aE},
gm(a){return a.length},
$ip:1}
A.cK.prototype={
gB(a){return B.aF},
gm(a){return a.length},
$ip:1}
A.c4.prototype={}
A.c5.prototype={}
A.c6.prototype={}
A.c7.prototype={}
A.a6.prototype={
h(a){return A.cf(v.typeUniverse,this,a)},
A(a){return A.fc(v.typeUniverse,this,a)}}
A.cW.prototype={}
A.d0.prototype={
l(a){return A.Y(this.a,null)}}
A.cV.prototype={
l(a){return this.a}}
A.cb.prototype={}
A.ca.prototype={
gp(){var s=this.b
return s==null?this.$ti.c.a(s):s},
by(a,b){var s,r,q
a=A.G(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
n(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.n()){o.b=s.gp()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.by(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.f6
return!1}if(0>=p.length)return A.b(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.f6
throw n
return!1}if(0>=p.length)return A.b(p,-1)
o.a=p.pop()
m=1
continue}throw A.d(A.eY("sync*"))}return!1},
c3(a){var s,r,q=this
if(a instanceof A.bh){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.k(r,q.a)
q.a=s
return 2}else{q.d=J.az(a)
return 2}},
$iA:1}
A.bh.prototype={
gq(a){return new A.ca(this.a(),this.$ti.h("ca<1>"))}}
A.aO.prototype={
gq(a){var s=this,r=new A.c3(s,s.r,A.i(s).h("c3<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gt(a){return this.a===0},
gu(a){return this.a!==0},
U(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.bo(b)},
bo(a){var s=this.d
if(s==null)return!1
return this.aU(s[this.aQ(a)],a)>=0},
k(a,b){var s,r,q=this
A.i(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.aM(s==null?q.b=A.eo():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.aM(r==null?q.c=A.eo():r,b)}else return q.bg(b)},
bg(a){var s,r,q,p=this
A.i(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.eo()
r=p.aQ(a)
q=s[r]
if(q==null)s[r]=[p.av(a)]
else{if(p.aU(q,a)>=0)return!1
q.push(p.av(a))}return!0},
G(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.aP()}},
aM(a,b){A.i(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.av(b)
return!0},
aP(){this.r=this.r+1&1073741823},
av(a){var s,r=this,q=new A.d_(A.i(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.aP()
return q},
aQ(a){return J.af(a)&1073741823},
aU(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.K(a[r].a,b))return r
return-1}}
A.d_.prototype={}
A.c3.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.d(A.T(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iA:1}
A.dk.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:12}
A.t.prototype={
gq(a){return new A.a4(a,a.length,A.ak(a).h("a4<t.E>"))},
H(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gt(a){return a.length===0},
gu(a){return a.length!==0},
k(a,b){var s
A.ak(a).h("t.E").a(b)
s=a.length
this.sm(a,s+1)
if(!(s<a.length))return A.b(a,s)
a[s]=b},
X(a,b){var s,r,q
A.ak(a).h("c<t.E>").a(b)
s=a.length
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.z)(b),++q){this.k(a,b[q]);++s}},
l(a){return A.eb(a,"[","]")}}
A.r.prototype={
M(a,b,c){var s=A.i(this)
return A.eS(this,s.h("r.K"),s.h("r.V"),b,c)},
J(a,b){var s,r,q,p=A.i(this)
p.h("~(r.K,r.V)").a(b)
for(s=this.gL(),s=s.gq(s),p=p.h("r.V");s.n();){r=s.gp()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
gI(){return this.gL().aG(0,new A.dl(this),A.i(this).h("E<r.K,r.V>"))},
gm(a){var s=this.gL()
return s.gm(s)},
gt(a){var s=this.gL()
return s.gt(s)},
gu(a){var s=this.gL()
return s.gu(s)},
l(a){return A.eh(this)},
$iD:1}
A.dl.prototype={
$1(a){var s=this.a,r=A.i(s)
r.h("r.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("r.V").a(s)
return new A.E(a,s,r.h("E<r.K,r.V>"))},
$S(){return A.i(this.a).h("E<r.K,r.V>(r.K)")}}
A.dm.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.u(a)
r.a=(r.a+=s)+": "
s=A.u(b)
r.a+=s},
$S:3}
A.cg.prototype={}
A.b5.prototype={
M(a,b,c){return this.a.M(0,b,c)},
j(a,b){return this.a.j(0,b)},
J(a,b){this.a.J(0,A.i(this).h("~(1,2)").a(b))},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
gm(a){var s=this.a
return s.gm(s)},
l(a){return this.a.l(0)},
gI(){return this.a.gI()},
$iD:1}
A.aL.prototype={
M(a,b,c){return new A.aL(this.a.M(0,b,c),b.h("@<0>").A(c).h("aL<1,2>"))}}
A.au.prototype={
gt(a){return this.gm(this)===0},
gu(a){return this.gm(this)!==0},
X(a,b){var s
for(s=J.az(A.i(this).h("c<1>").a(b));s.n();)this.k(0,s.gp())},
bF(a){var s
for(s=a.gq(a);s.n();)if(!this.U(0,s.gp()))return!1
return!0},
ga3(a){var s,r=this
if(r.gm(r)>1)throw A.d(A.eL())
s=r.gq(r)
if(!s.n())throw A.d(A.bs())
return s.gp()},
l(a){return A.eb(this,"{","}")},
$if:1,
$ic:1,
$iaK:1}
A.c9.prototype={}
A.bi.prototype={}
A.cY.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.bx(b):s}},
gm(a){return this.b==null?this.c.a:this.a9().length},
gt(a){return this.gm(0)===0},
gu(a){return this.gm(0)>0},
gL(){if(this.b==null){var s=this.c
return new A.V(s,A.i(s).h("V<1>"))}return new A.cZ(this)},
J(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.J(0,b)
s=o.a9()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.dO(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.d(A.T(o))}},
a9(){var s=t.k.a(this.c)
if(s==null)s=this.c=A.e(Object.keys(this.a),t.s)
return s},
bx(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.dO(this.a[a])
return this.b[a]=s}}
A.cZ.prototype={
gm(a){return this.a.gm(0)},
H(a,b){var s=this.a
if(s.b==null)s=s.gL().H(0,b)
else{s=s.a9()
if(!(b>=0&&b<s.length))return A.b(s,b)
s=s[b]}return s},
gq(a){var s=this.a
if(s.b==null){s=s.gL()
s=s.gq(s)}else{s=s.a9()
s=new J.aA(s,s.length,A.y(s).h("aA<1>"))}return s}}
A.cn.prototype={}
A.cq.prototype={}
A.bA.prototype={
l(a){var s=A.cr(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.cA.prototype={
l(a){return"Cyclic error in JSON stringify"}}
A.dg.prototype={
bH(a,b){var s=A.i7(a,this.gbI().a)
return s},
bJ(a,b){var s=A.ho(a,this.gbK().b,null)
return s},
gbK(){return B.a0},
gbI(){return B.a_}}
A.di.prototype={}
A.dh.prototype={}
A.dI.prototype={
bb(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.m.a4(a,r,q)
r=q+1
o=A.O(92)
s.a+=o
o=A.O(117)
s.a+=o
o=A.O(100)
s.a+=o
o=p>>>8&15
o=A.O(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.O(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.O(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.m.a4(a,r,q)
r=q+1
o=A.O(92)
s.a+=o
switch(p){case 8:o=A.O(98)
s.a+=o
break
case 9:o=A.O(116)
s.a+=o
break
case 10:o=A.O(110)
s.a+=o
break
case 12:o=A.O(102)
s.a+=o
break
case 13:o=A.O(114)
s.a+=o
break
default:o=A.O(117)
s.a+=o
o=A.O(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.O(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.O(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.m.a4(a,r,q)
r=q+1
o=A.O(92)
s.a+=o
o=A.O(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.m.a4(a,r,m)},
am(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.d(new A.cA(a,null))}B.a.k(s,a)},
af(a){var s,r,q,p,o=this
if(o.ba(a))return
o.am(a)
try{s=o.b.$1(a)
if(!o.ba(s)){q=A.eN(a,null,o.gaZ())
throw A.d(q)}q=o.a
if(0>=q.length)return A.b(q,-1)
q.pop()}catch(p){r=A.eD(p)
q=A.eN(a,r,o.gaZ())
throw A.d(q)}},
ba(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.p.l(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bb(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.am(a)
q.c0(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return!0}else if(t.G.b(a)){q.am(a)
r=q.c1(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return r}else return!1},
c0(a){var s,r=this.c
r.a+="["
if(J.fN(a)){if(0>=a.length)return A.b(a,0)
this.af(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.af(a[s])}}r.a+="]"},
c1(a){var s,r,q,p,o,n,m=this,l={}
if(a.gt(a)){m.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.eR(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.J(0,new A.dJ(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bb(A.aj(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.b(r,n)
m.af(r[n])}p.a+="}"
return!0}}
A.dJ.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.i(s,r.a++,a)
B.a.i(s,r.a++,b)},
$S:3}
A.dH.prototype={
gaZ(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.cU.prototype={
l(a){return this.Z()},
$ib1:1}
A.w.prototype={}
A.cj.prototype={
l(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cr(s)
return"Assertion failed"}}
A.bW.prototype={}
A.am.prototype={
gap(){return"Invalid argument"+(!this.a?"(s)":"")},
gao(){return""},
l(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.u(p),n=s.gap()+q+o
if(!s.a)return n
return n+s.gao()+": "+A.cr(s.gaF())},
gaF(){return this.b}}
A.ba.prototype={
gaF(){return A.dN(this.b)},
gap(){return"RangeError"},
gao(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.u(q):""
else if(q==null)s=": Not greater than or equal to "+A.u(r)
else if(q>r)s=": Not in inclusive range "+A.u(r)+".."+A.u(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.u(r)
return s}}
A.cu.prototype={
gaF(){return A.G(this.b)},
gap(){return"RangeError"},
gao(){if(A.G(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.bY.prototype={
l(a){return"Unsupported operation: "+this.a}}
A.cS.prototype={
l(a){return"UnimplementedError: "+this.a}}
A.bc.prototype={
l(a){return"Bad state: "+this.a}}
A.co.prototype={
l(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cr(s)+"."}}
A.bS.prototype={
l(a){return"Stack Overflow"},
$iw:1}
A.d8.prototype={
l(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException"
return r}}
A.c.prototype={
aG(a,b,c){var s=A.i(this)
return A.hd(this,s.A(c).h("1(c.E)").a(b),s.h("c.E"),c)},
T(a,b){var s
A.i(this).h("l(c.E)").a(b)
for(s=this.gq(this);s.n();)if(b.$1(s.gp()))return!0
return!1},
gm(a){var s,r=this.gq(this)
for(s=0;r.n();)++s
return s},
gt(a){return!this.gq(this).n()},
gu(a){return!this.gt(this)},
gK(a){var s=this.gq(this)
if(!s.n())throw A.d(A.bs())
return s.gp()},
H(a,b){var s,r
A.ek(b,"index")
s=this.gq(this)
for(r=b;s.n();){if(r===0)return s.gp();--r}throw A.d(A.ea(b,b-r,this,"index"))},
l(a){return A.h7(this,"(",")")}}
A.E.prototype={
l(a){return"MapEntry("+A.u(this.a)+": "+A.u(this.b)+")"}}
A.bK.prototype={
gv(a){return A.m.prototype.gv.call(this,0)},
l(a){return"null"}}
A.m.prototype={$im:1,
C(a,b){return this===b},
gv(a){return A.bN(this)},
l(a){return"Instance of '"+A.cM(this)+"'"},
gB(a){return A.ip(this)},
toString(){return this.l(this)}}
A.bd.prototype={
gm(a){return this.a.length},
l(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ihg:1}
A.cX.prototype={
a1(a){if(a<=0||a>4294967296)throw A.d(A.eW(u.c+a))
return Math.random()*a>>>0},
F(){return Math.random()},
$iei:1}
A.bf.prototype={
ak(a){var s,r,q,p,o,n,m,l=this,k=4294967296,j=a<0?-1:0
do{s=a>>>0
a=B.d.W(a-s,k)
r=a>>>0
a=B.d.W(a-r,k)
q=(~s>>>0)+(s<<21>>>0)
p=q>>>0
r=(~r>>>0)+((r<<21|s>>>11)>>>0)+B.d.W(q-p,k)>>>0
q=((p^(p>>>24|r<<8))>>>0)*265
s=q>>>0
r=((r^r>>>24)>>>0)*265+B.d.W(q-s,k)>>>0
q=((s^(s>>>14|r<<18))>>>0)*21
s=q>>>0
r=((r^r>>>14)>>>0)*21+B.d.W(q-s,k)>>>0
s=(s^(s>>>28|r<<4))>>>0
r=(r^r>>>28)>>>0
q=(s<<31>>>0)+s
p=q>>>0
o=B.d.W(q-p,k)
q=l.a*1037
n=l.a=q>>>0
m=l.b*1037+B.d.W(q-n,k)>>>0
l.b=m
n=(n^p)>>>0
l.a=n
o=(m^r+((r<<31|s>>>1)>>>0)+o>>>0)>>>0
l.b=o}while(a!==j)
if(o===0&&n===0)l.a=23063
l.V()
l.V()
l.V()
l.V()},
V(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.d.W(o-n+(q-p)+(m-r),4294967296)>>>0},
a1(a){var s,r,q,p=this
if(a<=0||a>4294967296)throw A.d(A.eW(u.c+a))
s=a-1
if((a&s)>>>0===0){p.V()
return(p.a&s)>>>0}do{p.V()
r=p.a
q=r%a}while(r-q+a>=4294967296)
return q},
F(){var s,r=this
r.V()
s=r.a
r.V()
return((s&67108863)*134217728+(r.a&134217727))/9007199254740992},
$iei:1}
A.ab.prototype={
Z(){return"AiLevel."+this.b}}
A.cR.prototype={
b3(a){var s,r,q=this,p=a.a,o=a.b,n=p.b6(o)
if(n.length===0)throw A.d(A.eY("no legal action for "+o))
if(p.cx){p=t.hc
s=new A.a7(new A.c0(n,p),p.h("l(c.E)").a(new A.dx()),p.h("a7<c.E>"))
return s.H(0,q.b.a1(s.gm(0)))}r=p.r
A:{if(B.e===r){p=q.bp(a)
break A}if(B.h===r){p=q.bi(a,n)
break A}p=q.bv(a,n)
break A}return p},
ga5(){switch(this.a.a){case 0:var s=0
break
case 1:s=40
break
case 2:s=220
break
default:s=null}return s},
bp(a){var s,r,q,p,o,n,m=this,l=m.a
if(l===B.o){l=a.b
return m.b.F()<0.6?new A.M(l):new A.S(l)}s=m.a8(a,m.ga5())
if(l===B.j){l=(B.d.E(a.a.e+1,4)&1)===0?B.b:B.c
l=l===((a.b&1)===0?B.b:B.c)}else l=!1
if(l)s-=0.08
l=a.a
r=l.a
q=r.f
p=B.a.gK(r.d)
o=a.b
n=((o&1)===0?B.b:B.c)===B.b?B.c:B.b
n=l.c.j(0,n)
n.toString
if(n+p>=r.r)return new A.M(o)
return s>(q-p)/(2*q)+m.a_(0.08)?new A.M(o):new A.S(o)},
bi(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h=B.a.T(t.U.a(b),new A.ds()),g=i.a
if(g===B.o){s=i.b.F()
if(h&&s<0.05)return new A.P(a.b)
g=a.b
return s<0.65?new A.M(g):new A.S(g)}r=a.a
q=r.ch
q.toString
p=r.a
o=p.d
n=r.ax
if(!(n<5))return A.b(o,n)
m=o[n]
q=q.b
if(!(q<5))return A.b(o,q)
l=o[q]
o=i.a8(a,i.ga5())
g=g===B.j
if(g)q=q>=2?0.12:0
else q=0.08
k=o-q
q=a.b
o=((q&1)===0?B.b:B.c)===B.b?B.c:B.b
o=r.c.j(0,o)
o.toString
if(o+m>=p.r)return h&&k>0.7?new A.P(q):new A.M(q)
if(h&&k>0.78+i.a_(0.05))return new A.P(q)
j=g&&i.b.F()<0.06
return(2*k-1)*l>-m+i.a_(0.3)||j?new A.M(q):new A.S(q)},
bv(a,b){t.U.a(b)
if(B.a.T(b,new A.dt())&&this.bC(a))return new A.P(a.b)
return this.bm(a,b)},
bC(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=a.b,f=(g&1)===0?B.b:B.c,e=a.a
f=e.c.j(0,f)
f.toString
s=e.a
if(f+e.gaC()>=s.r)return!1
f=e.Q
r=t.n
q=A.q(f,r).length===0
p=e.z
o=t.F
n=A.q(p,o).length===0?null:B.a.gbS(A.q(p,o))
m=q&&n!=null&&n.b!=null&&n.c===g
switch(h.a.a){case 0:return h.b.F()<0.08
case 1:if(m)return h.b.F()<0.01
return h.a8(a,h.ga5())>0.72+h.a_(0.06)||h.b.F()<0.03
case 2:if(m)return h.b.F()<0.01
l=B.a.bM(A.q(f,r),-2,new A.du(a),t.S)
g=A.e([],t.Y)
if(!q){for(f=a.gR(),r=f.length,k=0;k<r;++k){j=f[k]
if(s.D(j,e.y)>l)g.push(j)}q=!1}i=h.a8(a,h.ga5())
if(g.length!==0&&a.gR().length>1)for(f=g.length,k=0;k<g.length;g.length===f||(0,A.z)(g),++k)i=Math.max(i,h.ae(a,g[k],h.ga5()))
if(i>0.9&&a.gR().length>1)if(!(g.length!==0&&a.gR().length===2)&&h.b.F()<0.8)return!1
if(A.q(p,o).length===0&&q){if(i>0.85+h.a_(0.03))return h.b.F()<0.35
if(B.a.aB(a.gR(),new A.dv(a)))return h.b.F()<0.3
return!1}if(i>0.62+h.a_(0.03))return!0
return A.q(p,o).length!==0&&i<0.3&&h.b.F()<0.04}},
a_(a){return(this.b.F()*2-1)*a},
bm(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
t.U.a(b)
s=a.gR()
r=f.a
if(r===B.o&&f.b.F()<0.55){r=s.length
q=f.b.a1(r)
if(!(q>=0&&q<r))return A.b(s,q)
return new A.J(s[q],!1,a.b)}r=r===B.j
if(r&&s.length>1)p=f.bj(a)
else{q=A.e([],t.t)
for(o=s.length,n=a.a,m=n.a,l=0;l<o;++l)q.push(m.D(s[l],n.y))
k=A.e([],t.v)
for(j=A.q(n.Q,t.n),i=j.length,l=0;l<i;++l){h=j[l]
g=h.c?-1:m.D(h.b,n.y)
k.push(new A.ad(h.a,g))}m=A.e([],t.w)
for(n=A.q(n.z,t.F),j=n.length,l=0;l<j;++l)m.push(n[l].b)
q=A.ey(q,k,m,a.b)
if(!(q>=0&&q<o))return A.b(s,q)
p=s[q]}if(r&&a.a.gaa()&&!f.bD(a,p)&&f.b.F()<0.5)return new A.J(p,!0,a.b)
q=!1
if(r){r=a.a
if(r.gaa())if(A.q(r.Q,t.n).length===0){o=r.z
n=t.F
if(A.q(o,n).length===1){q=B.a.gK(A.q(o,n))
o=(a.b&1)===0?B.b:B.c
r=q.b===o&&s.length>1&&r.a.D(p,r.y)<10&&f.a8(a,120)>0.9}else r=q}else r=q
else r=q}else r=q
if(r)return new A.J(p,!0,a.b)
return new A.J(p,!1,a.b)},
bD(a,b){var s=a.a,r=s.a.D(b,s.y)
return B.a.aB(A.q(s.Q,t.n),new A.dw(a,r))},
bj(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a.gR(),d=A.e([],t.t)
for(s=e.length,r=a.a,q=r.a,p=0;p<s;++p)d.push(q.D(e[p],r.y))
o=A.e([],t.v)
for(n=A.q(r.Q,t.n),m=n.length,p=0;p<m;++p){l=n[p]
k=l.c?-1:q.D(l.b,r.y)
o.push(new A.ad(l.a,k))}q=A.e([],t.w)
for(r=A.q(r.z,t.F),n=r.length,p=0;p<n;++p)q.push(r[p].b)
d=A.ey(d,o,q,a.b)
if(!(d>=0&&d<s))return A.b(e,d)
j=e[d]
i=this.ae(a,j,160)+0.04
for(h=j,p=0;p<s;++p){g=e[p]
if(g.C(0,j))continue
f=this.ae(a,g,160)
if(f>i){i=f
h=g}}return h},
ae(b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
if(c1<=0)return 0.5
s=b9.gbR()
r=A.e([],t.Y)
for(q=$.e7(),p=q.length,o=0;o<p;++o){n=q[o]
if(!s.U(0,n))r.push(n)}q=b9.b
m=B.d.E(q+2,4)
l=b9.gaH()
if(l!=null){p=l.length
k=b9.a.w
if(!(m<k.length))return A.b(k,m)
j=p===A.q(k[m],t.L).length}else j=!1
if(this.a===B.j){p=b9.a
k=p.ch
if(k==null)k=null
else k=(k.a&1)===0?B.b:B.c
i=(q&1)===0
if(k!==((i?B.b:B.c)===B.b?B.c:B.b)){p=p.ay
p=p===((i?B.b:B.c)===B.b?B.c:B.b)
h=p}else h=!0}else h=!1
for(p=b9.a,k=p.a,i=c0==null,g=p.z,f=t.F,e=t.w,d=p.Q,c=t.n,b=t.v,a=this.b,a0=t.bW,a1=q+1,a2=m+1,a3=0,a4=0,a5=0;a5<c1;++a5){a6={}
B.a.ah(r,a)
a6.a=0
a7=A.hc(4,new A.dy(a6,b9,m,l,r),a0)
a8=1
if(h)for(a9=[B.d.E(a1,4),B.d.E(a2,4)],o=0;o<2;++o){b0=a9[o]
if(!(b0>=0&&b0<4))return A.b(a7,b0)
b1=a7[b0]
b2=b1.length
b3=0
for(;b3<b2;++b3)if(b1[b3]>=8)a8*=1.8}a9=A.e([],b)
b4=A.at(d,!1,c)
b4.$flags=3
b1=b4
b2=b1.length
o=0
for(;o<b2;++o){b5=b1[o]
b6=b5.c?-1:k.D(b5.b,p.y)
a9.push(new A.ad(b5.a,b6))}b1=A.e([],e)
b4=A.at(g,!1,f)
b4.$flags=3
b2=b4
b6=b2.length
o=0
for(;o<b6;++o)b1.push(b2[o].b)
b7=i?null:new A.ad(q,k.D(c0,p.y))
a4+=a8
if(j){b2=p.as
a3+=a8*A.ig(a9,b7,a7,b1,(q&1)===0?B.b:B.c,b2)
continue}b8=A.iD(a9,b7,a7,b1,p.as)
if(b8===((q&1)===0?B.b:B.c))a3+=a8
else if(b8==null)a3+=a8/2}return a3/a4},
a8(a,b){return this.ae(a,null,b)}}
A.dx.prototype={
$1(a){return!t.D.a(a).c},
$S:13}
A.ds.prototype={
$1(a){return t.M.a(a) instanceof A.P},
$S:0}
A.dt.prototype={
$1(a){return t.M.a(a) instanceof A.P},
$S:0}
A.du.prototype={
$2(a,b){return Math.max(A.G(a),this.a.a.aj(t.n.a(b)))},
$S:14}
A.dv.prototype={
$1(a){var s=this.a.a
return s.a.D(t.L.a(a),s.y)<=3},
$S:4}
A.dw.prototype={
$1(a){return this.a.a.aj(t.n.a(a))<this.b},
$S:5}
A.dy.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(a===i.b){s=A.e([],t.t)
for(r=i.gR(),q=r.length,i=i.a,p=i.a,o=0;o<q;++o)s.push(p.D(r[o],i.y))
return s}if(a===j.c){s=j.d
n=s==null?B.r:s}else n=B.r
i=i.a
s=i.w
if(!(a<s.length))return A.b(s,a)
m=A.q(s[a],t.L).length-n.length
s=A.e([],t.t)
for(r=n.length,q=i.a,o=0;o<n.length;n.length===r||(0,A.z)(n),++o)s.push(q.D(n[o],i.y))
for(r=j.e,p=j.a,l=0;l<m;++l){k=p.a+l
if(!(k>=0&&k<r.length))return A.b(r,k)
s.push(q.D(r[k],i.y))}p.a+=m
return s},
$S:15}
A.dP.prototype={
$3(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
t.gD.a(a4)
t.gP.a(a6)
s=A.ex(a6)
if(s!=null){r=s.a
if(r==null)r=0.5
else r=r===a3.a?1:0
return r}r=a4.length
if(r===4){q={}
p=q.a=-2
for(o=0;o<r;++o,p=n){n=Math.max(p,a4[o].b)
q.a=n}r=A.y(a4)
p=r.h("a7<1>")
m=A.ag(new A.a7(a4,r.h("l(1)").a(new A.dQ(q)),p),p.h("c.E"))
r=A.y(m)
l=new A.a5(m,r.h("x(1)").a(new A.dR()),r.h("a5<1,x>")).aJ(0)
r=B.a.gK(m)
p=A.ag(a6,t.l)
p.push(l.a===1?l.ga3(0):null)
return a3.$3(B.a6,r.a,p)}r=a3.b
if(!(a5>=0&&a5<4))return A.b(r,a5)
k=r[a5]
if(k.length===0)return 0.5
r=(a5&1)===0?B.b:B.c
j=r===a3.a
i=A.cB(t.S)
for(r=a5+1,p=A.y(k).c,h=t.R,g=a3.c,f=g!=null,e=a3.d,d=a3.e,c=k.$flags|0,b=null,a=0;a<k.length;++a){a0=k[a]
if(!i.k(0,a0))continue
if(f&&a4.length===e.length&&a6.length===d.length&&a5===g.a&&a0!==g.b)continue
B.a.b8(k,a)
a1=A.ag(a4,h)
a1.push(new A.ad(a5,a0))
a2=a3.$3(a1,B.d.E(r,4),a6)
p.a(a0)
c&1&&A.aW(k,"insert",2)
a1=k.length
if(a>a1)A.al(A.ej(a,null))
k.splice(a,0,a0)
if(b!=null)a1=j?a2>b:a2<b
else a1=!0
if(a1)b=a2
if(j?b===1:b===0)break}return b==null?0.5:b},
$S:16}
A.dQ.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.dR.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.e4.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.e5.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.dY.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o<s[q])q=p}return q},
$S:8}
A.dX.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o>s[q])q=p}return q},
$S:8}
A.X.prototype={
Z(){return"Suit."+this.b}}
A.Q.prototype={
Z(){return"Rank."+this.b}}
A.R.prototype={
gac(){var s=this.b.b
if(0>=s.length)return A.b(s,0)
return this.a.c+s[0]},
C(a,b){if(b==null)return!1
return b instanceof A.R&&b.a===this.a&&b.b===this.b},
gv(a){return this.a.a*4+this.b.a},
l(a){return this.gac()}}
A.d3.prototype={
$1(a){var s=this.a
return t.gs.a(a).c===B.m.a4(s,0,s.length-1)},
$S:17}
A.d4.prototype={
$1(a){var s,r,q,p=t._.a(a).b
if(0>=p.length)return A.b(p,0)
p=p[0]
s=this.a
r=s.length
q=r-1
if(!(q>=0))return A.b(s,q)
return p===s[q]},
$S:18}
A.dT.prototype={
$1(a){return t.E.a(a) instanceof A.aD},
$S:19}
A.dV.prototype={
$2(a,b){var s,r
t.H.a(a)
for(s=this.a,r=0;r<4;++r)if(((r&1)===0?B.b:B.c)===a)s.j(0,r).k(0,b)},
$S:20}
A.dU.prototype={
$1(a){return t.L.a(a).a===B.L},
$S:4}
A.ct.prototype={
be(a,b,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(c.a){if(a1.length===0)B.a.k(c.x,B.ag)
c.b=!0
s=A.ag($.e7(),t.L)
r=c.f
q=new A.bf()
q.ak((r^625341585)>>>0)
B.a.ah(s,q)
c.c=A.em(s,0,A.ih(20,"count",t.S),A.y(s).c).bX(0)
s=c.e
c.z=A.bV(3,s,(r^1540483477)>>>0)
p=r
r=s
s=p}else{s=c.e
r=c.f
c.z=A.bV(c.r,s,r)
p=r
r=s
s=p}for(q=a1.length,o=c.x,n=t.f,m=c.r,l=c.Q,k=l.a,j=c.at,i=c.d,h=0;h<a1.length;a1.length===q||(0,A.z)(a1),++h){g=n.a(a1[h])
f=g.j(0,"t")
e=J.ay(f)
if(!e.C(f,"draw"))if(e.C(f,"pick")){e=g.j(0,"s")
e.toString
A.G(e)
d=g.j(0,"i")
d.toString
i.i(0,e,A.G(d))
if(i.a===4){e=c.ar()
c.b=!1
c.z=A.bV(e,r,s)
k.G(0)
l.b=null
l.d=l.c=!1
c.as=0}}else if(e.C(f,"draw-end")){e=c.aO()
if(e==null)e=m
c.b=!1
c.z=A.bV(e,r,s)
k.G(0)
l.b=null
l.d=l.c=!1
c.as=0}else if(e.C(f,"next")){e=c.z
e===$&&A.B()
e.ai()
j.G(0)
c.ay=c.ax=!1}else if(e.C(f,"show")){e=c.z
e===$&&A.B()
d=g.j(0,"s")
d.toString
e.ag(A.G(d))}else if(e.C(f,"ready")){e=g.j(0,"s")
e.toString
j.k(0,A.G(e))}else if(e.C(f,"reveal-end"))c.ax=!0
else if(e.C(f,"bots-reveal"))c.ay=!0
else if(J.K(g.j(0,"t"),"forfeit")){if(c.b){c.b=!1
c.z=A.bV(m,r,s)
k.G(0)
l.b=null
l.d=l.c=!1
c.as=0}e=c.z
e===$&&A.B()
d=g.j(0,"s")
d.toString
e.a6((A.G(d)&1)===0?B.b:B.c)}else{e=c.z
e===$&&A.B()
e.a0(A.fo(g))}B.a.k(o,g)}if(!c.b){s=c.z
s===$&&A.B()
s=s.d
l.a0(A.em(s,c.as,null,A.y(s).c))}s=c.z
s===$&&A.B()
c.as=s.d.length},
ar(){var s,r,q,p,o=this.d,n=A.i(o),m=new A.V(o,n.h("V<1>")).gK(0)
for(n=new A.aG(o,o.r,o.e,n.h("aG<1>"));n.n();){s=n.d
r=this.c
q=o.j(0,s)
q.toString
if(!(q>=0&&q<r.length))return A.b(r,q)
q=r[q]
r=this.c
p=o.j(0,m)
p.toString
if(!(p>=0&&p<r.length))return A.b(r,p)
p=r[p]
if(q.a.a*4+q.b.a>p.a.a*4+p.b.a)m=s}return m},
aT(a,b,c){var s,r,q,p,o,n=this,m=n.c.length,l=n.d,k=t.S,j=A.cp(l,k,k),i=b==null
if(i||c)k=B.ab
else{k=A.o(k,t.L)
for(s=new A.a3(l,A.i(l).h("a3<1,2>")).gq(0);s.n();){r=s.d
q=r.a
p=n.c
o=r.b
if(!(o>=0&&o<p.length))return A.b(p,o)
k.i(0,q,p[o])}}s=!1
if(n.b)if(i){i=n.w
if(!(a>=0&&a<i.length))return A.b(i,a)
l=i[a]==null&&!l.N(a)}else l=s
else l=s
return new A.d7(m,j,k,b,c,l)},
bq(a){return this.aT(a,null,!1)},
aS(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i
t.p.a(a)
for(s=this.gab(),r=s.length,q=t.S,p=t.N,o=t.H,n=t.O,m=0;m<s.length;s.length===r||(0,A.z)(s),++m){l=s[m]
k=a.j(0,l)
if(k==null){k=A.e([],n)
a.i(0,l,k)}j=this.z
j===$&&A.B()
i=A.a1([B.b,0,B.c,0],o,q)
J.e8(k,A.f_(j,l,!1,b,this.aT(l,c,d),new A.d9(),!1,new A.bU(A.o(q,p),i)))}},
aR(a,b){return this.aS(a,b,null,!1)},
aN(a){var s,r=this
r.b=!1
r.z=A.bV(a,r.e,r.f)
s=r.Q
s.a.G(0)
s.b=null
s.d=s.c=!1
r.as=0},
aO(){var s,r,q,p,o,n,m=this,l=m.d
if(!B.a.T(m.gab(),l.gbG()))return null
s=new A.bf()
s.ak(m.f)
for(r=t.t,q=0;q<4;++q){if(l.N(q))continue
p=A.e([],r)
for(o=0;o<m.c.length;++o)if(!l.aA(o))p.push(o)
n=s.a1(p.length)
if(!(n>=0&&n<p.length))return A.b(p,n)
l.i(0,q,p[n])}return m.ar()},
bQ(a){var s
A.G(a)
s=this.w
if(!(a>=0&&a<s.length))return A.b(s,a)
return s[a]==null},
gab(){var s,r,q,p=A.e([],t.t)
for(s=this.w,r=s.length,q=0;q<4;++q){if(!(q<r))return A.b(s,q)
if(s[q]==null)p.push(q)}return p},
ga2(){var s=this,r=!1
if(!s.b)if(s.e.ax<=0)if(!s.ax){r=s.z
r===$&&A.B()
r=r.gaI()&&B.a.T(s.gab(),new A.da(s))}return r},
b2(a){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
s=!1
if(q[a]==null)if(r.ga2()){q=r.z
q===$&&A.B()
q=q.az(a)&&!r.at.U(0,a)}else q=s
else q=s
return q},
aw(a,b){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(q[a]!=null||b.a!==a)throw A.d(A.ac("seat "+a+" is not a person"))
if(r.b)throw A.d(A.ac("drawing for the dealer"))
q=r.z
q===$&&A.B()
q.a0(b)
B.a.k(r.x,A.fp(b))
s=A.o(t.S,t.Q)
r.P(s,0)
r.Y(s)
return s},
gaK(){var s,r,q,p,o,n,m=this,l=null
if(m.b)return l
s=m.z
s===$&&A.B()
r=s.r
switch(r.a){case 1:s=s.as
r=m.w
if(!(s>=0&&s<r.length))return A.b(r,s)
if(!(r[s]==null))s=l
return s
case 2:case 0:if(r===B.e){q=s.CW
q.toString
p=q}else p=((s.ch.a&1)===0?B.b:B.c)===B.b?B.c:B.b
o=s.ga7()
if(o!=null){s=m.w
if(o>>>0!==o||o>=s.length)return A.b(s,o)
s=s[o]==null}else s=!1
if(s)return o
if(r===B.h)return l
for(s=m.w,r=s.length,n=0;n<4;++n){if(((n&1)===0?B.b:B.c)===p){if(!(n<r))return A.b(s,n)
q=s[n]==null}else q=!1
if(q)return n}return l
case 3:case 4:return l}},
bW(a){var s,r,q,p,o,n=this
if(n.b){B.a.k(n.x,B.ac)
s=A.o(t.S,t.Q)
n.aV(s,n.aO())
n.Y(s)
return s}if(n.gaK()==null&&n.ga2()){n.ax=!0
B.a.k(n.x,B.ad)
s=A.o(t.S,t.Q)
n.Y(s)
if(s.a===0)n.P(s,0)
return s}r=n.gaK()
if(r==null)throw A.d(A.ac("nobody to wait for"))
q=n.z
q===$&&A.B()
s=n.aw(r,new A.cR(B.C,n.y).b3(new A.bM(q,r)))
q=n.x
p=B.a.bT(q,new A.db(r))
if(!(p>=0&&p<q.length))return A.b(q,p)
o=A.eP(q[p],t.N,t.X)
o.i(0,"to",!0)
B.a.i(q,p,o)
if(a!=null&&n.z.r!==B.i&&n.bU(r)>=a)n.a6(r).J(0,new A.dc(s))
return s},
bU(a){var s,r,q,p
for(s=this.x,r=A.y(s).h("bP<1>"),s=new A.bP(s,r),s=new A.a4(s,s.gm(0),r.h("a4<F.E>")),r=r.h("F.E"),q=0;s.n();){p=s.d
if(p==null)p=r.a(p)
if(!J.K(p.j(0,"s"),a))continue
if(!J.K(p.j(0,"to"),!0))break;++q}return q},
a6(a){var s,r,q=this
if(q.b)q.aN(q.r)
s=q.z
s===$&&A.B()
s.a6((a&1)===0?B.b:B.c)
B.a.k(q.x,A.a1(["t","forfeit","s",a],t.N,t.X))
r=A.o(t.S,t.Q)
q.P(r,0)
return r},
bE(a,b){var s,r,q,p,o,n,m=this
t.f.a(b)
s=b.j(0,"t")
A:{if("blind"===s){r=b.j(0,"i")
r.toString
A.G(r)
q=m.z
q===$&&A.B()
q=q.w
if(!(a>=0&&a<q.length))return A.b(q,a)
p=A.q(q[a],t.L)
if(r<0||r>=p.length)A.al(A.ac("no card "+r))
if(!(r>=0&&r<p.length))return A.b(p,r)
r=m.aw(a,new A.J(p[r],!1,a))
break A}if("pick"===s){r=b.j(0,"i")
r.toString
A.G(r)
q=!0
if(m.b){o=m.w
if(!(a>=0&&a<o.length))return A.b(o,a)
if(o[a]==null){q=m.d
q=q.N(a)||r<0||r>=m.c.length||q.aA(r)}}if(q)A.al(A.ac("cannot draw "+r))
m.d.i(0,a,r)
B.a.k(m.x,A.a1(["t","pick","s",a,"i",r],t.N,t.X))
n=A.o(t.S,t.Q)
m.aR(n,0)
m.Y(n)
r=n
break A}if("show"===s){if(!m.b2(a))A.al(A.ac("nothing to show"))
r=m.z
r===$&&A.B()
r.ag(a)
B.a.k(m.x,A.a1(["t","show","s",a],t.N,t.X))
n=A.o(t.S,t.Q)
m.P(n,0)
m.Y(n)
r=n
break A}if("ready"===s){if(!m.b2(a))A.al(A.ac("nothing to pass"))
m.at.k(0,a)
B.a.k(m.x,A.a1(["t","ready","s",a],t.N,t.X))
n=A.o(t.S,t.Q)
m.P(n,0)
m.Y(n)
r=n
break A}r=A.eP(b,t.N,t.X)
r.i(0,"s",a)
r=m.aw(a,A.fo(r))
break A}return r},
aV(a,b){var s,r,q=this
t.p.a(a)
s=b==null
r=s?q.r:b
q.aS(a,s?0:850,r,s)
q.aN(r)
q.P(a,s?1800:2800)},
Y(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
t.p.a(a)
if(c.b){for(s=c.d,r=c.y,q=c.x,p=t.N,o=t.X,n=t.t,m=c.w,l=m.length,k=0;k<4;++k){if(!(k<l))return A.b(m,k)
if(m[k]==null||s.N(k))continue
j=A.e([],n)
for(i=0;i<c.c.length;++i)if(!s.aA(i))j.push(i)
h=r.a1(j.length)
if(!(h>=0&&h<j.length))return A.b(j,h)
s.i(0,k,j[h])
B.a.k(q,A.a1(["t","pick","s",k,"i",s.j(0,k)],p,o))
c.aR(a,600)}if(s.a<4)return
c.aV(a,c.ar())}for(s=c.x,r=c.w,q=r.length,p=c.y,o=c.Q,n=c.at,m=t.S,l=t.x;;){j=c.z
j===$&&A.B()
g=j.r
if(g===B.i)return
if(g===B.f){c.bl(a)
if(c.ga2())return
j=A.cp(c.z.dy,m,l)
f=j.gt(j)?2200:3500
c.z.ai()
n.G(0)
c.ay=c.ax=!1
B.a.k(s,B.af)
c.P(a,f)
continue}e=c.bk()
if(e==null)return
f=o.e?1400:850
if(e>>>0!==e||e>=q)return A.b(r,e)
j=r[e]
j.toString
d=new A.cR(j,p).b3(new A.bM(c.z,e))
c.z.a0(d)
B.a.k(s,A.fp(d))
c.P(a,f)}},
bk(){var s,r,q,p,o=this,n=null,m=o.z
m===$&&A.B()
s=m.r
switch(s.a){case 1:m=m.as
s=o.w
if(!(m>=0&&m<s.length))return A.b(s,m)
if(s[m]==null)m=n
return m
case 2:case 0:if(s===B.e){r=m.CW
r.toString
q=r}else q=((m.ch.a&1)===0?B.b:B.c)===B.b?B.c:B.b
if(s===B.h){m=m.ga7()
m.toString
s=o.w
if(!(m>=0&&m<s.length))return A.b(s,m)
if(s[m]==null)m=n
return m}m=A.e([],t.t)
for(p=0;p<4;++p)if(((p&1)===0?B.b:B.c)===q)m.push(p)
if(B.a.T(m,o.gb5()))return n
return o.z.ga7()
case 3:case 4:return n}},
P(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
t.p.a(a4)
s=a3.Q
r=a3.z
r===$&&A.B()
r=r.d
s.a0(A.em(r,a3.as,null,A.y(r).c))
a3.as=a3.z.d.length
for(r=a3.gab(),q=r.length,p=a3.w,o=p.length,n=a3.gb5(),m=t.O,l=t.S,k=t.N,j=t.H,i=t.L,h=a3.at,g=0;g<r.length;r.length===q||(0,A.z)(r),++g){f=r[g]
e=a4.j(0,f)
if(e==null){e=A.e([],m)
a4.i(0,f,e)}d=a3.z
c=a3.b?new A.bU(A.o(l,k),A.a1([B.b,0,B.c,0],j,l)):s
b=a3.ga2()
if(!(f<o))return A.b(p,f)
a=!1
if(p[f]==null)if(a3.ga2()){a=a3.z
if(a.r===B.f)a0=a.dx||a.CW!=null
else a0=!1
a1=!1
if(a0)if(!a.dy.N(f)){a=a.w
if(!(f<a.length))return A.b(a,f)
a2=A.at(a[f],!1,i)
a2.$flags=3
a=a2.length!==0}else a=a1
else a=a1
a=a&&!h.U(0,f)}J.e8(e,A.f_(d,f,a,a5,a3.b?a3.bq(f):null,n,b,c))}},
bl(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.p.a(a)
if(!g.ay){s=g.z
s===$&&A.B()
s=!s.gaI()||g.e.ax>0}else s=!0
if(s)return
g.ay=!0
s=g.x
B.a.k(s,B.ae)
for(r=t.N,q=t.X,p=g.y,o=g.w,n=o.length,m=t.L,l=0;l<4;++l){if(!(l<n))return A.b(o,l)
if(o[l]!=null){k=g.z
k===$&&A.B()
if(k.r===B.f)j=k.dx||k.CW!=null
else j=!1
i=!1
if(j)if(!k.dy.N(l)){k=k.w
if(!(l<k.length))return A.b(k,l)
h=A.at(k[l],!1,m)
h.$flags=3
k=h.length!==0}else k=i
else k=i
k=!k}else k=!0
if(k)continue
if(p.F()>=0.001)continue
k=g.z
k===$&&A.B()
k.ag(l)
B.a.k(s,A.a1(["t","show","s",l],r,q))
g.P(a,850)}}}
A.d9.prototype={
$1(a){return!1},
$S:1}
A.da.prototype={
$1(a){var s,r
A.G(a)
s=this.a
r=s.z
r===$&&A.B()
return r.az(a)&&!s.at.U(0,a)},
$S:1}
A.db.prototype={
$1(a){return J.K(t.f.a(a).j(0,"s"),this.a)},
$S:21}
A.dc.prototype={
$2(a,b){var s,r
A.G(a)
t.Q.a(b)
s=this.a
r=s.j(0,a)
if(r==null){r=A.e([],t.O)
s.i(0,a,r)
s=r}else s=r
return J.fL(s,b)},
$S:22}
A.aH.prototype={
Z(){return"ManilhaMode."+this.b}}
A.dD.prototype={
O(){var s,r=this,q=A.o(t.N,t.X)
q.i(0,"manilhas",r.c.b)
q.i(0,"coberta",r.w)
if(!r.x)q.i(0,"cobertaParceiro",!1)
q.i(0,"ferro",r.y)
q.i(0,"verNoTruco",r.z)
q.i(0,"verNaMaoDeOnze",r.Q)
q.i(0,"terceiraCarta",r.as)
q.i(0,"tempo",r.at)
s=r.ax
if(s>0)q.i(0,"lento",s)
return q},
D(a,b){var s
switch(this.c.a){case 0:if(b!=null&&a.a===B.y[(b.a.a+1)%10])return 10+a.b.a
break
case 1:s=B.a.aD(B.a8,a)
if(s>=0)return 10+s
break}return a.a.a}}
A.b8.prototype={
O(){var s,r=A.o(t.N,t.X)
r.i(0,"s",this.a)
s=this.b
if(s!=null)r.i(0,"c",s.gac())
if(this.c)r.i(0,"x",!0)
return r}}
A.cN.prototype={
O(){var s,r,q,p=A.o(t.N,t.X),o=A.e([],t.d)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.z)(s),++q)o.push(s[q].O())
p.i(0,"p",o)
o=this.b
if(o!=null)p.i(0,"w",o.b)
p.i(0,"t",this.c)
return p}}
A.aw.prototype={
O(){var s,r,q,p,o,n,m,l,k,j,i=this,h=t.N,g=A.o(h,t.X)
g.i(0,"me",i.a)
g.i(0,"rules",i.b.O())
g.i(0,"phase",i.c.b)
g.i(0,"turn",i.d)
g.i(0,"dealer",i.e)
g.i(0,"foot",i.f)
g.i(0,"hand#",i.r)
s=i.w
if(s!=null)g.i(0,"vira",s.gac())
g.i(0,"value",i.x)
g.i(0,"level",i.y)
s=i.z
if(s!=null){s=A.e([s.a,s.b],t.t)
g.i(0,"pending",s)}s=i.Q
if(s!=null)g.i(0,"decision",s.b)
if(i.as)g.i(0,"iron",!0)
s=i.at
g.i(0,"scores",A.e([s.j(0,B.b),s.j(0,B.c)],t.e))
s=t.d
r=A.e([],s)
for(q=i.ax,p=q.length,o=0;o<q.length;q.length===p||(0,A.z)(q),++o)r.push(q[o].O())
g.i(0,"rounds",r)
s=A.e([],s)
for(r=i.ay,q=r.length,o=0;o<r.length;r.length===q||(0,A.z)(r),++o)s.push(r[o].O())
g.i(0,"plays",s)
s=t.s
r=A.e([],s)
for(q=i.ch,p=q.length,o=0;o<p;++o){n=q[o]
m=n.b.b
if(0>=m.length)return A.b(m,0)
r.push(n.a.c+m[0])}g.i(0,"hand",r)
g.i(0,"counts",i.CW)
r=i.cx
if(r!=null){q=A.e([],s)
for(p=r.length,o=0;o<r.length;r.length===p||(0,A.z)(r),++o){n=r[o]
m=n.b.b
if(0>=m.length)return A.b(m,0)
q.push(n.a.c+m[0])}g.i(0,"partner",q)}if(i.cy)g.i(0,"partnerRaise",!0)
if(i.db)g.i(0,"canCover",!0)
if(i.dx)g.i(0,"canRaise",!0)
if(i.dy)g.i(0,"mustAnswer",!0)
if(i.fr)g.i(0,"myTurn",!0)
r=i.fx
if(r!=null)g.i(0,"winner",r.b)
r=i.fy
if(r!=null)g.i(0,"wo",r.b)
r=i.go
if(r.gu(r)){q=A.o(h,t.a)
for(r=r.gI(),r=r.gq(r);r.n();){p=r.gp()
m=p.a
l=A.e([],s)
for(p=p.b,k=p.length,o=0;o<p.length;p.length===k||(0,A.z)(p),++o){n=p[o]
j=n.b.b
if(0>=j.length)return A.b(j,0)
l.push(n.a.c+j[0])}q.i(0,""+m,l)}g.i(0,"shown",q)}if(i.id)g.i(0,"reveal",!0)
if(i.k1)g.i(0,"canShow",!0)
s=i.k2
if(s.gu(s)){h=A.o(h,h)
for(s=s.gI(),s=s.gq(s);s.n();){r=s.gp()
h.i(0,""+r.a,r.b)}g.i(0,"speech",h)}h=i.k3
if(h!=null)g.i(0,"toast",h)
if(i.k4)g.i(0,"showLast",!0)
h=i.ok
if(h>0)g.i(0,"delay",h)
h=i.p1
if(h!=null)g.i(0,"draw",h.O())
return g}}
A.dr.prototype={
$1(a){var s,r=a.a,q=a.c,p=!1
if(q){s=this.a
if(r!==s)p=r!==B.d.E(s+2,4)||!this.b.a.x}return new A.b8(r,p?null:a.b,q)},
$S:23}
A.d7.prototype={
O(){var s,r,q,p,o=this,n=t.N,m=A.o(n,t.X)
m.i(0,"n",o.a)
s=A.o(n,t.S)
for(r=o.b.gI(),r=r.gq(r);r.n();){q=r.gp()
s.i(0,""+q.a,q.b)}m.i(0,"p",s)
s=o.c
if(s.gu(s)){n=A.o(n,n)
for(s=s.gI(),s=s.gq(s);s.n();){r=s.gp()
q=r.a
r=r.b
p=r.b.b
if(0>=p.length)return A.b(p,0)
n.i(0,""+q,r.a.c+p[0])}m.i(0,"c",n)}n=o.d
if(n!=null)m.i(0,"d",n)
if(o.e)m.i(0,"to",!0)
if(o.f)m.i(0,"can",!0)
return m}}
A.bU.prototype={
a0(a){var s,r,q,p,o,n,m=this
t.e6.a(a)
m.e=!1
for(s=a.$ti,r=new A.a4(a,a.gm(0),s.h("a4<F.E>")),s=s.h("F.E"),q=m.r,p=m.a;r.n();){o=r.d
if(o==null)o=s.a(o)
if(o instanceof A.b3){p.G(0)
m.b=null
m.d=!1
m.c=o.f
continue}if(o instanceof A.aZ){m.c=m.e=m.d=!1
continue}if(o instanceof A.b9){p.i(0,o.a,o.c+"!")
continue}if(o instanceof A.bO){p.i(0,o.a,"Cai dentro!")
continue}if(o instanceof A.b2){o=o.a
p.i(0,o,"Corro.")
continue}if(o instanceof A.b0){n=o.a
p.i(0,n,o.b?"Vamos jogar!":"Corro.")
continue}if(o instanceof A.bb){m.e=m.d=!0
continue}if(o instanceof A.aq){n=o.a
m.b=new A.c8(o.b,n)
continue}if(o instanceof A.aF){o=o.a
n=q.j(0,o)
n.toString
q.i(0,o,n+1)
continue}if(o instanceof A.aD){m.b=null
m.d=!1
continue}if(o instanceof A.b_)continue}},
bZ(a){var s,r=this.b
if(r!=null){s=r.b
if(s==null)return"Embuchou tudo, ningu\xe9m marca."
s=s===a?"N\xf3s":"Eles"
return s+" +"+r.a}if(this.c)return"M\xe3o de ferro! Ningu\xe9m v\xea as cartas."
return null}}
A.ao.prototype={
Z(){return"GamePhase."+this.b}}
A.a_.prototype={}
A.J.prototype={
l(a){var s=this.b.l(0),r=this.c?", covered":""
return"PlayCard("+this.a+", "+s+r+")"}}
A.P.prototype={
l(a){return"Raise("+this.a+")"}}
A.M.prototype={
l(a){return"Accept("+this.a+")"}}
A.S.prototype={
l(a){return"Fold("+this.a+")"}}
A.I.prototype={}
A.b3.prototype={}
A.b0.prototype={}
A.aZ.prototype={}
A.b9.prototype={}
A.bO.prototype={}
A.b2.prototype={}
A.bb.prototype={}
A.aq.prototype={}
A.aF.prototype={}
A.b_.prototype={}
A.aD.prototype={}
A.W.prototype={}
A.bQ.prototype={}
A.dp.prototype={}
A.cs.prototype={
l(a){return"GameRuleError: "+this.a}}
A.dz.prototype={
gaC(){var s,r,q=this
if(q.CW!=null)return q.a.f
s=q.a.d
r=q.ax
if(!(r<5))return A.b(s,r)
return s[r]},
ga7(){var s,r,q,p,o=this
switch(o.r.a){case 2:s=o.ch
s.toString
r=o.as
q=(r&1)===0?B.b:B.c
return q!==((s.a&1)===0?B.b:B.c)?r:B.d.E(r+1,4)
case 0:s=o.CW
s.toString
p=B.d.E(o.e+1,4)
return((p&1)===0?B.b:B.c)===s?p:B.d.E(p+1,4)
default:return null}},
aj(a){return a.c?-1:this.a.D(a.b,this.y)},
ai(){var s,r,q,p,o,n,m,l,k,j=this
if(j.r!==B.f)throw A.d(A.ac("hand still in progress"));++j.f
j.e=B.d.E(j.e+1,4)
s=t.L
r=A.ag($.e7(),s)
B.a.ah(r,j.b)
q=t.aa
p=A.e([],q)
for(o=0;o<4;++o){n=o*3
p.push(B.a.bc(r,n,n+3))}j.w=p
q=A.e([],q)
for(p=j.w,n=p.length,m=0;m<p.length;p.length===n||(0,A.z)(p),++m){l=A.at(p[m],!1,s)
l.$flags=3
q.push(l)}j.x=q
s=j.a
if(s.c===B.z){if(12>=r.length)return A.b(r,12)
r=r[12]}else r=null
j.y=r
B.a.G(j.z)
B.a.G(j.Q)
m=j.ax=0
j.ch=j.ay=null
r=j.dx=!1
j.dy.G(0)
j.at=j.as=B.d.E(j.e+1,4)
q=A.e([],t.c)
for(p=j.c,n=s.e;m<2;++m){k=B.a3[m]
if(p.j(0,k)===n)q.push(k)}p=q.length
n=p===2
j.cy=n
j.cx=n?s.y:r
s=p===1?B.a.ga3(q):null
j.CW=s
j.r=s!=null?B.e:B.l
r=j.y
q=j.cx
B.a.k(j.d,new A.b3(j.x,r,s,q))},
b6(a){var s,r,q,p,o=this,n=(a&1)===0?B.b:B.c
switch(o.r.a){case 0:if(n!==o.CW)return B.t
return A.e([new A.M(a),new A.S(a)],t.u)
case 2:if(a!==o.ga7())return B.t
s=A.e([new A.M(a),new A.S(a)],t.u)
if(o.ch.b+1<5)s.push(new A.P(a))
return s
case 1:if(a!==o.as)return B.t
s=A.e([],t.u)
r=o.w
if(!(a>=0&&a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.z)(r),++p)s.push(new A.J(r[p],!1,a))
if(o.gaa()){r=o.w
if(!(a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.z)(r),++p)s.push(new A.J(r[p],!0,a))}if(o.b1(a))s.push(new A.P(a))
return s
case 3:case 4:return B.t}},
gaa(){return this.a.w&&!this.cx&&this.z.length!==0},
b1(a){var s=this,r=!1
if(s.r===B.l)if(a===s.as)if(s.CW==null)if(!s.cy){r=s.ay
r=r!==((a&1)===0?B.b:B.c)&&s.ax+1<5}return r},
a0(a){var s,r,q,p,o=this,n=a.a
if(!B.a.T(o.b6(n),new A.dC(a)))throw A.d(A.ac("illegal "+a.l(0)+" in "+o.r.l(0)))
A:{if(a instanceof A.J){o.bw(a)
break A}if(a instanceof A.P){o.dx=!0
s=o.ch
r=s==null
q=r?null:s.b
if(q==null)q=o.ax
if(!r){o.ax=s.b
o.ay=(s.a&1)===0?B.b:B.c}p=q+1
o.ch=new A.dp(n,p)
o.r=B.h
s=o.a.d
if(!(p<5))return A.b(s,p)
B.a.k(o.d,new A.b9(n,s[p],B.a4[p-1]))
break A}if(a instanceof A.M){o.bf(n)
break A}if(a instanceof A.S)o.bt(n)}},
bf(a){var s,r,q=this
if(q.r===B.e){B.a.k(q.d,new A.b0(a,!0))
q.r=B.l
return}s=q.ch
r=s.b
q.ax=r
q.ay=(s.a&1)===0?B.b:B.c
q.ch=null
q.r=B.l
if(!(r<5))return A.b(q.a.d,r)
B.a.k(q.d,new A.bO(a))},
bt(a){var s,r,q,p=this
if(p.r===B.e){B.a.k(p.d,new A.b0(a,!1))
s=((a&1)===0?B.b:B.c)===B.b?B.c:B.b
p.an(s,B.a.gK(p.a.d))
return}B.a.k(p.d,new A.b2(a))
s=(p.ch.a&1)===0?B.b:B.c
r=p.a.d
q=p.ax
if(!(q<5))return A.b(r,q)
p.an(s,r[q])},
bw(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e={}
t.D.a(a)
s=f.w
r=a.a
if(!(r>=0&&r<s.length))return A.b(s,r)
q=a.b
B.a.bV(s[r],q)
s=f.Q
p=a.c
B.a.k(s,new A.W(r,q,p))
o=f.d
B.a.k(o,new A.aZ(r,q,p))
r=s.length
if(r<4){f.as=B.d.E(f.as+1,4)
return}q=e.a=-2
for(p=f.a,n=0;n<s.length;s.length===r||(0,A.z)(s),++n,q=k){m=s[n]
l=m.c?-1:p.D(m.b,f.y)
k=Math.max(q,l)
e.a=k}r=A.y(s)
q=r.h("a7<1>")
j=A.ag(new A.a7(s,r.h("l(1)").a(new A.dA(e,f)),q),q.h("c.E"))
r=A.y(j)
i=new A.a5(j,r.h("x(1)").a(new A.dB()),r.h("a5<1,x>")).aJ(0)
h=i.a===1?i.ga3(0):null
r=A.q(s,t.n)
q=B.a.gK(j).a
p=f.z
B.a.k(p,new A.bQ(r,h,q))
B.a.G(s)
B.a.k(o,new A.bb(p.length))
g=A.ir(p)
if(g!=null)f.an(g.a,f.gaC())
else f.at=f.as=h==null?f.at:q},
an(a,b){var s,r,q,p,o=this
o.ch=null
s=o.d
r=a==null
B.a.k(s,new A.aq(a,r?0:b))
if(!r){r=o.c
q=o.a.r
p=r.j(0,a)
p.toString
r.i(0,a,Math.min(q,p+b))
r=r.j(0,a)
r.toString
if(r>=q){o.db=a
o.r=B.i
B.a.k(s,new A.aF(a))
return}}o.r=B.f},
a6(a){var s,r,q=this
if(q.r===B.i)return
s=a===B.b?B.c:B.b
q.ch=null
q.fr=a
q.c.i(0,s,q.a.r)
q.db=s
q.r=B.i
r=q.d
B.a.k(r,new A.aD())
B.a.k(r,new A.aF(s))},
gaI(){if(this.r===B.f)var s=this.dx||this.CW!=null
else s=!1
return s},
az(a){var s=!1
if(this.gaI())if(!this.dy.N(a)){s=this.w
if(!(a>=0&&a<s.length))return A.b(s,a)
s=A.q(s[a],t.L).length!==0}return s},
ag(a){var s,r,q=this
if(!q.az(a))throw A.d(A.ac("nothing to show"))
s=q.w
if(!(a>=0&&a<s.length))return A.b(s,a)
r=t.L
q.dy.i(0,a,A.q(A.q(s[a],r),r))
B.a.k(q.d,new A.b_())}}
A.dC.prototype={
$1(a){return A.hi(t.M.a(a),this.a)},
$S:0}
A.dA.prototype={
$1(a){return this.b.aj(t.n.a(a))===this.a.a},
$S:5}
A.dB.prototype={
$1(a){return(t.n.a(a).a&1)===0?B.b:B.c},
$S:24}
A.bM.prototype={
gR(){var s,r=this.a
if(r.cx)r=B.r
else{s=this.b
r=r.w
if(!(s>=0&&s<r.length))return A.b(r,s)
s=A.q(r[s],t.L)
r=s}return r},
gaH(){var s,r,q,p,o,n,m,l=this.a,k=l.a
if(l.cy)return null
s=l.CW
r=this.b
if(s!==((r&1)===0?B.b:B.c))q=s!=null&&k.Q||this.gb7()
else q=!0
s=B.d.E(r+2,4)
p=l.w
if(!(s<p.length))return A.b(p,s)
o=t.L
n=A.q(p[s],o)
if(q)return n
if(k.as&&l.e===r){r=l.x
if(!(s<r.length))return A.b(r,s)
o=A.q(r[s],o)
if(2>=o.length)return A.b(o,2)
m=o[2]
if(B.a.U(n,m))return A.e([m],t.Y)}return null},
gb7(){var s=this.a,r=!1
if(s.a.z)if(!s.cy)if(s.r===B.h){s=(s.ch.a&1)===0?B.b:B.c
s=s!==((this.b&1)===0?B.b:B.c)}else s=r
else s=r
else s=r
return s},
gbR(){var s,r,q,p,o,n,m=A.hb(this.gR(),t.L),l=this.a,k=l.y
if(k!=null)m.k(0,k)
k=this.gaH()
if(k!=null)m.X(0,k)
for(k=A.q(l.z,t.F),s=k.length,r=0;r<s;++r)for(q=k[r].a,p=q.length,o=0;o<p;++o){n=q[o]
if(!n.c)m.k(0,n.b)}for(l=A.q(l.Q,t.n),k=l.length,r=0;r<k;++r){n=l[r]
if(!n.c)m.k(0,n.b)}return m}}
A.x.prototype={
Z(){return"Team."+this.b}}
A.e2.prototype={
$1(a){return A.iC(A.aj(a))},
$S:25};(function aliases(){var s=J.as.prototype
s.bd=s.l})();(function installTearOffs(){var s=hunkHelpers._instance_1u,r=hunkHelpers._static_1
s(A.a0.prototype,"gbG","N",9)
r(A,"ij","hO",2)
s(A.ct.prototype,"gb5","bQ",1)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.m,null)
q(A.m,[A.ee,J.cv,A.bR,J.aA,A.c,A.bn,A.r,A.an,A.w,A.dq,A.a4,A.bF,A.c_,A.aM,A.v,A.a8,A.b5,A.bo,A.aN,A.au,A.dE,A.dn,A.dj,A.aG,A.bD,A.bC,A.a6,A.cW,A.d0,A.ca,A.d_,A.c3,A.t,A.cg,A.cn,A.cq,A.dI,A.cU,A.bS,A.d8,A.E,A.bK,A.bd,A.cX,A.bf,A.cR,A.R,A.ct,A.dD,A.b8,A.cN,A.aw,A.d7,A.bU,A.a_,A.I,A.W,A.bQ,A.dp,A.cs,A.dz,A.bM])
q(J.cv,[J.cx,J.bu,J.bx,J.bw,J.by,J.bv,J.b4])
q(J.bx,[J.as,J.j,A.b6,A.bI])
q(J.as,[J.cL,J.bX,J.ar])
r(J.cw,A.bR)
r(J.dd,J.j)
q(J.bv,[J.bt,J.cy])
q(A.c,[A.be,A.f,A.aI,A.a7,A.c0,A.c2,A.bh])
r(A.aB,A.be)
r(A.c1,A.aB)
q(A.r,[A.aC,A.a0,A.cY])
q(A.an,[A.cm,A.d5,A.cl,A.cQ,A.df,A.dZ,A.e0,A.dl,A.dx,A.ds,A.dt,A.dv,A.dw,A.dy,A.dP,A.dQ,A.dR,A.e4,A.e5,A.d3,A.d4,A.dT,A.dU,A.d9,A.da,A.db,A.dr,A.dC,A.dA,A.dB,A.e2])
q(A.cm,[A.d6,A.de,A.e_,A.dk,A.dm,A.dJ,A.du,A.dV,A.dc])
q(A.w,[A.bB,A.bW,A.cz,A.cT,A.cO,A.cV,A.bA,A.cj,A.am,A.bY,A.cS,A.bc,A.co])
q(A.f,[A.F,A.V,A.bE,A.a3])
q(A.F,[A.bT,A.a5,A.bP,A.cZ])
r(A.br,A.aI)
q(A.a8,[A.bg,A.aQ])
r(A.ai,A.bg)
q(A.aQ,[A.ad,A.c8])
r(A.bi,A.b5)
r(A.aL,A.bi)
r(A.bp,A.aL)
r(A.N,A.bo)
q(A.au,[A.bq,A.c9])
r(A.ap,A.bq)
r(A.bL,A.bW)
q(A.cQ,[A.cP,A.aY])
r(A.bz,A.a0)
q(A.bI,[A.cC,A.b7])
q(A.b7,[A.c4,A.c6])
r(A.c5,A.c4)
r(A.bG,A.c5)
r(A.c7,A.c6)
r(A.bH,A.c7)
q(A.bG,[A.cD,A.cE])
q(A.bH,[A.cF,A.cG,A.cH,A.cI,A.cJ,A.bJ,A.cK])
r(A.cb,A.cV)
r(A.aO,A.c9)
r(A.cA,A.bA)
r(A.dg,A.cn)
q(A.cq,[A.di,A.dh])
r(A.dH,A.dI)
q(A.am,[A.ba,A.cu])
q(A.cU,[A.ab,A.X,A.Q,A.aH,A.ao,A.x])
q(A.cl,[A.dY,A.dX])
q(A.a_,[A.J,A.P,A.M,A.S])
q(A.I,[A.b3,A.b0,A.aZ,A.b9,A.bO,A.b2,A.bb,A.aq,A.aF,A.b_,A.aD])
s(A.c4,A.t)
s(A.c5,A.v)
s(A.c6,A.t)
s(A.c7,A.v)
s(A.bi,A.cg)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",k:"double",aU:"num",n:"String",l:"bool",bK:"Null",h:"List",m:"Object",D:"Map",C:"JSObject"},mangledNames:{},types:["l(a_)","l(a)","@(@)","~(m?,m?)","l(R)","l(W)","l(+(a,a))","x(+(a,a))","a()","l(m?)","@(@,n)","@(n)","~(@,@)","l(J)","a(a,W)","h<a>(a)","k(h<+(a,a)>,a,h<x?>)","l(Q)","l(X)","l(I)","~(x,n)","l(D<n,m?>)","~(a,h<aw>)","b8(W)","x(W)","n(n)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;winner":a=>b=>b instanceof A.ai&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.ad&&a.b(c.a)&&b.b(c.b),"2;points,winner":(a,b)=>c=>c instanceof A.c8&&a.b(c.a)&&b.b(c.b)}}
A.hD(v.typeUniverse,JSON.parse('{"ar":"as","cL":"as","bX":"as","iK":"b6","cx":{"l":[],"p":[]},"bu":{"p":[]},"bx":{"C":[]},"as":{"C":[]},"j":{"h":["1"],"f":["1"],"C":[],"c":["1"]},"cw":{"bR":[]},"dd":{"j":["1"],"h":["1"],"f":["1"],"C":[],"c":["1"]},"aA":{"A":["1"]},"bv":{"k":[],"aU":[]},"bt":{"k":[],"a":[],"aU":[],"p":[]},"cy":{"k":[],"aU":[],"p":[]},"b4":{"n":[],"p":[]},"be":{"c":["2"]},"bn":{"A":["2"]},"aB":{"be":["1","2"],"c":["2"],"c.E":"2"},"c1":{"aB":["1","2"],"be":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"aC":{"r":["3","4"],"D":["3","4"],"r.K":"3","r.V":"4"},"bB":{"w":[]},"f":{"c":["1"]},"F":{"f":["1"],"c":["1"]},"bT":{"F":["1"],"f":["1"],"c":["1"],"F.E":"1","c.E":"1"},"a4":{"A":["1"]},"aI":{"c":["2"],"c.E":"2"},"br":{"aI":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"bF":{"A":["2"]},"a5":{"F":["2"],"f":["2"],"c":["2"],"F.E":"2","c.E":"2"},"a7":{"c":["1"],"c.E":"1"},"c_":{"A":["1"]},"c0":{"c":["1"],"c.E":"1"},"aM":{"A":["1"]},"bP":{"F":["1"],"f":["1"],"c":["1"],"F.E":"1","c.E":"1"},"ai":{"bg":[],"a8":[]},"ad":{"aQ":[],"a8":[]},"c8":{"aQ":[],"a8":[]},"bp":{"aL":["1","2"],"bi":["1","2"],"b5":["1","2"],"cg":["1","2"],"D":["1","2"]},"bo":{"D":["1","2"]},"N":{"bo":["1","2"],"D":["1","2"]},"c2":{"c":["1"],"c.E":"1"},"aN":{"A":["1"]},"bq":{"au":["1"],"aK":["1"],"f":["1"],"c":["1"]},"ap":{"bq":["1"],"au":["1"],"aK":["1"],"f":["1"],"c":["1"]},"bL":{"w":[]},"cz":{"w":[]},"cT":{"w":[]},"an":{"aE":[]},"cl":{"aE":[]},"cm":{"aE":[]},"cQ":{"aE":[]},"cP":{"aE":[]},"aY":{"aE":[]},"cO":{"w":[]},"a0":{"r":["1","2"],"eg":["1","2"],"D":["1","2"],"r.K":"1","r.V":"2"},"V":{"f":["1"],"c":["1"],"c.E":"1"},"aG":{"A":["1"]},"bE":{"f":["1"],"c":["1"],"c.E":"1"},"bD":{"A":["1"]},"a3":{"f":["E<1,2>"],"c":["E<1,2>"],"c.E":"E<1,2>"},"bC":{"A":["E<1,2>"]},"bz":{"a0":["1","2"],"r":["1","2"],"eg":["1","2"],"D":["1","2"],"r.K":"1","r.V":"2"},"aQ":{"a8":[]},"bg":{"a8":[]},"b6":{"C":[],"p":[]},"bI":{"C":[]},"cC":{"C":[],"p":[]},"b7":{"U":["1"],"C":[]},"bG":{"t":["k"],"h":["k"],"U":["k"],"f":["k"],"C":[],"c":["k"],"v":["k"]},"bH":{"t":["a"],"h":["a"],"U":["a"],"f":["a"],"C":[],"c":["a"],"v":["a"]},"cD":{"t":["k"],"h":["k"],"U":["k"],"f":["k"],"C":[],"c":["k"],"v":["k"],"p":[],"t.E":"k","v.E":"k"},"cE":{"t":["k"],"h":["k"],"U":["k"],"f":["k"],"C":[],"c":["k"],"v":["k"],"p":[],"t.E":"k","v.E":"k"},"cF":{"t":["a"],"h":["a"],"U":["a"],"f":["a"],"C":[],"c":["a"],"v":["a"],"p":[],"t.E":"a","v.E":"a"},"cG":{"t":["a"],"h":["a"],"U":["a"],"f":["a"],"C":[],"c":["a"],"v":["a"],"p":[],"t.E":"a","v.E":"a"},"cH":{"t":["a"],"h":["a"],"U":["a"],"f":["a"],"C":[],"c":["a"],"v":["a"],"p":[],"t.E":"a","v.E":"a"},"cI":{"t":["a"],"h":["a"],"U":["a"],"f":["a"],"C":[],"c":["a"],"v":["a"],"p":[],"t.E":"a","v.E":"a"},"cJ":{"t":["a"],"h":["a"],"U":["a"],"f":["a"],"C":[],"c":["a"],"v":["a"],"p":[],"t.E":"a","v.E":"a"},"bJ":{"t":["a"],"h":["a"],"U":["a"],"f":["a"],"C":[],"c":["a"],"v":["a"],"p":[],"t.E":"a","v.E":"a"},"cK":{"t":["a"],"h":["a"],"U":["a"],"f":["a"],"C":[],"c":["a"],"v":["a"],"p":[],"t.E":"a","v.E":"a"},"cV":{"w":[]},"cb":{"w":[]},"ca":{"A":["1"]},"bh":{"c":["1"],"c.E":"1"},"aO":{"au":["1"],"aK":["1"],"f":["1"],"c":["1"]},"c3":{"A":["1"]},"r":{"D":["1","2"]},"b5":{"D":["1","2"]},"aL":{"bi":["1","2"],"b5":["1","2"],"cg":["1","2"],"D":["1","2"]},"au":{"aK":["1"],"f":["1"],"c":["1"]},"c9":{"au":["1"],"aK":["1"],"f":["1"],"c":["1"]},"cY":{"r":["n","@"],"D":["n","@"],"r.K":"n","r.V":"@"},"cZ":{"F":["n"],"f":["n"],"c":["n"],"F.E":"n","c.E":"n"},"bA":{"w":[]},"cA":{"w":[]},"k":{"aU":[]},"a":{"aU":[]},"h":{"f":["1"],"c":["1"]},"aK":{"f":["1"],"c":["1"]},"cU":{"b1":[]},"cj":{"w":[]},"bW":{"w":[]},"am":{"w":[]},"ba":{"w":[]},"cu":{"w":[]},"bY":{"w":[]},"cS":{"w":[]},"bc":{"w":[]},"co":{"w":[]},"bS":{"w":[]},"bd":{"hg":[]},"cX":{"ei":[]},"bf":{"ei":[]},"ab":{"b1":[]},"X":{"b1":[]},"Q":{"b1":[]},"aH":{"b1":[]},"J":{"a_":[]},"aq":{"I":[]},"ao":{"b1":[]},"P":{"a_":[]},"M":{"a_":[]},"S":{"a_":[]},"b3":{"I":[]},"b0":{"I":[]},"aZ":{"I":[]},"b9":{"I":[]},"bO":{"I":[]},"b2":{"I":[]},"bb":{"I":[]},"aF":{"I":[]},"b_":{"I":[]},"aD":{"I":[]},"x":{"b1":[]},"h6":{"h":["a"],"f":["a"],"c":["a"]},"hm":{"h":["a"],"f":["a"],"c":["a"]},"hl":{"h":["a"],"f":["a"],"c":["a"]},"h4":{"h":["a"],"f":["a"],"c":["a"]},"hj":{"h":["a"],"f":["a"],"c":["a"]},"h5":{"h":["a"],"f":["a"],"c":["a"]},"hk":{"h":["a"],"f":["a"],"c":["a"]},"h2":{"h":["k"],"f":["k"],"c":["k"]},"h3":{"h":["k"],"f":["k"],"c":["k"]}}'))
A.hC(v.typeUniverse,JSON.parse('{"b7":1,"c9":1,"cn":2,"cq":2}'))
var u={c:"max must be in range 0 < max \u2264 2^32, was "}
var t=(function rtii(){var s=A.ae
return{q:s("M"),r:s("ab"),L:s("R"),J:s("N<n,m?>"),V:s("f<@>"),C:s("w"),A:s("S"),Z:s("aE"),M:s("a_"),E:s("I"),I:s("ap<X>"),B:s("aq"),e6:s("c<I>"),hf:s("c<@>"),Y:s("j<R>"),u:s("j<a_>"),aL:s("j<I>"),aa:s("j<h<R>>"),ez:s("j<D<n,m>>"),d:s("j<D<n,m?>>"),cE:s("j<W>"),fG:s("j<b8>"),v:s("j<+(a,a)>"),eF:s("j<bQ>"),fd:s("j<cN>"),s:s("j<n>"),O:s("j<aw>"),c:s("j<x>"),b:s("j<@>"),t:s("j<a>"),bj:s("j<ab?>"),w:s("j<x?>"),e:s("j<a?>"),T:s("bu"),m:s("C"),h:s("ar"),aU:s("U<@>"),x:s("h<R>"),U:s("h<a_>"),gD:s("h<+(a,a)>"),a:s("h<n>"),Q:s("h<aw>"),j:s("h<@>"),bW:s("h<a>"),W:s("h<m?>"),gP:s("h<x?>"),d1:s("aH"),G:s("D<@,@>"),f:s("D<n,m?>"),p:s("D<a,h<aw>>"),P:s("bK"),K:s("m"),n:s("W"),D:s("J"),bA:s("P"),gs:s("Q"),gT:s("iL"),bQ:s("+()"),R:s("+(a,a)"),F:s("bQ"),cq:s("aK<n>"),N:s("n"),_:s("X"),H:s("x"),dm:s("p"),ak:s("bX"),hc:s("c0<J>"),ay:s("aM<aq>"),y:s("l"),i:s("k"),S:s("a"),gU:s("ab?"),eH:s("eK<bK>?"),z:s("C?"),k:s("h<@>?"),fF:s("D<@,@>?"),X:s("m?"),dk:s("n?"),l:s("x?"),g:s("d_?"),fQ:s("l?"),cD:s("k?"),h6:s("a?"),cg:s("aU?"),o:s("aU"),cA:s("~(n,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.X=J.cv.prototype
B.a=J.j.prototype
B.d=J.bt.prototype
B.p=J.bv.prototype
B.m=J.b4.prototype
B.Y=J.ar.prototype
B.Z=J.bx.prototype
B.J=J.cL.prototype
B.B=J.bX.prototype
B.o=new A.ab(0,"easy")
B.C=new A.ab(1,"medium")
B.j=new A.ab(2,"hard")
B.D=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.N=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.S=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.O=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.R=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.Q=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.P=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.E=function(hooks) { return hooks; }

B.F=new A.dg()
B.k=new A.dq()
B.T=new A.cX()
B.K=new A.Q("A",7,"ace")
B.v=new A.X(1,"espadas")
B.G=new A.R(B.K,B.v)
B.e=new A.ao(0,"decision")
B.l=new A.ao(1,"playing")
B.h=new A.ao(2,"raisePending")
B.f=new A.ao(3,"handOver")
B.i=new A.ao(4,"gameOver")
B.a_=new A.dh(null)
B.a0=new A.di(null)
B.u=new A.X(0,"ouros")
B.w=new A.X(2,"copas")
B.x=new A.X(3,"paus")
B.q=s([B.u,B.v,B.w,B.x],A.ae("j<X>"))
B.z=new A.aH(0,"vira")
B.a9=new A.aH(1,"fixed")
B.a1=s([B.z,B.a9],A.ae("j<aH>"))
B.a2=s([B.o,B.C,B.j],A.ae("j<ab>"))
B.b=new A.x(0,"a")
B.c=new A.x(1,"b")
B.a3=s([B.b,B.c],t.c)
B.a4=s(["Truco","Seis","Nove","Doze"],t.s)
B.r=s([],t.Y)
B.t=s([],t.u)
B.aG=s([],t.d)
B.a5=s([],t.b)
B.a6=s([],t.v)
B.a7=s([1,3,6,9,12],t.t)
B.M=new A.Q("4",0,"four")
B.al=new A.Q("5",1,"five")
B.L=new A.Q("6",2,"six")
B.A=new A.Q("7",3,"seven")
B.am=new A.Q("Q",4,"queen")
B.aj=new A.Q("J",5,"jack")
B.ak=new A.Q("K",6,"king")
B.an=new A.Q("2",8,"two")
B.ai=new A.Q("3",9,"three")
B.y=s([B.M,B.al,B.L,B.A,B.am,B.aj,B.ak,B.K,B.an,B.ai],A.ae("j<Q>"))
B.U=new A.R(B.A,B.u)
B.V=new A.R(B.A,B.w)
B.W=new A.R(B.M,B.x)
B.a8=s([B.U,B.G,B.V,B.W],t.Y)
B.ah={game_casal_maior:0,game_casal_menor:1,game_casal_preto:2,game_casal_vermelho:3}
B.ar=new A.ap([B.x,B.w],t.I)
B.aq=new A.ap([B.u,B.v],t.I)
B.as=new A.ap([B.v,B.x],t.I)
B.at=new A.ap([B.u,B.w],t.I)
B.aa=new A.N(B.ah,[B.ar,B.aq,B.as,B.at],A.ae("N<n,aK<X>>"))
B.I={}
B.ab=new A.N(B.I,[],A.ae("N<a,R>"))
B.H=new A.N(B.I,[],A.ae("N<a,h<m?>>"))
B.n={t:0}
B.ac=new A.N(B.n,["draw-end"],t.J)
B.ad=new A.N(B.n,["reveal-end"],t.J)
B.ae=new A.N(B.n,["bots-reveal"],t.J)
B.af=new A.N(B.n,["next"],t.J)
B.ag=new A.N(B.n,["draw"],t.J)
B.ao=new A.ai(B.b)
B.ap=new A.ai(B.c)
B.au=A.a9("iG")
B.av=A.a9("iH")
B.aw=A.a9("h2")
B.ax=A.a9("h3")
B.ay=A.a9("h4")
B.az=A.a9("h5")
B.aA=A.a9("h6")
B.aB=A.a9("m")
B.aC=A.a9("hj")
B.aD=A.a9("hk")
B.aE=A.a9("hl")
B.aF=A.a9("hm")})();(function staticFields(){$.dG=null
$.Z=A.e([],A.ae("j<m>"))
$.eU=null
$.eH=null
$.eG=null
$.ft=null
$.fq=null
$.fv=null
$.dS=null
$.e1=null
$.ez=null
$.dK=A.e([],A.ae("j<h<m>?>"))})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"iJ","fy",()=>A.dW("_$dart_dartClosure"))
s($,"iI","eE",()=>A.dW("_$dart_dartClosure_dartJSInterop"))
s($,"iX","fJ",()=>A.e([new J.cw()],A.ae("j<bR>")))
s($,"iM","fz",()=>A.ah(A.dF({
toString:function(){return"$receiver$"}})))
s($,"iN","fA",()=>A.ah(A.dF({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"iO","fB",()=>A.ah(A.dF(null)))
s($,"iP","fC",()=>A.ah(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"iS","fF",()=>A.ah(A.dF(void 0)))
s($,"iT","fG",()=>A.ah(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"iR","fE",()=>A.ah(A.f0(null)))
s($,"iQ","fD",()=>A.ah(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"iV","fI",()=>A.ah(A.f0(void 0)))
s($,"iU","fH",()=>A.ah(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"iW","e6",()=>A.eC(B.aB))
s($,"iY","e7",()=>{var r,q,p,o=[]
for(r=0;r<10;++r){q=B.y[r]
for(p=0;p<4;++p)o.push(A.fS(q,B.q[p]))}return A.q(o,t.L)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.b6,SharedArrayBuffer:A.b6,ArrayBufferView:A.bI,DataView:A.cC,Float32Array:A.cD,Float64Array:A.cE,Int16Array:A.cF,Int32Array:A.cG,Int8Array:A.cH,Uint16Array:A.cI,Uint32Array:A.cJ,Uint8ClampedArray:A.bJ,CanvasPixelArray:A.bJ,Uint8Array:A.cK})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.b7.$nativeSuperclassTag="ArrayBufferView"
A.c4.$nativeSuperclassTag="ArrayBufferView"
A.c5.$nativeSuperclassTag="ArrayBufferView"
A.bG.$nativeSuperclassTag="ArrayBufferView"
A.c6.$nativeSuperclassTag="ArrayBufferView"
A.c7.$nativeSuperclassTag="ArrayBufferView"
A.bH.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$2$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.iz
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()