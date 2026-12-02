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
if(a[b]!==s){A.iI(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.ez(b)
return new s(c,this)}:function(){if(s===null)s=A.ez(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.ez(a).prototype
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
eF(a,b,c,d){return{i:a,p:b,e:c,x:d}},
eA(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.eD==null){A.ix()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.d(A.f4("Return interceptor for "+A.u(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.dJ
if(o==null)o=$.dJ=A.dZ(n)
p=q[o]}if(p!=null)return p
p=A.iC(a)
if(p!=null)return p
if(typeof a=="function")return B.a1
s=Object.getPrototypeOf(a)
if(s==null)return B.N
if(s===Object.prototype)return B.N
if(typeof q=="function"){o=$.dJ
if(o==null)o=$.dJ=A.dZ(n)
Object.defineProperty(q,o,{value:B.F,enumerable:false,writable:true,configurable:true})
return B.F}return B.F},
eQ(a,b){if(a<0||a>4294967295)throw A.d(A.aJ(a,0,4294967295,"length",null))
return J.hb(new Array(a),b)},
eg(a,b){if(a<0)throw A.d(A.d3("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
ef(a,b){if(a<0)throw A.d(A.d3("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
hb(a,b){var s=A.e(a,b.h("j<0>"))
s.$flags=1
return s},
ay(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bu.prototype
return J.cA.prototype}if(typeof a=="string")return J.b5.prototype
if(a==null)return J.bv.prototype
if(typeof a=="boolean")return J.cz.prototype
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ar.prototype
if(typeof a=="symbol")return J.bz.prototype
if(typeof a=="bigint")return J.bx.prototype
return a}if(a instanceof A.n)return a
return J.eA(a)},
d2(a){if(typeof a=="string")return J.b5.prototype
if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ar.prototype
if(typeof a=="symbol")return J.bz.prototype
if(typeof a=="bigint")return J.bx.prototype
return a}if(a instanceof A.n)return a
return J.eA(a)},
ci(a){if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ar.prototype
if(typeof a=="symbol")return J.bz.prototype
if(typeof a=="bigint")return J.bx.prototype
return a}if(a instanceof A.n)return a
return J.eA(a)},
N(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ay(a).C(a,b)},
ae(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.iA(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.d2(a).j(a,b)},
fN(a,b,c){return J.ci(a).i(a,b,c)},
eb(a,b){return J.ci(a).k(a,b)},
fO(a,b){return J.ci(a).V(a,b)},
ec(a,b){return J.ci(a).I(a,b)},
ah(a){return J.ay(a).gv(a)},
fP(a){return J.d2(a).gt(a)},
fQ(a){return J.ci(a).gu(a)},
az(a){return J.ci(a).gq(a)},
aY(a){return J.d2(a).gm(a)},
fR(a){return J.ay(a).gD(a)},
cj(a){return J.ay(a).l(a)},
cx:function cx(){},
cz:function cz(){},
bv:function bv(){},
by:function by(){},
as:function as(){},
cN:function cN(){},
bY:function bY(){},
ar:function ar(){},
bx:function bx(){},
bz:function bz(){},
j:function j(a){this.$ti=a},
cy:function cy(){},
de:function de(a){this.$ti=a},
aA:function aA(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bw:function bw(){},
bu:function bu(){},
cA:function cA(){},
b5:function b5(){}},A={eh:function eh(){},
fX(a,b,c){if(t.V.b(a))return new A.c2(a,b.h("@<0>").A(c).h("c2<1,2>"))
return new A.aB(a,b.h("@<0>").A(c).h("aB<1,2>"))},
hc(a){return new A.bC("Field '"+a+"' has not been initialized.")},
av(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
er(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
il(a,b,c){return a},
eE(a){var s,r
for(s=$.a0.length,r=0;r<s;++r)if(a===$.a0[r])return!0
return!1},
eq(a,b,c,d){A.eo(b,"start")
if(c!=null){A.eo(c,"end")
if(b>c)A.a5(A.aJ(b,0,c,"start",null))}return new A.bT(a,b,c,d.h("bT<0>"))},
hg(a,b,c,d){if(t.V.b(a))return new A.bs(a,b,c.h("@<0>").A(d).h("bs<1,2>"))
return new A.aI(a,b,c.h("@<0>").A(d).h("aI<1,2>"))},
bt(){return new A.be("No element")},
eP(){return new A.be("Too many elements")},
bg:function bg(){},
bo:function bo(a,b){this.a=a
this.$ti=b},
aB:function aB(a,b){this.a=a
this.$ti=b},
c2:function c2(a,b){this.a=a
this.$ti=b},
aC:function aC(a,b){this.a=a
this.$ti=b},
d7:function d7(a,b){this.a=a
this.b=b},
d6:function d6(a){this.a=a},
bC:function bC(a){this.a=a},
dr:function dr(){},
f:function f(){},
G:function G(){},
bT:function bT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
a7:function a7(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aI:function aI(a,b,c){this.a=a
this.b=b
this.$ti=c},
bs:function bs(a,b,c){this.a=a
this.b=b
this.$ti=c},
bG:function bG(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a8:function a8(a,b,c){this.a=a
this.b=b
this.$ti=c},
aa:function aa(a,b,c){this.a=a
this.b=b
this.$ti=c},
c0:function c0(a,b,c){this.a=a
this.b=b
this.$ti=c},
c1:function c1(a,b){this.a=a
this.$ti=b},
aM:function aM(a,b){this.a=a
this.$ti=b},
w:function w(){},
bP:function bP(a,b){this.a=a
this.$ti=b},
cr(a,b,c){var s,r,q,p,o,n,m,l=A.i(a),k=A.at(new A.X(a,l.h("X<1>")),!0,b),j=k.length,i=0
for(;;){if(!(i<j)){s=!0
break}r=k[i]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++i}if(s){q={}
for(p=0,i=0;i<k.length;k.length===j||(0,A.A)(k),++i,p=o){r=k[i]
c.a(a.j(0,r))
o=p+1
q[r]=p}n=A.at(new A.bF(a,l.h("bF<2>")),!0,c)
m=new A.J(q,n,b.h("@<0>").A(c).h("J<1,2>"))
m.$keys=k
return m}return new A.bq(A.hd(a,b,c),b.h("@<0>").A(c).h("bq<1,2>"))},
h2(){throw A.d(A.c_("Cannot modify constant Set"))},
fA(a){var s=A.fz(a)
if(s!=null)return s
return"minified:"+a},
iA(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
u(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cj(a)
return s},
bN(a){var s,r=$.eX
if(r==null)r=$.eX=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
cO(a){var s,r,q,p
if(a instanceof A.n)return A.a_(A.am(a),null)
s=J.ay(a)
if(s===B.a0||s===B.a2||t.ak.b(a)){r=B.H(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.a_(A.am(a),null)},
eY(a){var s,r,q
if(a==null||typeof a=="number"||A.ew(a))return J.cj(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.an)return a.l(0)
if(a instanceof A.ab)return a.b5(!0)
s=$.fM()
for(r=0;r<1;++r){q=s[r].ca(a)
if(q!=null)return q}return"Instance of '"+A.cO(a)+"'"},
Q(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.d.b4(s,10)|55296)>>>0,s&1023|56320)}throw A.d(A.aJ(a,0,1114111,null,null))},
b(a,b){if(a==null)J.aY(a)
throw A.d(A.fv(a,b))},
fv(a,b){var s,r="index"
if(!A.ex(b))return new A.ai(!0,b,r,null)
s=J.aY(a)
if(b<0||b>=s)return A.ed(b,s,a,r)
return A.en(b,r)},
ij(a){return new A.ai(!0,a,null,null)},
d(a){return A.P(a,new Error())},
P(a,b){var s
if(a==null)a=new A.bX()
b.dartException=a
s=A.iJ
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
iJ(){return J.cj(this.dartException)},
a5(a,b){throw A.P(a,b==null?new Error():b)},
aX(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.a5(A.hS(a,b,c),s)},
hS(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.bZ("'"+s+"': Cannot "+o+" "+l+k+n)},
A(a){throw A.d(A.U(a))},
ak(a){var s,r,q,p,o,n
a=A.iF(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.e([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.dH(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
dI(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
f3(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
ei(a,b){var s=b==null,r=s?null:b.method
return new A.cB(a,r,s?null:b.receiver)},
eH(a){if(a==null)return new A.dp(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.aW(a,a.dartException)
return A.ii(a)},
aW(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
ii(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.d.b4(r,16)&8191)===10)switch(q){case 438:return A.aW(a,A.ei(A.u(s)+" (Error "+q+")",null))
case 445:case 5007:A.u(s)
return A.aW(a,new A.bM())}}if(a instanceof TypeError){p=$.fC()
o=$.fD()
n=$.fE()
m=$.fF()
l=$.fI()
k=$.fJ()
j=$.fH()
$.fG()
i=$.fL()
h=$.fK()
g=p.U(s)
if(g!=null)return A.aW(a,A.ei(A.ac(s),g))
else{g=o.U(s)
if(g!=null){g.method="call"
return A.aW(a,A.ei(A.ac(s),g))}else if(n.U(s)!=null||m.U(s)!=null||l.U(s)!=null||k.U(s)!=null||j.U(s)!=null||m.U(s)!=null||i.U(s)!=null||h.U(s)!=null){A.ac(s)
return A.aW(a,new A.bM())}}return A.aW(a,new A.cU(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bS()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aW(a,new A.ai(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bS()
return a},
eG(a){if(a==null)return J.ah(a)
if(typeof a=="object")return A.bN(a)
return J.ah(a)},
im(a){if(typeof a=="number")return B.j.gv(a)
if(a instanceof A.d1)return A.bN(a)
if(a instanceof A.ab)return a.gv(a)
return A.eG(a)},
ir(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
h1(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cR().constructor.prototype):Object.create(new A.aZ(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.eN(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.fY(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.eN(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
fY(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.fT)}throw A.d("Error in functionType of tearoff")},
fZ(a,b,c,d){var s=A.eM
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
eN(a,b,c,d){if(c)return A.h0(a,b,d)
return A.fZ(b.length,d,a,b)},
h_(a,b,c,d){var s=A.eM,r=A.fU
switch(b?-1:a){case 0:throw A.d(new A.cQ("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
h0(a,b,c){var s,r
if($.eK==null)$.eK=A.eJ("interceptor")
if($.eL==null)$.eL=A.eJ("receiver")
s=b.length
r=A.h_(s,c,a,b)
return r},
ez(a){return A.h1(a)},
fT(a,b){return A.cg(v.typeUniverse,A.am(a.a),b)},
eM(a){return a.a},
fU(a){return a.b},
eJ(a){var s,r,q,p=new A.aZ("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.d(A.d3("Field name "+a+" not found."))},
dZ(a){return v.getIsolateTag(a)},
iC(a){var s,r,q,p,o,n=A.ac($.fw.$1(a)),m=$.dV[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.e4[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fk($.ft.$2(a,n))
if(q!=null){m=$.dV[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.e4[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.e6(s)
$.dV[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.e4[n]=s
return s}if(p==="-"){o=A.e6(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.fx(a,s)
if(p==="*")throw A.d(A.f4(n))
if(v.leafTags[n]===true){o=A.e6(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.fx(a,s)},
fx(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.eF(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
e6(a){return J.eF(a,!1,null,!!a.$iW)},
iE(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.e6(s)
else return J.eF(s,c,null,null)},
ix(){if(!0===$.eD)return
$.eD=!0
A.iy()},
iy(){var s,r,q,p,o,n,m,l
$.dV=Object.create(null)
$.e4=Object.create(null)
A.iw()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.fy.$1(o)
if(n!=null){m=A.iE(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
iw(){var s,r,q,p,o,n,m=B.R()
m=A.bm(B.S,A.bm(B.T,A.bm(B.I,A.bm(B.I,A.bm(B.U,A.bm(B.V,A.bm(B.W(B.H),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.fw=new A.e1(p)
$.ft=new A.e2(o)
$.fy=new A.e3(n)},
bm(a,b){return a(b)||b},
ip(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iF(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
al:function al(a){this.a=a},
ag:function ag(a,b){this.a=a
this.b=b},
c9:function c9(a,b){this.a=a
this.b=b},
bq:function bq(a,b){this.a=a
this.$ti=b},
bp:function bp(){},
J:function J(a,b,c){this.a=a
this.b=b
this.$ti=c},
c3:function c3(a,b){this.a=a
this.$ti=b},
aN:function aN(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
br:function br(){},
ap:function ap(a,b){this.a=a
this.$ti=b},
bR:function bR(){},
dH:function dH(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bM:function bM(){},
cB:function cB(a,b,c){this.a=a
this.b=b
this.c=c},
cU:function cU(a){this.a=a},
dp:function dp(a){this.a=a},
an:function an(){},
cn:function cn(){},
co:function co(){},
cS:function cS(){},
cR:function cR(){},
aZ:function aZ(a,b){this.a=a
this.b=b},
cQ:function cQ(a){this.a=a},
a2:function a2(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dg:function dg(a,b){this.a=a
this.b=b},
df:function df(a){this.a=a},
dk:function dk(a,b){this.a=a
this.b=b
this.c=null},
X:function X(a,b){this.a=a
this.$ti=b},
aG:function aG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bF:function bF(a,b){this.a=a
this.$ti=b},
bE:function bE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a6:function a6(a,b){this.a=a
this.$ti=b},
bD:function bD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bA:function bA(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
e1:function e1(a){this.a=a},
e2:function e2(a){this.a=a},
e3:function e3(a){this.a=a},
ab:function ab(){},
aR:function aR(){},
bh:function bh(){},
b7:function b7(){},
bJ:function bJ(){},
cE:function cE(){},
b8:function b8(){},
bH:function bH(){},
bI:function bI(){},
cF:function cF(){},
cG:function cG(){},
cH:function cH(){},
cI:function cI(){},
cJ:function cJ(){},
cK:function cK(){},
cL:function cL(){},
bK:function bK(){},
cM:function cM(){},
c5:function c5(){},
c6:function c6(){},
c7:function c7(){},
c8:function c8(){},
ep(a,b){var s=b.c
return s==null?b.c=A.ce(a,"eO",[b.x]):s},
f_(a){var s=a.w
if(s===6||s===7)return A.f_(a.x)
return s===11||s===12},
hi(a){return a.as},
a4(a){return A.dO(v.typeUniverse,a,!1)},
aS(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.aS(a1,s,a3,a4)
if(r===s)return a2
return A.fc(a1,r,!0)
case 7:s=a2.x
r=A.aS(a1,s,a3,a4)
if(r===s)return a2
return A.fb(a1,r,!0)
case 8:q=a2.y
p=A.bl(a1,q,a3,a4)
if(p===q)return a2
return A.ce(a1,a2.x,p)
case 9:o=a2.x
n=A.aS(a1,o,a3,a4)
m=a2.y
l=A.bl(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.et(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bl(a1,j,a3,a4)
if(i===j)return a2
return A.fd(a1,k,i)
case 11:h=a2.x
g=A.aS(a1,h,a3,a4)
f=a2.y
e=A.ie(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.fa(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bl(a1,d,a3,a4)
o=a2.x
n=A.aS(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.eu(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.d(A.cl("Attempted to substitute unexpected RTI kind "+a0))}},
bl(a,b,c,d){var s,r,q,p,o=b.length,n=A.dP(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aS(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
ig(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.dP(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aS(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
ie(a,b,c,d){var s,r=b.a,q=A.bl(a,r,c,d),p=b.b,o=A.bl(a,p,c,d),n=b.c,m=A.ig(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.cX()
s.a=q
s.b=o
s.c=m
return s},
e(a,b){a[v.arrayRti]=b
return a},
fu(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.iu(s)
return a.$S()}return null},
iz(a,b){var s
if(A.f_(b))if(a instanceof A.an){s=A.fu(a)
if(s!=null)return s}return A.am(a)},
am(a){if(a instanceof A.n)return A.i(a)
if(Array.isArray(a))return A.z(a)
return A.ev(J.ay(a))},
z(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
i(a){var s=a.$ti
return s!=null?s:A.ev(a)},
ev(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.hZ(a,s)},
hZ(a,b){var s=a instanceof A.an?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.hH(v.typeUniverse,s.name)
b.$ccache=r
return r},
iu(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.dO(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
it(a){return A.aT(A.i(a))},
ey(a){var s
if(a instanceof A.ab)return A.iq(a.$r,a.ar())
s=a instanceof A.an?A.fu(a):null
if(s!=null)return s
if(t.dm.b(a))return J.fR(a).a
if(Array.isArray(a))return A.z(a)
return A.am(a)},
aT(a){var s=a.r
return s==null?a.r=new A.d1(a):s},
iq(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.b(q,0)
s=A.cg(v.typeUniverse,A.ey(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.b(q,r)
s=A.ff(v.typeUniverse,s,A.ey(q[r]))}return A.cg(v.typeUniverse,s,a)},
ad(a){return A.aT(A.dO(v.typeUniverse,a,!1))},
hY(a){var s=this
s.b=A.id(s)
return s.b(a)},
id(a){var s,r,q,p,o
if(a===t.K)return A.i4
if(A.aU(a))return A.i8
s=a.w
if(s===6)return A.hW
if(s===1)return A.fp
if(s===7)return A.i_
r=A.ic(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aU)){a.f="$i"+q
if(q==="h")return A.i2
if(a===t.m)return A.i1
return A.i7}}else if(s===10){p=A.ip(a.x,a.y)
o=p==null?A.fp:p
return o==null?A.fj(o):o}return A.hU},
ic(a){if(a.w===8){if(a===t.S)return A.ex
if(a===t.i||a===t.o)return A.i3
if(a===t.N)return A.i6
if(a===t.y)return A.ew}return null},
hX(a){var s=this,r=A.hT
if(A.aU(s))r=A.hP
else if(s===t.K)r=A.fj
else if(A.bn(s)){r=A.hV
if(s===t.h6)r=A.fi
else if(s===t.dk)r=A.fk
else if(s===t.fQ)r=A.bk
else if(s===t.cg)r=A.dQ
else if(s===t.cD)r=A.hL
else if(s===t.an)r=A.hN}else if(s===t.S)r=A.F
else if(s===t.N)r=A.ac
else if(s===t.y)r=A.hJ
else if(s===t.o)r=A.hO
else if(s===t.i)r=A.hK
else if(s===t.m)r=A.hM
s.a=r
return s.a(a)},
hU(a){var s=this
if(a==null)return A.bn(s)
return A.iB(v.typeUniverse,A.iz(a,s),s)},
hW(a){if(a==null)return!0
return this.x.b(a)},
i7(a){var s,r=this
if(a==null)return A.bn(r)
s=r.f
if(a instanceof A.n)return!!a[s]
return!!J.ay(a)[s]},
i2(a){var s,r=this
if(a==null)return A.bn(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.n)return!!a[s]
return!!J.ay(a)[s]},
i1(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
fo(a){if(typeof a=="object"){if(a instanceof A.n)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hT(a){var s=this
if(a==null){if(A.bn(s))return a}else if(s.b(a))return a
throw A.P(A.fl(a,s),new Error())},
hV(a){var s=this
if(a==null||s.b(a))return a
throw A.P(A.fl(a,s),new Error())},
fl(a,b){return new A.cc("TypeError: "+A.f5(a,A.a_(b,null)))},
f5(a,b){return A.ct(a)+": type '"+A.a_(A.ey(a),null)+"' is not a subtype of type '"+b+"'"},
a3(a,b){return new A.cc("TypeError: "+A.f5(a,b))},
i_(a){var s=this
return s.x.b(a)||A.ep(v.typeUniverse,s).b(a)},
i4(a){return a!=null},
fj(a){if(a!=null)return a
throw A.P(A.a3(a,"Object"),new Error())},
i8(a){return!0},
hP(a){return a},
fp(a){return!1},
ew(a){return!0===a||!1===a},
hJ(a){if(!0===a)return!0
if(!1===a)return!1
throw A.P(A.a3(a,"bool"),new Error())},
bk(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.P(A.a3(a,"bool?"),new Error())},
hK(a){if(typeof a=="number")return a
throw A.P(A.a3(a,"double"),new Error())},
hL(a){if(typeof a=="number")return a
if(a==null)return a
throw A.P(A.a3(a,"double?"),new Error())},
ex(a){return typeof a=="number"&&Math.floor(a)===a},
F(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.P(A.a3(a,"int"),new Error())},
fi(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.P(A.a3(a,"int?"),new Error())},
i3(a){return typeof a=="number"},
hO(a){if(typeof a=="number")return a
throw A.P(A.a3(a,"num"),new Error())},
dQ(a){if(typeof a=="number")return a
if(a==null)return a
throw A.P(A.a3(a,"num?"),new Error())},
i6(a){return typeof a=="string"},
ac(a){if(typeof a=="string")return a
throw A.P(A.a3(a,"String"),new Error())},
fk(a){if(typeof a=="string")return a
if(a==null)return a
throw A.P(A.a3(a,"String?"),new Error())},
hM(a){if(A.fo(a))return a
throw A.P(A.a3(a,"JSObject"),new Error())},
hN(a){if(a==null)return a
if(A.fo(a))return a
throw A.P(A.a3(a,"JSObject?"),new Error())},
fq(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.a_(a[q],b)
return s},
ib(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.fq(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.a_(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
fm(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.a_(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.a_(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.a_(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.a_(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.a_(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
a_(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.a_(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.a_(a.x,b)+">"
if(l===8){p=A.ih(a.x)
o=a.y
return o.length>0?p+("<"+A.fq(o,b)+">"):p}if(l===10)return A.ib(a,b)
if(l===11)return A.fm(a,b,null)
if(l===12)return A.fm(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.b(b,n)
return b[n]}return"?"},
ih(a){var s=A.fz(a)
if(s!=null)return s
return"minified:"+a},
hI(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
hH(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.dO(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cf(a,5,"#")
q=A.dP(s)
for(p=0;p<s;++p)q[p]=r
o=A.ce(a,b,q)
n[b]=o
return o}else return m},
hG(a,b){return A.fg(a.tR,b)},
hF(a,b){return A.fg(a.eT,b)},
dO(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.fe(a,null,b,!1)
r.set(b,s)
return s},
cg(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.fe(a,b,c,!0)
q.set(c,r)
return r},
ff(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.et(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
fe(a,b,c,d){return A.hy(A.hs(a,b,c,d))},
ax(a,b){b.a=A.hX
b.b=A.hY
return b},
cf(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.a9(null,null)
s.w=b
s.as=c
r=A.ax(a,s)
a.eC.set(c,r)
return r},
fc(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.hD(a,b,r,c)
a.eC.set(r,s)
return s},
hD(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aU(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.bn(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.a9(null,null)
q.w=6
q.x=b
q.as=c
return A.ax(a,q)},
fb(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.hB(a,b,r,c)
a.eC.set(r,s)
return s},
hB(a,b,c,d){var s,r
if(d){s=b.w
if(A.aU(b)||b===t.K)return b
else if(s===1)return A.ce(a,"eO",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.a9(null,null)
r.w=7
r.x=b
r.as=c
return A.ax(a,r)},
hE(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.a9(null,null)
s.w=13
s.x=b
s.as=q
r=A.ax(a,s)
a.eC.set(q,r)
return r},
cd(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
hA(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
ce(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cd(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.a9(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.ax(a,r)
a.eC.set(p,q)
return q},
et(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cd(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.a9(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.ax(a,o)
a.eC.set(q,n)
return n},
fd(a,b,c){var s,r,q="+"+(b+"("+A.cd(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.a9(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.ax(a,s)
a.eC.set(q,r)
return r},
fa(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cd(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cd(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.hA(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.a9(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.ax(a,p)
a.eC.set(r,o)
return o},
eu(a,b,c,d){var s,r=b.as+("<"+A.cd(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.hC(a,b,c,r,d)
a.eC.set(r,s)
return s},
hC(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.dP(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aS(a,b,r,0)
m=A.bl(a,c,r,0)
return A.eu(a,n,m,c!==m)}}l=new A.a9(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.ax(a,l)},
hs(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
hy(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.hu(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.f7(a,r,l,k,!1)
else if(q===46)r=A.f7(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.aP(a.u,a.e,k.pop()))
break
case 94:k.push(A.hE(a.u,k.pop()))
break
case 35:k.push(A.cf(a.u,5,"#"))
break
case 64:k.push(A.cf(a.u,2,"@"))
break
case 126:k.push(A.cf(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.hw(a,k)
break
case 38:A.hv(a,k)
break
case 63:p=a.u
k.push(A.fc(p,A.aP(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.fb(p,A.aP(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.ht(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.f8(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.hz(a.u,a.e,o)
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
hu(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
f7(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.hI(s,o.x)[p]
if(n==null)A.a5('No "'+p+'" in "'+A.hi(o)+'"')
d.push(A.cg(s,o,n))}else d.push(p)
return m},
hw(a,b){var s,r=a.u,q=A.f6(a,b),p=b.pop()
if(typeof p=="string")b.push(A.ce(r,p,q))
else{s=A.aP(r,a.e,p)
switch(s.w){case 11:b.push(A.eu(r,s,q,a.n))
break
default:b.push(A.et(r,s,q))
break}}},
ht(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.f6(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.aP(p,a.e,o)
q=new A.cX()
q.a=s
q.b=n
q.c=m
b.push(A.fa(p,r,q))
return
case-4:b.push(A.fd(p,b.pop(),s))
return
default:throw A.d(A.cl("Unexpected state under `()`: "+A.u(o)))}},
hv(a,b){var s=b.pop()
if(0===s){b.push(A.cf(a.u,1,"0&"))
return}if(1===s){b.push(A.cf(a.u,4,"1&"))
return}throw A.d(A.cl("Unexpected extended operation "+A.u(s)))},
f6(a,b){var s=b.splice(a.p)
A.f8(a.u,a.e,s)
a.p=b.pop()
return s},
aP(a,b,c){if(typeof c=="string")return A.ce(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.hx(a,b,c)}else return c},
f8(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.aP(a,b,c[s])},
hz(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.aP(a,b,c[s])},
hx(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.d(A.cl("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.d(A.cl("Bad index "+c+" for "+b.l(0)))},
iB(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.H(a,b,null,c,null)
r.set(c,s)}return s},
H(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aU(d))return!0
s=b.w
if(s===4)return!0
if(A.aU(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.H(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.H(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.H(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.H(a,b.x,c,d,e))return!1
return A.H(a,A.ep(a,b),c,d,e)}if(s===6)return A.H(a,p,c,d,e)&&A.H(a,b.x,c,d,e)
if(q===7){if(A.H(a,b,c,d.x,e))return!0
return A.H(a,b,c,A.ep(a,d),e)}if(q===6)return A.H(a,b,c,p,e)||A.H(a,b,c,d.x,e)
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
if(!A.H(a,j,c,i,e)||!A.H(a,i,e,j,c))return!1}return A.fn(a,b.x,c,d.x,e)}if(q===11){if(b===t.h)return!0
if(p)return!1
return A.fn(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.i0(a,b,c,d,e)}if(o&&q===10)return A.i5(a,b,c,d,e)
return!1},
fn(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
i0(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cg(a,b,r[o])
return A.fh(a,p,null,c,d.y,e)}return A.fh(a,b.y,null,c,d.y,e)},
fh(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.H(a,b[s],d,e[s],f))return!1
return!0},
i5(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.H(a,r[s],c,q[s],e))return!1
return!0},
bn(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aU(a))if(s!==6)r=s===7&&A.bn(a.x)
return r},
aU(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
fg(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
dP(a){return a>0?new Array(a):v.typeUniverse.sEA},
a9:function a9(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cX:function cX(){this.c=this.b=this.a=null},
d1:function d1(a){this.a=a},
cW:function cW(){},
cc:function cc(a){this.a=a},
f9(a,b,c){return 0},
cb:function cb(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bi:function bi(a,b){this.a=a
this.$ti=b},
eS(a,b){return new A.a2(a.h("@<0>").A(b).h("a2<1,2>"))},
T(a,b,c){return b.h("@<0>").A(c).h("ej<1,2>").a(A.ir(a,new A.a2(b.h("@<0>").A(c).h("a2<1,2>"))))},
m(a,b){return new A.a2(a.h("@<0>").A(b).h("a2<1,2>"))},
eT(a){return new A.aO(a.h("aO<0>"))},
cD(a){return new A.aO(a.h("aO<0>"))},
es(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
hd(a,b,c){var s=A.eS(b,c)
a.L(0,new A.dl(s,b,c))
return s},
ek(a,b,c){var s=A.eS(b,c)
s.V(0,a)
return s},
he(a,b){var s=A.eT(b)
s.V(0,a)
return s},
el(a){var s,r
if(A.eE(a))return"{...}"
s=new A.bf("")
try{r={}
B.a.k($.a0,a)
s.a+="{"
r.a=!0
a.L(0,new A.dn(r,s))
s.a+="}"}finally{if(0>=$.a0.length)return A.b($.a0,-1)
$.a0.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
aO:function aO(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
d0:function d0(a){this.a=a
this.c=this.b=null},
c4:function c4(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
dl:function dl(a,b,c){this.a=a
this.b=b
this.c=c},
t:function t(){},
r:function r(){},
dm:function dm(a){this.a=a},
dn:function dn(a,b){this.a=a
this.b=b},
ch:function ch(){},
b6:function b6(){},
aL:function aL(a,b){this.a=a
this.$ti=b},
au:function au(){},
ca:function ca(){},
bj:function bj(){},
ia(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.eH(r)
q=String(s)
throw A.d(new A.d9(q))}q=A.dR(p)
return q},
dR(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.cZ(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.dR(a[s])
return a},
eR(a,b,c){return new A.bB(a,b)},
hR(a){return a.P()},
hq(a,b){return new A.dK(a,[],A.io())},
hr(a,b,c){var s,r=new A.bf(""),q=A.hq(r,b)
q.ah(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
cZ:function cZ(a,b){this.a=a
this.b=b
this.c=null},
d_:function d_(a){this.a=a},
cp:function cp(){},
cs:function cs(){},
bB:function bB(a,b){this.a=a
this.b=b},
cC:function cC(a,b){this.a=a
this.b=b},
dh:function dh(){},
dj:function dj(a){this.b=a},
di:function di(a){this.a=a},
dL:function dL(){},
dM:function dM(a,b){this.a=a
this.b=b},
dK:function dK(a,b,c){this.c=a
this.a=b
this.b=c},
eU(a,b,c,d){var s,r=c?J.eg(a,d):J.eQ(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
at(a,b,c){var s,r=A.e([],c.h("j<0>"))
for(s=J.az(a);s.n();)B.a.k(r,c.a(s.gp()))
if(b)return r
r.$flags=1
return r},
aj(a,b){var s,r
if(Array.isArray(a))return A.e(a.slice(0),b.h("j<0>"))
s=A.e([],b.h("j<0>"))
for(r=J.az(a);r.n();)B.a.k(s,r.gp())
return s},
hf(a,b,c){var s,r=J.eg(a,c)
for(s=0;s<a;++s)B.a.i(r,s,b.$1(s))
return r},
p(a,b){var s=A.at(a,!1,b)
s.$flags=3
return s},
f1(a,b,c){var s=J.az(b)
if(!s.n())return a
if(c.length===0){do a+=A.u(s.gp())
while(s.n())}else{a+=A.u(s.gp())
while(s.n())a=a+c+A.u(s.gp())}return a},
h4(a,b,c){var s,r
for(s=0;s<3;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.fS(b,"name","No enum value with that name"))},
h3(a,b){var s,r,q=A.m(t.N,b)
for(s=0;s<2;++s){r=a[s]
q.i(0,r.b,r)}return q},
ct(a){if(typeof a=="number"||A.ew(a)||a==null)return J.cj(a)
if(typeof a=="string")return JSON.stringify(a)
return A.eY(a)},
cl(a){return new A.ck(a)},
d3(a){return new A.ai(!1,null,null,a)},
fS(a,b,c){return new A.ai(!0,a,b,c)},
eZ(a){var s=null
return new A.bc(s,s,!1,s,s,a)},
en(a,b){return new A.bc(null,null,!0,a,b,"Value not in range")},
aJ(a,b,c,d,e){return new A.bc(b,c,!0,a,d,"Invalid value")},
hh(a,b,c){if(0>a||a>c)throw A.d(A.aJ(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.aJ(b,a,c,"end",null))
return b}return c},
eo(a,b){if(a<0)throw A.d(A.aJ(a,0,null,b,null))
return a},
ed(a,b,c,d){return new A.cw(b,!0,a,d,"Index out of range")},
c_(a){return new A.bZ(a)},
f4(a){return new A.cT(a)},
f0(a){return new A.be(a)},
U(a){return new A.cq(a)},
ha(a,b,c){var s,r
if(A.eE(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.e([],t.s)
B.a.k($.a0,a)
try{A.i9(a,s)}finally{if(0>=$.a0.length)return A.b($.a0,-1)
$.a0.pop()}r=A.f1(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ee(a,b,c){var s,r
if(A.eE(a))return b+"..."+c
s=new A.bf(b)
B.a.k($.a0,a)
try{r=s
r.a=A.f1(r.a,a,", ")}finally{if(0>=$.a0.length)return A.b($.a0,-1)
$.a0.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
i9(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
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
eV(a,b,c,d,e){return new A.aC(a,b.h("@<0>").A(c).A(d).A(e).h("aC<1,2,3,4>"))},
eW(a,b,c,d){var s
if(B.l===c){s=B.d.gv(a)
b=J.ah(b)
return A.er(A.av(A.av($.e9(),s),b))}if(B.l===d){s=B.d.gv(a)
b=J.ah(b)
c=J.ah(c)
return A.er(A.av(A.av(A.av($.e9(),s),b),c))}s=B.d.gv(a)
b=J.ah(b)
c=J.ah(c)
d=J.ah(d)
d=A.er(A.av(A.av(A.av(A.av($.e9(),s),b),c),d))
return d},
cV:function cV(){},
x:function x(){},
ck:function ck(a){this.a=a},
bX:function bX(){},
ai:function ai(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bc:function bc(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cw:function cw(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bZ:function bZ(a){this.a=a},
cT:function cT(a){this.a=a},
be:function be(a){this.a=a},
cq:function cq(a){this.a=a},
bS:function bS(){},
d9:function d9(a){this.a=a},
c:function c(){},
E:function E(a,b,c){this.a=a
this.b=b
this.$ti=c},
bL:function bL(){},
n:function n(){},
bf:function bf(a){this.a=a},
cY:function cY(){},
aQ:function aQ(){this.b=this.a=0},
ik(a,b,c,d,e,f){return new A.dS(e,c,b,a,d).$3(a,f,d)},
iH(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.aj(a1,t.l),c=A.aj(a,t.R)
for(s=A.z(c),r=s.h("l(1)"),s=s.h("aa<1>"),q=s.h("c.E"),p=b,o=a2;;){n={}
m=A.eB(d)
if(m!=null)return m.a
while(l=c.length,l<4){if(!(o>=0&&o<4))return A.b(a0,o)
k=a0[o]
if(p!=null&&p.a===o){j=B.a.aF(k,p.b)
p=null}else j=A.eC(k,c,d,o)
B.a.k(c,new A.ag(o,B.a.bf(k,j)))
o=B.d.E(o+1,4)}i=n.a=-2
for(h=0;h<l;++h,i=g){g=Math.max(i,c[h].b)
n.a=g}f=A.aj(new A.aa(c,r.a(new A.e7(n)),s),q)
l=A.z(f)
e=new A.a8(f,l.h("y(1)").a(new A.e8()),l.h("a8<1,y>")).aM(0)
B.a.k(d,e.a===1?e.ga4(0):null)
o=B.a.gK(f).a
B.a.G(c)}},
eC(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=new A.e0(a)
if(a.length===1)return 0
s=(d&1)===0?B.b:B.c
if(c.length!==0)r=B.a.gK(c)!==s||c.length>1
else r=!1
q=b.length
if(q===0){if(c.length!==0)return r?new A.e_(a).$0():f.$0()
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
if(c.length!==0&&B.a.gK(c)===s){g=B.a.aF(a,p)
if(g>=0)return g}return f.$0()},
af:function af(a,b){this.a=a
this.b=b},
cm:function cm(){},
bV:function bV(a,b,c){this.a=a
this.b=b
this.c=c},
dz:function dz(){},
dt:function dt(){},
dv:function dv(){},
dw:function dw(a){this.a=a},
dx:function dx(a){this.a=a},
dy:function dy(a,b){this.a=a
this.b=b},
du:function du(a,b,c){this.a=a
this.b=b
this.c=c},
dA:function dA(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dS:function dS(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dT:function dT(a){this.a=a},
dU:function dU(){},
e7:function e7(a){this.a=a},
e8:function e8(){},
e0:function e0(a){this.a=a},
e_:function e_(a){this.a=a},
fV(a,b){return new A.O(a,b)},
fW(a){return new A.O(B.a.bb(B.B,new A.d4(a)),B.a.bb(B.q,new A.d5(a)))},
Z:function Z(a,b){this.a=a
this.b=b},
R:function R(a,b,c){this.c=a
this.a=b
this.b=c},
O:function O(a,b){this.a=a
this.b=b},
d4:function d4(a){this.a=a},
d5:function d5(a){this.a=a},
is(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=t.S,a6=A.m(a5,t.cq)
for(s=t.N,r=0;r<4;++r)a6.i(0,r,A.cD(s))
if(B.a.R(a7,new A.dW()))return a6
q=new A.dY(a6)
p=A.cD(t.H)
o=A.m(a5,t.L)
for(a5=a7.length,s=t._,n=!1,m=null,l=1,k=0,j=!1,i=!1,h=0;h<a7.length;a7.length===a5||(0,A.A)(a7),++h){g=a7[h]
A:{if(g instanceof A.b4){o.G(0)
m=g
l=1
k=0
j=!1
i=!1
break A}if(g instanceof A.bb){k=g.b
break A}if(g instanceof A.b3){p.k(0,(g.a&1)===0?B.b:B.c)
i=k===6
j=!0
break A}if(g instanceof A.b_){if(l===3&&!g.c)o.i(0,g.a,g.b)
break A}if(g instanceof A.bd){l=g.a+1
break A}if(g instanceof A.aq){f=g.a
e=m!=null
if(e&&m.e==null&&g.b>1)n=!0
if(!e||f==null)continue
if(i)q.$2(f,"game_seis_burro")
e=!j
if(e&&g.b===12)q.$2(f,"game_truco_12")
if(m.f)q.$2(f,"game_iron_hand")
for(d=m.d,c=m.b,r=0;r<4;++r){if(((r&1)===0?B.b:B.c)!==f)continue
if(e&&J.N(o.j(0,r),B.K))a6.j(0,r).k(0,"game_ace_river")
b=c.length
if(b!==4)continue
if(!(r<b))return A.b(c,r)
a=c[r]
if(a.length===3&&B.a.aE(a,new A.dX()))a6.j(0,r).k(0,"game_666")
b=A.cD(s)
for(a0=a.length,a1=0;a1<a.length;a.length===a0||(0,A.A)(a),++a1){a2=a[a1]
if(a8.B(a2,d)>=10){a3=a8.B(a2,d)-10
if(!(a3>=0&&a3<4))return A.b(B.q,a3)
b.k(0,B.q[a3])}}for(a0=B.ae.gJ(),a0=a0.gq(a0);a0.n();){a3=a0.gp()
a4=a3.a
if(b.bQ(a3.b))a6.j(0,r).k(0,a4)}}break A}if(g instanceof A.aD||g instanceof A.b0)break A
if(g instanceof A.aF){if(!n)q.$2(g.a,"game_comadre")
e=g.a
if(p.S(0,e))q.$2(e,"game_ran_won")
break A}}}return a6},
dW:function dW(){},
dY:function dY(a){this.a=a},
dX:function dX(){},
fs(a){var s
A:{if(a instanceof A.L){s=A.m(t.N,t.X)
s.i(0,"t","play")
s.i(0,"s",a.a)
s.i(0,"c",a.b.gaf())
if(a.c)s.i(0,"x",!0)
break A}if(a instanceof A.M){s=A.T(["t","raise","s",a.a],t.N,t.X)
break A}if(a instanceof A.I){s=A.T(["t","accept","s",a.a],t.N,t.X)
break A}if(a instanceof A.S){s=A.T(["t","fold","s",a.a],t.N,t.X)
break A}s=null}return s},
fr(a){var s,r,q=a.j(0,"s")
q.toString
A.F(q)
s=a.j(0,"t")
A:{if("play"===s){r=a.j(0,"c")
r.toString
q=new A.L(A.fW(A.ac(r)),J.N(a.j(0,"x"),!0),q)
break A}if("raise"===s){q=new A.M(q)
break A}if("accept"===s){q=new A.I(q)
break A}if("fold"===s){q=new A.S(q)
break A}q=A.a5(A.V("unknown action "+A.u(a.j(0,"t"))))}return q},
cv:function cv(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.a=a
_.b=!1
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h
_.z=i
_.Q=$
_.as=j
_.at=0
_.ax=k
_.ay=!1
_.ch=l
_.CW=!1},
da:function da(){},
db:function db(a){this.a=a},
dc:function dc(a){this.a=a},
dd:function dd(a){this.a=a},
aH:function aH(a,b){this.a=a
this.b=b},
dG:function dG(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
f2(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=new A.ba(b7,b8),b4=new A.ds(b8,b7),b5=(b8&1)===0?B.b:B.c,b6=b7.w
A:{if(B.f===b6){s=b7.ga_()===b8&&c3.$1(b8)
break A}if(B.e===b6){s=b7.db===b5&&c3.$1(b8)
break A}s=!1
break A}r=b7.w
q=b7.at
p=b7.f
o=B.d.E(b7.ax+3,4)
n=b7.r
m=b7.z
l=b7.gad()
k=b7.ay
j=b7.cy
i=b7.db
h=b7.dx
g=t.S
f=A.cr(b7.d,t.H,g)
e=A.e([],t.fd)
for(d=A.p(b7.Q,t.F),c=d.length,b=t.fG,a=0;a<c;++a){a0=d[a]
a1=A.e([],b)
for(a2=a0.a,a3=a2.length,a4=0;a4<a3;++a4)a1.push(b4.$1(a2[a4]))
e.push(new A.cP(a1,a0.b,a0.c))}d=A.e([],b)
for(c=A.p(b7.as,t.n),b=c.length,a=0;a<b;++a)d.push(b4.$1(c[a]))
c=b3.gT()
b=A.e([],t.t)
for(a1=t.L,a5=0;a5<4;++a5){a2=b7.x
if(!(a5<a2.length))return A.b(a2,a5)
a6=A.at(a2[a5],!1,a1)
a6.$flags=3
b.push(a6.length)}a1=b3.gaK()
a2=b3.gbe()
a3=b7.gac()
a7=b7.b6(b8)
a8=b7.w===B.m&&b7.at===b8
a9=b7.fr
b0=b7.go
b1=A.cr(b7.fy,g,t.x)
b2=t.z
b2=A.ek(c6.a,b2,b2)
b2.V(0,c5)
return new A.aw(b8,b7.b,r,q,p,o,n,m,l,k,j,i,h,f,e,d,c,b,a1,a2,a3,a7,s,a8,a9,b0,b1,c4,b9,c0,A.cr(b2,g,t.N),c6.c9(b5),c6.d,c1,c2)},
hk(){var s=t.S
return new A.bU(A.m(s,t.N),A.T([B.b,0,B.c,0],t.H,s))},
b9:function b9(a,b,c){this.a=a
this.b=b
this.c=c},
cP:function cP(a,b,c){this.a=a
this.b=b
this.c=c},
aw:function aw(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var _=this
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
_.p1=b4
_.p2=b5},
ds:function ds(a,b){this.a=a
this.b=b},
d8:function d8(a,b,c,d,e,f){var _=this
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
V(a){return new A.cu(a)},
bW(a,b,c){var s,r,q,p,o,n=t.S,m=A.T([B.b,0,B.c,0],t.H,n),l=A.e([],t.aL),k=t.x,j=J.ef(4,k)
for(s=t.Y,r=0;r<4;++r)j[r]=A.e([],s)
q=J.ef(4,k)
for(r=0;r<4;++r)q[r]=A.e([],s)
s=A.e([],t.eF)
p=A.e([],t.cE)
o=new A.aQ()
o.a9(c)
n=new A.dB(b,o,m,l,B.d.E(a+3,4),B.h,j,q,s,p,A.m(n,k))
n.ak()
return n},
hl(a,b){var s,r,q,p,o=null
A:{s=a instanceof A.L
r=!1
if(s){r=b instanceof A.L
q=a
p=b}else{q=o
p=q}if(r){r=s?p:b
t.D.a(r)
r=q.b.C(0,r.b)&&q.c===r.c&&q.a===r.a
break A}r=!1
if(a instanceof A.M){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.M
q=a}else q=o
if(r){r=s?p:b
t.bA.a(r)
r=q.a===r.a
break A}r=!1
if(a instanceof A.I){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.I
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
iv(a){var s,r,q=A.e([],t.w)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.A)(a),++r)q.push(a[r].b)
return A.eB(q)},
eB(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=0,q=0,p=0;p<s;++p){o=a[p]
if(o===B.b)++r
if(o===B.c)++q}if(r>=2)return B.as
if(q>=2)return B.at
if(s>=2){n=a[0]
m=a[1]
l=n==null
if(!l&&m==null)return new A.al(n)
if(l&&m!=null)return new A.al(m)}if(s===3){if(2>=s)return A.b(a,2)
s=a[2]
return new A.al(s==null?a[0]:s)}return null},
ao:function ao(a,b){this.a=a
this.b=b},
a1:function a1(){},
L:function L(a,b,c){this.b=a
this.c=b
this.a=c},
M:function M(a){this.a=a},
I:function I(a){this.a=a},
S:function S(a){this.a=a},
K:function K(){},
b4:function b4(a,b,c,d){var _=this
_.b=a
_.d=b
_.e=c
_.f=d},
b1:function b1(a,b){this.a=a
this.b=b},
b_:function b_(a,b,c){this.a=a
this.b=b
this.c=c},
bb:function bb(a,b,c){this.a=a
this.b=b
this.c=c},
bO:function bO(a){this.a=a},
b3:function b3(a){this.a=a},
bd:function bd(a){this.a=a},
aq:function aq(a,b){this.a=a
this.b=b},
aF:function aF(a){this.a=a},
b0:function b0(){},
aD:function aD(){},
Y:function Y(a,b,c){this.a=a
this.b=b
this.c=c},
bQ:function bQ(a,b,c){this.a=a
this.b=b
this.c=c},
dq:function dq(a,b){this.a=a
this.b=b},
cu:function cu(a){this.a=a},
dB:function dB(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=0
_.w=f
_.x=g
_.y=h
_.z=null
_.Q=i
_.as=j
_.ay=_.ax=_.at=0
_.ch=null
_.cx=_.CW=!1
_.db=_.cy=null
_.dy=_.dx=!1
_.fr=null
_.fx=!1
_.fy=k
_.go=null},
dF:function dF(a){this.a=a},
dE:function dE(){},
dC:function dC(a,b){this.a=a
this.b=b},
dD:function dD(){},
ba:function ba(a,b){this.a=a
this.b=b},
y:function y(a,b){this.a=a
this.b=b},
iG(b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="forfeit",b0=t.G,b1=t.N,b2=t.X,b3=b0.a(B.J.bS(b5,a8)).O(0,b1,b2),b4=J.ae(b3,"rules")
b4.toString
b4=b0.a(b4).O(0,b1,b2)
h=A.h3(B.a5,t.d1).j(0,b4.j(0,"manilhas"))
g=A.bk(b4.j(0,"coberta"))
f=A.bk(b4.j(0,"cobertaParceiro"))
e=A.bk(b4.j(0,"ferro"))
d=A.bk(b4.j(0,"verNoTruco"))
c=A.bk(b4.j(0,"verNaMaoDeOnze"))
b=A.bk(b4.j(0,"terceiraCarta"))
a=A.dQ(b4.j(0,"tempo"))
a=a==null?a8:B.j.bg(a)
b4=A.dQ(b4.j(0,"lento"))
b4=b4==null?a8:B.j.bg(b4)
if(h==null)h=B.C
if(a==null)a=20
if(b4==null)b4=0
b4=new A.dG("paulista","Truco",h,B.ab,11,3,12,g!==!1,f!==!1,e!==!1,d!==!1,c!==!1,b!==!1,a,b4)
a=J.ae(b3,"seed")
a.toString
A.F(a)
b=J.ae(b3,"firstDealer")
b.toString
A.F(b)
c=J.N(J.ae(b3,"drawDealer"),!0)
d=A.e([],t.bj)
h=J.ae(b3,"bots")
h.toString
t.j.a(h)
g=h.length
f=t.r
a0=0
for(;a0<h.length;h.length===g||(0,A.A)(h),++a0){a1=h[a0]
d.push(a1==null?a8:A.h4(B.a6,A.ac(a1),f))}h=t.d
g=A.e([],h)
f=t.k.a(J.ae(b3,"log"))
if(f==null)f=B.a9
e=f.length
a0=0
for(;a0<f.length;f.length===e||(0,A.A)(f),++a0)g.push(b0.a(f[a0]).O(0,b1,b2))
f=t.S
e=A.hk()
a2=A.p(d,t.gU)
if(!c)a3=g.length!==0&&J.N(B.a.gK(g).j(0,"t"),"draw")
else a3=!0
a4=new A.cv(a3,B.r,A.m(f,f),b4,a,b,a2,A.e([],h),B.X,e,A.cD(f),A.m(b1,t.a2))
a4.bl(d,c,b,g,a8,b4,a,B.A)
s=a4
r=null
q=null
a=t.fF.a(J.ae(b3,"act"))
p=a==null?a8:a.O(0,b1,b2)
try{if(A.ex(J.ae(b3,a9))){b0=J.ae(b3,a9)
b0.toString
a5=s.a7(A.F(b0))}else if(J.N(J.ae(b3,"timeout"),!0)){b0=s.c6(A.fi(J.ae(b3,"missLimit")))
a5=b0}else{if(p==null){b0=s
a6=A.m(f,t.Q)
b0.Y(a6)
if(a6.a===0)b0.M(a6,0)
b0=a6}else{b4=p.j(0,"seat")
b4.toString
A.F(b4)
h=p.j(0,"action")
h.toString
b2=s.bP(b4,b0.a(h).O(0,b1,b2))
b0=b2}a5=b0}o=a5
n=A.m(f,t.W)
for(b0=o,b0=new A.a6(b0,A.i(b0).h("a6<1,2>")).gq(0);b0.n();){b2=b0.d
b2.toString
m=b2
b2=m.a
l=[]
for(b4=m.b,h=b4.length,a0=0;a0<b4.length;b4.length===h||(0,A.A)(b4),++a0){k=b4[a0]
J.eb(l,k.P())}J.fN(n,b2,l)}r=n}catch(a7){n=A.eH(a7)
if(n instanceof A.cu){j=n
q=j.a
r=B.L}else{i=n
q=A.u(i)
r=B.L}}n=s.Q
n===$&&A.v()
l=t.K
b0=A.m(b1,l)
b0.i(0,"log",s.y)
b2=A.m(b1,t.W)
for(b4=r.gJ(),b4=b4.gq(b4);b4.n();){h=b4.gp()
b2.i(0,""+h.a,h.b)}b0.i(0,"frames",b2)
b0.i(0,"phase",n.w.b)
b2=n.fr
if(b2!=null)b0.i(0,"winner",b2.b)
b2=n.d
b0.i(0,"scores",A.e([b2.j(0,B.b),b2.j(0,B.c)],t.e))
b0.i(0,"dealer",n.f)
b2=s.gaN()
if(b2!=null)b0.i(0,"waitingFor",b2)
if(s.ga3())b0.i(0,"reveal",!0)
if(s.b)b0.i(0,"draw",!0)
b2=A.e([],t.ez)
for(b4=n.e,h=B.a.gq(b4),g=new A.aM(h,t.ay),f=t.B;g.n();){e=f.a(h.gp())
d=A.m(b1,l)
c=e.a
if(c!=null)d.i(0,"w",c.b)
d.i(0,"p",e.b)
b2.push(d)}b0.i(0,"hands",b2)
if(n.w===B.i){l=A.m(b1,t.a)
for(b1=A.is(b4,n.b),b1=new A.a6(b1,A.i(b1).h("a6<1,2>")).gq(0);b1.n();){m=b1.d
b2=m.b
if(b2.gu(b2)){b4=m.a
b2=A.aj(b2,A.i(b2).c)
l.i(0,""+b4,b2)}}b0.i(0,"feats",l)}n=n.go
if(n!=null)b0.i(0,a9,n.b)
n=q
if(n!=null)b0.i(0,"error",n)
return B.J.bU(b0,a8)},
iD(){var s,r=v.G.globalThis,q=new A.e5()
if(typeof q=="function")A.a5(A.d3("Attempting to rewrap a JS function."))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.hQ,q)
s[$.eI()]=q
r.trucoEngine=s},
e5:function e5(){},
fz(a){return v.mangledGlobalNames[a]},
iI(a){throw A.P(new A.bC("Field '"+a+"' has been assigned during initialization."),new Error())},
v(){throw A.P(A.hc(""),new Error())},
hQ(a,b,c){t.Z.a(a)
if(A.F(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.eh.prototype={}
J.cx.prototype={
C(a,b){return a===b},
gv(a){return A.bN(a)},
l(a){return"Instance of '"+A.cO(a)+"'"},
gD(a){return A.aT(A.ev(this))}}
J.cz.prototype={
l(a){return String(a)},
gv(a){return a?519018:218159},
gD(a){return A.aT(t.y)},
$iq:1,
$il:1}
J.bv.prototype={
C(a,b){return null==b},
l(a){return"null"},
gv(a){return 0},
$iq:1}
J.by.prototype={$iD:1}
J.as.prototype={
gv(a){return 0},
l(a){return String(a)}}
J.cN.prototype={}
J.bY.prototype={}
J.ar.prototype={
l(a){var s=a[$.fB()]
if(s==null)s=a[$.eI()]
if(s==null)return this.bk(a)
return"JavaScript function for "+J.cj(s)},
$iaE:1}
J.bx.prototype={
gv(a){return 0},
l(a){return String(a)}}
J.bz.prototype={
gv(a){return 0},
l(a){return String(a)}}
J.j.prototype={
k(a,b){A.z(a).c.a(b)
a.$flags&1&&A.aX(a,29)
a.push(b)},
bf(a,b){a.$flags&1&&A.aX(a,"removeAt",1)
if(b<0||b>=a.length)throw A.d(A.en(b,null))
return a.splice(b,1)[0]},
c5(a,b){var s
a.$flags&1&&A.aX(a,"remove",1)
for(s=0;s<a.length;++s)if(J.N(a[s],b)){a.splice(s,1)
return!0}return!1},
V(a,b){var s,r
A.z(a).h("c<1>").a(b)
a.$flags&1&&A.aX(a,"addAll",2)
if(Array.isArray(b)){this.bo(a,b)
return}for(s=b.length,r=0;r<b.length;b.length===s||(0,A.A)(b),++r)a.push(b[r])},
bo(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.d(A.U(a))
for(r=0;r<s;++r)a.push(b[r])},
G(a){a.$flags&1&&A.aX(a,"clear","clear")
a.length=0},
bX(a,b,c,d){var s,r,q
d.a(b)
A.z(a).A(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.d(A.U(a))}return r},
bb(a,b){var s,r,q
A.z(a).h("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.d(A.U(a))}throw A.d(A.bt())},
I(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
bj(a,b,c){var s=a.length
if(b>s)throw A.d(A.aJ(b,0,s,"start",null))
if(c<b||c>s)throw A.d(A.aJ(c,b,s,"end",null))
if(b===c)return A.e([],A.z(a))
return A.e(a.slice(b,c),A.z(a))},
gK(a){if(a.length>0)return a[0]
throw A.d(A.bt())},
gc2(a){var s=a.length
if(s>0)return a[s-1]
throw A.d(A.bt())},
ga4(a){var s=a.length
if(s===1){if(0>=s)return A.b(a,0)
return a[0]}if(s===0)throw A.d(A.bt())
throw A.d(A.eP())},
R(a,b){var s,r
A.z(a).h("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.d(A.U(a))}return!1},
aE(a,b){var s,r
A.z(a).h("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.d(A.U(a))}return!0},
aj(a,b){var s,r,q,p
a.$flags&2&&A.aX(a,"shuffle")
s=a.length
while(s>1){r=b.Z(s);--s
q=a.length
if(!(s<q))return A.b(a,s)
p=a[s]
if(!(r>=0&&r<q))return A.b(a,r)
a[s]=a[r]
a[r]=p}},
aF(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.b(a,s)
if(J.N(a[s],b))return s}return-1},
S(a,b){var s
for(s=0;s<a.length;++s)if(J.N(a[s],b))return!0
return!1},
gt(a){return a.length===0},
gu(a){return a.length!==0},
l(a){return A.ee(a,"[","]")},
gq(a){return new J.aA(a,a.length,A.z(a).h("aA<1>"))},
gv(a){return A.bN(a)},
gm(a){return a.length},
i(a,b,c){A.z(a).c.a(c)
a.$flags&2&&A.aX(a)
if(!(b>=0&&b<a.length))throw A.d(A.fv(a,b))
a[b]=c},
c3(a,b){var s,r
A.z(a).h("l(1)").a(b)
s=a.length-1
if(s<0)return-1
for(r=s;r>=0;--r){if(!(r<a.length))return A.b(a,r)
if(b.$1(a[r]))return r}return-1},
$if:1,
$ic:1,
$ih:1}
J.cy.prototype={
ca(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cO(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.de.prototype={}
J.aA.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.A(q)
throw A.d(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iB:1}
J.bw.prototype={
aC(a,b){var s
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaI(b)
if(this.gaI(a)===s)return 0
if(this.gaI(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaI(a){return a===0?1/a<0:a<0},
bg(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.d(A.c_(""+a+".toInt()"))},
b9(a,b,c){if(this.aC(b,c)>0)throw A.d(A.ij(b))
if(this.aC(a,b)<0)return b
if(this.aC(a,c)>0)return c
return a},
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
X(a,b){return(a|0)===a?a/b|0:this.bM(a,b)},
bM(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.d(A.c_("Result of truncating division is "+A.u(s)+": "+A.u(a)+" ~/ "+b))},
b4(a,b){var s
if(a>0)s=this.bI(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bI(a,b){return b>31?0:a>>>b},
gD(a){return A.aT(t.o)},
$ik:1,
$iaV:1}
J.bu.prototype={
gD(a){return A.aT(t.S)},
$iq:1,
$ia:1}
J.cA.prototype={
gD(a){return A.aT(t.i)},
$iq:1}
J.b5.prototype={
a5(a,b,c){return a.substring(b,A.hh(b,c,a.length))},
l(a){return a},
gv(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gD(a){return A.aT(t.N)},
gm(a){return a.length},
$iq:1,
$io:1}
A.bg.prototype={
gq(a){var s=this.a
return new A.bo(s.gq(s),A.i(this).h("bo<1,2>"))},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
l(a){return this.a.l(0)}}
A.bo.prototype={
n(){return this.a.n()},
gp(){return this.$ti.y[1].a(this.a.gp())},
$iB:1}
A.aB.prototype={}
A.c2.prototype={$if:1}
A.aC.prototype={
O(a,b,c){return new A.aC(this.a,this.$ti.h("@<1,2>").A(b).A(c).h("aC<1,2,3,4>"))},
j(a,b){return this.$ti.h("4?").a(this.a.j(0,b))},
L(a,b){this.a.L(0,new A.d7(this,this.$ti.h("~(3,4)").a(b)))},
gN(){var s=this.$ti
return A.fX(this.a.gN(),s.c,s.y[2])},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
gJ(){return this.a.gJ().aJ(0,new A.d6(this),this.$ti.h("E<3,4>"))}}
A.d7.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.d6.prototype={
$1(a){var s=this.a.$ti
s.h("E<1,2>").a(a)
return new A.E(s.y[2].a(a.a),s.y[3].a(a.b),s.h("E<3,4>"))},
$S(){return this.a.$ti.h("E<3,4>(E<1,2>)")}}
A.bC.prototype={
l(a){return"LateInitializationError: "+this.a}}
A.dr.prototype={}
A.f.prototype={}
A.G.prototype={
gq(a){var s=this
return new A.a7(s,s.gm(s),A.i(s).h("a7<G.E>"))},
gt(a){return this.gm(this)===0},
aJ(a,b,c){var s=A.i(this)
return new A.a8(this,s.A(c).h("1(G.E)").a(b),s.h("@<G.E>").A(c).h("a8<1,2>"))},
aM(a){var s,r=this,q=A.eT(A.i(r).h("G.E"))
for(s=0;s<r.gm(r);++s)q.k(0,r.I(0,s))
return q}}
A.bT.prototype={
gbz(){var s=J.aY(this.a),r=this.c
if(r==null||r>s)return s
return r},
gbJ(){var s=J.aY(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.aY(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
I(a,b){var s=this,r=s.gbJ()+b
if(b<0||r>=s.gbz())throw A.d(A.ed(b,s.gm(0),s,"index"))
return J.ec(s.a,r)},
c8(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.d2(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.eg(0,n):J.eQ(0,n)}r=A.eU(s,m.I(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.i(r,q,m.I(n,o+q))
if(m.gm(n)<l)throw A.d(A.U(p))}return r},
c7(a){return this.c8(0,!0)}}
A.a7.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=J.d2(q),o=p.gm(q)
if(r.b!==o)throw A.d(A.U(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.I(q,s);++r.c
return!0},
$iB:1}
A.aI.prototype={
gq(a){return new A.bG(J.az(this.a),this.b,A.i(this).h("bG<1,2>"))},
gm(a){return J.aY(this.a)},
gt(a){return J.fP(this.a)}}
A.bs.prototype={$if:1}
A.bG.prototype={
n(){var s=this,r=s.b
if(r.n()){s.a=s.c.$1(r.gp())
return!0}s.a=null
return!1},
gp(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iB:1}
A.a8.prototype={
gm(a){return J.aY(this.a)},
I(a,b){return this.b.$1(J.ec(this.a,b))}}
A.aa.prototype={
gq(a){return new A.c0(J.az(this.a),this.b,this.$ti.h("c0<1>"))}}
A.c0.prototype={
n(){var s,r
for(s=this.a,r=this.b;s.n();)if(r.$1(s.gp()))return!0
return!1},
gp(){return this.a.gp()},
$iB:1}
A.c1.prototype={
gq(a){return new A.aM(J.az(this.a),this.$ti.h("aM<1>"))}}
A.aM.prototype={
n(){var s,r
for(s=this.a,r=this.$ti.c;s.n();)if(r.b(s.gp()))return!0
return!1},
gp(){return this.$ti.c.a(this.a.gp())},
$iB:1}
A.w.prototype={
sm(a,b){throw A.d(A.c_("Cannot change the length of a fixed-length list"))},
k(a,b){A.am(a).h("w.E").a(b)
throw A.d(A.c_("Cannot add to a fixed-length list"))},
V(a,b){A.am(a).h("c<w.E>").a(b)
throw A.d(A.c_("Cannot add to a fixed-length list"))}}
A.bP.prototype={
gm(a){return this.a.length},
I(a,b){var s=this.a
return J.ec(s,s.length-1-b)}}
A.al.prototype={$r:"+winner(1)",$s:1}
A.ag.prototype={$r:"+(1,2)",$s:2}
A.c9.prototype={$r:"+points,winner(1,2)",$s:3}
A.bq.prototype={}
A.bp.prototype={
O(a,b,c){var s=A.i(this)
return A.eV(this,s.c,s.y[1],b,c)},
gt(a){return this.gm(this)===0},
gu(a){return this.gm(this)!==0},
l(a){return A.el(this)},
gJ(){return new A.bi(this.bW(),A.i(this).h("bi<E<1,2>>"))},
bW(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gN(),o=o.gq(o),n=A.i(s),m=n.y[1],n=n.h("E<1,2>")
case 2:if(!o.n()){r=3
break}l=o.gp()
k=s.j(0,l)
r=4
return a.b=new A.E(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iC:1}
A.J.prototype={
gm(a){return this.b.length},
gb1(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
H(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.H(b))return null
return this.b[this.a[b]]},
L(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gb1()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gN(){return new A.c3(this.gb1(),this.$ti.h("c3<1>"))}}
A.c3.prototype={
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
$iB:1}
A.br.prototype={
k(a,b){A.i(this).c.a(b)
A.h2()}}
A.ap.prototype={
gm(a){return this.a.length},
gt(a){return this.a.length===0},
gu(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.aN(s,s.length,this.$ti.h("aN<1>"))},
bC(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.bA(o.$ti.h("bA<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.A)(s),++q){p=s[q]
n.i(0,p,p)}o.$map=n}return n},
S(a,b){return this.bC().H(b)}}
A.bR.prototype={}
A.dH.prototype={
U(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.bM.prototype={
l(a){return"Null check operator used on a null value"}}
A.cB.prototype={
l(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cU.prototype={
l(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.dp.prototype={
l(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.an.prototype={
l(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.fA(r==null?"unknown":r)+"'"},
$iaE:1,
gcf(){return this},
$C:"$1",
$R:1,
$D:null}
A.cn.prototype={$C:"$0",$R:0}
A.co.prototype={$C:"$2",$R:2}
A.cS.prototype={}
A.cR.prototype={
l(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.fA(s)+"'"}}
A.aZ.prototype={
C(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aZ))return!1
return this.$_target===b.$_target&&this.a===b.a},
gv(a){return(A.eG(this.a)^A.bN(this.$_target))>>>0},
l(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cO(this.a)+"'")}}
A.cQ.prototype={
l(a){return"RuntimeError: "+this.a}}
A.a2.prototype={
gm(a){return this.a},
gt(a){return this.a===0},
gu(a){return this.a!==0},
gN(){return new A.X(this,A.i(this).h("X<1>"))},
gJ(){return new A.a6(this,A.i(this).h("a6<1,2>"))},
H(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.bY(a)},
bY(a){var s=this.d
if(s==null)return!1
return this.ag(this.b0(s,a),a)>=0},
aD(a){return new A.X(this,A.i(this).h("X<1>")).R(0,new A.dg(this,a))},
V(a,b){A.i(this).h("C<1,2>").a(b).L(0,new A.df(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.bZ(b)},
bZ(a){var s,r,q=this.d
if(q==null)return null
s=this.b0(q,a)
r=this.ag(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.i(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.aP(s==null?q.b=q.av():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.aP(r==null?q.c=q.av():r,b,c)}else q.c_(b,c)},
c_(a,b){var s,r,q,p,o=this,n=A.i(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.av()
r=o.aG(a)
q=s[r]
if(q==null)s[r]=[o.am(a,b)]
else{p=o.ag(q,a)
if(p>=0)q[p].b=b
else q.push(o.am(a,b))}},
G(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.b2()}},
L(a,b){var s,r,q=this
A.i(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.d(A.U(q))
s=s.c}},
aP(a,b,c){var s,r=A.i(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.am(b,c)
else s.b=c},
b2(){this.r=this.r+1&1073741823},
am(a,b){var s=this,r=A.i(s),q=new A.dk(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.b2()
return q},
aG(a){return J.ah(a)&1073741823},
b0(a,b){return a[this.aG(b)]},
ag(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.N(a[r].a,b))return r
return-1},
l(a){return A.el(this)},
av(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iej:1}
A.dg.prototype={
$1(a){var s=this.a
return J.N(s.j(0,A.i(s).c.a(a)),this.b)},
$S(){return A.i(this.a).h("l(1)")}}
A.df.prototype={
$2(a,b){var s=this.a,r=A.i(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.i(this.a).h("~(1,2)")}}
A.dk.prototype={}
A.X.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aG(s,s.r,s.e,this.$ti.h("aG<1>"))}}
A.aG.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.U(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iB:1}
A.bF.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bE(s,s.r,s.e,this.$ti.h("bE<1>"))}}
A.bE.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.U(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iB:1}
A.a6.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bD(s,s.r,s.e,this.$ti.h("bD<1,2>"))}}
A.bD.prototype={
gp(){var s=this.d
s.toString
return s},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.U(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.E(s.a,s.b,r.$ti.h("E<1,2>"))
r.c=s.c
return!0}},
$iB:1}
A.bA.prototype={
aG(a){return A.im(a)&1073741823},
ag(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.N(a[r].a,b))return r
return-1}}
A.e1.prototype={
$1(a){return this.a(a)},
$S:3}
A.e2.prototype={
$2(a,b){return this.a(a,b)},
$S:10}
A.e3.prototype={
$1(a){return this.a(A.ac(a))},
$S:11}
A.ab.prototype={
l(a){return this.b5(!1)},
b5(a){var s,r,q,p,o,n=this.bA(),m=this.ar(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.b(m,q)
o=m[q]
l=a?l+A.eY(o):l+A.u(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
bA(){var s,r=this.$s
while($.dN.length<=r)B.a.k($.dN,null)
s=$.dN[r]
if(s==null){s=this.bv()
B.a.i($.dN,r,s)}return s},
bv(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.ef(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.i(j,q,r[s])}}return A.p(j,k)}}
A.aR.prototype={
ar(){return[this.a,this.b]},
C(a,b){if(b==null)return!1
return b instanceof A.aR&&this.$s===b.$s&&J.N(this.a,b.a)&&J.N(this.b,b.b)},
gv(a){return A.eW(this.$s,this.a,this.b,B.l)}}
A.bh.prototype={
ar(){return[this.a]},
C(a,b){if(b==null)return!1
return b instanceof A.bh&&this.$s===b.$s&&J.N(this.a,b.a)},
gv(a){return A.eW(this.$s,this.a,B.l,B.l)}}
A.b7.prototype={
gD(a){return B.ay},
$iq:1}
A.bJ.prototype={}
A.cE.prototype={
gD(a){return B.az},
$iq:1}
A.b8.prototype={
gm(a){return a.length},
$iW:1}
A.bH.prototype={$if:1,$ic:1,$ih:1}
A.bI.prototype={$if:1,$ic:1,$ih:1}
A.cF.prototype={
gD(a){return B.aA},
$iq:1}
A.cG.prototype={
gD(a){return B.aB},
$iq:1}
A.cH.prototype={
gD(a){return B.aC},
$iq:1}
A.cI.prototype={
gD(a){return B.aD},
$iq:1}
A.cJ.prototype={
gD(a){return B.aE},
$iq:1}
A.cK.prototype={
gD(a){return B.aG},
$iq:1}
A.cL.prototype={
gD(a){return B.aH},
$iq:1}
A.bK.prototype={
gD(a){return B.aI},
gm(a){return a.length},
$iq:1}
A.cM.prototype={
gD(a){return B.aJ},
gm(a){return a.length},
$iq:1}
A.c5.prototype={}
A.c6.prototype={}
A.c7.prototype={}
A.c8.prototype={}
A.a9.prototype={
h(a){return A.cg(v.typeUniverse,this,a)},
A(a){return A.ff(v.typeUniverse,this,a)}}
A.cX.prototype={}
A.d1.prototype={
l(a){return A.a_(this.a,null)}}
A.cW.prototype={
l(a){return this.a}}
A.cc.prototype={}
A.cb.prototype={
gp(){var s=this.b
return s==null?this.$ti.c.a(s):s},
bH(a,b){var s,r,q
a=A.F(a)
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
o.d=null}q=o.bH(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.f9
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
o.a=A.f9
throw n
return!1}if(0>=p.length)return A.b(p,-1)
o.a=p.pop()
m=1
continue}throw A.d(A.f0("sync*"))}return!1},
cg(a){var s,r,q=this
if(a instanceof A.bi){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.k(r,q.a)
q.a=s
return 2}else{q.d=J.az(a)
return 2}},
$iB:1}
A.bi.prototype={
gq(a){return new A.cb(this.a(),this.$ti.h("cb<1>"))}}
A.aO.prototype={
gq(a){var s=this,r=new A.c4(s,s.r,A.i(s).h("c4<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gt(a){return this.a===0},
gu(a){return this.a!==0},
S(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.bw(b)},
bw(a){var s=this.d
if(s==null)return!1
return this.aZ(s[this.aV(a)],a)>=0},
k(a,b){var s,r,q=this
A.i(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.aQ(s==null?q.b=A.es():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.aQ(r==null?q.c=A.es():r,b)}else return q.bn(b)},
bn(a){var s,r,q,p=this
A.i(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.es()
r=p.aV(a)
q=s[r]
if(q==null)s[r]=[p.aw(a)]
else{if(p.aZ(q,a)>=0)return!1
q.push(p.aw(a))}return!0},
G(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.aU()}},
aQ(a,b){A.i(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.aw(b)
return!0},
aU(){this.r=this.r+1&1073741823},
aw(a){var s,r=this,q=new A.d0(A.i(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.aU()
return q},
aV(a){return J.ah(a)&1073741823},
aZ(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.N(a[r].a,b))return r
return-1}}
A.d0.prototype={}
A.c4.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.d(A.U(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iB:1}
A.dl.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:12}
A.t.prototype={
gq(a){return new A.a7(a,a.length,A.am(a).h("a7<t.E>"))},
I(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gt(a){return a.length===0},
gu(a){return a.length!==0},
k(a,b){var s
A.am(a).h("t.E").a(b)
s=a.length
this.sm(a,s+1)
if(!(s<a.length))return A.b(a,s)
a[s]=b},
V(a,b){var s,r,q
A.am(a).h("c<t.E>").a(b)
s=a.length
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.A)(b),++q){this.k(a,b[q]);++s}},
l(a){return A.ee(a,"[","]")}}
A.r.prototype={
O(a,b,c){var s=A.i(this)
return A.eV(this,s.h("r.K"),s.h("r.V"),b,c)},
L(a,b){var s,r,q,p=A.i(this)
p.h("~(r.K,r.V)").a(b)
for(s=this.gN(),s=s.gq(s),p=p.h("r.V");s.n();){r=s.gp()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
gJ(){return this.gN().aJ(0,new A.dm(this),A.i(this).h("E<r.K,r.V>"))},
gm(a){var s=this.gN()
return s.gm(s)},
gt(a){var s=this.gN()
return s.gt(s)},
gu(a){var s=this.gN()
return s.gu(s)},
l(a){return A.el(this)},
$iC:1}
A.dm.prototype={
$1(a){var s=this.a,r=A.i(s)
r.h("r.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("r.V").a(s)
return new A.E(a,s,r.h("E<r.K,r.V>"))},
$S(){return A.i(this.a).h("E<r.K,r.V>(r.K)")}}
A.dn.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.u(a)
r.a=(r.a+=s)+": "
s=A.u(b)
r.a+=s},
$S:4}
A.ch.prototype={}
A.b6.prototype={
O(a,b,c){return this.a.O(0,b,c)},
j(a,b){return this.a.j(0,b)},
L(a,b){this.a.L(0,A.i(this).h("~(1,2)").a(b))},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
gm(a){var s=this.a
return s.gm(s)},
l(a){return this.a.l(0)},
gJ(){return this.a.gJ()},
$iC:1}
A.aL.prototype={
O(a,b,c){return new A.aL(this.a.O(0,b,c),b.h("@<0>").A(c).h("aL<1,2>"))}}
A.au.prototype={
gt(a){return this.gm(this)===0},
gu(a){return this.gm(this)!==0},
V(a,b){var s
for(s=J.az(A.i(this).h("c<1>").a(b));s.n();)this.k(0,s.gp())},
bQ(a){var s
for(s=a.gq(a);s.n();)if(!this.S(0,s.gp()))return!1
return!0},
ga4(a){var s,r=this
if(r.gm(r)>1)throw A.d(A.eP())
s=r.gq(r)
if(!s.n())throw A.d(A.bt())
return s.gp()},
l(a){return A.ee(this,"{","}")},
$if:1,
$ic:1,
$iaK:1}
A.ca.prototype={}
A.bj.prototype={}
A.cZ.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.bF(b):s}},
gm(a){return this.b==null?this.c.a:this.aa().length},
gt(a){return this.gm(0)===0},
gu(a){return this.gm(0)>0},
gN(){if(this.b==null){var s=this.c
return new A.X(s,A.i(s).h("X<1>"))}return new A.d_(this)},
L(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.L(0,b)
s=o.aa()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.dR(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.d(A.U(o))}},
aa(){var s=t.k.a(this.c)
if(s==null)s=this.c=A.e(Object.keys(this.a),t.s)
return s},
bF(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.dR(this.a[a])
return this.b[a]=s}}
A.d_.prototype={
gm(a){return this.a.gm(0)},
I(a,b){var s=this.a
if(s.b==null)s=s.gN().I(0,b)
else{s=s.aa()
if(!(b>=0&&b<s.length))return A.b(s,b)
s=s[b]}return s},
gq(a){var s=this.a
if(s.b==null){s=s.gN()
s=s.gq(s)}else{s=s.aa()
s=new J.aA(s,s.length,A.z(s).h("aA<1>"))}return s}}
A.cp.prototype={}
A.cs.prototype={}
A.bB.prototype={
l(a){var s=A.ct(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.cC.prototype={
l(a){return"Cyclic error in JSON stringify"}}
A.dh.prototype={
bS(a,b){var s=A.ia(a,this.gbT().a)
return s},
bU(a,b){var s=A.hr(a,this.gbV().b,null)
return s},
gbV(){return B.a4},
gbT(){return B.a3}}
A.dj.prototype={}
A.di.prototype={}
A.dL.prototype={
bi(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.n.a5(a,r,q)
r=q+1
o=A.Q(92)
s.a+=o
o=A.Q(117)
s.a+=o
o=A.Q(100)
s.a+=o
o=p>>>8&15
o=A.Q(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.Q(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.Q(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.n.a5(a,r,q)
r=q+1
o=A.Q(92)
s.a+=o
switch(p){case 8:o=A.Q(98)
s.a+=o
break
case 9:o=A.Q(116)
s.a+=o
break
case 10:o=A.Q(110)
s.a+=o
break
case 12:o=A.Q(102)
s.a+=o
break
case 13:o=A.Q(114)
s.a+=o
break
default:o=A.Q(117)
s.a+=o
o=A.Q(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.Q(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.Q(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.n.a5(a,r,q)
r=q+1
o=A.Q(92)
s.a+=o
o=A.Q(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.n.a5(a,r,m)},
an(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.d(new A.cC(a,null))}B.a.k(s,a)},
ah(a){var s,r,q,p,o=this
if(o.bh(a))return
o.an(a)
try{s=o.b.$1(a)
if(!o.bh(s)){q=A.eR(a,null,o.gb3())
throw A.d(q)}q=o.a
if(0>=q.length)return A.b(q,-1)
q.pop()}catch(p){r=A.eH(p)
q=A.eR(a,r,o.gb3())
throw A.d(q)}},
bh(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.j.l(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bi(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.an(a)
q.cc(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return!0}else if(t.G.b(a)){q.an(a)
r=q.cd(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return r}else return!1},
cc(a){var s,r=this.c
r.a+="["
if(J.fQ(a)){if(0>=a.length)return A.b(a,0)
this.ah(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.ah(a[s])}}r.a+="]"},
cd(a){var s,r,q,p,o,n,m=this,l={}
if(a.gt(a)){m.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.eU(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.L(0,new A.dM(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bi(A.ac(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.b(r,n)
m.ah(r[n])}p.a+="}"
return!0}}
A.dM.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.i(s,r.a++,a)
B.a.i(s,r.a++,b)},
$S:4}
A.dK.prototype={
gb3(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.cV.prototype={
l(a){return this.a0()},
$ib2:1}
A.x.prototype={}
A.ck.prototype={
l(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.ct(s)
return"Assertion failed"}}
A.bX.prototype={}
A.ai.prototype={
gaq(){return"Invalid argument"+(!this.a?"(s)":"")},
gap(){return""},
l(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.u(p),n=s.gaq()+q+o
if(!s.a)return n
return n+s.gap()+": "+A.ct(s.gaH())},
gaH(){return this.b}}
A.bc.prototype={
gaH(){return A.dQ(this.b)},
gaq(){return"RangeError"},
gap(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.u(q):""
else if(q==null)s=": Not greater than or equal to "+A.u(r)
else if(q>r)s=": Not in inclusive range "+A.u(r)+".."+A.u(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.u(r)
return s}}
A.cw.prototype={
gaH(){return A.F(this.b)},
gaq(){return"RangeError"},
gap(){if(A.F(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.bZ.prototype={
l(a){return"Unsupported operation: "+this.a}}
A.cT.prototype={
l(a){return"UnimplementedError: "+this.a}}
A.be.prototype={
l(a){return"Bad state: "+this.a}}
A.cq.prototype={
l(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.ct(s)+"."}}
A.bS.prototype={
l(a){return"Stack Overflow"},
$ix:1}
A.d9.prototype={
l(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException"
return r}}
A.c.prototype={
aJ(a,b,c){var s=A.i(this)
return A.hg(this,s.A(c).h("1(c.E)").a(b),s.h("c.E"),c)},
R(a,b){var s
A.i(this).h("l(c.E)").a(b)
for(s=this.gq(this);s.n();)if(b.$1(s.gp()))return!0
return!1},
gm(a){var s,r=this.gq(this)
for(s=0;r.n();)++s
return s},
gt(a){return!this.gq(this).n()},
gu(a){return!this.gt(this)},
gK(a){var s=this.gq(this)
if(!s.n())throw A.d(A.bt())
return s.gp()},
I(a,b){var s,r
A.eo(b,"index")
s=this.gq(this)
for(r=b;s.n();){if(r===0)return s.gp();--r}throw A.d(A.ed(b,b-r,this,"index"))},
l(a){return A.ha(this,"(",")")}}
A.E.prototype={
l(a){return"MapEntry("+A.u(this.a)+": "+A.u(this.b)+")"}}
A.bL.prototype={
gv(a){return A.n.prototype.gv.call(this,0)},
l(a){return"null"}}
A.n.prototype={$in:1,
C(a,b){return this===b},
gv(a){return A.bN(this)},
l(a){return"Instance of '"+A.cO(this)+"'"},
gD(a){return A.it(this)},
toString(){return this.l(this)}}
A.bf.prototype={
gm(a){return this.a.length},
l(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ihj:1}
A.cY.prototype={
Z(a){if(a<=0||a>4294967296)throw A.d(A.eZ(u.c+a))
return Math.random()*a>>>0},
F(){return Math.random()},
$iem:1}
A.aQ.prototype={
a9(a){var s,r,q,p,o,n,m,l=this,k=4294967296,j=a<0?-1:0
do{s=a>>>0
a=B.d.X(a-s,k)
r=a>>>0
a=B.d.X(a-r,k)
q=(~s>>>0)+(s<<21>>>0)
p=q>>>0
r=(~r>>>0)+((r<<21|s>>>11)>>>0)+B.d.X(q-p,k)>>>0
q=((p^(p>>>24|r<<8))>>>0)*265
s=q>>>0
r=((r^r>>>24)>>>0)*265+B.d.X(q-s,k)>>>0
q=((s^(s>>>14|r<<18))>>>0)*21
s=q>>>0
r=((r^r>>>14)>>>0)*21+B.d.X(q-s,k)>>>0
s=(s^(s>>>28|r<<4))>>>0
r=(r^r>>>28)>>>0
q=(s<<31>>>0)+s
p=q>>>0
o=B.d.X(q-p,k)
q=l.a*1037
n=l.a=q>>>0
m=l.b*1037+B.d.X(q-n,k)>>>0
l.b=m
n=(n^p)>>>0
l.a=n
o=(m^r+((r<<31|s>>>1)>>>0)+o>>>0)>>>0
l.b=o}while(a!==j)
if(o===0&&n===0)l.a=23063
l.W()
l.W()
l.W()
l.W()},
W(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.d.X(o-n+(q-p)+(m-r),4294967296)>>>0},
Z(a){var s,r,q,p=this
if(a<=0||a>4294967296)throw A.d(A.eZ(u.c+a))
s=a-1
if((a&s)>>>0===0){p.W()
return(p.a&s)>>>0}do{p.W()
r=p.a
q=r%a}while(r-q+a>=4294967296)
return q},
F(){var s,r=this
r.W()
s=r.a
r.W()
return((s&67108863)*134217728+(r.a&134217727))/9007199254740992},
$iem:1}
A.af.prototype={
a0(){return"AiLevel."+this.b}}
A.cm.prototype={}
A.bV.prototype={
ba(a){var s,r,q=this,p=a.a,o=a.b,n=p.bd(o)
if(n.length===0)throw A.d(A.f0("no legal action for "+o))
if(p.dx){p=t.hc
s=new A.aa(new A.c1(n,p),p.h("l(c.E)").a(new A.dz()),p.h("aa<c.E>"))
return s.I(0,q.b.Z(s.gm(0)))}r=p.w
A:{if(B.e===r){p=q.bx(a)
break A}if(B.f===r){p=q.aR(a,n)
break A}p=q.bD(a,n)
break A}return p},
ga6(){switch(this.a.a){case 0:var s=0
break
case 1:s=40
break
case 2:s=220
break
default:s=null}return s},
bx(a){var s,r,q,p,o,n,m=this,l=m.a
if(l===B.p){l=a.b
return m.b.F()<0.6?new A.I(l):new A.S(l)}s=m.a8(a,m.ga6())
if(l===B.k){l=(B.d.E(a.a.f+1,4)&1)===0?B.b:B.c
l=l===((a.b&1)===0?B.b:B.c)}else l=!1
if(l)s-=0.08
l=a.a
r=l.b
q=r.f
p=B.a.gK(r.d)
o=a.b
n=((o&1)===0?B.b:B.c)===B.b?B.c:B.b
n=l.d.j(0,n)
n.toString
if(n+p>=r.r)return new A.I(o)
return s>(q-p)/(2*q)+m.a1(0.08)?new A.I(o):new A.S(o)},
aR(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h=B.a.R(t.U.a(b),new A.dt()),g=i.a
if(g===B.p){s=i.b.F()
if(h&&s<0.05)return new A.M(a.b)
g=a.b
return s<B.j.b9(0.65,0.1,0.95)?new A.I(g):new A.S(g)}r=a.a
q=r.cy
q.toString
p=r.b
o=p.d
n=r.ay
if(!(n<5))return A.b(o,n)
m=o[n]
q=q.b
if(!(q<5))return A.b(o,q)
l=o[q]
o=i.a8(a,i.ga6())
g=g===B.k
if(g)q=q>=2?0.12:0
else q=0.08
k=o-q
q=a.b
o=((q&1)===0?B.b:B.c)===B.b?B.c:B.b
o=r.d.j(0,o)
o.toString
if(o+m>=p.r)return h&&k>0.7?new A.M(q):new A.I(q)
if(h&&k>0.78+i.a1(0.05))return new A.M(q)
j=g&&i.b.F()<0.06
return(2*k-1)*l>-m+i.a1(0.3)||j?new A.I(q):new A.S(q)},
bD(a,b){t.U.a(b)
if(B.a.R(b,new A.dv())&&this.bN(a))return new A.M(a.b)
return this.bu(a,b)},
bN(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=a.b,f=(g&1)===0?B.b:B.c,e=a.a
f=e.d.j(0,f)
f.toString
s=e.b
if(f+e.gad()>=s.r)return!1
f=e.as
r=t.n
q=A.p(f,r).length===0
p=e.Q
o=t.F
n=A.p(p,o).length===0?null:B.a.gc2(A.p(p,o))
m=q&&n!=null&&n.b!=null&&n.c===g
switch(h.a.a){case 0:return h.b.F()<B.j.b9(0.08,0.01,0.5)
case 1:if(m)return h.b.F()<0.01
return h.a8(a,h.ga6())>0.72+h.a1(0.06)||h.b.F()<0.03
case 2:if(m)return h.b.F()<0.01
l=B.a.bX(A.p(f,r),-2,new A.dw(a),t.S)
g=A.e([],t.Y)
if(!q){for(f=a.gT(),r=f.length,k=0;k<r;++k){j=f[k]
if(s.B(j,e.z)>l)g.push(j)}q=!1}i=h.a8(a,h.ga6())
if(g.length!==0&&a.gT().length>1)for(f=g.length,k=0;k<g.length;g.length===f||(0,A.A)(g),++k)i=Math.max(i,h.cb(a,g[k],h.ga6()))
if(i>0.9&&a.gT().length>1)if(!(g.length!==0&&a.gT().length===2)&&h.b.F()<0.8)return!1
if(A.p(p,o).length===0&&q){if(i>0.85+h.a1(0.03))return h.b.F()<0.35
if(B.a.aE(a.gT(),new A.dx(a)))return h.b.F()<0.3
return!1}if(i>0.62+h.a1(0.03))return!0
return A.p(p,o).length!==0&&i<0.3&&h.b.F()<0.04}},
a1(a){return(this.b.F()*2-1)*a},
bu(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
t.U.a(b)
s=a.gT()
r=f.a
if(r===B.p&&f.b.F()<0.55){r=s.length
q=f.b.Z(r)
if(!(q>=0&&q<r))return A.b(s,q)
return new A.L(s[q],!1,a.b)}r=r===B.k
if(r&&s.length>1)p=f.bq(a)
else{q=A.e([],t.t)
for(o=s.length,n=a.a,m=n.b,l=0;l<o;++l)q.push(m.B(s[l],n.z))
k=A.e([],t.v)
for(j=A.p(n.as,t.n),i=j.length,l=0;l<i;++l){h=j[l]
g=h.c?-1:m.B(h.b,n.z)
k.push(new A.ag(h.a,g))}m=A.e([],t.w)
for(n=A.p(n.Q,t.F),j=n.length,l=0;l<j;++l)m.push(n[l].b)
q=A.eC(q,k,m,a.b)
if(!(q>=0&&q<o))return A.b(s,q)
p=s[q]}if(r&&a.a.gac()&&!f.bO(a,p)&&f.b.F()<0.5)return new A.L(p,!0,a.b)
q=!1
if(r){r=a.a
if(r.gac())if(A.p(r.as,t.n).length===0){o=r.Q
n=t.F
if(A.p(o,n).length===1){q=B.a.gK(A.p(o,n))
o=(a.b&1)===0?B.b:B.c
r=q.b===o&&s.length>1&&r.b.B(p,r.z)<10&&f.a8(a,120)>0.9}else r=q}else r=q
else r=q}else r=q
if(r)return new A.L(p,!0,a.b)
return new A.L(p,!1,a.b)},
bO(a,b){var s=a.a,r=s.b.B(b,s.z)
return B.a.aE(A.p(s.as,t.n),new A.dy(a,r))},
bq(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a6.gT(),a5=A.e([],t.t)
for(s=a4.length,r=a6.a,q=r.b,p=0;p<s;++p)a5.push(q.B(a4[p],r.z))
o=A.e([],t.v)
for(n=r.as,m=t.n,l=A.p(n,m),k=l.length,p=0;p<k;++p){j=l[p]
i=j.c?-1:q.B(j.b,r.z)
o.push(new A.ag(j.a,i))}l=a6.b
k=A.e([],t.w)
for(i=r.Q,h=t.F,g=A.p(i,h),f=g.length,p=0;p<f;++p)k.push(g[p].b)
a5=A.eC(a5,o,k,l)
if(!(a5>=0&&a5<s))return A.b(a4,a5)
e=a4[a5]
d=new A.du(this,a6,this.b.Z(1073741824))
c=A.p(i,h).length===0?null:B.a.gK(A.p(i,h))
b=!1
if(c!=null){a5=c.b
if(a5!=null)a5=a5===((l&1)===0?B.b:B.c)
else a5=!0
if(a5){if(A.p(n,m).length!==0){a5=(l&1)===0?B.b:B.c
a5=r.d.j(0,a5)
a5.toString
a5=a5+r.gad()>=q.r}else a5=b
b=a5}}a5=d.$1(e)
o=b?0:0.005
if(typeof a5!=="number")return a5.ce()
a=a5+o
for(a0=e,p=0;p<s;++p){a1=a4[p]
if(a1.C(0,e))continue
a2=d.$1(a1)
if(!(a2>a+1e-9))a3=b&&Math.abs(a2-a)<1e-9&&q.B(a1,r.z)>q.B(a0,r.z)
else a3=!0
if(a3){a=a2
a0=a1}}return a0},
aO(b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
if(c2<=0)return 0.5
s=c1==null?this.b:c1
r=b9.gc1()
q=A.e([],t.Y)
for(p=$.ea(),o=p.length,n=0;n<o;++n){m=p[n]
if(!r.S(0,m))q.push(m)}p=b9.b
l=B.d.E(p+2,4)
k=b9.gaK()
if(k!=null){o=k.length
j=b9.a.x
if(!(l<j.length))return A.b(j,l)
i=o===A.p(j[l],t.L).length}else i=!1
if(this.a===B.k){o=b9.a
j=o.cy
if(j==null)j=null
else j=(j.a&1)===0?B.b:B.c
h=(p&1)===0
if(j!==((h?B.b:B.c)===B.b?B.c:B.b)){o=o.ch
o=o===((h?B.b:B.c)===B.b?B.c:B.b)
g=o}else g=!0}else g=!1
for(o=b9.a,j=o.b,h=c0==null,f=o.Q,e=t.F,d=t.w,c=o.as,b=t.n,a=t.v,a0=t.bW,a1=p+1,a2=l+1,a3=0,a4=0,a5=0;a5<c2;++a5){a6={}
B.a.aj(q,s)
a6.a=0
a7=A.hf(4,new A.dA(a6,b9,l,k,q),a0)
a8=1
if(g)for(a9=[B.d.E(a1,4),B.d.E(a2,4)],n=0;n<2;++n){b0=a9[n]
if(!(b0>=0&&b0<4))return A.b(a7,b0)
b1=a7[b0]
b2=b1.length
b3=0
for(;b3<b2;++b3)if(b1[b3]>=8)a8*=1.8}a9=A.e([],a)
b4=A.at(c,!1,b)
b4.$flags=3
b1=b4
b2=b1.length
n=0
for(;n<b2;++n){b5=b1[n]
b6=b5.c?-1:j.B(b5.b,o.z)
a9.push(new A.ag(b5.a,b6))}b1=A.e([],d)
b4=A.at(f,!1,e)
b4.$flags=3
b2=b4
b6=b2.length
n=0
for(;n<b6;++n)b1.push(b2[n].b)
b7=h?null:new A.ag(p,j.B(c0,o.z))
a4+=a8
if(i){b2=o.at
a3+=a8*A.ik(a9,b7,a7,b1,(p&1)===0?B.b:B.c,b2)
continue}b8=A.iH(a9,b7,a7,b1,o.at)
if(b8===((p&1)===0?B.b:B.c))a3+=a8
else if(b8==null)a3+=a8/2}return a3/a4},
a8(a,b){return this.aO(a,null,null,b)},
cb(a,b,c){return this.aO(a,b,null,c)}}
A.dz.prototype={
$1(a){return!t.D.a(a).c},
$S:13}
A.dt.prototype={
$1(a){return t.M.a(a) instanceof A.M},
$S:0}
A.dv.prototype={
$1(a){return t.M.a(a) instanceof A.M},
$S:0}
A.dw.prototype={
$2(a,b){return Math.max(A.F(a),this.a.a.al(t.n.a(b)))},
$S:14}
A.dx.prototype={
$1(a){var s=this.a.a
return s.b.B(t.L.a(a),s.z)<=3},
$S:5}
A.dy.prototype={
$1(a){return this.a.a.al(t.n.a(a))<this.b},
$S:1}
A.du.prototype={
$1(a){var s=new A.aQ()
s.a9(this.c)
return this.a.aO(this.b,a,s,160)},
$S:15}
A.dA.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(a===i.b){s=A.e([],t.t)
for(r=i.gT(),q=r.length,i=i.a,p=i.b,o=0;o<q;++o)s.push(p.B(r[o],i.z))
return s}if(a===j.c){s=j.d
n=s==null?B.r:s}else n=B.r
i=i.a
s=i.x
if(!(a<s.length))return A.b(s,a)
m=A.p(s[a],t.L).length-n.length
s=A.e([],t.t)
for(r=n.length,q=i.b,o=0;o<n.length;n.length===r||(0,A.A)(n),++o)s.push(q.B(n[o],i.z))
for(r=j.e,p=j.a,l=0;l<m;++l){k=p.a+l
if(!(k>=0&&k<r.length))return A.b(r,k)
s.push(q.B(r[k],i.z))}p.a+=m
return s},
$S:16}
A.dS.prototype={
$3(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
t.gD.a(a4)
t.gP.a(a6)
s=A.eB(a6)
if(s!=null){r=s.a
if(r==null)r=0.5
else r=r===a3.a?1:0
return r}r=a4.length
if(r===4){q={}
p=q.a=-2
for(o=0;o<r;++o,p=n){n=Math.max(p,a4[o].b)
q.a=n}r=A.z(a4)
p=r.h("aa<1>")
m=A.aj(new A.aa(a4,r.h("l(1)").a(new A.dT(q)),p),p.h("c.E"))
r=A.z(m)
l=new A.a8(m,r.h("y(1)").a(new A.dU()),r.h("a8<1,y>")).aM(0)
r=B.a.gK(m)
p=A.aj(a6,t.l)
p.push(l.a===1?l.ga4(0):null)
return a3.$3(B.aa,r.a,p)}r=a3.b
if(!(a5>=0&&a5<4))return A.b(r,a5)
k=r[a5]
if(k.length===0)return 0.5
r=(a5&1)===0?B.b:B.c
j=r===a3.a
i=A.cD(t.S)
for(r=a5+1,p=A.z(k).c,h=t.R,g=a3.c,f=g!=null,e=a3.d,d=a3.e,c=k.$flags|0,b=null,a=0;a<k.length;++a){a0=k[a]
if(!i.k(0,a0))continue
if(f&&a4.length===e.length&&a6.length===d.length&&a5===g.a&&a0!==g.b)continue
B.a.bf(k,a)
a1=A.aj(a4,h)
a1.push(new A.ag(a5,a0))
a2=a3.$3(a1,B.d.E(r,4),a6)
p.a(a0)
c&1&&A.aX(k,"insert",2)
a1=k.length
if(a>a1)A.a5(A.en(a,null))
k.splice(a,0,a0)
if(b!=null)a1=j?a2>b:a2<b
else a1=!0
if(a1)b=a2
if(j?b===1:b===0)break}return b==null?0.5:b},
$S:17}
A.dT.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.dU.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.e7.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.e8.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.e0.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o<s[q])q=p}return q},
$S:8}
A.e_.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o>s[q])q=p}return q},
$S:8}
A.Z.prototype={
a0(){return"Suit."+this.b}}
A.R.prototype={
a0(){return"Rank."+this.b}}
A.O.prototype={
gaf(){var s=this.b.b
if(0>=s.length)return A.b(s,0)
return this.a.c+s[0]},
C(a,b){if(b==null)return!1
return b instanceof A.O&&b.a===this.a&&b.b===this.b},
gv(a){return this.a.a*4+this.b.a},
l(a){return this.gaf()}}
A.d4.prototype={
$1(a){var s=this.a
return t.gs.a(a).c===B.n.a5(s,0,s.length-1)},
$S:18}
A.d5.prototype={
$1(a){var s,r,q,p=t._.a(a).b
if(0>=p.length)return A.b(p,0)
p=p[0]
s=this.a
r=s.length
q=r-1
if(!(q>=0))return A.b(s,q)
return p===s[q]},
$S:19}
A.dW.prototype={
$1(a){return t.E.a(a) instanceof A.aD},
$S:20}
A.dY.prototype={
$2(a,b){var s,r
t.H.a(a)
for(s=this.a,r=0;r<4;++r)if(((r&1)===0?B.b:B.c)===a)s.j(0,r).k(0,b)},
$S:21}
A.dX.prototype={
$1(a){return t.L.a(a).a===B.P},
$S:5}
A.cv.prototype={
bl(a,b,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(c.a){if(a1.length===0)B.a.k(c.y,B.ak)
c.b=!0
s=A.aj($.ea(),t.L)
r=c.f
q=new A.aQ()
q.a9((r^625341585)>>>0)
B.a.aj(s,q)
c.c=A.eq(s,0,A.il(20,"count",t.S),A.z(s).c).c7(0)
s=c.e
c.Q=A.bW(3,s,(r^1540483477)>>>0)
p=r
r=s
s=p}else{s=c.e
r=c.f
c.Q=A.bW(c.r,s,r)
p=r
r=s
s=p}for(q=a1.length,o=c.y,n=t.f,m=c.r,l=c.as,k=l.a,j=c.ax,i=c.d,h=0;h<a1.length;a1.length===q||(0,A.A)(a1),++h){g=n.a(a1[h])
f=g.j(0,"t")
e=J.ay(f)
if(!e.C(f,"draw"))if(e.C(f,"pick")){e=g.j(0,"s")
e.toString
A.F(e)
d=g.j(0,"i")
d.toString
i.i(0,e,A.F(d))
if(i.a===4){e=c.au()
c.b=!1
c.Q=A.bW(e,r,s)
k.G(0)
l.b=null
l.d=l.c=!1
c.at=0}}else if(e.C(f,"draw-end")){e=c.aT()
if(e==null)e=m
c.b=!1
c.Q=A.bW(e,r,s)
k.G(0)
l.b=null
l.d=l.c=!1
c.at=0}else if(e.C(f,"next")){e=c.Q
e===$&&A.v()
e.ak()
j.G(0)
c.CW=c.ay=!1}else if(e.C(f,"show")){e=c.Q
e===$&&A.v()
d=g.j(0,"s")
d.toString
e.ai(A.F(d))}else if(e.C(f,"ready")){e=g.j(0,"s")
e.toString
j.k(0,A.F(e))}else if(e.C(f,"reveal-end"))c.ay=!0
else if(e.C(f,"bots-reveal"))c.CW=!0
else if(e.C(f,"suggest")){e=g.j(0,"s")
e.toString
A.F(e)
d=g.j(0,"a")
d.toString
c.az(e,A.ac(d))}else if(J.N(g.j(0,"t"),"forfeit")){if(c.b){c.b=!1
c.Q=A.bW(m,r,s)
k.G(0)
l.b=null
l.d=l.c=!1
c.at=0}e=c.Q
e===$&&A.v()
d=g.j(0,"s")
d.toString
e.a7((A.F(d)&1)===0?B.b:B.c)}else{e=c.Q
e===$&&A.v()
e.a2(A.fr(g))}B.a.k(o,g)}if(!c.b){s=c.Q
s===$&&A.v()
s=s.e
l.a2(A.eq(s,c.at,null,A.z(s).c))}s=c.Q
s===$&&A.v()
c.at=s.e.length},
au(){var s,r,q,p,o=this.d,n=A.i(o),m=new A.X(o,n.h("X<1>")).gK(0)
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
aY(a,b,c){var s,r,q,p,o,n=this,m=n.c.length,l=n.d,k=t.S,j=A.cr(l,k,k),i=b==null
if(i||c)k=B.af
else{k=A.m(k,t.L)
for(s=new A.a6(l,A.i(l).h("a6<1,2>")).gq(0);s.n();){r=s.d
q=r.a
p=n.c
o=r.b
if(!(o>=0&&o<p.length))return A.b(p,o)
k.i(0,q,p[o])}}s=!1
if(n.b)if(i){i=n.w
if(!(a>=0&&a<i.length))return A.b(i,a)
l=i[a]==null&&!l.H(a)}else l=s
else l=s
return new A.d8(m,j,k,b,c,l)},
by(a){return this.aY(a,null,!1)},
aX(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i
t.p.a(a)
for(s=this.gae(),r=s.length,q=t.S,p=t.N,o=t.H,n=t.O,m=0;m<s.length;s.length===r||(0,A.A)(s),++m){l=s[m]
k=a.j(0,l)
if(k==null){k=A.e([],n)
a.i(0,l,k)}j=this.Q
j===$&&A.v()
i=A.T([B.b,0,B.c,0],o,q)
J.eb(k,A.f2(j,l,!1,!1,b,this.aY(l,c,d),new A.da(),!1,B.M,new A.bU(A.m(q,p),i)))}},
aW(a,b){return this.aX(a,b,null,!1)},
aS(a){var s,r=this
r.b=!1
r.Q=A.bW(a,r.e,r.f)
s=r.as
s.a.G(0)
s.b=null
s.d=s.c=!1
r.at=0},
aT(){var s,r,q,p,o,n,m=this,l=m.d
if(!B.a.R(m.gae(),l.gbR()))return null
s=new A.aQ()
s.a9(m.f)
for(r=t.t,q=0;q<4;++q){if(l.H(q))continue
p=A.e([],r)
for(o=0;o<m.c.length;++o)if(!l.aD(o))p.push(o)
n=s.Z(p.length)
if(!(n>=0&&n<p.length))return A.b(p,n)
l.i(0,q,p[n])}return m.au()},
bK(a){var s
if(a<0){return A.b(B.A,a)
s=B.A[a]}else s=B.y
return s},
c0(a){var s
A.F(a)
s=this.w
if(!(a>=0&&a<s.length))return A.b(s,a)
return s[a]==null},
gae(){var s,r,q,p=A.e([],t.t)
for(s=this.w,r=s.length,q=0;q<4;++q){if(!(q<r))return A.b(s,q)
if(s[q]==null)p.push(q)}return p},
gab(){var s,r=this.Q
r===$&&A.v()
s=r.cy
if(r.w!==B.f||s==null)return null
return""+r.r+"-"+s.b},
b8(a){var s,r,q,p=this,o=p.gab(),n=p.Q
n===$&&A.v()
s=n.cy
r=!1
if(o!=null)if(s!=null){q=p.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(q[a]==null){q=(a&1)===0?B.b:B.c
if(q!==((s.a&1)===0?B.b:B.c))if(a!==n.ga_()){n=p.ch.j(0,o)
n=n==null?null:n.H(a)
n=n!==!0}else n=r
else n=r}else n=r}else n=r
else n=r
return n},
bL(a){var s=this.Q
s===$&&A.v()
s=s.cy
s.toString
A:{if("accept"===a){s="Joga!"
break A}if("fold"===a){s="Corre!"
break A}s=s.b
if(!(s<4))return A.b(B.z,s)
s=B.z[s]+"!"
break A}return s},
az(a,b){var s,r=this.ch,q=this.gab()
q.toString
s=r.j(0,q)
if(s==null){s=A.m(t.S,t.N)
r.i(0,q,s)
r=s}else r=s
r.i(0,a,this.bL(b))},
br(a){var s,r,q,p,o,n,m,l,k,j,i=this
t.p.a(a)
s=i.gab()
r=i.Q
r===$&&A.v()
q=r.cy
if(s==null||q==null)return
p=r.ga_()
if(p!=null){r=i.w
if(p>>>0!==p||p>=r.length)return A.b(r,p)
r=r[p]!=null}else r=!0
if(r)return
o=B.d.E(p+2,4)
r=i.w
if(!(o<r.length))return A.b(r,o)
if(r[o]!=null){n=i.ch.j(0,s)
n=n==null?null:n.H(o)
n=n===!0}else n=!0
if(n)return
r=r[o]
r.toString
n=i.bK(o)
m=i.Q
l=m.cy
l.toString
k=A.e([new A.I(o),new A.S(o)],t.u)
if(l.b+1<5)k.push(new A.M(o))
j=new A.bV(r,i.z,n).aR(new A.ba(m,o),k)
A:{if(j instanceof A.I){r="accept"
break A}if(j instanceof A.M){r="raise"
break A}r="fold"
break A}i.az(o,r)
B.a.k(i.y,A.T(["t","suggest","s",o,"a",r],t.N,t.X))
i.M(a,850)},
ga3(){var s=this,r=!1
if(!s.b)if(s.e.ax<=0)if(!s.ay){r=s.Q
r===$&&A.v()
r=r.gaL()&&B.a.R(s.gae(),new A.db(s))}return r},
b7(a){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
s=!1
if(q[a]==null)if(r.ga3()){q=r.Q
q===$&&A.v()
q=q.aB(a)&&!r.ax.S(0,a)}else q=s
else q=s
return q},
aA(a,b){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(q[a]!=null||b.a!==a)throw A.d(A.V("seat "+a+" is not a person"))
if(r.b)throw A.d(A.V("drawing for the dealer"))
q=r.Q
q===$&&A.v()
q.a2(b)
B.a.k(r.y,A.fs(b))
s=A.m(t.S,t.Q)
r.M(s,0)
r.Y(s)
return s},
gaN(){var s,r,q,p,o,n,m=this,l=null
if(m.b)return l
s=m.Q
s===$&&A.v()
r=s.w
switch(r.a){case 1:s=s.at
r=m.w
if(!(s>=0&&s<r.length))return A.b(r,s)
if(!(r[s]==null))s=l
return s
case 2:case 0:if(r===B.e){q=s.db
q.toString
p=q}else p=((s.cy.a&1)===0?B.b:B.c)===B.b?B.c:B.b
o=s.ga_()
if(o!=null){s=m.w
if(o>>>0!==o||o>=s.length)return A.b(s,o)
s=s[o]==null}else s=!1
if(s)return o
if(r===B.f)return l
for(s=m.w,r=s.length,n=0;n<4;++n){if(((n&1)===0?B.b:B.c)===p){if(!(n<r))return A.b(s,n)
q=s[n]==null}else q=!1
if(q)return n}return l
case 3:case 4:return l}},
c6(a){var s,r,q,p,o,n=this
if(n.b){B.a.k(n.y,B.ag)
s=A.m(t.S,t.Q)
n.b_(s,n.aT())
n.Y(s)
return s}if(n.gaN()==null&&n.ga3()){n.ay=!0
B.a.k(n.y,B.ah)
s=A.m(t.S,t.Q)
n.Y(s)
if(s.a===0)n.M(s,0)
return s}r=n.gaN()
if(r==null)throw A.d(A.V("nobody to wait for"))
q=n.Q
q===$&&A.v()
s=n.aA(r,new A.bV(B.G,n.z,B.y).ba(new A.ba(q,r)))
q=n.y
p=B.a.c3(q,new A.dc(r))
if(!(p>=0&&p<q.length))return A.b(q,p)
o=A.ek(q[p],t.N,t.X)
o.i(0,"to",!0)
B.a.i(q,p,o)
if(a!=null&&n.Q.w!==B.i&&n.c4(r)>=a)n.a7(r).L(0,new A.dd(s))
return s},
c4(a){var s,r,q,p
for(s=this.y,r=A.z(s).h("bP<1>"),s=new A.bP(s,r),s=new A.a7(s,s.gm(0),r.h("a7<G.E>")),r=r.h("G.E"),q=0;s.n();){p=s.d
if(p==null)p=r.a(p)
if(!J.N(p.j(0,"s"),a))continue
if(!J.N(p.j(0,"to"),!0))break;++q}return q},
a7(a){var s,r,q=this
if(q.b)q.aS(q.r)
s=q.Q
s===$&&A.v()
s.a7((a&1)===0?B.b:B.c)
B.a.k(q.y,A.T(["t","forfeit","s",a],t.N,t.X))
r=A.m(t.S,t.Q)
q.M(r,0)
return r},
bP(a,b){var s,r,q,p,o,n,m=this
t.f.a(b)
s=b.j(0,"t")
A:{if("blind"===s){r=b.j(0,"i")
r.toString
A.F(r)
q=m.Q
q===$&&A.v()
q=q.x
if(!(a>=0&&a<q.length))return A.b(q,a)
p=A.p(q[a],t.L)
if(r<0||r>=p.length)A.a5(A.V("no card "+r))
if(!(r>=0&&r<p.length))return A.b(p,r)
r=m.aA(a,new A.L(p[r],!1,a))
break A}if("pick"===s){r=b.j(0,"i")
r.toString
A.F(r)
q=!0
if(m.b){o=m.w
if(!(a>=0&&a<o.length))return A.b(o,a)
if(o[a]==null){q=m.d
q=q.H(a)||r<0||r>=m.c.length||q.aD(r)}}if(q)A.a5(A.V("cannot draw "+r))
m.d.i(0,a,r)
B.a.k(m.y,A.T(["t","pick","s",a,"i",r],t.N,t.X))
n=A.m(t.S,t.Q)
m.aW(n,0)
m.Y(n)
r=n
break A}if("show"===s){if(!m.b7(a))A.a5(A.V("nothing to show"))
r=m.Q
r===$&&A.v()
r.ai(a)
B.a.k(m.y,A.T(["t","show","s",a],t.N,t.X))
n=A.m(t.S,t.Q)
m.M(n,0)
m.Y(n)
r=n
break A}if("ready"===s){if(!m.b7(a))A.a5(A.V("nothing to pass"))
m.ax.k(0,a)
B.a.k(m.y,A.T(["t","ready","s",a],t.N,t.X))
n=A.m(t.S,t.Q)
m.M(n,0)
m.Y(n)
r=n
break A}if("suggest"===s){r=b.j(0,"a")
r.toString
A.ac(r)
if(!m.b8(a))A.a5(A.V("nothing to suggest"))
if(!B.a.S(B.a8,r))A.a5(A.V("bad suggestion"))
if(r==="raise"){q=m.Q
q===$&&A.v()
q=q.cy.b+1>=5}else q=!1
if(q)A.a5(A.V("no higher raise"))
m.az(a,r)
B.a.k(m.y,A.T(["t","suggest","s",a,"a",r],t.N,t.X))
n=A.m(t.S,t.Q)
m.M(n,0)
r=n
break A}r=A.ek(b,t.N,t.X)
r.i(0,"s",a)
r=m.aA(a,A.fr(r))
break A}return r},
b_(a,b){var s,r,q=this
t.p.a(a)
s=b==null
r=s?q.r:b
q.aX(a,s?0:850,r,s)
q.aS(r)
q.M(a,s?1800:2800)},
Y(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
t.p.a(a)
if(c.b){for(s=c.d,r=c.z,q=c.y,p=t.N,o=t.X,n=t.t,m=c.w,l=m.length,k=0;k<4;++k){if(!(k<l))return A.b(m,k)
if(m[k]==null||s.H(k))continue
j=A.e([],n)
for(i=0;i<c.c.length;++i)if(!s.aD(i))j.push(i)
h=r.Z(j.length)
if(!(h>=0&&h<j.length))return A.b(j,h)
s.i(0,k,j[h])
B.a.k(q,A.T(["t","pick","s",k,"i",s.j(0,k)],p,o))
c.aW(a,600)}if(s.a<4)return
c.b_(a,c.au())}for(s=c.y,r=c.w,q=r.length,p=c.z,o=c.as,n=c.ax,m=t.S,l=t.x;;){j=c.Q
j===$&&A.v()
g=j.w
if(g===B.i)return
if(g===B.h){c.bt(a)
if(c.ga3())return
j=A.cr(c.Q.fy,m,l)
f=j.gt(j)?2200:3500
c.Q.ak()
n.G(0)
c.CW=c.ay=!1
B.a.k(s,B.aj)
c.M(a,f)
continue}e=c.bs()
if(e==null){c.br(a)
return}f=o.e?1400:850
if(e>>>0!==e||e>=q)return A.b(r,e)
j=r[e]
j.toString
d=new A.bV(j,p,B.y).ba(new A.ba(c.Q,e))
c.Q.a2(d)
B.a.k(s,A.fs(d))
c.M(a,f)}},
bs(){var s,r,q,p,o=this,n=null,m=o.Q
m===$&&A.v()
s=m.w
switch(s.a){case 1:m=m.at
s=o.w
if(!(m>=0&&m<s.length))return A.b(s,m)
if(s[m]==null)m=n
return m
case 2:case 0:if(s===B.e){r=m.db
r.toString
q=r}else q=((m.cy.a&1)===0?B.b:B.c)===B.b?B.c:B.b
if(s===B.f){m=m.ga_()
m.toString
s=o.w
if(!(m>=0&&m<s.length))return A.b(s,m)
if(s[m]==null)m=n
return m}m=A.e([],t.t)
for(p=0;p<4;++p)if(((p&1)===0?B.b:B.c)===q)m.push(p)
if(B.a.R(m,o.gbc()))return n
return o.Q.ga_()
case 3:case 4:return n}},
M(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
t.p.a(a5)
s=a4.as
r=a4.Q
r===$&&A.v()
r=r.e
s.a2(A.eq(r,a4.at,null,A.z(r).c))
a4.at=a4.Q.e.length
for(r=a4.gae(),q=r.length,p=a4.ch,o=a4.w,n=o.length,m=a4.gbc(),l=t.O,k=t.S,j=t.N,i=t.H,h=t.L,g=a4.ax,f=0;f<r.length;r.length===q||(0,A.A)(r),++f){e=r[f]
d=a5.j(0,e)
if(d==null){d=A.e([],l)
a5.i(0,e,d)}c=a4.Q
b=a4.b?new A.bU(A.m(k,j),A.T([B.b,0,B.c,0],i,k)):s
a=a4.ga3()
if(!(e<n))return A.b(o,e)
a0=!1
if(o[e]==null)if(a4.ga3()){a0=a4.Q
if(a0.w===B.h)a1=a0.fx||a0.db!=null
else a1=!1
a2=!1
if(a1)if(!a0.fy.H(e)){a0=a0.x
if(!(e<a0.length))return A.b(a0,e)
a3=A.at(a0[e],!1,h)
a3.$flags=3
a0=a3.length!==0}else a0=a2
else a0=a2
a0=a0&&!g.S(0,e)}a1=a4.b8(e)
a2=p.j(0,a4.gab())
if(a2==null)a2=B.M
J.eb(d,A.f2(c,e,a0,a1,a6,a4.b?a4.by(e):null,m,a,a2,b))}},
bt(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.p.a(a)
if(!g.CW){s=g.Q
s===$&&A.v()
s=!s.gaL()||g.e.ax>0}else s=!0
if(s)return
g.CW=!0
s=g.y
B.a.k(s,B.ai)
for(r=t.N,q=t.X,p=g.z,o=g.w,n=o.length,m=t.L,l=0;l<4;++l){if(!(l<n))return A.b(o,l)
if(o[l]!=null){k=g.Q
k===$&&A.v()
if(k.w===B.h)j=k.fx||k.db!=null
else j=!1
i=!1
if(j)if(!k.fy.H(l)){k=k.x
if(!(l<k.length))return A.b(k,l)
h=A.at(k[l],!1,m)
h.$flags=3
k=h.length!==0}else k=i
else k=i
k=!k}else k=!0
if(k)continue
if(p.F()>=0.001)continue
k=g.Q
k===$&&A.v()
k.ai(l)
B.a.k(s,A.T(["t","show","s",l],r,q))
g.M(a,850)}}}
A.da.prototype={
$1(a){return!1},
$S:2}
A.db.prototype={
$1(a){var s,r
A.F(a)
s=this.a
r=s.Q
r===$&&A.v()
return r.aB(a)&&!s.ax.S(0,a)},
$S:2}
A.dc.prototype={
$1(a){return J.N(t.f.a(a).j(0,"s"),this.a)},
$S:22}
A.dd.prototype={
$2(a,b){var s,r
A.F(a)
t.Q.a(b)
s=this.a
r=s.j(0,a)
if(r==null){r=A.e([],t.O)
s.i(0,a,r)
s=r}else s=r
return J.fO(s,b)},
$S:23}
A.aH.prototype={
a0(){return"ManilhaMode."+this.b}}
A.dG.prototype={
P(){var s,r=this,q=A.m(t.N,t.X)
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
B(a,b){var s
switch(this.c.a){case 0:if(b!=null&&a.a===B.B[(b.a.a+1)%10])return 10+a.b.a
break
case 1:s=B.a.aF(B.ac,a)
if(s>=0)return 10+s
break}return a.a.a}}
A.b9.prototype={
P(){var s,r=A.m(t.N,t.X)
r.i(0,"s",this.a)
s=this.b
if(s!=null)r.i(0,"c",s.gaf())
if(this.c)r.i(0,"x",!0)
return r}}
A.cP.prototype={
P(){var s,r,q,p=A.m(t.N,t.X),o=A.e([],t.d)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.A)(s),++q)o.push(s[q].P())
p.i(0,"p",o)
o=this.b
if(o!=null)p.i(0,"w",o.b)
p.i(0,"t",this.c)
return p}}
A.aw.prototype={
P(){var s,r,q,p,o,n,m,l,k,j,i=this,h=t.N,g=A.m(h,t.X)
g.i(0,"me",i.a)
g.i(0,"rules",i.b.P())
g.i(0,"phase",i.c.b)
g.i(0,"turn",i.d)
g.i(0,"dealer",i.e)
g.i(0,"foot",i.f)
g.i(0,"hand#",i.r)
s=i.w
if(s!=null)g.i(0,"vira",s.gaf())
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
for(q=i.ax,p=q.length,o=0;o<q.length;q.length===p||(0,A.A)(q),++o)r.push(q[o].P())
g.i(0,"rounds",r)
s=A.e([],s)
for(r=i.ay,q=r.length,o=0;o<r.length;r.length===q||(0,A.A)(r),++o)s.push(r[o].P())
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
for(p=r.length,o=0;o<r.length;r.length===p||(0,A.A)(r),++o){n=r[o]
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
if(r.gu(r)){q=A.m(h,t.a)
for(r=r.gJ(),r=r.gq(r);r.n();){p=r.gp()
m=p.a
l=A.e([],s)
for(p=p.b,k=p.length,o=0;o<p.length;p.length===k||(0,A.A)(p),++o){n=p[o]
j=n.b.b
if(0>=j.length)return A.b(j,0)
l.push(n.a.c+j[0])}q.i(0,""+m,l)}g.i(0,"shown",q)}if(i.id)g.i(0,"reveal",!0)
if(i.k1)g.i(0,"canShow",!0)
if(i.k2)g.i(0,"canSuggest",!0)
s=i.k3
if(s.gu(s)){h=A.m(h,h)
for(s=s.gJ(),s=s.gq(s);s.n();){r=s.gp()
h.i(0,""+r.a,r.b)}g.i(0,"speech",h)}h=i.k4
if(h!=null)g.i(0,"toast",h)
if(i.ok)g.i(0,"showLast",!0)
h=i.p1
if(h>0)g.i(0,"delay",h)
h=i.p2
if(h!=null)g.i(0,"draw",h.P())
return g}}
A.ds.prototype={
$1(a){var s,r=a.a,q=a.c,p=!1
if(q){s=this.a
if(r!==s)p=r!==B.d.E(s+2,4)||!this.b.b.x}return new A.b9(r,p?null:a.b,q)},
$S:24}
A.d8.prototype={
P(){var s,r,q,p,o=this,n=t.N,m=A.m(n,t.X)
m.i(0,"n",o.a)
s=A.m(n,t.S)
for(r=o.b.gJ(),r=r.gq(r);r.n();){q=r.gp()
s.i(0,""+q.a,q.b)}m.i(0,"p",s)
s=o.c
if(s.gu(s)){n=A.m(n,n)
for(s=s.gJ(),s=s.gq(s);s.n();){r=s.gp()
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
a2(a){var s,r,q,p,o,n,m=this
t.e6.a(a)
m.e=!1
for(s=a.$ti,r=new A.a7(a,a.gm(0),s.h("a7<G.E>")),s=s.h("G.E"),q=m.r,p=m.a;r.n();){o=r.d
if(o==null)o=s.a(o)
if(o instanceof A.b4){p.G(0)
m.b=null
m.d=!1
m.c=o.f
continue}if(o instanceof A.b_){m.c=m.e=m.d=!1
continue}if(o instanceof A.bb){p.i(0,o.a,o.c+"!")
continue}if(o instanceof A.bO){p.i(0,o.a,"Cai dentro!")
continue}if(o instanceof A.b3){o=o.a
p.i(0,o,"Corro.")
continue}if(o instanceof A.b1){n=o.a
p.i(0,n,o.b?"Vamos jogar!":"Corro.")
continue}if(o instanceof A.bd){m.e=m.d=!0
continue}if(o instanceof A.aq){n=o.a
m.b=new A.c9(o.b,n)
continue}if(o instanceof A.aF){o=o.a
n=q.j(0,o)
n.toString
q.i(0,o,n+1)
continue}if(o instanceof A.aD){m.b=null
m.d=!1
continue}if(o instanceof A.b0)continue}},
c9(a){var s,r=this.b
if(r!=null){s=r.b
if(s==null)return"Embuchou tudo, ningu\xe9m marca."
s=s===a?"N\xf3s":"Eles"
return s+" +"+r.a}if(this.c)return"M\xe3o de ferro! Ningu\xe9m v\xea as cartas."
return null}}
A.ao.prototype={
a0(){return"GamePhase."+this.b}}
A.a1.prototype={}
A.L.prototype={
l(a){var s=this.b.l(0),r=this.c?", covered":""
return"PlayCard("+this.a+", "+s+r+")"}}
A.M.prototype={
l(a){return"Raise("+this.a+")"}}
A.I.prototype={
l(a){return"Accept("+this.a+")"}}
A.S.prototype={
l(a){return"Fold("+this.a+")"}}
A.K.prototype={}
A.b4.prototype={}
A.b1.prototype={}
A.b_.prototype={}
A.bb.prototype={}
A.bO.prototype={}
A.b3.prototype={}
A.bd.prototype={}
A.aq.prototype={}
A.aF.prototype={}
A.b0.prototype={}
A.aD.prototype={}
A.Y.prototype={}
A.bQ.prototype={}
A.dq.prototype={}
A.cu.prototype={
l(a){return"GameRuleError: "+this.a}}
A.dB.prototype={
gad(){var s,r,q=this
if(q.db!=null)return q.b.f
s=q.b.d
r=q.ay
if(!(r<5))return A.b(s,r)
return s[r]},
ga_(){var s,r,q,p,o=this
switch(o.w.a){case 2:s=o.cy
s.toString
r=o.at
q=(r&1)===0?B.b:B.c
return q!==((s.a&1)===0?B.b:B.c)?r:B.d.E(r+1,4)
case 0:s=o.db
s.toString
p=B.d.E(o.f+1,4)
return((p&1)===0?B.b:B.c)===s?p:B.d.E(p+1,4)
default:return null}},
al(a){return a.c?-1:this.b.B(a.b,this.z)},
ak(){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.w!==B.h)throw A.d(A.V("hand still in progress"));++i.r
i.f=B.d.E(i.f+1,4)
s=$.ea()
r=t.L
s=A.aj(s,r)
B.a.aj(s,i.c)
q=s
s=t.aa
p=A.e([],s)
for(o=0;o<4;++o){n=o*3
p.push(B.a.bj(q,n,n+3))}i.x=p
s=A.e([],s)
for(p=i.x,n=p.length,m=0;m<p.length;p.length===n||(0,A.A)(p),++m){l=A.at(p[m],!1,r)
l.$flags=3
s.push(l)}i.y=s
s=i.b
if(s.c===B.C){if(12>=q.length)return A.b(q,12)
r=q[12]}else r=null
i.z=r
B.a.G(i.Q)
B.a.G(i.as)
m=i.ay=0
i.ch=null
i.cx=i.CW=!1
i.cy=null
r=i.fx=!1
i.fy.G(0)
i.ax=i.at=B.d.E(i.f+1,4)
p=A.e([],t.c)
for(n=i.d,k=s.e;m<2;++m){j=B.a7[m]
if(n.j(0,j)===k)p.push(j)}n=p.length
k=n===2
i.dy=k
i.dx=k?s.y:r
s=n===1?B.a.ga4(p):null
i.db=s
i.w=s!=null?B.e:B.m
r=i.z
p=i.dx
B.a.k(i.e,new A.b4(i.y,r,s,p))},
bd(a){var s,r,q,p,o=this,n=(a&1)===0?B.b:B.c
switch(o.w.a){case 0:if(n!==o.db)return B.t
return A.e([new A.I(a),new A.S(a)],t.u)
case 2:if(a!==o.ga_())return B.t
s=A.e([new A.I(a),new A.S(a)],t.u)
if(o.cy.b+1<5)s.push(new A.M(a))
return s
case 1:if(a!==o.at)return B.t
s=A.e([],t.u)
r=o.x
if(!(a>=0&&a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.A)(r),++p)s.push(new A.L(r[p],!1,a))
if(o.gac()){r=o.x
if(!(a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.A)(r),++p)s.push(new A.L(r[p],!0,a))}if(o.b6(a))s.push(new A.M(a))
return s
case 3:case 4:return B.t}},
gac(){return this.b.w&&!this.dx&&this.Q.length!==0},
b6(a){var s=this,r=!1
if(s.w===B.m)if(a===s.at)if(s.db==null)if(!s.dy){r=s.ch
r=r!==((a&1)===0?B.b:B.c)&&s.ay+1<5}return r},
a2(a){var s=this,r=a.a
if(!B.a.R(s.bd(r),new A.dF(a)))throw A.d(A.V("illegal "+a.l(0)+" in "+s.w.l(0)))
A:{if(a instanceof A.L){s.bE(a)
break A}if(a instanceof A.M){s.bG(r)
break A}if(a instanceof A.I){s.bm(r)
break A}if(a instanceof A.S)s.bB(r)}},
bG(a){var s,r,q,p,o,n=this
n.fx=!0
s=n.cy
r=s==null
q=r?null:s.b
if(q==null)q=n.ay
if(!r){n.ay=s.b
n.ch=(s.a&1)===0?B.b:B.c
n.cx=n.CW}p=q+1
s=B.a.R(n.as,new A.dE())
if(p>=2){r=(a&1)===0?B.b:B.c
r=n.d.j(0,r)
r.toString
o=r>=9}else o=!1
n.CW=!s&&!o
n.cy=new A.dq(a,p)
n.w=B.f
r=n.b.d
if(!(p<5))return A.b(r,p)
B.a.k(n.e,new A.bb(a,r[p],B.z[p-1]))},
bm(a){var s,r,q=this
if(q.w===B.e){B.a.k(q.e,new A.b1(a,!0))
q.w=B.m
return}s=q.cy
r=s.b
q.ay=r
q.ch=(s.a&1)===0?B.b:B.c
q.cx=q.CW
q.cy=null
q.w=B.m
if(!(r<5))return A.b(q.b.d,r)
B.a.k(q.e,new A.bO(a))},
bB(a){var s,r,q,p=this
if(p.w===B.e){B.a.k(p.e,new A.b1(a,!1))
s=((a&1)===0?B.b:B.c)===B.b?B.c:B.b
p.ao(s,B.a.gK(p.b.d))
return}B.a.k(p.e,new A.b3(a))
s=(p.cy.a&1)===0?B.b:B.c
r=p.b.d
q=p.ay
if(!(q<5))return A.b(r,q)
p.ao(s,r[q])},
bE(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e={}
t.D.a(a)
s=f.x
r=a.a
if(!(r>=0&&r<s.length))return A.b(s,r)
q=a.b
B.a.c5(s[r],q)
s=f.as
p=a.c
B.a.k(s,new A.Y(r,q,p))
o=f.e
B.a.k(o,new A.b_(r,q,p))
r=s.length
if(r<4){f.at=B.d.E(f.at+1,4)
return}q=e.a=-2
for(p=f.b,n=0;n<s.length;s.length===r||(0,A.A)(s),++n,q=k){m=s[n]
l=m.c?-1:p.B(m.b,f.z)
k=Math.max(q,l)
e.a=k}r=A.z(s)
q=r.h("aa<1>")
j=A.aj(new A.aa(s,r.h("l(1)").a(new A.dC(e,f)),q),q.h("c.E"))
r=A.z(j)
i=new A.a8(j,r.h("y(1)").a(new A.dD()),r.h("a8<1,y>")).aM(0)
h=i.a===1?i.ga4(0):null
r=A.p(s,t.n)
q=B.a.gK(j).a
p=f.Q
B.a.k(p,new A.bQ(r,h,q))
B.a.G(s)
B.a.k(o,new A.bd(p.length))
g=A.iv(p)
if(g!=null){s=g.a
if(s==null)s=f.bp()
f.ao(s,f.gad())}else f.ax=f.at=h==null?f.ax:q},
bp(){var s,r,q=this,p=q.ch
if(q.ay>0&&p!=null){if(q.cx)s=p
else s=p===B.b?B.c:B.b
return s}r=q.db
if(r!=null&&!q.dx)return r===B.b?B.c:B.b
return null},
ao(a,b){var s,r,q,p,o=this
o.cy=null
s=o.e
r=a==null
B.a.k(s,new A.aq(a,r?0:b))
if(!r){r=o.d
q=o.b.r
p=r.j(0,a)
p.toString
r.i(0,a,Math.min(q,p+b))
r=r.j(0,a)
r.toString
if(r>=q){o.fr=a
o.w=B.i
B.a.k(s,new A.aF(a))
return}}o.w=B.h},
a7(a){var s,r,q=this
if(q.w===B.i)return
s=a===B.b?B.c:B.b
q.cy=null
q.go=a
q.d.i(0,s,q.b.r)
q.fr=s
q.w=B.i
r=q.e
B.a.k(r,new A.aD())
B.a.k(r,new A.aF(s))},
gaL(){if(this.w===B.h)var s=this.fx||this.db!=null
else s=!1
return s},
aB(a){var s=!1
if(this.gaL())if(!this.fy.H(a)){s=this.x
if(!(a>=0&&a<s.length))return A.b(s,a)
s=A.p(s[a],t.L).length!==0}return s},
ai(a){var s,r,q=this
if(!q.aB(a))throw A.d(A.V("nothing to show"))
s=q.x
if(!(a>=0&&a<s.length))return A.b(s,a)
r=t.L
q.fy.i(0,a,A.p(A.p(s[a],r),r))
B.a.k(q.e,new A.b0())}}
A.dF.prototype={
$1(a){return A.hl(t.M.a(a),this.a)},
$S:0}
A.dE.prototype={
$1(a){return!t.n.a(a).c},
$S:1}
A.dC.prototype={
$1(a){return this.b.al(t.n.a(a))===this.a.a},
$S:1}
A.dD.prototype={
$1(a){return(t.n.a(a).a&1)===0?B.b:B.c},
$S:25}
A.ba.prototype={
gT(){var s,r=this.a
if(r.dx)r=B.r
else{s=this.b
r=r.x
if(!(s>=0&&s<r.length))return A.b(r,s)
s=A.p(r[s],t.L)
r=s}return r},
gaK(){var s,r,q,p,o,n,m,l=this.a,k=l.b
if(l.dy)return null
s=l.db
r=this.b
if(s!==((r&1)===0?B.b:B.c))q=s!=null&&k.Q||this.gbe()
else q=!0
s=B.d.E(r+2,4)
p=l.x
if(!(s<p.length))return A.b(p,s)
o=t.L
n=A.p(p[s],o)
if(q)return n
if(k.as&&l.f===r){r=l.y
if(!(s<r.length))return A.b(r,s)
o=A.p(r[s],o)
if(2>=o.length)return A.b(o,2)
m=o[2]
if(B.a.S(n,m))return A.e([m],t.Y)}return null},
gbe(){var s=this.a,r=!1
if(s.b.z)if(!s.dy)if(s.w===B.f){s=(s.cy.a&1)===0?B.b:B.c
s=s!==((this.b&1)===0?B.b:B.c)}else s=r
else s=r
else s=r
return s},
gc1(){var s,r,q,p,o,n,m=A.he(this.gT(),t.L),l=this.a,k=l.z
if(k!=null)m.k(0,k)
k=this.gaK()
if(k!=null)m.V(0,k)
for(k=A.p(l.Q,t.F),s=k.length,r=0;r<s;++r)for(q=k[r].a,p=q.length,o=0;o<p;++o){n=q[o]
if(!n.c)m.k(0,n.b)}for(l=A.p(l.as,t.n),k=l.length,r=0;r<k;++r){n=l[r]
if(!n.c)m.k(0,n.b)}return m}}
A.y.prototype={
a0(){return"Team."+this.b}}
A.e5.prototype={
$1(a){return A.iG(A.ac(a))},
$S:26};(function aliases(){var s=J.as.prototype
s.bk=s.l})();(function installTearOffs(){var s=hunkHelpers._instance_1u,r=hunkHelpers._static_1
s(A.a2.prototype,"gbR","H",9)
r(A,"io","hR",3)
s(A.cv.prototype,"gbc","c0",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.n,null)
q(A.n,[A.eh,J.cx,A.bR,J.aA,A.c,A.bo,A.r,A.an,A.x,A.dr,A.a7,A.bG,A.c0,A.aM,A.w,A.ab,A.b6,A.bp,A.aN,A.au,A.dH,A.dp,A.dk,A.aG,A.bE,A.bD,A.a9,A.cX,A.d1,A.cb,A.d0,A.c4,A.t,A.ch,A.cp,A.cs,A.dL,A.cV,A.bS,A.d9,A.E,A.bL,A.bf,A.cY,A.aQ,A.cm,A.bV,A.O,A.cv,A.dG,A.b9,A.cP,A.aw,A.d8,A.bU,A.a1,A.K,A.Y,A.bQ,A.dq,A.cu,A.dB,A.ba])
q(J.cx,[J.cz,J.bv,J.by,J.bx,J.bz,J.bw,J.b5])
q(J.by,[J.as,J.j,A.b7,A.bJ])
q(J.as,[J.cN,J.bY,J.ar])
r(J.cy,A.bR)
r(J.de,J.j)
q(J.bw,[J.bu,J.cA])
q(A.c,[A.bg,A.f,A.aI,A.aa,A.c1,A.c3,A.bi])
r(A.aB,A.bg)
r(A.c2,A.aB)
q(A.r,[A.aC,A.a2,A.cZ])
q(A.an,[A.co,A.d6,A.cn,A.cS,A.dg,A.e1,A.e3,A.dm,A.dz,A.dt,A.dv,A.dx,A.dy,A.du,A.dA,A.dS,A.dT,A.dU,A.e7,A.e8,A.d4,A.d5,A.dW,A.dX,A.da,A.db,A.dc,A.ds,A.dF,A.dE,A.dC,A.dD,A.e5])
q(A.co,[A.d7,A.df,A.e2,A.dl,A.dn,A.dM,A.dw,A.dY,A.dd])
q(A.x,[A.bC,A.bX,A.cB,A.cU,A.cQ,A.cW,A.bB,A.ck,A.ai,A.bZ,A.cT,A.be,A.cq])
q(A.f,[A.G,A.X,A.bF,A.a6])
q(A.G,[A.bT,A.a8,A.bP,A.d_])
r(A.bs,A.aI)
q(A.ab,[A.bh,A.aR])
r(A.al,A.bh)
q(A.aR,[A.ag,A.c9])
r(A.bj,A.b6)
r(A.aL,A.bj)
r(A.bq,A.aL)
r(A.J,A.bp)
q(A.au,[A.br,A.ca])
r(A.ap,A.br)
r(A.bM,A.bX)
q(A.cS,[A.cR,A.aZ])
r(A.bA,A.a2)
q(A.bJ,[A.cE,A.b8])
q(A.b8,[A.c5,A.c7])
r(A.c6,A.c5)
r(A.bH,A.c6)
r(A.c8,A.c7)
r(A.bI,A.c8)
q(A.bH,[A.cF,A.cG])
q(A.bI,[A.cH,A.cI,A.cJ,A.cK,A.cL,A.bK,A.cM])
r(A.cc,A.cW)
r(A.aO,A.ca)
r(A.cC,A.bB)
r(A.dh,A.cp)
q(A.cs,[A.dj,A.di])
r(A.dK,A.dL)
q(A.ai,[A.bc,A.cw])
q(A.cV,[A.af,A.Z,A.R,A.aH,A.ao,A.y])
q(A.cn,[A.e0,A.e_])
q(A.a1,[A.L,A.M,A.I,A.S])
q(A.K,[A.b4,A.b1,A.b_,A.bb,A.bO,A.b3,A.bd,A.aq,A.aF,A.b0,A.aD])
s(A.c5,A.t)
s(A.c6,A.w)
s(A.c7,A.t)
s(A.c8,A.w)
s(A.bj,A.ch)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",k:"double",aV:"num",o:"String",l:"bool",bL:"Null",h:"List",n:"Object",C:"Map",D:"JSObject"},mangledNames:{},types:["l(a1)","l(Y)","l(a)","@(@)","~(n?,n?)","l(O)","l(+(a,a))","y(+(a,a))","a()","l(n?)","@(@,o)","@(o)","~(@,@)","l(L)","a(a,Y)","k(O)","h<a>(a)","k(h<+(a,a)>,a,h<y?>)","l(R)","l(Z)","l(K)","~(y,o)","l(C<o,n?>)","~(a,h<aw>)","b9(Y)","y(Y)","o(o)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;winner":a=>b=>b instanceof A.al&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.ag&&a.b(c.a)&&b.b(c.b),"2;points,winner":(a,b)=>c=>c instanceof A.c9&&a.b(c.a)&&b.b(c.b)}}
A.hG(v.typeUniverse,JSON.parse('{"ar":"as","cN":"as","bY":"as","iO":"b7","cz":{"l":[],"q":[]},"bv":{"q":[]},"by":{"D":[]},"as":{"D":[]},"j":{"h":["1"],"f":["1"],"D":[],"c":["1"]},"cy":{"bR":[]},"de":{"j":["1"],"h":["1"],"f":["1"],"D":[],"c":["1"]},"aA":{"B":["1"]},"bw":{"k":[],"aV":[]},"bu":{"k":[],"a":[],"aV":[],"q":[]},"cA":{"k":[],"aV":[],"q":[]},"b5":{"o":[],"q":[]},"bg":{"c":["2"]},"bo":{"B":["2"]},"aB":{"bg":["1","2"],"c":["2"],"c.E":"2"},"c2":{"aB":["1","2"],"bg":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"aC":{"r":["3","4"],"C":["3","4"],"r.K":"3","r.V":"4"},"bC":{"x":[]},"f":{"c":["1"]},"G":{"f":["1"],"c":["1"]},"bT":{"G":["1"],"f":["1"],"c":["1"],"G.E":"1","c.E":"1"},"a7":{"B":["1"]},"aI":{"c":["2"],"c.E":"2"},"bs":{"aI":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"bG":{"B":["2"]},"a8":{"G":["2"],"f":["2"],"c":["2"],"G.E":"2","c.E":"2"},"aa":{"c":["1"],"c.E":"1"},"c0":{"B":["1"]},"c1":{"c":["1"],"c.E":"1"},"aM":{"B":["1"]},"bP":{"G":["1"],"f":["1"],"c":["1"],"G.E":"1","c.E":"1"},"al":{"bh":[],"ab":[]},"ag":{"aR":[],"ab":[]},"c9":{"aR":[],"ab":[]},"bq":{"aL":["1","2"],"bj":["1","2"],"b6":["1","2"],"ch":["1","2"],"C":["1","2"]},"bp":{"C":["1","2"]},"J":{"bp":["1","2"],"C":["1","2"]},"c3":{"c":["1"],"c.E":"1"},"aN":{"B":["1"]},"br":{"au":["1"],"aK":["1"],"f":["1"],"c":["1"]},"ap":{"br":["1"],"au":["1"],"aK":["1"],"f":["1"],"c":["1"]},"bM":{"x":[]},"cB":{"x":[]},"cU":{"x":[]},"an":{"aE":[]},"cn":{"aE":[]},"co":{"aE":[]},"cS":{"aE":[]},"cR":{"aE":[]},"aZ":{"aE":[]},"cQ":{"x":[]},"a2":{"r":["1","2"],"ej":["1","2"],"C":["1","2"],"r.K":"1","r.V":"2"},"X":{"f":["1"],"c":["1"],"c.E":"1"},"aG":{"B":["1"]},"bF":{"f":["1"],"c":["1"],"c.E":"1"},"bE":{"B":["1"]},"a6":{"f":["E<1,2>"],"c":["E<1,2>"],"c.E":"E<1,2>"},"bD":{"B":["E<1,2>"]},"bA":{"a2":["1","2"],"r":["1","2"],"ej":["1","2"],"C":["1","2"],"r.K":"1","r.V":"2"},"aR":{"ab":[]},"bh":{"ab":[]},"b7":{"D":[],"q":[]},"bJ":{"D":[]},"cE":{"D":[],"q":[]},"b8":{"W":["1"],"D":[]},"bH":{"t":["k"],"h":["k"],"W":["k"],"f":["k"],"D":[],"c":["k"],"w":["k"]},"bI":{"t":["a"],"h":["a"],"W":["a"],"f":["a"],"D":[],"c":["a"],"w":["a"]},"cF":{"t":["k"],"h":["k"],"W":["k"],"f":["k"],"D":[],"c":["k"],"w":["k"],"q":[],"t.E":"k","w.E":"k"},"cG":{"t":["k"],"h":["k"],"W":["k"],"f":["k"],"D":[],"c":["k"],"w":["k"],"q":[],"t.E":"k","w.E":"k"},"cH":{"t":["a"],"h":["a"],"W":["a"],"f":["a"],"D":[],"c":["a"],"w":["a"],"q":[],"t.E":"a","w.E":"a"},"cI":{"t":["a"],"h":["a"],"W":["a"],"f":["a"],"D":[],"c":["a"],"w":["a"],"q":[],"t.E":"a","w.E":"a"},"cJ":{"t":["a"],"h":["a"],"W":["a"],"f":["a"],"D":[],"c":["a"],"w":["a"],"q":[],"t.E":"a","w.E":"a"},"cK":{"t":["a"],"h":["a"],"W":["a"],"f":["a"],"D":[],"c":["a"],"w":["a"],"q":[],"t.E":"a","w.E":"a"},"cL":{"t":["a"],"h":["a"],"W":["a"],"f":["a"],"D":[],"c":["a"],"w":["a"],"q":[],"t.E":"a","w.E":"a"},"bK":{"t":["a"],"h":["a"],"W":["a"],"f":["a"],"D":[],"c":["a"],"w":["a"],"q":[],"t.E":"a","w.E":"a"},"cM":{"t":["a"],"h":["a"],"W":["a"],"f":["a"],"D":[],"c":["a"],"w":["a"],"q":[],"t.E":"a","w.E":"a"},"cW":{"x":[]},"cc":{"x":[]},"cb":{"B":["1"]},"bi":{"c":["1"],"c.E":"1"},"aO":{"au":["1"],"aK":["1"],"f":["1"],"c":["1"]},"c4":{"B":["1"]},"r":{"C":["1","2"]},"b6":{"C":["1","2"]},"aL":{"bj":["1","2"],"b6":["1","2"],"ch":["1","2"],"C":["1","2"]},"au":{"aK":["1"],"f":["1"],"c":["1"]},"ca":{"au":["1"],"aK":["1"],"f":["1"],"c":["1"]},"cZ":{"r":["o","@"],"C":["o","@"],"r.K":"o","r.V":"@"},"d_":{"G":["o"],"f":["o"],"c":["o"],"G.E":"o","c.E":"o"},"bB":{"x":[]},"cC":{"x":[]},"k":{"aV":[]},"a":{"aV":[]},"h":{"f":["1"],"c":["1"]},"aK":{"f":["1"],"c":["1"]},"cV":{"b2":[]},"ck":{"x":[]},"bX":{"x":[]},"ai":{"x":[]},"bc":{"x":[]},"cw":{"x":[]},"bZ":{"x":[]},"cT":{"x":[]},"be":{"x":[]},"cq":{"x":[]},"bS":{"x":[]},"bf":{"hj":[]},"cY":{"em":[]},"aQ":{"em":[]},"af":{"b2":[]},"Z":{"b2":[]},"R":{"b2":[]},"aH":{"b2":[]},"L":{"a1":[]},"aq":{"K":[]},"ao":{"b2":[]},"M":{"a1":[]},"I":{"a1":[]},"S":{"a1":[]},"b4":{"K":[]},"b1":{"K":[]},"b_":{"K":[]},"bb":{"K":[]},"bO":{"K":[]},"b3":{"K":[]},"bd":{"K":[]},"aF":{"K":[]},"b0":{"K":[]},"aD":{"K":[]},"y":{"b2":[]},"h9":{"h":["a"],"f":["a"],"c":["a"]},"hp":{"h":["a"],"f":["a"],"c":["a"]},"ho":{"h":["a"],"f":["a"],"c":["a"]},"h7":{"h":["a"],"f":["a"],"c":["a"]},"hm":{"h":["a"],"f":["a"],"c":["a"]},"h8":{"h":["a"],"f":["a"],"c":["a"]},"hn":{"h":["a"],"f":["a"],"c":["a"]},"h5":{"h":["k"],"f":["k"],"c":["k"]},"h6":{"h":["k"],"f":["k"],"c":["k"]}}'))
A.hF(v.typeUniverse,JSON.parse('{"b8":1,"ca":1,"cp":2,"cs":2}'))
var u={c:"max must be in range 0 < max \u2264 2^32, was "}
var t=(function rtii(){var s=A.a4
return{q:s("I"),r:s("af"),L:s("O"),J:s("J<o,n?>"),V:s("f<@>"),C:s("x"),A:s("S"),Z:s("aE"),M:s("a1"),E:s("K"),I:s("ap<Z>"),B:s("aq"),e6:s("c<K>"),hf:s("c<@>"),Y:s("j<O>"),u:s("j<a1>"),aL:s("j<K>"),aa:s("j<h<O>>"),ez:s("j<C<o,n>>"),d:s("j<C<o,n?>>"),cE:s("j<Y>"),fG:s("j<b9>"),v:s("j<+(a,a)>"),eF:s("j<bQ>"),fd:s("j<cP>"),s:s("j<o>"),O:s("j<aw>"),c:s("j<y>"),b:s("j<@>"),t:s("j<a>"),bj:s("j<af?>"),w:s("j<y?>"),e:s("j<a?>"),T:s("bv"),m:s("D"),h:s("ar"),aU:s("W<@>"),x:s("h<O>"),U:s("h<a1>"),gD:s("h<+(a,a)>"),a:s("h<o>"),Q:s("h<aw>"),j:s("h<@>"),bW:s("h<a>"),W:s("h<n?>"),gP:s("h<y?>"),d1:s("aH"),G:s("C<@,@>"),a2:s("C<a,o>"),f:s("C<o,n?>"),p:s("C<a,h<aw>>"),P:s("bL"),K:s("n"),n:s("Y"),D:s("L"),bA:s("M"),gs:s("R"),gT:s("iP"),bQ:s("+()"),R:s("+(a,a)"),F:s("bQ"),cq:s("aK<o>"),N:s("o"),_:s("Z"),H:s("y"),dm:s("q"),ak:s("bY"),hc:s("c1<L>"),ay:s("aM<aq>"),y:s("l"),i:s("k"),z:s("@"),S:s("a"),gU:s("af?"),eH:s("eO<bL>?"),an:s("D?"),k:s("h<@>?"),fF:s("C<@,@>?"),X:s("n?"),dk:s("o?"),l:s("y?"),g:s("d0?"),fQ:s("l?"),cD:s("k?"),h6:s("a?"),cg:s("aV?"),o:s("aV"),cA:s("~(o,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a0=J.cx.prototype
B.a=J.j.prototype
B.d=J.bu.prototype
B.j=J.bw.prototype
B.n=J.b5.prototype
B.a1=J.ar.prototype
B.a2=J.by.prototype
B.N=J.cN.prototype
B.F=J.bY.prototype
B.p=new A.af(0,"easy")
B.G=new A.af(1,"medium")
B.k=new A.af(2,"hard")
B.y=new A.cm()
B.H=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.R=function() {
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
B.W=function(getTagFallback) {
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
B.S=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.V=function(hooks) {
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
B.U=function(hooks) {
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
B.T=function(hooks) {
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
B.I=function(hooks) { return hooks; }

B.J=new A.dh()
B.l=new A.dr()
B.X=new A.cY()
B.O=new A.R("A",7,"ace")
B.v=new A.Z(1,"espadas")
B.K=new A.O(B.O,B.v)
B.e=new A.ao(0,"decision")
B.m=new A.ao(1,"playing")
B.f=new A.ao(2,"raisePending")
B.h=new A.ao(3,"handOver")
B.i=new A.ao(4,"gameOver")
B.a3=new A.di(null)
B.a4=new A.dj(null)
B.u=new A.Z(0,"ouros")
B.w=new A.Z(2,"copas")
B.x=new A.Z(3,"paus")
B.q=s([B.u,B.v,B.w,B.x],A.a4("j<Z>"))
B.C=new A.aH(0,"vira")
B.ad=new A.aH(1,"fixed")
B.a5=s([B.C,B.ad],A.a4("j<aH>"))
B.a6=s([B.p,B.G,B.k],A.a4("j<af>"))
B.b=new A.y(0,"a")
B.c=new A.y(1,"b")
B.a7=s([B.b,B.c],t.c)
B.z=s(["Truco","Seis","Nove","Doze"],t.s)
B.a8=s(["accept","fold","raise"],t.s)
B.A=s([],A.a4("j<cm>"))
B.r=s([],t.Y)
B.t=s([],t.u)
B.aK=s([],t.d)
B.a9=s([],t.b)
B.aa=s([],t.v)
B.ab=s([1,3,6,9,12],t.t)
B.Q=new A.R("4",0,"four")
B.ap=new A.R("5",1,"five")
B.P=new A.R("6",2,"six")
B.E=new A.R("7",3,"seven")
B.aq=new A.R("Q",4,"queen")
B.an=new A.R("J",5,"jack")
B.ao=new A.R("K",6,"king")
B.ar=new A.R("2",8,"two")
B.am=new A.R("3",9,"three")
B.B=s([B.Q,B.ap,B.P,B.E,B.aq,B.an,B.ao,B.O,B.ar,B.am],A.a4("j<R>"))
B.Y=new A.O(B.E,B.u)
B.Z=new A.O(B.E,B.w)
B.a_=new A.O(B.Q,B.x)
B.ac=s([B.Y,B.K,B.Z,B.a_],t.Y)
B.al={game_casal_maior:0,game_casal_menor:1,game_casal_preto:2,game_casal_vermelho:3}
B.av=new A.ap([B.x,B.w],t.I)
B.au=new A.ap([B.u,B.v],t.I)
B.aw=new A.ap([B.v,B.x],t.I)
B.ax=new A.ap([B.u,B.w],t.I)
B.ae=new A.J(B.al,[B.av,B.au,B.aw,B.ax],A.a4("J<o,aK<Z>>"))
B.D={}
B.af=new A.J(B.D,[],A.a4("J<a,O>"))
B.L=new A.J(B.D,[],A.a4("J<a,h<n?>>"))
B.M=new A.J(B.D,[],A.a4("J<a,o>"))
B.o={t:0}
B.ag=new A.J(B.o,["draw-end"],t.J)
B.ah=new A.J(B.o,["reveal-end"],t.J)
B.ai=new A.J(B.o,["bots-reveal"],t.J)
B.aj=new A.J(B.o,["next"],t.J)
B.ak=new A.J(B.o,["draw"],t.J)
B.as=new A.al(B.b)
B.at=new A.al(B.c)
B.ay=A.ad("iK")
B.az=A.ad("iL")
B.aA=A.ad("h5")
B.aB=A.ad("h6")
B.aC=A.ad("h7")
B.aD=A.ad("h8")
B.aE=A.ad("h9")
B.aF=A.ad("n")
B.aG=A.ad("hm")
B.aH=A.ad("hn")
B.aI=A.ad("ho")
B.aJ=A.ad("hp")})();(function staticFields(){$.dJ=null
$.a0=A.e([],A.a4("j<n>"))
$.eX=null
$.eL=null
$.eK=null
$.fw=null
$.ft=null
$.fy=null
$.dV=null
$.e4=null
$.eD=null
$.dN=A.e([],A.a4("j<h<n>?>"))})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"iN","fB",()=>A.dZ("_$dart_dartClosure"))
s($,"iM","eI",()=>A.dZ("_$dart_dartClosure_dartJSInterop"))
s($,"j0","fM",()=>A.e([new J.cy()],A.a4("j<bR>")))
s($,"iQ","fC",()=>A.ak(A.dI({
toString:function(){return"$receiver$"}})))
s($,"iR","fD",()=>A.ak(A.dI({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"iS","fE",()=>A.ak(A.dI(null)))
s($,"iT","fF",()=>A.ak(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"iW","fI",()=>A.ak(A.dI(void 0)))
s($,"iX","fJ",()=>A.ak(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"iV","fH",()=>A.ak(A.f3(null)))
s($,"iU","fG",()=>A.ak(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"iZ","fL",()=>A.ak(A.f3(void 0)))
s($,"iY","fK",()=>A.ak(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"j_","e9",()=>A.eG(B.aF))
s($,"j1","ea",()=>{var r,q,p,o=[]
for(r=0;r<10;++r){q=B.B[r]
for(p=0;p<4;++p)o.push(A.fV(q,B.q[p]))}return A.p(o,t.L)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.b7,SharedArrayBuffer:A.b7,ArrayBufferView:A.bJ,DataView:A.cE,Float32Array:A.cF,Float64Array:A.cG,Int16Array:A.cH,Int32Array:A.cI,Int8Array:A.cJ,Uint16Array:A.cK,Uint32Array:A.cL,Uint8ClampedArray:A.bK,CanvasPixelArray:A.bK,Uint8Array:A.cM})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.b8.$nativeSuperclassTag="ArrayBufferView"
A.c5.$nativeSuperclassTag="ArrayBufferView"
A.c6.$nativeSuperclassTag="ArrayBufferView"
A.bH.$nativeSuperclassTag="ArrayBufferView"
A.c7.$nativeSuperclassTag="ArrayBufferView"
A.c8.$nativeSuperclassTag="ArrayBufferView"
A.bI.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.iD
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()