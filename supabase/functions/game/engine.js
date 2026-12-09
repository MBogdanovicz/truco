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
if(a[b]!==s){A.iY(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.eJ(b)
return new s(c,this)}:function(){if(s===null)s=A.eJ(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.eJ(a).prototype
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
eQ(a,b,c,d){return{i:a,p:b,e:c,x:d}},
eL(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.eO==null){A.iN()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.d(A.fi("Return interceptor for "+A.v(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.dQ
if(o==null)o=$.dQ=A.e7(n)
p=q[o]}if(p!=null)return p
p=A.iS(a)
if(p!=null)return p
if(typeof a=="function")return B.a1
s=Object.getPrototypeOf(a)
if(s==null)return B.N
if(s===Object.prototype)return B.N
if(typeof q=="function"){o=$.dQ
if(o==null)o=$.dQ=A.e7(n)
Object.defineProperty(q,o,{value:B.H,enumerable:false,writable:true,configurable:true})
return B.H}return B.H},
f1(a,b){if(a<0||a>4294967295)throw A.d(A.aM(a,0,4294967295,"length",null))
return J.ho(new Array(a),b)},
ep(a,b){if(a<0)throw A.d(A.d9("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
eo(a,b){if(a<0)throw A.d(A.d9("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
ho(a,b){var s=A.e(a,b.h("j<0>"))
s.$flags=1
return s},
az(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bA.prototype
return J.cH.prototype}if(typeof a=="string")return J.b9.prototype
if(a==null)return J.bB.prototype
if(typeof a=="boolean")return J.cG.prototype
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.at.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bD.prototype
return a}if(a instanceof A.o)return a
return J.eL(a)},
d8(a){if(typeof a=="string")return J.b9.prototype
if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.at.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bD.prototype
return a}if(a instanceof A.o)return a
return J.eL(a)},
cq(a){if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.at.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bD.prototype
return a}if(a instanceof A.o)return a
return J.eL(a)},
F(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.az(a).C(a,b)},
ag(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.iQ(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.d8(a).j(a,b)},
h0(a,b,c){return J.cq(a).i(a,b,c)},
ek(a,b){return J.cq(a).k(a,b)},
h1(a,b){return J.cq(a).T(a,b)},
el(a,b){return J.cq(a).M(a,b)},
aj(a){return J.az(a).gB(a)},
h2(a){return J.d8(a).gt(a)},
h3(a){return J.cq(a).gv(a)},
aB(a){return J.cq(a).gq(a)},
b1(a){return J.d8(a).gm(a)},
h4(a){return J.az(a).gF(a)},
cr(a){return J.az(a).l(a)},
cE:function cE(){},
cG:function cG(){},
bB:function bB(){},
bE:function bE(){},
au:function au(){},
cT:function cT(){},
c3:function c3(){},
at:function at(){},
bD:function bD(){},
bF:function bF(){},
j:function j(a){this.$ti=a},
cF:function cF(){},
dk:function dk(a){this.$ti=a},
aC:function aC(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bC:function bC(){},
bA:function bA(){},
cH:function cH(){},
b9:function b9(){}},A={eq:function eq(){},
eY(a,b,c){if(t.V.b(a))return new A.c8(a,b.h("@<0>").D(c).h("c8<1,2>"))
return new A.aD(a,b.h("@<0>").D(c).h("aD<1,2>"))},
hp(a){return new A.bI("Field '"+a+"' has not been initialized.")},
aw(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
eB(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
iA(a,b,c){return a},
eP(a){var s,r
for(s=$.a3.length,r=0;r<s;++r)if(a===$.a3[r])return!0
return!1},
eA(a,b,c,d){A.ey(b,"start")
if(c!=null){A.ey(c,"end")
if(b>c)A.X(A.aM(b,0,c,"start",null))}return new A.bZ(a,b,c,d.h("bZ<0>"))},
f7(a,b,c,d){if(t.V.b(a))return new A.by(a,b,c.h("@<0>").D(d).h("by<1,2>"))
return new A.aL(a,b,c.h("@<0>").D(d).h("aL<1,2>"))},
bz(){return new A.bi("No element")},
f0(){return new A.bi("Too many elements")},
bk:function bk(){},
bt:function bt(a,b){this.a=a
this.$ti=b},
aD:function aD(a,b){this.a=a
this.$ti=b},
c8:function c8(a,b){this.a=a
this.$ti=b},
aE:function aE(a,b){this.a=a
this.$ti=b},
dd:function dd(a,b){this.a=a
this.b=b},
dc:function dc(a){this.a=a},
bI:function bI(a){this.a=a},
dx:function dx(){},
f:function f(){},
K:function K(){},
bZ:function bZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
ab:function ab(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aL:function aL(a,b,c){this.a=a
this.b=b
this.$ti=c},
by:function by(a,b,c){this.a=a
this.b=b
this.$ti=c},
bM:function bM(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
ac:function ac(a,b,c){this.a=a
this.b=b
this.$ti=c},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
c6:function c6(a,b,c){this.a=a
this.b=b
this.$ti=c},
c7:function c7(a,b){this.a=a
this.$ti=b},
aP:function aP(a,b){this.a=a
this.$ti=b},
w:function w(){},
bV:function bV(a,b){this.a=a
this.$ti=b},
bw(a,b,c){var s,r,q,p,o,n,m,l=A.a_(a.gH(),!0,b),k=l.length,j=0
for(;;){if(!(j<k)){s=!0
break}r=l[j]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++j}if(s){q={}
for(p=0,j=0;j<l.length;l.length===k||(0,A.C)(l),++j,p=o){r=l[j]
c.a(a.j(0,r))
o=p+1
q[r]=p}n=A.a_(a.ga0(),!0,c)
m=new A.J(q,n,b.h("@<0>").D(c).h("J<1,2>"))
m.$keys=l
return m}return new A.bv(A.hq(a,b,c),b.h("@<0>").D(c).h("bv<1,2>"))},
hf(){throw A.d(A.c5("Cannot modify constant Set"))},
fO(a){var s=A.fN(a)
if(s!=null)return s
return"minified:"+a},
iQ(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
v(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cr(a)
return s},
bT(a){var s,r=$.f8
if(r==null)r=$.f8=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
cU(a){var s,r,q,p
if(a instanceof A.o)return A.a2(A.ao(a),null)
s=J.az(a)
if(s===B.a0||s===B.a2||t.ak.b(a)){r=B.I(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.a2(A.ao(a),null)},
f9(a){var s,r,q
if(a==null||typeof a=="number"||A.eG(a))return J.cr(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ap)return a.l(0)
if(a instanceof A.V)return a.be(!0)
s=$.h_()
for(r=0;r<1;++r){q=s[r].cq(a)
if(q!=null)return q}return"Instance of '"+A.cU(a)+"'"},
R(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.d.bd(s,10)|55296)>>>0,s&1023|56320)}throw A.d(A.aM(a,0,1114111,null,null))},
b(a,b){if(a==null)J.b1(a)
throw A.d(A.eK(a,b))},
eK(a,b){var s,r="index"
if(!A.eH(b))return new A.ak(!0,b,r,null)
s=J.b1(a)
if(b<0||b>=s)return A.em(b,s,a,r)
return A.ex(b,r)},
ix(a){return new A.ak(!0,a,null,null)},
d(a){return A.Q(a,new Error())},
Q(a,b){var s
if(a==null)a=new A.c2()
b.dartException=a
s=A.iZ
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
iZ(){return J.cr(this.dartException)},
X(a,b){throw A.Q(a,b==null?new Error():b)},
aA(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.X(A.i3(a,b,c),s)},
i3(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.c4("'"+s+"': Cannot "+o+" "+l+k+n)},
C(a){throw A.d(A.Y(a))},
al(a){var s,r,q,p,o,n
a=A.iV(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.e([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.dN(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
dO(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
fh(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
er(a,b){var s=b==null,r=s?null:b.method
return new A.cI(a,r,s?null:b.receiver)},
eS(a){if(a==null)return new A.dv(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.b0(a,a.dartException)
return A.iw(a)},
b0(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
iw(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.d.bd(r,16)&8191)===10)switch(q){case 438:return A.b0(a,A.er(A.v(s)+" (Error "+q+")",null))
case 445:case 5007:A.v(s)
return A.b0(a,new A.bS())}}if(a instanceof TypeError){p=$.fQ()
o=$.fR()
n=$.fS()
m=$.fT()
l=$.fW()
k=$.fX()
j=$.fV()
$.fU()
i=$.fZ()
h=$.fY()
g=p.V(s)
if(g!=null)return A.b0(a,A.er(A.W(s),g))
else{g=o.V(s)
if(g!=null){g.method="call"
return A.b0(a,A.er(A.W(s),g))}else if(n.V(s)!=null||m.V(s)!=null||l.V(s)!=null||k.V(s)!=null||j.V(s)!=null||m.V(s)!=null||i.V(s)!=null||h.V(s)!=null){A.W(s)
return A.b0(a,new A.bS())}}return A.b0(a,new A.d_(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bY()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.b0(a,new A.ak(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bY()
return a},
eR(a){if(a==null)return J.aj(a)
if(typeof a=="object")return A.bT(a)
return J.aj(a)},
iB(a){if(typeof a=="number")return B.k.gB(a)
if(a instanceof A.d7)return A.bT(a)
if(a instanceof A.V)return a.gB(a)
return A.eR(a)},
iH(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
ib(a,b,c,d,e,f){t.Z.a(a)
switch(A.y(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.dP("Unsupported number of arguments for wrapped closure"))},
iC(a,b){var s=a.$identity
if(!!s)return s
s=A.iD(a,b)
a.$identity=s
return s},
iD(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.ib)},
he(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cX().constructor.prototype):Object.create(new A.b2(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.eZ(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.ha(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.eZ(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
ha(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.h6)}throw A.d("Error in functionType of tearoff")},
hb(a,b,c,d){var s=A.eX
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
eZ(a,b,c,d){if(c)return A.hd(a,b,d)
return A.hb(b.length,d,a,b)},
hc(a,b,c,d){var s=A.eX,r=A.h7
switch(b?-1:a){case 0:throw A.d(new A.cW("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
hd(a,b,c){var s,r
if($.eV==null)$.eV=A.eU("interceptor")
if($.eW==null)$.eW=A.eU("receiver")
s=b.length
r=A.hc(s,c,a,b)
return r},
eJ(a){return A.he(a)},
h6(a,b){return A.co(v.typeUniverse,A.ao(a.a),b)},
eX(a){return a.a},
h7(a){return a.b},
eU(a){var s,r,q,p=new A.b2("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.d(A.d9("Field name "+a+" not found."))},
e7(a){return v.getIsolateTag(a)},
iS(a){var s,r,q,p,o,n=A.W($.fK.$1(a)),m=$.e3[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.ed[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fz($.fI.$2(a,n))
if(q!=null){m=$.e3[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.ed[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.ef(s)
$.e3[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.ed[n]=s
return s}if(p==="-"){o=A.ef(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.fL(a,s)
if(p==="*")throw A.d(A.fi(n))
if(v.leafTags[n]===true){o=A.ef(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.fL(a,s)},
fL(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.eQ(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
ef(a){return J.eQ(a,!1,null,!!a.$iZ)},
iU(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.ef(s)
else return J.eQ(s,c,null,null)},
iN(){if(!0===$.eO)return
$.eO=!0
A.iO()},
iO(){var s,r,q,p,o,n,m,l
$.e3=Object.create(null)
$.ed=Object.create(null)
A.iM()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.fM.$1(o)
if(n!=null){m=A.iU(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
iM(){var s,r,q,p,o,n,m=B.R()
m=A.br(B.S,A.br(B.T,A.br(B.J,A.br(B.J,A.br(B.U,A.br(B.V,A.br(B.W(B.I),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.fK=new A.ea(p)
$.fI=new A.eb(o)
$.fM=new A.ec(n)},
br(a,b){return a(b)||b},
iF(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iV(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
an:function an(a){this.a=a},
ai:function ai(a,b){this.a=a
this.b=b},
bn:function bn(a,b){this.a=a
this.b=b},
cg:function cg(a,b){this.a=a
this.b=b},
aV:function aV(a,b){this.a=a
this.b=b},
ch:function ch(a,b,c){this.a=a
this.b=b
this.c=c},
bv:function bv(a,b){this.a=a
this.$ti=b},
bu:function bu(){},
J:function J(a,b,c){this.a=a
this.b=b
this.$ti=c},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
aR:function aR(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bx:function bx(){},
ar:function ar(a,b){this.a=a
this.$ti=b},
bX:function bX(){},
dN:function dN(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bS:function bS(){},
cI:function cI(a,b,c){this.a=a
this.b=b
this.c=c},
d_:function d_(a){this.a=a},
dv:function dv(a){this.a=a},
ap:function ap(){},
cv:function cv(){},
cw:function cw(){},
cY:function cY(){},
cX:function cX(){},
b2:function b2(a,b){this.a=a
this.b=b},
cW:function cW(a){this.a=a},
a5:function a5(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dm:function dm(a,b){this.a=a
this.b=b},
dl:function dl(a){this.a=a},
dr:function dr(a,b){this.a=a
this.b=b
this.c=null},
aa:function aa(a,b){this.a=a
this.$ti=b},
aI:function aI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aJ:function aJ(a,b){this.a=a
this.$ti=b},
bK:function bK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a9:function a9(a,b){this.a=a
this.$ti=b},
bJ:function bJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bG:function bG(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ea:function ea(a){this.a=a},
eb:function eb(a){this.a=a},
ec:function ec(a){this.a=a},
V:function V(){},
am:function am(){},
bl:function bl(){},
bm:function bm(){},
bb:function bb(){},
bP:function bP(){},
cK:function cK(){},
bc:function bc(){},
bN:function bN(){},
bO:function bO(){},
cL:function cL(){},
cM:function cM(){},
cN:function cN(){},
cO:function cO(){},
cP:function cP(){},
cQ:function cQ(){},
cR:function cR(){},
bQ:function bQ(){},
cS:function cS(){},
cc:function cc(){},
cd:function cd(){},
ce:function ce(){},
cf:function cf(){},
ez(a,b){var s=b.c
return s==null?b.c=A.cm(a,"f_",[b.x]):s},
fb(a){var s=a.w
if(s===6||s===7)return A.fb(a.x)
return s===11||s===12},
hu(a){return a.as},
a8(a){return A.dW(v.typeUniverse,a,!1)},
aX(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.aX(a1,s,a3,a4)
if(r===s)return a2
return A.fq(a1,r,!0)
case 7:s=a2.x
r=A.aX(a1,s,a3,a4)
if(r===s)return a2
return A.fp(a1,r,!0)
case 8:q=a2.y
p=A.bq(a1,q,a3,a4)
if(p===q)return a2
return A.cm(a1,a2.x,p)
case 9:o=a2.x
n=A.aX(a1,o,a3,a4)
m=a2.y
l=A.bq(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.eD(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bq(a1,j,a3,a4)
if(i===j)return a2
return A.fr(a1,k,i)
case 11:h=a2.x
g=A.aX(a1,h,a3,a4)
f=a2.y
e=A.it(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.fo(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bq(a1,d,a3,a4)
o=a2.x
n=A.aX(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.eE(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.d(A.ct("Attempted to substitute unexpected RTI kind "+a0))}},
bq(a,b,c,d){var s,r,q,p,o=b.length,n=A.dX(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aX(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
iu(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.dX(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aX(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
it(a,b,c,d){var s,r=b.a,q=A.bq(a,r,c,d),p=b.b,o=A.bq(a,p,c,d),n=b.c,m=A.iu(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.d2()
s.a=q
s.b=o
s.c=m
return s},
e(a,b){a[v.arrayRti]=b
return a},
fJ(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.iK(s)
return a.$S()}return null},
iP(a,b){var s
if(A.fb(b))if(a instanceof A.ap){s=A.fJ(a)
if(s!=null)return s}return A.ao(a)},
ao(a){if(a instanceof A.o)return A.i(a)
if(Array.isArray(a))return A.x(a)
return A.eF(J.az(a))},
x(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
i(a){var s=a.$ti
return s!=null?s:A.eF(a)},
eF(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.ia(a,s)},
ia(a,b){var s=a instanceof A.ap?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.hU(v.typeUniverse,s.name)
b.$ccache=r
return r},
iK(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.dW(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
iJ(a){return A.aY(A.i(a))},
eI(a){var s
if(a instanceof A.V)return A.iG(a.$r,a.ad())
s=a instanceof A.ap?A.fJ(a):null
if(s!=null)return s
if(t.dm.b(a))return J.h4(a).a
if(Array.isArray(a))return A.x(a)
return A.ao(a)},
aY(a){var s=a.r
return s==null?a.r=new A.d7(a):s},
iG(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.b(q,0)
s=A.co(v.typeUniverse,A.eI(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.b(q,r)
s=A.ft(v.typeUniverse,s,A.eI(q[r]))}return A.co(v.typeUniverse,s,a)},
af(a){return A.aY(A.dW(v.typeUniverse,a,!1))},
i9(a){var s=this
s.b=A.is(s)
return s.b(a)},
is(a){var s,r,q,p,o
if(a===t.K)return A.ii
if(A.aZ(a))return A.im
s=a.w
if(s===6)return A.i7
if(s===1)return A.fE
if(s===7)return A.ic
r=A.ir(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aZ)){a.f="$i"+q
if(q==="h")return A.ig
if(a===t.m)return A.ie
return A.il}}else if(s===10){p=A.iF(a.x,a.y)
o=p==null?A.fE:p
return o==null?A.fy(o):o}return A.i5},
ir(a){if(a.w===8){if(a===t.S)return A.eH
if(a===t.i||a===t.o)return A.ih
if(a===t.N)return A.ik
if(a===t.y)return A.eG}return null},
i8(a){var s=this,r=A.i4
if(A.aZ(s))r=A.i0
else if(s===t.K)r=A.fy
else if(A.bs(s)){r=A.i6
if(s===t.h6)r=A.fw
else if(s===t.dk)r=A.fz
else if(s===t.fQ)r=A.aW
else if(s===t.cg)r=A.dY
else if(s===t.cD)r=A.hY
else if(s===t.an)r=A.i_}else if(s===t.S)r=A.y
else if(s===t.N)r=A.W
else if(s===t.y)r=A.hW
else if(s===t.o)r=A.fx
else if(s===t.i)r=A.hX
else if(s===t.m)r=A.hZ
s.a=r
return s.a(a)},
i5(a){var s=this
if(a==null)return A.bs(s)
return A.iR(v.typeUniverse,A.iP(a,s),s)},
i7(a){if(a==null)return!0
return this.x.b(a)},
il(a){var s,r=this
if(a==null)return A.bs(r)
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.az(a)[s]},
ig(a){var s,r=this
if(a==null)return A.bs(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.az(a)[s]},
ie(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
fD(a){if(typeof a=="object"){if(a instanceof A.o)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
i4(a){var s=this
if(a==null){if(A.bs(s))return a}else if(s.b(a))return a
throw A.Q(A.fA(a,s),new Error())},
i6(a){var s=this
if(a==null||s.b(a))return a
throw A.Q(A.fA(a,s),new Error())},
fA(a,b){return new A.ck("TypeError: "+A.fj(a,A.a2(b,null)))},
fj(a,b){return A.cA(a)+": type '"+A.a2(A.eI(a),null)+"' is not a subtype of type '"+b+"'"},
a7(a,b){return new A.ck("TypeError: "+A.fj(a,b))},
ic(a){var s=this
return s.x.b(a)||A.ez(v.typeUniverse,s).b(a)},
ii(a){return a!=null},
fy(a){if(a!=null)return a
throw A.Q(A.a7(a,"Object"),new Error())},
im(a){return!0},
i0(a){return a},
fE(a){return!1},
eG(a){return!0===a||!1===a},
hW(a){if(!0===a)return!0
if(!1===a)return!1
throw A.Q(A.a7(a,"bool"),new Error())},
aW(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.Q(A.a7(a,"bool?"),new Error())},
hX(a){if(typeof a=="number")return a
throw A.Q(A.a7(a,"double"),new Error())},
hY(a){if(typeof a=="number")return a
if(a==null)return a
throw A.Q(A.a7(a,"double?"),new Error())},
eH(a){return typeof a=="number"&&Math.floor(a)===a},
y(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.Q(A.a7(a,"int"),new Error())},
fw(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.Q(A.a7(a,"int?"),new Error())},
ih(a){return typeof a=="number"},
fx(a){if(typeof a=="number")return a
throw A.Q(A.a7(a,"num"),new Error())},
dY(a){if(typeof a=="number")return a
if(a==null)return a
throw A.Q(A.a7(a,"num?"),new Error())},
ik(a){return typeof a=="string"},
W(a){if(typeof a=="string")return a
throw A.Q(A.a7(a,"String"),new Error())},
fz(a){if(typeof a=="string")return a
if(a==null)return a
throw A.Q(A.a7(a,"String?"),new Error())},
hZ(a){if(A.fD(a))return a
throw A.Q(A.a7(a,"JSObject"),new Error())},
i_(a){if(a==null)return a
if(A.fD(a))return a
throw A.Q(A.a7(a,"JSObject?"),new Error())},
fF(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.a2(a[q],b)
return s},
iq(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.fF(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.a2(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
fB(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.a2(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.a2(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.a2(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.a2(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.a2(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
a2(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.a2(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.a2(a.x,b)+">"
if(l===8){p=A.iv(a.x)
o=a.y
return o.length>0?p+("<"+A.fF(o,b)+">"):p}if(l===10)return A.iq(a,b)
if(l===11)return A.fB(a,b,null)
if(l===12)return A.fB(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.b(b,n)
return b[n]}return"?"},
iv(a){var s=A.fN(a)
if(s!=null)return s
return"minified:"+a},
hV(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
hU(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.dW(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cn(a,5,"#")
q=A.dX(s)
for(p=0;p<s;++p)q[p]=r
o=A.cm(a,b,q)
n[b]=o
return o}else return m},
hT(a,b){return A.fu(a.tR,b)},
hS(a,b){return A.fu(a.eT,b)},
dW(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.fs(a,null,b,!1)
r.set(b,s)
return s},
co(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.fs(a,b,c,!0)
q.set(c,r)
return r},
ft(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.eD(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
fs(a,b,c,d){return A.hL(A.hF(a,b,c,d))},
ay(a,b){b.a=A.i8
b.b=A.i9
return b},
cn(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ad(null,null)
s.w=b
s.as=c
r=A.ay(a,s)
a.eC.set(c,r)
return r},
fq(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.hQ(a,b,r,c)
a.eC.set(r,s)
return s},
hQ(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aZ(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.bs(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.ad(null,null)
q.w=6
q.x=b
q.as=c
return A.ay(a,q)},
fp(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.hO(a,b,r,c)
a.eC.set(r,s)
return s},
hO(a,b,c,d){var s,r
if(d){s=b.w
if(A.aZ(b)||b===t.K)return b
else if(s===1)return A.cm(a,"f_",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.ad(null,null)
r.w=7
r.x=b
r.as=c
return A.ay(a,r)},
hR(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ad(null,null)
s.w=13
s.x=b
s.as=q
r=A.ay(a,s)
a.eC.set(q,r)
return r},
cl(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
hN(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cm(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cl(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ad(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.ay(a,r)
a.eC.set(p,q)
return q},
eD(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cl(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ad(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.ay(a,o)
a.eC.set(q,n)
return n},
fr(a,b,c){var s,r,q="+"+(b+"("+A.cl(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ad(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.ay(a,s)
a.eC.set(q,r)
return r},
fo(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cl(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cl(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.hN(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ad(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.ay(a,p)
a.eC.set(r,o)
return o},
eE(a,b,c,d){var s,r=b.as+("<"+A.cl(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.hP(a,b,c,r,d)
a.eC.set(r,s)
return s},
hP(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.dX(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aX(a,b,r,0)
m=A.bq(a,c,r,0)
return A.eE(a,n,m,c!==m)}}l=new A.ad(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.ay(a,l)},
hF(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
hL(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.hH(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.fl(a,r,l,k,!1)
else if(q===46)r=A.fl(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.aT(a.u,a.e,k.pop()))
break
case 94:k.push(A.hR(a.u,k.pop()))
break
case 35:k.push(A.cn(a.u,5,"#"))
break
case 64:k.push(A.cn(a.u,2,"@"))
break
case 126:k.push(A.cn(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.hJ(a,k)
break
case 38:A.hI(a,k)
break
case 63:p=a.u
k.push(A.fq(p,A.aT(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.fp(p,A.aT(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.hG(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.fm(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.hM(a.u,a.e,o)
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
return A.aT(a.u,a.e,m)},
hH(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
fl(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.hV(s,o.x)[p]
if(n==null)A.X('No "'+p+'" in "'+A.hu(o)+'"')
d.push(A.co(s,o,n))}else d.push(p)
return m},
hJ(a,b){var s,r=a.u,q=A.fk(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cm(r,p,q))
else{s=A.aT(r,a.e,p)
switch(s.w){case 11:b.push(A.eE(r,s,q,a.n))
break
default:b.push(A.eD(r,s,q))
break}}},
hG(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.fk(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.aT(p,a.e,o)
q=new A.d2()
q.a=s
q.b=n
q.c=m
b.push(A.fo(p,r,q))
return
case-4:b.push(A.fr(p,b.pop(),s))
return
default:throw A.d(A.ct("Unexpected state under `()`: "+A.v(o)))}},
hI(a,b){var s=b.pop()
if(0===s){b.push(A.cn(a.u,1,"0&"))
return}if(1===s){b.push(A.cn(a.u,4,"1&"))
return}throw A.d(A.ct("Unexpected extended operation "+A.v(s)))},
fk(a,b){var s=b.splice(a.p)
A.fm(a.u,a.e,s)
a.p=b.pop()
return s},
aT(a,b,c){if(typeof c=="string")return A.cm(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.hK(a,b,c)}else return c},
fm(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.aT(a,b,c[s])},
hM(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.aT(a,b,c[s])},
hK(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.d(A.ct("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.d(A.ct("Bad index "+c+" for "+b.l(0)))},
iR(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.N(a,b,null,c,null)
r.set(c,s)}return s},
N(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aZ(d))return!0
s=b.w
if(s===4)return!0
if(A.aZ(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.N(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.N(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.N(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.N(a,b.x,c,d,e))return!1
return A.N(a,A.ez(a,b),c,d,e)}if(s===6)return A.N(a,p,c,d,e)&&A.N(a,b.x,c,d,e)
if(q===7){if(A.N(a,b,c,d.x,e))return!0
return A.N(a,b,c,A.ez(a,d),e)}if(q===6)return A.N(a,b,c,p,e)||A.N(a,b,c,d.x,e)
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
if(!A.N(a,j,c,i,e)||!A.N(a,i,e,j,c))return!1}return A.fC(a,b.x,c,d.x,e)}if(q===11){if(b===t.h)return!0
if(p)return!1
return A.fC(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.id(a,b,c,d,e)}if(o&&q===10)return A.ij(a,b,c,d,e)
return!1},
fC(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.N(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.N(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.N(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.N(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.N(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
id(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.co(a,b,r[o])
return A.fv(a,p,null,c,d.y,e)}return A.fv(a,b.y,null,c,d.y,e)},
fv(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.N(a,b[s],d,e[s],f))return!1
return!0},
ij(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.N(a,r[s],c,q[s],e))return!1
return!0},
bs(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aZ(a))if(s!==6)r=s===7&&A.bs(a.x)
return r},
aZ(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
fu(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
dX(a){return a>0?new Array(a):v.typeUniverse.sEA},
ad:function ad(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
d2:function d2(){this.c=this.b=this.a=null},
d7:function d7(a){this.a=a},
d1:function d1(){},
ck:function ck(a){this.a=a},
fn(a,b,c){return 0},
cj:function cj(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bo:function bo(a,b){this.a=a
this.$ti=b},
f3(a,b){return new A.a5(a.h("@<0>").D(b).h("a5<1,2>"))},
T(a,b,c){return b.h("@<0>").D(c).h("es<1,2>").a(A.iH(a,new A.a5(b.h("@<0>").D(c).h("a5<1,2>"))))},
m(a,b){return new A.a5(a.h("@<0>").D(b).h("a5<1,2>"))},
f4(a){return new A.aS(a.h("aS<0>"))},
bL(a){return new A.aS(a.h("aS<0>"))},
eC(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
hq(a,b,c){var s=A.f3(b,c)
a.N(0,new A.ds(s,b,c))
return s},
et(a,b,c){var s=A.f3(b,c)
s.T(0,a)
return s},
hr(a,b){var s=A.f4(b)
s.T(0,a)
return s},
eu(a){var s,r
if(A.eP(a))return"{...}"
s=new A.bj("")
try{r={}
B.a.k($.a3,a)
s.a+="{"
r.a=!0
a.N(0,new A.du(r,s))
s.a+="}"}finally{if(0>=$.a3.length)return A.b($.a3,-1)
$.a3.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
aS:function aS(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
d6:function d6(a){this.a=a
this.c=this.b=null},
c9:function c9(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
ds:function ds(a,b,c){this.a=a
this.b=b
this.c=c},
u:function u(){},
q:function q(){},
dt:function dt(a){this.a=a},
du:function du(a,b){this.a=a
this.b=b},
ca:function ca(a,b){this.a=a
this.$ti=b},
cb:function cb(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cp:function cp(){},
ba:function ba(){},
aO:function aO(a,b){this.a=a
this.$ti=b},
av:function av(){},
ci:function ci(){},
bp:function bp(){},
ip(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.eS(r)
q=String(s)
throw A.d(new A.df(q))}q=A.dZ(p)
return q},
dZ(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.d4(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.dZ(a[s])
return a},
f2(a,b,c){return new A.bH(a,b)},
i2(a){return a.S()},
hD(a,b){return new A.dS(a,[],A.iE())},
hE(a,b,c){var s,r=new A.bj(""),q=A.hD(r,b)
q.al(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
d4:function d4(a,b){this.a=a
this.b=b
this.c=null},
dR:function dR(a){this.a=a},
d5:function d5(a){this.a=a},
cx:function cx(){},
cz:function cz(){},
bH:function bH(a,b){this.a=a
this.b=b},
cJ:function cJ(a,b){this.a=a
this.b=b},
dn:function dn(){},
dq:function dq(a){this.b=a},
dp:function dp(a){this.a=a},
dT:function dT(){},
dU:function dU(a,b){this.a=a
this.b=b},
dS:function dS(a,b,c){this.c=a
this.a=b
this.b=c},
f5(a,b,c,d){var s,r=c?J.ep(a,d):J.f1(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
a_(a,b,c){var s,r=A.e([],c.h("j<0>"))
for(s=J.aB(a);s.n();)B.a.k(r,c.a(s.gp()))
if(b)return r
r.$flags=1
return r},
a6(a,b){var s,r
if(Array.isArray(a))return A.e(a.slice(0),b.h("j<0>"))
s=A.e([],b.h("j<0>"))
for(r=J.aB(a);r.n();)B.a.k(s,r.gp())
return s},
hs(a,b,c){var s,r=J.ep(a,c)
for(s=0;s<a;++s)B.a.i(r,s,b.$1(s))
return r},
l(a,b){var s=A.a_(a,!1,b)
s.$flags=3
return s},
fd(a,b,c){var s=J.aB(b)
if(!s.n())return a
if(c.length===0){do a+=A.v(s.gp())
while(s.n())}else{a+=A.v(s.gp())
while(s.n())a=a+c+A.v(s.gp())}return a},
hh(a,b,c){var s,r
for(s=0;s<3;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.h5(b,"name","No enum value with that name"))},
hg(a,b){var s,r,q=A.m(t.N,b)
for(s=0;s<2;++s){r=a[s]
q.i(0,r.b,r)}return q},
cA(a){if(typeof a=="number"||A.eG(a)||a==null)return J.cr(a)
if(typeof a=="string")return JSON.stringify(a)
return A.f9(a)},
ct(a){return new A.cs(a)},
d9(a){return new A.ak(!1,null,null,a)},
h5(a,b,c){return new A.ak(!0,a,b,c)},
fa(a){var s=null
return new A.bg(s,s,!1,s,s,a)},
ex(a,b){return new A.bg(null,null,!0,a,b,"Value not in range")},
aM(a,b,c,d,e){return new A.bg(b,c,!0,a,d,"Invalid value")},
ht(a,b,c){if(0>a||a>c)throw A.d(A.aM(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.aM(b,a,c,"end",null))
return b}return c},
ey(a,b){if(a<0)throw A.d(A.aM(a,0,null,b,null))
return a},
em(a,b,c,d){return new A.cD(b,!0,a,d,"Index out of range")},
c5(a){return new A.c4(a)},
fi(a){return new A.cZ(a)},
fc(a){return new A.bi(a)},
Y(a){return new A.cy(a)},
hn(a,b,c){var s,r
if(A.eP(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.e([],t.s)
B.a.k($.a3,a)
try{A.io(a,s)}finally{if(0>=$.a3.length)return A.b($.a3,-1)
$.a3.pop()}r=A.fd(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
en(a,b,c){var s,r
if(A.eP(a))return b+"..."+c
s=new A.bj(b)
B.a.k($.a3,a)
try{r=s
r.a=A.fd(r.a,a,", ")}finally{if(0>=$.a3.length)return A.b($.a3,-1)
$.a3.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
io(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.n())return
s=A.v(l.gp())
B.a.k(b,s)
k+=s.length+2;++j}if(!l.n()){if(j<=5)return
if(0>=b.length)return A.b(b,-1)
r=b.pop()
if(0>=b.length)return A.b(b,-1)
q=b.pop()}else{p=l.gp();++j
if(!l.n()){if(j<=4){B.a.k(b,A.v(p))
return}r=A.v(p)
if(0>=b.length)return A.b(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gp();++j
for(;l.n();p=o,o=n){n=l.gp();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.b(b,-1)
k-=b.pop().length+2;--j}B.a.k(b,"...")
return}}q=A.v(p)
r=A.v(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.k(b,m)
B.a.k(b,q)
B.a.k(b,r)},
f6(a,b,c,d,e){return new A.aE(a,b.h("@<0>").D(c).D(d).D(e).h("aE<1,2,3,4>"))},
ev(a,b,c,d){var s
if(B.p===c){s=B.d.gB(a)
b=J.aj(b)
return A.eB(A.aw(A.aw($.ei(),s),b))}if(B.p===d){s=B.d.gB(a)
b=J.aj(b)
c=J.aj(c)
return A.eB(A.aw(A.aw(A.aw($.ei(),s),b),c))}s=B.d.gB(a)
b=J.aj(b)
c=J.aj(c)
d=J.aj(d)
d=A.eB(A.aw(A.aw(A.aw(A.aw($.ei(),s),b),c),d))
return d},
d0:function d0(){},
z:function z(){},
cs:function cs(a){this.a=a},
c2:function c2(){},
ak:function ak(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bg:function bg(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cD:function cD(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
c4:function c4(a){this.a=a},
cZ:function cZ(a){this.a=a},
bi:function bi(a){this.a=a},
cy:function cy(a){this.a=a},
bY:function bY(){},
dP:function dP(a){this.a=a},
df:function df(a){this.a=a},
c:function c(){},
I:function I(a,b,c){this.a=a
this.b=b
this.$ti=c},
bR:function bR(){},
o:function o(){},
bj:function bj(a){this.a=a},
d3:function d3(){},
aU:function aU(){this.b=this.a=0},
ff(a){var s=a.a
return s.db==null&&!s.dy&&s.ay+1<5},
hx(a,b,c){var s,r,q,p,o
for(s=a.length,r=0,q=0;q<s;++q){p=a[q]
if(p>=10)return!0
if(p>=8)++r}o=b.length!==0&&B.a.gG(b)===c
if(r<2)s=r===1&&o
else s=!0
return s},
fg(a){var s,r,q,p,o=a.a,n=o.cy
if(n!=null){s=(n.a&1)===0?B.b:B.c
s=s===(((a.b&1)===0?B.b:B.c)===B.b?B.c:B.b)}else s=!1
if(s)r=n.b
else{s=o.ch
q=(a.b&1)===0
if(s===((q?B.b:B.c)===B.b?B.c:B.b))r=o.ay
else r=s===(q?B.b:B.c)?o.ay-1:0}if(r<=0)return new A.aV(0,!1)
p=(r&1)===1
o=B.d.X(r+1,2)
return new A.aV(o-(p?1:0),p)},
iy(a,b,c,d,e,f){return new A.e_(e,c,b,a,d).$3(a,f,d)},
iX(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.a6(a1,t.l),c=A.a6(a,t.R)
for(s=A.x(c),r=s.h("n(1)"),s=s.h("ae<1>"),q=s.h("c.E"),p=b,o=a2;;){n={}
m=A.eM(d)
if(m!=null)return m.a
while(l=c.length,l<4){if(!(o>=0&&o<4))return A.b(a0,o)
k=a0[o]
if(p!=null&&p.a===o){j=B.a.aJ(k,p.b)
p=null}else j=A.eN(k,c,d,o)
B.a.k(c,new A.ai(o,B.a.bq(k,j)))
o=B.d.u(o+1,4)}i=n.a=-2
for(h=0;h<l;++h,i=g){g=Math.max(i,c[h].b)
n.a=g}f=A.a6(new A.ae(c,r.a(new A.eg(n)),s),q)
l=A.x(f)
e=new A.ac(f,l.h("B(1)").a(new A.eh()),l.h("ac<1,B>")).aR(0)
B.a.k(d,e.a===1?e.ga7(0):null)
o=B.a.gG(f).a
B.a.J(c)}},
eN(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=new A.e9(a),c=new A.e8(a)
if(a.length===1)return 0
s=(a1&1)===0?B.b:B.c
if(a0.length!==0)r=B.a.gG(a0)!==s||a0.length>1
else r=!1
q=b.length
if(q===0){if(a0.length!==0)return r?c.$0():d.$0()
return d.$0()}for(p=-2,o=-2,n=0;n<q;++n){m=b[n]
l=m.b
if(((m.a&1)===0?B.b:B.c)===s)o=Math.max(o,l)
else p=Math.max(p,l)}if(q===1)q=((B.a.gG(b).a&1)===0?B.b:B.c)!==s
else q=!1
if(q){for(q=a.length,k=-1,j=0;j<q;++j){m=a[j]
if(m>p)if(k>=0){if(!(k>=0&&k<q))return A.b(a,k)
m=m<a[k]}else m=!0
else m=!1
if(m)k=j}if(k>=0){if(!(k<q))return A.b(a,k)
q=a[k]<10||r}else q=!1
if(q)return k
return d.$0()}i=b.length===3
q=o>p
if(q)m=i||o>=8
else m=!1
if(m)return d.$0()
m=a0.length
h=!1
if(m!==0)if(m===1){m=B.a.gG(a0)
m=m!==(s===B.b?B.c:B.b)&&B.a.j(a,c.$0())>p
h=m}if(h&&!i)return c.$0()
q=q?o:-2
g=Math.max(p,q)
for(q=a.length,f=-1,j=0;j<q;++j){m=a[j]
if(m>g)if(f>=0){if(!(f>=0&&f<q))return A.b(a,f)
m=m<a[f]}else m=!0
else m=!1
if(m)f=j}if(f>=0)return f
if(a0.length!==0&&B.a.gG(a0)===s){e=B.a.aJ(a,p)
if(e>=0)return e}return d.$0()},
ah:function ah(a,b){this.a=a
this.b=b},
cu:function cu(){},
c0:function c0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.f=_.e=null
_.r=!1},
dF:function dF(){},
dz:function dz(){},
dC:function dC(){},
dD:function dD(a){this.a=a},
dE:function dE(a){this.a=a},
dB:function dB(a){this.a=a},
dA:function dA(a,b,c){this.a=a
this.b=b
this.c=c},
dG:function dG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
e_:function e_(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
e0:function e0(a){this.a=a},
e1:function e1(){},
eg:function eg(a){this.a=a},
eh:function eh(){},
e9:function e9(a){this.a=a},
e8:function e8(a){this.a=a},
h8(a,b){return new A.D(a,b)},
h9(a){return new A.D(B.a.bk(B.D,new A.da(a)),B.a.bk(B.t,new A.db(a)))},
a1:function a1(a,b){this.a=a
this.b=b},
S:function S(a,b,c){this.c=a
this.a=b
this.b=c},
D:function D(a,b){this.a=a
this.b=b},
da:function da(a){this.a=a},
db:function db(a){this.a=a},
iI(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=t.S,a6=A.m(a5,t.cq)
for(s=t.N,r=0;r<4;++r)a6.i(0,r,A.bL(s))
if(B.a.U(a7,new A.e4()))return a6
q=new A.e6(a6)
p=A.bL(t.H)
o=A.m(a5,t.L)
for(a5=a7.length,s=t._,n=!1,m=null,l=1,k=0,j=!1,i=!1,h=0;h<a7.length;a7.length===a5||(0,A.C)(a7),++h){g=a7[h]
A:{if(g instanceof A.b8){o.J(0)
m=g
l=1
k=0
j=!1
i=!1
break A}if(g instanceof A.bf){k=g.b
break A}if(g instanceof A.b7){p.k(0,(g.a&1)===0?B.b:B.c)
i=k===6
j=!0
break A}if(g instanceof A.b3){if(l===3&&!g.c)o.i(0,g.a,g.b)
break A}if(g instanceof A.bh){l=g.a+1
break A}if(g instanceof A.as){f=g.a
e=m!=null
if(e&&m.e==null&&g.b>1)n=!0
if(!e||f==null)continue
if(i)q.$2(f,"game_seis_burro")
e=!j
if(e&&g.b===12)q.$2(f,"game_truco_12")
if(m.f)q.$2(f,"game_iron_hand")
for(d=m.d,c=m.b,r=0;r<4;++r){if(((r&1)===0?B.b:B.c)!==f)continue
if(e&&J.F(o.j(0,r),B.L))a6.j(0,r).k(0,"game_ace_river")
b=c.length
if(b!==4)continue
if(!(r<b))return A.b(c,r)
a=c[r]
if(a.length===3&&B.a.bj(a,new A.e5()))a6.j(0,r).k(0,"game_666")
b=A.bL(s)
for(a0=a.length,a1=0;a1<a.length;a.length===a0||(0,A.C)(a),++a1){a2=a[a1]
if(a8.A(a2,d)>=10){a3=a8.A(a2,d)-10
if(!(a3>=0&&a3<4))return A.b(B.t,a3)
b.k(0,B.t[a3])}}for(a0=B.ae.gL(),a0=a0.gq(a0);a0.n();){a3=a0.gp()
a4=a3.a
if(b.c3(a3.b))a6.j(0,r).k(0,a4)}}break A}if(g instanceof A.aF||g instanceof A.b4)break A
if(g instanceof A.aH){if(!n)q.$2(g.a,"game_comadre")
e=g.a
if(p.O(0,e))q.$2(e,"game_ran_won")
break A}}}return a6},
e4:function e4(){},
e6:function e6(a){this.a=a},
e5:function e5(){},
fH(a){var s
A:{if(a instanceof A.L){s=A.m(t.N,t.X)
s.i(0,"t","play")
s.i(0,"s",a.a)
s.i(0,"c",a.b.gai())
if(a.c)s.i(0,"x",!0)
break A}if(a instanceof A.M){s=A.T(["t","raise","s",a.a],t.N,t.X)
break A}if(a instanceof A.G){s=A.T(["t","accept","s",a.a],t.N,t.X)
break A}if(a instanceof A.P){s=A.T(["t","fold","s",a.a],t.N,t.X)
break A}s=null}return s},
fG(a){var s,r,q=a.j(0,"s")
q.toString
A.y(q)
s=a.j(0,"t")
A:{if("play"===s){r=a.j(0,"c")
r.toString
q=new A.L(A.h9(A.W(r)),J.F(a.j(0,"x"),!0),q)
break A}if("raise"===s){q=new A.M(q)
break A}if("accept"===s){q=new A.G(q)
break A}if("fold"===s){q=new A.P(q)
break A}q=A.X(A.U("unknown action "+A.v(a.j(0,"t"))))}return q},
iz(a,b,c){var s,r,q,p=A.a6(a,t.S)
B.a.aU(p,new A.e2())
if(p.length===0)return null
s=B.a.gG(p)
r=p.length
q=r>1?p[1]:-1
if(s>=10)p=r===1||q>=9
else p=!1
if(p)return"call"
if(s>=12){A:{if(B.l===b){p=0.35
break A}if(B.r===b){p=0.15
break A}p=0
break A}return c.E()<p?"call":null}return s<=6?"help":null},
cC:function cC(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.CW=m
_.cx=n
_.cy=!1},
dg:function dg(){},
dh:function dh(a){this.a=a},
di:function di(a){this.a=a},
dj:function dj(a){this.a=a},
e2:function e2(){},
aK:function aK(a,b){this.a=a
this.b=b},
dM:function dM(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.ay=p},
fe(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=new A.be(b9,c0),b6=new A.dy(c0,b9),b7=(c0&1)===0?B.b:B.c,b8=b9.w
A:{if(B.h===b8){s=b9.ga_()===c0&&c6.$1(c0)
break A}if(B.i===b8){s=b9.db===b7&&c6.$1(c0)
break A}s=!1
break A}r=b9.w
q=b9.at
p=b9.f
o=B.d.u(b9.ax+3,4)
n=b9.r
m=b9.z
l=b9.gag()
k=b9.ay
j=b9.cy
i=b9.db
h=b9.dx
g=t.S
f=A.bw(b9.d,t.H,g)
e=A.e([],t.fd)
for(d=A.l(b9.Q,t.F),c=d.length,b=t.fG,a=0;a<c;++a){a0=d[a]
a1=A.e([],b)
for(a2=a0.a,a3=a2.length,a4=0;a4<a3;++a4)a1.push(b6.$1(a2[a4]))
e.push(new A.cV(a1,a0.b,a0.c))}d=A.e([],b)
for(c=A.l(b9.as,t.n),b=c.length,a=0;a<b;++a)d.push(b6.$1(c[a]))
c=b5.gP()
b=A.e([],t.t)
for(a1=t.L,a5=0;a5<4;++a5){a2=b9.x
if(!(a5<a2.length))return A.b(a2,a5)
a6=A.a_(a2[a5],!1,a1)
a6.$flags=3
b.push(a6.length)}a1=b5.gaP()
a2=b5.gbo()
a3=b9.gaf()
a7=b9.bf(c0)
a8=b9.w===B.f&&b9.at===c0
a9=b9.fr
b0=b9.go
b1=A.bw(b9.fy,g,t.x)
b2=t.N
b3=A.bw(d0,g,b2)
b4=t.z
b4=A.et(d2.a,b4,b4)
b4.T(0,d1)
return new A.ax(c0,b9.b,r,q,p,o,n,m,l,k,j,i,h,f,e,d,c,b,a1,a2,a3,a7,s,a8,a9,b0,b1,c9,c1,c3,c2,c7,c8,b3,A.bw(b4,g,b2),d2.cp(b7),d2.d,c4,c5)},
hw(){var s=t.S
return new A.c_(A.m(s,t.N),A.T([B.b,0,B.c,0],t.H,s))},
bd:function bd(a,b,c){this.a=a
this.b=b
this.c=c},
cV:function cV(a,b,c){this.a=a
this.b=b
this.c=c},
ax:function ax(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9){var _=this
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
_.p2=b5
_.p3=b6
_.p4=b7
_.R8=b8
_.RG=b9},
dy:function dy(a,b){this.a=a
this.b=b},
de:function de(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
c_:function c_(a,b){var _=this
_.a=a
_.b=null
_.e=_.d=_.c=!1
_.r=b},
U(a){return new A.cB(a)},
c1(a,b,c){var s,r,q,p,o,n=t.S,m=A.T([B.b,0,B.c,0],t.H,n),l=A.e([],t.aL),k=t.x,j=J.eo(4,k)
for(s=t.Y,r=0;r<4;++r)j[r]=A.e([],s)
q=J.eo(4,k)
for(r=0;r<4;++r)q[r]=A.e([],s)
s=A.e([],t.eF)
p=A.e([],t.cE)
o=new A.aU()
o.ac(c)
n=new A.dH(b,o,m,l,B.d.u(a+3,4),B.j,j,q,s,p,A.m(n,k))
n.ao()
return n},
hy(a,b){var s,r,q,p,o=null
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
if(a instanceof A.G){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.G
q=a}else q=o
if(r){r=s?p:b
t.q.a(r)
r=q.a===r.a
break A}r=!1
if(a instanceof A.P){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.P
q=a}else q=o
if(r){r=s?p:b
t.A.a(r)
r=q.a===r.a
break A}r=!1
break A}return r},
iL(a){var s,r,q=A.e([],t.w)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.C)(a),++r)q.push(a[r].b)
return A.eM(q)},
eM(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=0,q=0,p=0;p<s;++p){o=a[p]
if(o===B.b)++r
if(o===B.c)++q}if(r>=2)return B.at
if(q>=2)return B.au
if(s>=2){n=a[0]
m=a[1]
l=n==null
if(!l&&m==null)return new A.an(n)
if(l&&m!=null)return new A.an(m)}if(s===3){if(2>=s)return A.b(a,2)
s=a[2]
return new A.an(s==null?a[0]:s)}return null},
aq:function aq(a,b){this.a=a
this.b=b},
a4:function a4(){},
L:function L(a,b,c){this.b=a
this.c=b
this.a=c},
M:function M(a){this.a=a},
G:function G(a){this.a=a},
P:function P(a){this.a=a},
O:function O(){},
b8:function b8(a,b,c,d){var _=this
_.b=a
_.d=b
_.e=c
_.f=d},
b5:function b5(a,b){this.a=a
this.b=b},
b3:function b3(a,b,c){this.a=a
this.b=b
this.c=c},
bf:function bf(a,b,c){this.a=a
this.b=b
this.c=c},
bU:function bU(a){this.a=a},
b7:function b7(a){this.a=a},
bh:function bh(a){this.a=a},
as:function as(a,b){this.a=a
this.b=b},
aH:function aH(a){this.a=a},
b4:function b4(){},
aF:function aF(){},
a0:function a0(a,b,c){this.a=a
this.b=b
this.c=c},
bW:function bW(a,b,c){this.a=a
this.b=b
this.c=c},
dw:function dw(a,b){this.a=a
this.b=b},
cB:function cB(a){this.a=a},
dH:function dH(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
dL:function dL(a){this.a=a},
dK:function dK(){},
dI:function dI(a,b){this.a=a
this.b=b},
dJ:function dJ(){},
be:function be(a,b){this.a=a
this.b=b},
B:function B(a,b){this.a=a
this.b=b},
iW(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="forfeit",b1=t.G,b2=t.N,b3=t.X,b4=b1.a(B.K.c6(b6,a9)).R(0,b2,b3),b5=J.ag(b4,"rules")
b5.toString
b5=b1.a(b5).R(0,b2,b3)
h=A.hg(B.a5,t.d1).j(0,b5.j(0,"manilhas"))
g=A.aW(b5.j(0,"coberta"))
f=A.aW(b5.j(0,"cobertaParceiro"))
e=A.aW(b5.j(0,"ferro"))
d=A.aW(b5.j(0,"verNoTruco"))
c=A.aW(b5.j(0,"verNaMaoDeOnze"))
b=A.aW(b5.j(0,"terceiraCarta"))
a=A.aW(b5.j(0,"primeiraCarta"))
a0=A.dY(b5.j(0,"tempo"))
a0=a0==null?a9:B.k.br(a0)
b5=A.dY(b5.j(0,"lento"))
b5=b5==null?a9:B.k.br(b5)
if(h==null)h=B.E
if(a0==null)a0=20
if(b5==null)b5=0
b5=new A.dM("paulista","Truco",h,B.ab,11,3,12,g!==!1,f!==!1,e!==!1,d!==!1,c!==!1,b!==!1,a!==!1,a0,b5)
a0=J.ag(b4,"seed")
a0.toString
A.y(a0)
a=J.ag(b4,"firstDealer")
a.toString
A.y(a)
b=J.F(J.ag(b4,"drawDealer"),!0)
c=A.e([],t.bj)
h=J.ag(b4,"bots")
h.toString
t.j.a(h)
g=h.length
f=t.r
a1=0
for(;a1<h.length;h.length===g||(0,A.C)(h),++a1){a2=h[a1]
c.push(a2==null?a9:A.hh(B.a6,A.W(a2),f))}h=t.d
g=A.e([],h)
f=t.k.a(J.ag(b4,"log"))
if(f==null)f=B.a9
e=f.length
a1=0
for(;a1<f.length;f.length===e||(0,A.C)(f),++a1)g.push(b1.a(f[a1]).R(0,b2,b3))
f=t.S
e=A.hw()
d=t.a2
a3=A.l(c,t.gU)
if(!b)a4=g.length!==0&&J.F(B.a.gG(g).j(0,"t"),"draw")
else a4=!0
a5=new A.cC(a4,B.u,A.m(f,f),b5,a0,a,a3,A.e([],h),B.X,e,A.bL(f),A.m(b2,d),A.m(b2,d),A.bL(b2))
a5.bw(c,b,a,g,a9,b5,a0,B.C)
s=a5
r=null
q=null
a0=t.fF.a(J.ag(b4,"act"))
p=a0==null?a9:a0.R(0,b2,b3)
try{if(A.eH(J.ag(b4,b0))){b1=J.ag(b4,b0)
b1.toString
a6=s.aa(A.y(b1))}else if(J.F(J.ag(b4,"timeout"),!0)){b1=s.cm(A.fw(J.ag(b4,"missLimit")))
a6=b1}else{if(p==null){b1=s
a7=A.m(f,t.Q)
b1.W(a7)
if(a7.a===0)b1.I(a7,0)
b1=a7}else{b5=p.j(0,"seat")
b5.toString
A.y(b5)
h=p.j(0,"action")
h.toString
b3=s.c2(b5,b1.a(h).R(0,b2,b3))
b1=b3}a6=b1}o=a6
n=A.m(f,t.W)
for(b1=o,b1=new A.a9(b1,A.i(b1).h("a9<1,2>")).gq(0);b1.n();){b3=b1.d
b3.toString
m=b3
b3=m.a
l=[]
for(b5=m.b,h=b5.length,a1=0;a1<b5.length;b5.length===h||(0,A.C)(b5),++a1){k=b5[a1]
J.ek(l,k.S())}J.h0(n,b3,l)}r=n}catch(a8){n=A.eS(a8)
if(n instanceof A.cB){j=n
q=j.a
r=B.M}else{i=n
q=A.v(i)
r=B.M}}n=s.Q
n===$&&A.r()
l=t.K
b1=A.m(b2,l)
b1.i(0,"log",s.y)
b3=A.m(b2,t.W)
for(b5=r.gL(),b5=b5.gq(b5);b5.n();){h=b5.gp()
b3.i(0,""+h.a,h.b)}b1.i(0,"frames",b3)
b1.i(0,"phase",n.w.b)
b3=n.fr
if(b3!=null)b1.i(0,"winner",b3.b)
b3=n.d
b1.i(0,"scores",A.e([b3.j(0,B.b),b3.j(0,B.c)],t.e))
b1.i(0,"dealer",n.f)
b3=s.gak()
if(b3!=null)b1.i(0,"waitingFor",b3)
if(s.ga6())b1.i(0,"reveal",!0)
if(s.gaO())b1.i(0,"opine",!0)
if(s.b)b1.i(0,"draw",!0)
b3=A.e([],t.ez)
for(b5=n.e,h=B.a.gq(b5),g=new A.aP(h,t.ay),f=t.B;g.n();){e=f.a(h.gp())
d=A.m(b2,l)
c=e.a
if(c!=null)d.i(0,"w",c.b)
d.i(0,"p",e.b)
b3.push(d)}b1.i(0,"hands",b3)
if(n.w===B.m){l=A.m(b2,t.a)
for(b2=A.iI(b5,n.b),b2=new A.a9(b2,A.i(b2).h("a9<1,2>")).gq(0);b2.n();){m=b2.d
b3=m.b
if(b3.gv(b3)){b5=m.a
b3=A.a6(b3,A.i(b3).c)
l.i(0,""+b5,b3)}}b1.i(0,"feats",l)}n=n.go
if(n!=null)b1.i(0,b0,n.b)
n=q
if(n!=null)b1.i(0,"error",n)
return B.K.c8(b1,a9)},
iT(){var s,r=v.G.globalThis,q=new A.ee()
if(typeof q=="function")A.X(A.d9("Attempting to rewrap a JS function."))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.i1,q)
s[$.eT()]=q
r.trucoEngine=s},
ee:function ee(){},
fN(a){return v.mangledGlobalNames[a]},
iY(a){throw A.Q(new A.bI("Field '"+a+"' has been assigned during initialization."),new Error())},
r(){throw A.Q(A.hp(""),new Error())},
i1(a,b,c){t.Z.a(a)
if(A.y(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.eq.prototype={}
J.cE.prototype={
C(a,b){return a===b},
gB(a){return A.bT(a)},
l(a){return"Instance of '"+A.cU(a)+"'"},
gF(a){return A.aY(A.eF(this))}}
J.cG.prototype={
l(a){return String(a)},
gB(a){return a?519018:218159},
gF(a){return A.aY(t.y)},
$it:1,
$in:1}
J.bB.prototype={
C(a,b){return null==b},
l(a){return"null"},
gB(a){return 0},
$it:1}
J.bE.prototype={$iH:1}
J.au.prototype={
gB(a){return 0},
l(a){return String(a)}}
J.cT.prototype={}
J.c3.prototype={}
J.at.prototype={
l(a){var s=a[$.fP()]
if(s==null)s=a[$.eT()]
if(s==null)return this.bv(a)
return"JavaScript function for "+J.cr(s)},
$iaG:1}
J.bD.prototype={
gB(a){return 0},
l(a){return String(a)}}
J.bF.prototype={
gB(a){return 0},
l(a){return String(a)}}
J.j.prototype={
k(a,b){A.x(a).c.a(b)
a.$flags&1&&A.aA(a,29)
a.push(b)},
bq(a,b){a.$flags&1&&A.aA(a,"removeAt",1)
if(b<0||b>=a.length)throw A.d(A.ex(b,null))
return a.splice(b,1)[0]},
cl(a,b){var s
a.$flags&1&&A.aA(a,"remove",1)
for(s=0;s<a.length;++s)if(J.F(a[s],b)){a.splice(s,1)
return!0}return!1},
T(a,b){var s,r
A.x(a).h("c<1>").a(b)
a.$flags&1&&A.aA(a,"addAll",2)
if(Array.isArray(b)){this.bz(a,b)
return}for(s=b.length,r=0;r<b.length;b.length===s||(0,A.C)(b),++r)a.push(b[r])},
bz(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.d(A.Y(a))
for(r=0;r<s;++r)a.push(b[r])},
J(a){a.$flags&1&&A.aA(a,"clear","clear")
a.length=0},
cb(a,b,c,d){var s,r,q
d.a(b)
A.x(a).D(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.d(A.Y(a))}return r},
bk(a,b){var s,r,q
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.d(A.Y(a))}throw A.d(A.bz())},
M(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
bu(a,b,c){var s=a.length
if(b>s)throw A.d(A.aM(b,0,s,"start",null))
if(c<b||c>s)throw A.d(A.aM(c,b,s,"end",null))
if(b===c)return A.e([],A.x(a))
return A.e(a.slice(b,c),A.x(a))},
gG(a){if(a.length>0)return a[0]
throw A.d(A.bz())},
gbm(a){var s=a.length
if(s>0)return a[s-1]
throw A.d(A.bz())},
ga7(a){var s=a.length
if(s===1){if(0>=s)return A.b(a,0)
return a[0]}if(s===0)throw A.d(A.bz())
throw A.d(A.f0())},
U(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.d(A.Y(a))}return!1},
bj(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.d(A.Y(a))}return!0},
aU(a,b){var s,r,q,p,o,n=A.x(a)
n.h("a(1,1)?").a(b)
a.$flags&2&&A.aA(a,"sort")
s=a.length
if(s<2)return
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.cz()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.iC(b,2))
if(p>0)this.bU(a,p)},
bU(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
an(a,b){var s,r,q,p
a.$flags&2&&A.aA(a,"shuffle")
s=a.length
while(s>1){r=b.a3(s);--s
q=a.length
if(!(s<q))return A.b(a,s)
p=a[s]
if(!(r>=0&&r<q))return A.b(a,r)
a[s]=a[r]
a[r]=p}},
aJ(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.b(a,s)
if(J.F(a[s],b))return s}return-1},
O(a,b){var s
for(s=0;s<a.length;++s)if(J.F(a[s],b))return!0
return!1},
gt(a){return a.length===0},
gv(a){return a.length!==0},
l(a){return A.en(a,"[","]")},
gq(a){return new J.aC(a,a.length,A.x(a).h("aC<1>"))},
gB(a){return A.bT(a)},
gm(a){return a.length},
j(a,b){if(!(b>=0&&b<a.length))throw A.d(A.eK(a,b))
return a[b]},
i(a,b,c){A.x(a).c.a(c)
a.$flags&2&&A.aA(a)
if(!(b>=0&&b<a.length))throw A.d(A.eK(a,b))
a[b]=c},
ci(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length-1
if(s<0)return-1
for(r=s;r>=0;--r){if(!(r<a.length))return A.b(a,r)
if(b.$1(a[r]))return r}return-1},
$if:1,
$ic:1,
$ih:1}
J.cF.prototype={
cq(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cU(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.dk.prototype={}
J.aC.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.C(q)
throw A.d(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iA:1}
J.bC.prototype={
a2(a,b){var s
A.fx(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaM(b)
if(this.gaM(a)===s)return 0
if(this.gaM(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaM(a){return a===0?1/a<0:a<0},
br(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.d(A.c5(""+a+".toInt()"))},
aH(a,b,c){if(this.a2(b,c)>0)throw A.d(A.ix(b))
if(this.a2(a,b)<0)return b
if(this.a2(a,c)>0)return c
return a},
l(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gB(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
u(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
X(a,b){return(a|0)===a?a/b|0:this.c0(a,b)},
c0(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.d(A.c5("Result of truncating division is "+A.v(s)+": "+A.v(a)+" ~/ "+b))},
bd(a,b){var s
if(a>0)s=this.bW(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bW(a,b){return b>31?0:a>>>b},
gF(a){return A.aY(t.o)},
$ik:1,
$ib_:1}
J.bA.prototype={
gaT(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
gF(a){return A.aY(t.S)},
$it:1,
$ia:1}
J.cH.prototype={
gF(a){return A.aY(t.i)},
$it:1}
J.b9.prototype={
a8(a,b,c){return a.substring(b,A.ht(b,c,a.length))},
l(a){return a},
gB(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gF(a){return A.aY(t.N)},
gm(a){return a.length},
$it:1,
$ip:1}
A.bk.prototype={
gq(a){var s=this.a
return new A.bt(s.gq(s),A.i(this).h("bt<1,2>"))},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gv(a){var s=this.a
return s.gv(s)},
l(a){return this.a.l(0)}}
A.bt.prototype={
n(){return this.a.n()},
gp(){return this.$ti.y[1].a(this.a.gp())},
$iA:1}
A.aD.prototype={}
A.c8.prototype={$if:1}
A.aE.prototype={
R(a,b,c){return new A.aE(this.a,this.$ti.h("@<1,2>").D(b).D(c).h("aE<1,2,3,4>"))},
j(a,b){return this.$ti.h("4?").a(this.a.j(0,b))},
N(a,b){this.a.N(0,new A.dd(this,this.$ti.h("~(3,4)").a(b)))},
gH(){var s=this.$ti
return A.eY(this.a.gH(),s.c,s.y[2])},
ga0(){var s=this.$ti
return A.eY(this.a.ga0(),s.y[1],s.y[3])},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gv(a){var s=this.a
return s.gv(s)},
gL(){return this.a.gL().aN(0,new A.dc(this),this.$ti.h("I<3,4>"))}}
A.dd.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.dc.prototype={
$1(a){var s=this.a.$ti
s.h("I<1,2>").a(a)
return new A.I(s.y[2].a(a.a),s.y[3].a(a.b),s.h("I<3,4>"))},
$S(){return this.a.$ti.h("I<3,4>(I<1,2>)")}}
A.bI.prototype={
l(a){return"LateInitializationError: "+this.a}}
A.dx.prototype={}
A.f.prototype={}
A.K.prototype={
gq(a){var s=this
return new A.ab(s,s.gm(s),A.i(s).h("ab<K.E>"))},
gt(a){return this.gm(this)===0},
aN(a,b,c){var s=A.i(this)
return new A.ac(this,s.D(c).h("1(K.E)").a(b),s.h("@<K.E>").D(c).h("ac<1,2>"))},
aR(a){var s,r=this,q=A.f4(A.i(r).h("K.E"))
for(s=0;s<r.gm(r);++s)q.k(0,r.M(0,s))
return q}}
A.bZ.prototype={
gbM(){var s=J.b1(this.a),r=this.c
if(r==null||r>s)return s
return r},
gbX(){var s=J.b1(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.b1(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
M(a,b){var s=this,r=s.gbX()+b
if(b<0||r>=s.gbM())throw A.d(A.em(b,s.gm(0),s,"index"))
return J.el(s.a,r)},
co(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.d8(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.ep(0,n):J.f1(0,n)}r=A.f5(s,m.M(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.i(r,q,m.M(n,o+q))
if(m.gm(n)<l)throw A.d(A.Y(p))}return r},
cn(a){return this.co(0,!0)}}
A.ab.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=J.d8(q),o=p.gm(q)
if(r.b!==o)throw A.d(A.Y(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.M(q,s);++r.c
return!0},
$iA:1}
A.aL.prototype={
gq(a){return new A.bM(J.aB(this.a),this.b,A.i(this).h("bM<1,2>"))},
gm(a){return J.b1(this.a)},
gt(a){return J.h2(this.a)}}
A.by.prototype={$if:1}
A.bM.prototype={
n(){var s=this,r=s.b
if(r.n()){s.a=s.c.$1(r.gp())
return!0}s.a=null
return!1},
gp(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iA:1}
A.ac.prototype={
gm(a){return J.b1(this.a)},
M(a,b){return this.b.$1(J.el(this.a,b))}}
A.ae.prototype={
gq(a){return new A.c6(J.aB(this.a),this.b,this.$ti.h("c6<1>"))}}
A.c6.prototype={
n(){var s,r
for(s=this.a,r=this.b;s.n();)if(r.$1(s.gp()))return!0
return!1},
gp(){return this.a.gp()},
$iA:1}
A.c7.prototype={
gq(a){return new A.aP(J.aB(this.a),this.$ti.h("aP<1>"))}}
A.aP.prototype={
n(){var s,r
for(s=this.a,r=this.$ti.c;s.n();)if(r.b(s.gp()))return!0
return!1},
gp(){return this.$ti.c.a(this.a.gp())},
$iA:1}
A.w.prototype={
sm(a,b){throw A.d(A.c5("Cannot change the length of a fixed-length list"))},
k(a,b){A.ao(a).h("w.E").a(b)
throw A.d(A.c5("Cannot add to a fixed-length list"))},
T(a,b){A.ao(a).h("c<w.E>").a(b)
throw A.d(A.c5("Cannot add to a fixed-length list"))}}
A.bV.prototype={
gm(a){return this.a.length},
M(a,b){var s=this.a
return J.el(s,s.length-1-b)}}
A.an.prototype={$r:"+winner(1)",$s:1}
A.ai.prototype={$r:"+(1,2)",$s:2}
A.bn.prototype={$r:"+gain,p(1,2)",$s:3}
A.cg.prototype={$r:"+points,winner(1,2)",$s:4}
A.aV.prototype={$r:"+reraises,truco(1,2)",$s:5}
A.ch.prototype={$r:"+accepts,weight,win(1,2,3)",$s:6}
A.bv.prototype={}
A.bu.prototype={
R(a,b,c){var s=A.i(this)
return A.f6(this,s.c,s.y[1],b,c)},
gt(a){return this.gm(this)===0},
gv(a){return this.gm(this)!==0},
l(a){return A.eu(this)},
gL(){return new A.bo(this.ca(),A.i(this).h("bo<I<1,2>>"))},
ca(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gL(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gH(),o=o.gq(o),n=A.i(s),m=n.y[1],n=n.h("I<1,2>")
case 2:if(!o.n()){r=3
break}l=o.gp()
k=s.j(0,l)
r=4
return a.b=new A.I(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iE:1}
A.J.prototype={
gm(a){return this.b.length},
gb9(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
K(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.K(b))return null
return this.b[this.a[b]]},
N(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gb9()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gH(){return new A.aQ(this.gb9(),this.$ti.h("aQ<1>"))},
ga0(){return new A.aQ(this.b,this.$ti.h("aQ<2>"))}}
A.aQ.prototype={
gm(a){return this.a.length},
gt(a){return 0===this.a.length},
gv(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.aR(s,s.length,this.$ti.h("aR<1>"))}}
A.aR.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iA:1}
A.bx.prototype={
k(a,b){A.i(this).c.a(b)
A.hf()}}
A.ar.prototype={
gm(a){return this.a.length},
gt(a){return this.a.length===0},
gv(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.aR(s,s.length,this.$ti.h("aR<1>"))},
bP(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.bG(o.$ti.h("bG<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.C)(s),++q){p=s[q]
n.i(0,p,p)}o.$map=n}return n},
O(a,b){return this.bP().K(b)}}
A.bX.prototype={}
A.dN.prototype={
V(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.bS.prototype={
l(a){return"Null check operator used on a null value"}}
A.cI.prototype={
l(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.d_.prototype={
l(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.dv.prototype={
l(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ap.prototype={
l(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.fO(r==null?"unknown":r)+"'"},
$iaG:1,
gcw(){return this},
$C:"$1",
$R:1,
$D:null}
A.cv.prototype={$C:"$0",$R:0}
A.cw.prototype={$C:"$2",$R:2}
A.cY.prototype={}
A.cX.prototype={
l(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.fO(s)+"'"}}
A.b2.prototype={
C(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.b2))return!1
return this.$_target===b.$_target&&this.a===b.a},
gB(a){return(A.eR(this.a)^A.bT(this.$_target))>>>0},
l(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cU(this.a)+"'")}}
A.cW.prototype={
l(a){return"RuntimeError: "+this.a}}
A.a5.prototype={
gm(a){return this.a},
gt(a){return this.a===0},
gv(a){return this.a!==0},
gH(){return new A.aa(this,A.i(this).h("aa<1>"))},
ga0(){return new A.aJ(this,A.i(this).h("aJ<2>"))},
gL(){return new A.a9(this,A.i(this).h("a9<1,2>"))},
K(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.cc(a)},
cc(a){var s=this.d
if(s==null)return!1
return this.aj(this.b8(s,a),a)>=0},
aI(a){return new A.aa(this,A.i(this).h("aa<1>")).U(0,new A.dm(this,a))},
T(a,b){A.i(this).h("E<1,2>").a(b).N(0,new A.dl(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.cd(b)},
cd(a){var s,r,q=this.d
if(q==null)return null
s=this.b8(q,a)
r=this.aj(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.i(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.aW(s==null?q.b=q.aB():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.aW(r==null?q.c=q.aB():r,b,c)}else q.ce(b,c)},
ce(a,b){var s,r,q,p,o=this,n=A.i(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aB()
r=o.aK(a)
q=s[r]
if(q==null)s[r]=[o.ap(a,b)]
else{p=o.aj(q,a)
if(p>=0)q[p].b=b
else q.push(o.ap(a,b))}},
J(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.ba()}},
N(a,b){var s,r,q=this
A.i(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.d(A.Y(q))
s=s.c}},
aW(a,b,c){var s,r=A.i(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.ap(b,c)
else s.b=c},
ba(){this.r=this.r+1&1073741823},
ap(a,b){var s=this,r=A.i(s),q=new A.dr(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.ba()
return q},
aK(a){return J.aj(a)&1073741823},
b8(a,b){return a[this.aK(b)]},
aj(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.F(a[r].a,b))return r
return-1},
l(a){return A.eu(this)},
aB(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ies:1}
A.dm.prototype={
$1(a){var s=this.a
return J.F(s.j(0,A.i(s).c.a(a)),this.b)},
$S(){return A.i(this.a).h("n(1)")}}
A.dl.prototype={
$2(a,b){var s=this.a,r=A.i(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.i(this.a).h("~(1,2)")}}
A.dr.prototype={}
A.aa.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aI(s,s.r,s.e,this.$ti.h("aI<1>"))}}
A.aI.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.Y(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iA:1}
A.aJ.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bK(s,s.r,s.e,this.$ti.h("bK<1>"))}}
A.bK.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.Y(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iA:1}
A.a9.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bJ(s,s.r,s.e,this.$ti.h("bJ<1,2>"))}}
A.bJ.prototype={
gp(){var s=this.d
s.toString
return s},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.Y(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.I(s.a,s.b,r.$ti.h("I<1,2>"))
r.c=s.c
return!0}},
$iA:1}
A.bG.prototype={
aK(a){return A.iB(a)&1073741823},
aj(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.F(a[r].a,b))return r
return-1}}
A.ea.prototype={
$1(a){return this.a(a)},
$S:2}
A.eb.prototype={
$2(a,b){return this.a(a,b)},
$S:11}
A.ec.prototype={
$1(a){return this.a(A.W(a))},
$S:3}
A.V.prototype={
l(a){return this.be(!1)},
be(a){var s,r,q,p,o,n=this.bN(),m=this.ad(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.b(m,q)
o=m[q]
l=a?l+A.f9(o):l+A.v(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
bN(){var s,r=this.$s
while($.dV.length<=r)B.a.k($.dV,null)
s=$.dV[r]
if(s==null){s=this.bI()
B.a.i($.dV,r,s)}return s},
bI(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.eo(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.i(j,q,r[s])}}return A.l(j,k)}}
A.am.prototype={
ad(){return[this.a,this.b]},
C(a,b){if(b==null)return!1
return b instanceof A.am&&this.$s===b.$s&&J.F(this.a,b.a)&&J.F(this.b,b.b)},
gB(a){return A.ev(this.$s,this.a,this.b,B.p)}}
A.bl.prototype={
ad(){return[this.a]},
C(a,b){if(b==null)return!1
return b instanceof A.bl&&this.$s===b.$s&&J.F(this.a,b.a)},
gB(a){return A.ev(this.$s,this.a,B.p,B.p)}}
A.bm.prototype={
ad(){return[this.a,this.b,this.c]},
C(a,b){var s=this
if(b==null)return!1
return b instanceof A.bm&&s.$s===b.$s&&J.F(s.a,b.a)&&J.F(s.b,b.b)&&J.F(s.c,b.c)},
gB(a){var s=this
return A.ev(s.$s,s.a,s.b,s.c)}}
A.bb.prototype={
gF(a){return B.az},
$it:1}
A.bP.prototype={}
A.cK.prototype={
gF(a){return B.aA},
$it:1}
A.bc.prototype={
gm(a){return a.length},
$iZ:1}
A.bN.prototype={$if:1,$ic:1,$ih:1}
A.bO.prototype={$if:1,$ic:1,$ih:1}
A.cL.prototype={
gF(a){return B.aB},
$it:1}
A.cM.prototype={
gF(a){return B.aC},
$it:1}
A.cN.prototype={
gF(a){return B.aD},
$it:1}
A.cO.prototype={
gF(a){return B.aE},
$it:1}
A.cP.prototype={
gF(a){return B.aF},
$it:1}
A.cQ.prototype={
gF(a){return B.aH},
$it:1}
A.cR.prototype={
gF(a){return B.aI},
$it:1}
A.bQ.prototype={
gF(a){return B.aJ},
gm(a){return a.length},
$it:1}
A.cS.prototype={
gF(a){return B.aK},
gm(a){return a.length},
$it:1}
A.cc.prototype={}
A.cd.prototype={}
A.ce.prototype={}
A.cf.prototype={}
A.ad.prototype={
h(a){return A.co(v.typeUniverse,this,a)},
D(a){return A.ft(v.typeUniverse,this,a)}}
A.d2.prototype={}
A.d7.prototype={
l(a){return A.a2(this.a,null)}}
A.d1.prototype={
l(a){return this.a}}
A.ck.prototype={}
A.cj.prototype={
gp(){var s=this.b
return s==null?this.$ti.c.a(s):s},
bV(a,b){var s,r,q
a=A.y(a)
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
o.d=null}q=o.bV(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.fn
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
o.a=A.fn
throw n
return!1}if(0>=p.length)return A.b(p,-1)
o.a=p.pop()
m=1
continue}throw A.d(A.fc("sync*"))}return!1},
cA(a){var s,r,q=this
if(a instanceof A.bo){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.k(r,q.a)
q.a=s
return 2}else{q.d=J.aB(a)
return 2}},
$iA:1}
A.bo.prototype={
gq(a){return new A.cj(this.a(),this.$ti.h("cj<1>"))}}
A.aS.prototype={
gq(a){var s=this,r=new A.c9(s,s.r,A.i(s).h("c9<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gt(a){return this.a===0},
gv(a){return this.a!==0},
O(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.bJ(b)},
bJ(a){var s=this.d
if(s==null)return!1
return this.b6(s[this.b2(a)],a)>=0},
k(a,b){var s,r,q=this
A.i(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.aX(s==null?q.b=A.eC():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.aX(r==null?q.c=A.eC():r,b)}else return q.by(b)},
by(a){var s,r,q,p=this
A.i(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.eC()
r=p.b2(a)
q=s[r]
if(q==null)s[r]=[p.aC(a)]
else{if(p.b6(q,a)>=0)return!1
q.push(p.aC(a))}return!0},
J(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.b1()}},
aX(a,b){A.i(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.aC(b)
return!0},
b1(){this.r=this.r+1&1073741823},
aC(a){var s,r=this,q=new A.d6(A.i(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.b1()
return q},
b2(a){return J.aj(a)&1073741823},
b6(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.F(a[r].a,b))return r
return-1}}
A.d6.prototype={}
A.c9.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.d(A.Y(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iA:1}
A.ds.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:12}
A.u.prototype={
gq(a){return new A.ab(a,a.length,A.ao(a).h("ab<u.E>"))},
M(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gt(a){return a.length===0},
gv(a){return a.length!==0},
k(a,b){var s
A.ao(a).h("u.E").a(b)
s=a.length
this.sm(a,s+1)
if(!(s<a.length))return A.b(a,s)
a[s]=b},
T(a,b){var s,r,q
A.ao(a).h("c<u.E>").a(b)
s=a.length
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.C)(b),++q){this.k(a,b[q]);++s}},
l(a){return A.en(a,"[","]")}}
A.q.prototype={
R(a,b,c){var s=A.i(this)
return A.f6(this,s.h("q.K"),s.h("q.V"),b,c)},
N(a,b){var s,r,q,p=A.i(this)
p.h("~(q.K,q.V)").a(b)
for(s=this.gH(),s=s.gq(s),p=p.h("q.V");s.n();){r=s.gp()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
gL(){return this.gH().aN(0,new A.dt(this),A.i(this).h("I<q.K,q.V>"))},
gm(a){var s=this.gH()
return s.gm(s)},
gt(a){var s=this.gH()
return s.gt(s)},
gv(a){var s=this.gH()
return s.gv(s)},
ga0(){return new A.ca(this,A.i(this).h("ca<q.K,q.V>"))},
l(a){return A.eu(this)},
$iE:1}
A.dt.prototype={
$1(a){var s=this.a,r=A.i(s)
r.h("q.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("q.V").a(s)
return new A.I(a,s,r.h("I<q.K,q.V>"))},
$S(){return A.i(this.a).h("I<q.K,q.V>(q.K)")}}
A.du.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.v(a)
r.a=(r.a+=s)+": "
s=A.v(b)
r.a+=s},
$S:4}
A.ca.prototype={
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gv(a){var s=this.a
return s.gv(s)},
gq(a){var s=this.a,r=s.gH()
return new A.cb(r.gq(r),s,this.$ti.h("cb<1,2>"))}}
A.cb.prototype={
n(){var s=this,r=s.a
if(r.n()){s.c=s.b.j(0,r.gp())
return!0}s.c=null
return!1},
gp(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iA:1}
A.cp.prototype={}
A.ba.prototype={
R(a,b,c){return this.a.R(0,b,c)},
j(a,b){return this.a.j(0,b)},
N(a,b){this.a.N(0,A.i(this).h("~(1,2)").a(b))},
gt(a){var s=this.a
return s.gt(s)},
gv(a){var s=this.a
return s.gv(s)},
gm(a){var s=this.a
return s.gm(s)},
gH(){return this.a.gH()},
l(a){return this.a.l(0)},
ga0(){return this.a.ga0()},
gL(){return this.a.gL()},
$iE:1}
A.aO.prototype={
R(a,b,c){return new A.aO(this.a.R(0,b,c),b.h("@<0>").D(c).h("aO<1,2>"))}}
A.av.prototype={
gt(a){return this.gm(this)===0},
gv(a){return this.gm(this)!==0},
T(a,b){var s
for(s=J.aB(A.i(this).h("c<1>").a(b));s.n();)this.k(0,s.gp())},
c3(a){var s
for(s=a.gq(a);s.n();)if(!this.O(0,s.gp()))return!1
return!0},
ga7(a){var s,r=this
if(r.gm(r)>1)throw A.d(A.f0())
s=r.gq(r)
if(!s.n())throw A.d(A.bz())
return s.gp()},
l(a){return A.en(this,"{","}")},
$if:1,
$ic:1,
$iaN:1}
A.ci.prototype={}
A.bp.prototype={}
A.d4.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.bS(b):s}},
gm(a){return this.b==null?this.c.a:this.a9().length},
gt(a){return this.gm(0)===0},
gv(a){return this.gm(0)>0},
gH(){if(this.b==null){var s=this.c
return new A.aa(s,A.i(s).h("aa<1>"))}return new A.d5(this)},
ga0(){var s,r=this
if(r.b==null){s=r.c
return new A.aJ(s,A.i(s).h("aJ<2>"))}return A.f7(r.a9(),new A.dR(r),t.N,t.z)},
N(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.N(0,b)
s=o.a9()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.dZ(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.d(A.Y(o))}},
a9(){var s=t.k.a(this.c)
if(s==null)s=this.c=A.e(Object.keys(this.a),t.s)
return s},
bS(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.dZ(this.a[a])
return this.b[a]=s}}
A.dR.prototype={
$1(a){return this.a.j(0,A.W(a))},
$S:3}
A.d5.prototype={
gm(a){return this.a.gm(0)},
M(a,b){var s=this.a
if(s.b==null)s=s.gH().M(0,b)
else{s=s.a9()
if(!(b>=0&&b<s.length))return A.b(s,b)
s=s[b]}return s},
gq(a){var s=this.a
if(s.b==null){s=s.gH()
s=s.gq(s)}else{s=s.a9()
s=new J.aC(s,s.length,A.x(s).h("aC<1>"))}return s}}
A.cx.prototype={}
A.cz.prototype={}
A.bH.prototype={
l(a){var s=A.cA(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.cJ.prototype={
l(a){return"Cyclic error in JSON stringify"}}
A.dn.prototype={
c6(a,b){var s=A.ip(a,this.gc7().a)
return s},
c8(a,b){var s=A.hE(a,this.gc9().b,null)
return s},
gc9(){return B.a4},
gc7(){return B.a3}}
A.dq.prototype={}
A.dp.prototype={}
A.dT.prototype={
bt(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.q.a8(a,r,q)
r=q+1
o=A.R(92)
s.a+=o
o=A.R(117)
s.a+=o
o=A.R(100)
s.a+=o
o=p>>>8&15
o=A.R(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.R(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.R(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.q.a8(a,r,q)
r=q+1
o=A.R(92)
s.a+=o
switch(p){case 8:o=A.R(98)
s.a+=o
break
case 9:o=A.R(116)
s.a+=o
break
case 10:o=A.R(110)
s.a+=o
break
case 12:o=A.R(102)
s.a+=o
break
case 13:o=A.R(114)
s.a+=o
break
default:o=A.R(117)
s.a+=o
o=A.R(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.R(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.R(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.q.a8(a,r,q)
r=q+1
o=A.R(92)
s.a+=o
o=A.R(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.q.a8(a,r,m)},
ar(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.d(new A.cJ(a,null))}B.a.k(s,a)},
al(a){var s,r,q,p,o=this
if(o.bs(a))return
o.ar(a)
try{s=o.b.$1(a)
if(!o.bs(s)){q=A.f2(a,null,o.gbb())
throw A.d(q)}q=o.a
if(0>=q.length)return A.b(q,-1)
q.pop()}catch(p){r=A.eS(p)
q=A.f2(a,r,o.gbb())
throw A.d(q)}},
bs(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.k.l(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bt(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.ar(a)
q.ct(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return!0}else if(t.G.b(a)){q.ar(a)
r=q.cu(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return r}else return!1},
ct(a){var s,r=this.c
r.a+="["
if(J.h3(a)){if(0>=a.length)return A.b(a,0)
this.al(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.al(a[s])}}r.a+="]"},
cu(a){var s,r,q,p,o,n,m=this,l={}
if(a.gt(a)){m.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.f5(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.N(0,new A.dU(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bt(A.W(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.b(r,n)
m.al(r[n])}p.a+="}"
return!0}}
A.dU.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.i(s,r.a++,a)
B.a.i(s,r.a++,b)},
$S:4}
A.dS.prototype={
gbb(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.d0.prototype={
l(a){return this.a4()},
$ib6:1}
A.z.prototype={}
A.cs.prototype={
l(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cA(s)
return"Assertion failed"}}
A.c2.prototype={}
A.ak.prototype={
gaw(){return"Invalid argument"+(!this.a?"(s)":"")},
gav(){return""},
l(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.v(p),n=s.gaw()+q+o
if(!s.a)return n
return n+s.gav()+": "+A.cA(s.gaL())},
gaL(){return this.b}}
A.bg.prototype={
gaL(){return A.dY(this.b)},
gaw(){return"RangeError"},
gav(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.v(q):""
else if(q==null)s=": Not greater than or equal to "+A.v(r)
else if(q>r)s=": Not in inclusive range "+A.v(r)+".."+A.v(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.v(r)
return s}}
A.cD.prototype={
gaL(){return A.y(this.b)},
gaw(){return"RangeError"},
gav(){if(A.y(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.c4.prototype={
l(a){return"Unsupported operation: "+this.a}}
A.cZ.prototype={
l(a){return"UnimplementedError: "+this.a}}
A.bi.prototype={
l(a){return"Bad state: "+this.a}}
A.cy.prototype={
l(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cA(s)+"."}}
A.bY.prototype={
l(a){return"Stack Overflow"},
$iz:1}
A.dP.prototype={
l(a){return"Exception: "+this.a}}
A.df.prototype={
l(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException"
return r}}
A.c.prototype={
aN(a,b,c){var s=A.i(this)
return A.f7(this,s.D(c).h("1(c.E)").a(b),s.h("c.E"),c)},
U(a,b){var s
A.i(this).h("n(c.E)").a(b)
for(s=this.gq(this);s.n();)if(b.$1(s.gp()))return!0
return!1},
gm(a){var s,r=this.gq(this)
for(s=0;r.n();)++s
return s},
gt(a){return!this.gq(this).n()},
gv(a){return!this.gt(this)},
gG(a){var s=this.gq(this)
if(!s.n())throw A.d(A.bz())
return s.gp()},
M(a,b){var s,r
A.ey(b,"index")
s=this.gq(this)
for(r=b;s.n();){if(r===0)return s.gp();--r}throw A.d(A.em(b,b-r,this,"index"))},
l(a){return A.hn(this,"(",")")}}
A.I.prototype={
l(a){return"MapEntry("+A.v(this.a)+": "+A.v(this.b)+")"}}
A.bR.prototype={
gB(a){return A.o.prototype.gB.call(this,0)},
l(a){return"null"}}
A.o.prototype={$io:1,
C(a,b){return this===b},
gB(a){return A.bT(this)},
l(a){return"Instance of '"+A.cU(this)+"'"},
gF(a){return A.iJ(this)},
toString(){return this.l(this)}}
A.bj.prototype={
gm(a){return this.a.length},
l(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ihv:1}
A.d3.prototype={
a3(a){if(a<=0||a>4294967296)throw A.d(A.fa(u.c+a))
return Math.random()*a>>>0},
E(){return Math.random()},
$iew:1}
A.aU.prototype={
ac(a){var s,r,q,p,o,n,m,l=this,k=4294967296,j=a<0?-1:0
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
l.Y()
l.Y()
l.Y()
l.Y()},
Y(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.d.X(o-n+(q-p)+(m-r),4294967296)>>>0},
a3(a){var s,r,q,p=this
if(a<=0||a>4294967296)throw A.d(A.fa(u.c+a))
s=a-1
if((a&s)>>>0===0){p.Y()
return(p.a&s)>>>0}do{p.Y()
r=p.a
q=r%a}while(r-q+a>=4294967296)
return q},
E(){var s,r=this
r.Y()
s=r.a
r.Y()
return((s&67108863)*134217728+(r.a&134217727))/9007199254740992},
$iew:1}
A.ah.prototype={
a4(){return"AiLevel."+this.b}}
A.cu.prototype={}
A.c0.prototype={
bi(a,b,c,d){var s,r,q,p,o,n=this
n.e=d
n.f=c
n.r=b
s=a.a
r=a.b
q=s.bn(r)
if(q.length===0)throw A.d(A.fc("no legal action for "+r))
if(s.dx){s=t.hc
p=new A.ae(new A.c7(q,s),s.h("n(c.E)").a(new A.dF()),s.h("ae<c.E>"))
return p.M(0,n.c.a3(p.gm(0)))}o=s.w
A:{if(B.i===o){s=n.bK(a)
break A}if(B.h===o){s=n.aY(a,q)
break A}s=n.bQ(a,q)
break A}return s},
c5(a){return this.bi(a,!1,null,null)},
gae(){switch(this.b.a){case 0:var s=0
break
case 1:s=40
break
case 2:s=220
break
default:s=null}return s},
bK(a){var s,r,q,p,o,n,m=this,l=m.b
if(l===B.l){l=a.b
return m.c.E()<0.6?new A.G(l):new A.P(l)}s=m.ab(a,m.gae())
if(l===B.o){l=(B.d.u(a.a.f+1,4)&1)===0?B.b:B.c
l=l===((a.b&1)===0?B.b:B.c)}else l=!1
if(l)s-=0.08
l=a.a
r=l.b
q=r.f
p=B.a.gG(r.d)
o=a.b
n=((o&1)===0?B.b:B.c)===B.b?B.c:B.b
n=l.d.j(0,n)
n.toString
if(n+p>=r.r)return new A.G(o)
return s>(q-p)/(2*q)+m.a1(0.08)?new A.G(o):new A.P(o)},
aY(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(B.a.U(t.U.a(b),new A.dz())){s=(a.b&1)===0?B.b:B.c
r=a.a
s=r.d.j(0,s)
s.toString
q=r.b
p=q.d
r=r.cy.b
if(!(r<5))return A.b(p,r)
o=s+p[r]<q.r}else o=!1
s=d.b
if(s===B.l){n=d.aE(a)
if(n===!1)return new A.P(a.b)
if(n===!0)return new A.G(a.b)
m=d.f
if(m!=null&&d.c.E()<0.75){A:{if("raise"===m&&o){s=new A.M(a.b)
break A}if("fold"===m){s=new A.P(a.b)
break A}s=new A.G(a.b)
break A}return s}l=d.c.E()
if(o&&l<0.05)return new A.M(a.b)
s=a.b
return l<B.k.aH(0.65,0.1,0.95)?new A.G(s):new A.P(s)}r=a.a
q=r.cy
q.toString
p=r.b
k=p.d
j=r.ay
if(!(j<5))return A.b(k,j)
i=k[j]
q=q.b
if(!(q<5))return A.b(k,q)
h=k[q]
g=A.fg(a)
k=d.ab(a,d.gae())
s=s===B.o
if(s)q=q>=2?0.06:0
else q=0.08+0.1*g.a
f=k-q+d.bA(a)
q=a.b
k=((q&1)===0?B.b:B.c)===B.b?B.c:B.b
k=r.d.j(0,k)
k.toString
if(k+i>=p.r)return o&&f>0.7?new A.M(q):new A.G(q)
if(o&&f>0.78+d.a1(0.05))return new A.M(q)
e=s&&f>0.2&&d.c.E()<0.06
return(2*f-1)*h>-i+d.a1(0.3)||e?new A.G(q):new A.P(q)},
bA(a){var s,r,q=this.f
if(q==null||this.aE(a)!=null)return 0
s=this.r?1.25:1
A:{if("raise"===q){r=0.14
break A}if("accept"===q){r=0.07
break A}r=-0.12
break A}return s*r},
aE(a){var s=this.ab(a,40)
if(s<=0.001)return!1
if(s>=0.999)return!0
return null},
bQ(a,b){t.U.a(b)
if(B.a.U(b,new A.dC())&&this.c1(a))return new A.M(a.b)
return this.bH(a,b)},
c1(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=a0.b,b=(c&1)===0?B.b:B.c,a=a0.a
b=a.d.j(0,b)
b.toString
s=a.b
if(b+a.gag()>=s.r)return!1
b=a.as
r=t.n
q=A.l(b,r).length===0
p=a.Q
o=t.F
n=A.l(p,o).length===0?null:B.a.gbm(A.l(p,o))
m=q&&n!=null&&n.b!=null&&n.c===c
switch(d.b.a){case 0:if(d.aE(a0)===!1)return!1
return d.c.E()<B.k.aH(0.08,0.01,0.5)
case 1:if(m)return d.c.E()<0.01
return d.ab(a0,d.gae())>0.72+d.a1(0.06)||d.c.E()<0.03
case 2:if(m)return d.c.E()<0.01
l=B.a.cb(A.l(b,r),-2,new A.dD(a0),t.S)
c=A.e([],t.Y)
if(!q){for(b=a0.gP(),r=b.length,k=0;k<r;++k){j=b[k]
if(s.A(j,a.z)>l)c.push(j)}q=!1}i=d.ck(a0)
h=i.b
g=i.a
if(c.length!==0&&a0.gP().length>1)for(b=c.length,k=0;k<c.length;c.length===b||(0,A.C)(c),++k){f=d.bp(a0,c[k])
h=Math.max(h,f.b)
g=Math.max(g,f.a)}if(h>0.9&&a0.gP().length>1)if(!(c.length!==0&&a0.gP().length===2)&&d.c.E()<0.8)return!1
if(A.l(p,o).length===0&&q){if(h>0.85+d.a1(0.03))return d.c.E()<0.35
if(B.a.bj(a0.gP(),new A.dE(a0)))return d.c.E()<0.3
return!1}if(a0.gP().length>=3)e=0.5
else e=a0.gP().length===2?0.15:0
if(h>0.62+d.a1(0.03)&&g>e+0+d.a1(0.05))return!0
return A.l(p,o).length!==0&&h<0.3&&d.c.E()<0.04}},
a1(a){return(this.c.E()*2-1)*a},
bH(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
t.U.a(b)
s=a.gP()
r=e.b
q=r===B.l
if(q&&e.c.E()<0.55){r=s.length
q=e.c.a3(r)
if(!(q>=0&&q<r))return A.b(s,q)
return new A.L(s[q],!1,a.b)}p=e.e
if(p!=null&&s.length>1&&!q){r=A.a6(s,t.L)
B.a.aU(r,new A.dB(a))
r=p==="help"?B.a.gbm(r):B.a.gG(r)
return new A.L(r,!1,a.b)}r=r===B.o
if(r&&s.length>1)o=e.bC(a)
else{q=A.e([],t.t)
for(n=s.length,m=a.a,l=m.b,k=0;k<n;++k)q.push(l.A(s[k],m.z))
j=A.e([],t.v)
for(i=A.l(m.as,t.n),h=i.length,k=0;k<h;++k){g=i[k]
f=g.c?-1:l.A(g.b,m.z)
j.push(new A.ai(g.a,f))}l=A.e([],t.w)
for(m=A.l(m.Q,t.F),i=m.length,k=0;k<i;++k)l.push(m[k].b)
q=A.eN(q,j,l,a.b)
if(!(q>=0&&q<n))return A.b(s,q)
o=s[q]}if(r&&a.a.gaf()&&s.length>1&&A.ff(a)&&e.bG(a,o)&&e.c.E()<0.5)return new A.L(o,!0,a.b)
q=!1
if(r){r=a.a
if(r.gaf())if(A.l(r.as,t.n).length===0){n=r.Q
m=t.F
if(A.l(n,m).length===1){q=B.a.gG(A.l(n,m))
n=(a.b&1)===0?B.b:B.c
r=q.b===n&&s.length>1&&A.ff(a)&&r.b.A(o,r.z)<10&&e.ab(a,120)>0.9}else r=q}else r=q
else r=q}else r=q
if(r)return new A.L(o,!0,a.b)
return new A.L(o,!1,a.b)},
bG(a,b){var s,r,q,p,o,n,m,l=a.a,k=l.as,j=t.n
if(A.l(k,j).length===0)return!1
for(k=A.l(k,j),j=k.length,s=a.b,r=-1,q=-1,p=0;p<j;++p){o=k[p]
n=o.c?-1:l.b.A(o.b,l.z)
m=(o.a&1)===0?B.b:B.c
if(m===((s&1)===0?B.b:B.c))r=Math.max(r,n)
else q=Math.max(q,n)}return B.d.gaT(B.d.a2(Math.max(r,l.b.A(b,l.z)),q))===B.d.gaT(B.d.a2(r,q))},
bC(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a6.gP(),a5=A.e([],t.t)
for(s=a4.length,r=a6.a,q=r.b,p=0;p<s;++p)a5.push(q.A(a4[p],r.z))
o=A.e([],t.v)
for(n=r.as,m=t.n,l=A.l(n,m),k=l.length,p=0;p<k;++p){j=l[p]
i=j.c?-1:q.A(j.b,r.z)
o.push(new A.ai(j.a,i))}l=a6.b
k=A.e([],t.w)
for(i=r.Q,h=t.F,g=A.l(i,h),f=g.length,p=0;p<f;++p)k.push(g[p].b)
a5=A.eN(a5,o,k,l)
if(!(a5>=0&&a5<s))return A.b(a4,a5)
e=a4[a5]
d=A.l(i,h).length===0?null:B.a.gG(A.l(i,h))
a5=!1
if(A.l(n,m).length===0)if(d!=null){a5=d.b
a5=a5!==((l&1)===0?B.b:B.c)||A.l(i,h).length>1}if(a5)return e
c=new A.dA(this,a6,this.c.a3(1073741824))
b=!1
if(d!=null){a5=d.b
if(a5!=null)a5=a5===((l&1)===0?B.b:B.c)
else a5=!0
if(a5){if(A.l(n,m).length!==0){a5=(l&1)===0?B.b:B.c
a5=r.d.j(0,a5)
a5.toString
a5=a5+r.gag()>=q.r}else a5=b
b=a5}}a5=c.$1(e)
o=b?0:0.005
if(typeof a5!=="number")return a5.cv()
a=a5+o
for(a0=e,p=0;p<s;++p){a1=a4[p]
if(a1.C(0,e))continue
a2=c.$1(a1)
if(!(a2>a+1e-9))a3=b&&Math.abs(a2-a)<1e-9&&q.A(a1,r.z)>q.A(a0,r.z)
else a3=!0
if(a3){a=a2
a0=a1}}return a0},
bp(a,b){var s,r,q,p,o,n,m=A.e([],t.aV),l=this.cr(a,m,b,this.gae()),k=a.a,j=k.b.d
k=k.ay
if(!(k<5))return A.b(j,k)
s=j[k];++k
if(!(k<5))return A.b(j,k)
r=j[k]
for(k=m.length,q=0,p=0,o=0;o<k;++o){n=m[o]
j=n.b
p+=j
q+=j*(n.a?r*(2*n.c-1):s)}if(p===0)return new A.bn(0,l)
return new A.bn(q/p-s*(2*l-1),l)},
ck(a){return this.bp(a,null)},
aS(d4,d5,d6,d7,d8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null
t.bU.a(d5)
if(d8<=0)return 0.5
s=d7==null?this.c:d7
r=d4.gcg()
q=A.e([],t.Y)
for(p=$.ej(),o=p.length,n=0;n<o;++n){m=p[n]
if(!r.O(0,m))q.push(m)}p=d4.b
l=B.d.u(p+2,4)
k=d4.gaP()
if(k!=null){o=k.length
j=d4.a.x
if(!(l<j.length))return A.b(j,l)
i=o===A.l(j[l],t.L).length}else i=!1
if(this.b===B.o){o=d4.a
j=o.cy
if(j==null)j=d3
else j=(j.a&1)===0?B.b:B.c
h=(p&1)===0
if(j!==((h?B.b:B.c)===B.b?B.c:B.b)){o=o.ch
o=o===((h?B.b:B.c)===B.b?B.c:B.b)
g=o}else g=!0}else g=!1
o=d4.a
j=o.cy
if(j==null)h=d3
else h=(j.a&1)===0?B.b:B.c
f=(p&1)===0
e=h===((f?B.b:B.c)===B.b?B.c:B.b)?j.a:d3
if(e==null)d=1.8
else{j=this.a
if(j==null)j=d3
else{if(e>>>0!==e||e>=j.length)return A.b(j,e)
j=j[e]}d=j==null?1.8:j}c=g?A.fg(d4):new A.aV(0,!1)
b=c.b
a=c.a
a0=d>1?Math.max(d,1.8):d
j=b?d:1
a1=j*Math.pow(a0,a)
j=b?d:1
a2=j*Math.pow(a0,2*a)
for(j=d5==null,h=l+1,a3=p+1,a4=t.S,a5=o.b,a6=d6==null,a7=o.Q,a8=t.F,a9=t.w,b0=o.as,b1=t.n,b2=t.v,b3=t.bW,b4=0,b5=0,b6=0;b6<d8;++b6){b7={}
B.a.an(q,s)
b7.a=0
b8=A.hs(4,new A.dG(b7,d4,l,k,q),b3)
b9=1
if(g)for(c0=[B.d.u(a3,4),B.d.u(h,4)],n=0;n<2;++n){c1=c0[n]
if(!(c1>=0&&c1<4))return A.b(b8,c1)
c2=b8[c1]
c3=c2.length
c4=0
for(;c4<c3;++c4){c5=c2[c4]
if(c5>=10)b9*=a2
else if(c5>=8)b9*=a1}}c0=A.e([],b2)
c6=A.a_(b0,!1,b1)
c6.$flags=3
c2=c6
c3=c2.length
n=0
for(;n<c3;++n){c7=c2[n]
c8=c7.c?-1:a5.A(c7.b,o.z)
c0.push(new A.ai(c7.a,c8))}c2=A.e([],a9)
c6=A.a_(a7,!1,a8)
c6.$flags=3
c3=c6
c8=c3.length
n=0
for(;n<c8;++n)c2.push(c3[n].b)
c9=a6?d3:new A.ai(p,a5.A(d6,o.z))
b5+=b9
if(j)d0=!1
else{c3=A.a6(b8[B.d.u(a3,4)],a4)
B.a.T(c3,b8[B.d.u(h,4)])
d0=A.hx(c3,c2,(f?B.b:B.c)===B.b?B.c:B.b)}c3=o.at
if(i)d1=A.iy(c0,c9,b8,c2,f?B.b:B.c,c3)
else{d2=A.iX(c0,c9,b8,c2,c3)
if(d2===(f?B.b:B.c))d1=1
else d1=d2==null?0.5:0}b4+=b9*d1
if(!j)B.a.k(d5,new A.ch(d0,b9,d1))}return b4/b5},
ab(a,b){return this.aS(a,null,null,null,b)},
cs(a,b,c,d){return this.aS(a,null,b,c,d)},
cr(a,b,c,d){return this.aS(a,b,c,null,d)}}
A.dF.prototype={
$1(a){return!t.D.a(a).c},
$S:13}
A.dz.prototype={
$1(a){return t.M.a(a) instanceof A.M},
$S:0}
A.dC.prototype={
$1(a){return t.M.a(a) instanceof A.M},
$S:0}
A.dD.prototype={
$2(a,b){return Math.max(A.y(a),this.a.a.aV(t.n.a(b)))},
$S:14}
A.dE.prototype={
$1(a){var s=this.a.a
return s.b.A(t.L.a(a),s.z)<=3},
$S:5}
A.dB.prototype={
$2(a,b){var s,r=t.L
r.a(a)
r.a(b)
r=this.a.a
s=r.b
return B.d.a2(s.A(a,r.z),s.A(b,r.z))},
$S:15}
A.dA.prototype={
$1(a){var s=new A.aU()
s.ac(this.c)
return this.a.cs(this.b,a,s,160)},
$S:16}
A.dG.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(a===i.b){s=A.e([],t.t)
for(r=i.gP(),q=r.length,i=i.a,p=i.b,o=0;o<q;++o)s.push(p.A(r[o],i.z))
return s}if(a===j.c){s=j.d
n=s==null?B.u:s}else n=B.u
i=i.a
s=i.x
if(!(a<s.length))return A.b(s,a)
m=A.l(s[a],t.L).length-n.length
s=A.e([],t.t)
for(r=n.length,q=i.b,o=0;o<n.length;n.length===r||(0,A.C)(n),++o)s.push(q.A(n[o],i.z))
for(r=j.e,p=j.a,l=0;l<m;++l){k=p.a+l
if(!(k>=0&&k<r.length))return A.b(r,k)
s.push(q.A(r[k],i.z))}p.a+=m
return s},
$S:17}
A.e_.prototype={
$3(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
t.gD.a(a4)
t.gP.a(a6)
s=A.eM(a6)
if(s!=null){r=s.a
if(r==null)r=0.5
else r=r===a3.a?1:0
return r}r=a4.length
if(r===4){q={}
p=q.a=-2
for(o=0;o<r;++o,p=n){n=Math.max(p,a4[o].b)
q.a=n}r=A.x(a4)
p=r.h("ae<1>")
m=A.a6(new A.ae(a4,r.h("n(1)").a(new A.e0(q)),p),p.h("c.E"))
r=A.x(m)
l=new A.ac(m,r.h("B(1)").a(new A.e1()),r.h("ac<1,B>")).aR(0)
r=B.a.gG(m)
p=A.a6(a6,t.l)
p.push(l.a===1?l.ga7(0):null)
return a3.$3(B.aa,r.a,p)}r=a3.b
if(!(a5>=0&&a5<4))return A.b(r,a5)
k=r[a5]
if(k.length===0)return 0.5
r=(a5&1)===0?B.b:B.c
j=r===a3.a
i=A.bL(t.S)
for(r=a5+1,p=A.x(k).c,h=t.R,g=a3.c,f=g!=null,e=a3.d,d=a3.e,c=k.$flags|0,b=null,a=0;a<k.length;++a){a0=k[a]
if(!i.k(0,a0))continue
if(f&&a4.length===e.length&&a6.length===d.length&&a5===g.a&&a0!==g.b)continue
B.a.bq(k,a)
a1=A.a6(a4,h)
a1.push(new A.ai(a5,a0))
a2=a3.$3(a1,B.d.u(r,4),a6)
p.a(a0)
c&1&&A.aA(k,"insert",2)
a1=k.length
if(a>a1)A.X(A.ex(a,null))
k.splice(a,0,a0)
if(b!=null)a1=j?a2>b:a2<b
else a1=!0
if(a1)b=a2
if(j?b===1:b===0)break}return b==null?0.5:b},
$S:18}
A.e0.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.e1.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.eg.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.eh.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.e9.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o<s[q])q=p}return q},
$S:8}
A.e8.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o>s[q])q=p}return q},
$S:8}
A.a1.prototype={
a4(){return"Suit."+this.b}}
A.S.prototype={
a4(){return"Rank."+this.b}}
A.D.prototype={
gai(){var s=this.b.b
if(0>=s.length)return A.b(s,0)
return this.a.c+s[0]},
C(a,b){if(b==null)return!1
return b instanceof A.D&&b.a===this.a&&b.b===this.b},
gB(a){return this.a.a*4+this.b.a},
l(a){return this.gai()}}
A.da.prototype={
$1(a){var s=this.a
return t.gs.a(a).c===B.q.a8(s,0,s.length-1)},
$S:19}
A.db.prototype={
$1(a){var s,r,q,p=t._.a(a).b
if(0>=p.length)return A.b(p,0)
p=p[0]
s=this.a
r=s.length
q=r-1
if(!(q>=0))return A.b(s,q)
return p===s[q]},
$S:20}
A.e4.prototype={
$1(a){return t.E.a(a) instanceof A.aF},
$S:21}
A.e6.prototype={
$2(a,b){var s,r
t.H.a(a)
for(s=this.a,r=0;r<4;++r)if(((r&1)===0?B.b:B.c)===a)s.j(0,r).k(0,b)},
$S:22}
A.e5.prototype={
$1(a){return t.L.a(a).a===B.P},
$S:5}
A.cC.prototype={
bw(a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="s"
if(a5.a){if(b0.length===0)B.a.k(a5.y,B.al)
a5.b=!0
s=A.a6($.ej(),t.L)
r=a5.f
q=new A.aU()
q.ac((r^625341585)>>>0)
B.a.an(s,q)
a5.c=A.eA(s,0,A.iA(20,"count",t.S),A.x(s).c).cn(0)
s=a5.e
a5.Q=A.c1(3,s,(r^1540483477)>>>0)
p=r
r=s
s=p}else{s=a5.e
r=a5.f
a5.Q=A.c1(a5.r,s,r)
p=r
r=s
s=p}for(q=b0.length,o=a5.y,n=t.f,m=a5.r,l=a5.as,k=l.a,j=a5.cx,i=a5.ch,h=t.F,g=t.S,f=t.N,e=a5.ax,d=a5.d,c=0;c<b0.length;b0.length===q||(0,A.C)(b0),++c){b=n.a(b0[c])
a=b.j(0,"t")
a0=J.az(a)
if(!a0.C(a,"draw"))if(a0.C(a,"pick")){a0=b.j(0,a6)
a0.toString
A.y(a0)
a1=b.j(0,"i")
a1.toString
d.i(0,a0,A.y(a1))
if(d.a===4){a0=a5.az()
a5.b=!1
a5.Q=A.c1(a0,r,s)
k.J(0)
l.b=null
l.d=l.c=!1
a5.at=0}}else if(a0.C(a,"draw-end")){a0=a5.b0()
if(a0==null)a0=m
a5.b=!1
a5.Q=A.c1(a0,r,s)
k.J(0)
l.b=null
l.d=l.c=!1
a5.at=0}else if(a0.C(a,"next")){a0=a5.Q
a0===$&&A.r()
a0.ao()
e.J(0)
a5.cy=a5.ay=!1}else if(a0.C(a,"show")){a0=a5.Q
a0===$&&A.r()
a1=b.j(0,a6)
a1.toString
a0.am(A.y(a1))}else if(a0.C(a,"ready")){a0=b.j(0,a6)
a0.toString
e.k(0,A.y(a0))}else if(a0.C(a,"reveal-end"))a5.ay=!0
else if(a0.C(a,"bots-reveal"))a5.cy=!0
else if(a0.C(a,"signal")){a0=a5.Q
a0===$&&A.r()
a1=a0.r
a2=A.a_(a0.Q,!1,h)
a2.$flags=3
a1=""+a1+"-"+a2.length
a0=i.j(0,a1)
if(a0==null){a0=A.m(g,f)
i.i(0,a1,a0)}a1=b.j(0,a6)
a1.toString
A.y(a1)
a3=b.j(0,"k")
a3.toString
a0.i(0,a1,A.W(a3))}else if(a0.C(a,"opine-end")){a4=a5.gZ()
if(a4!=null)j.k(0,a4)}else if(a0.C(a,"suggest")){a0=b.j(0,a6)
a0.toString
A.y(a0)
a1=b.j(0,"a")
a1.toString
a5.aD(a0,A.W(a1))}else if(J.F(b.j(0,"t"),"forfeit")){if(a5.b){a5.b=!1
a5.Q=A.c1(m,r,s)
k.J(0)
l.b=null
l.d=l.c=!1
a5.at=0}a0=a5.Q
a0===$&&A.r()
a1=b.j(0,a6)
a1.toString
a0.aa((A.y(a1)&1)===0?B.b:B.c)}else{a0=a5.Q
a0===$&&A.r()
a0.a5(A.fG(b))}B.a.k(o,b)}if(!a5.b){s=a5.Q
s===$&&A.r()
s=s.e
l.a5(A.eA(s,a5.at,null,A.x(s).c))}s=a5.Q
s===$&&A.r()
a5.at=s.e.length},
az(){var s,r,q,p,o=this.d,n=A.i(o),m=new A.aa(o,n.h("aa<1>")).gG(0)
for(n=new A.aI(o,o.r,o.e,n.h("aI<1>"));n.n();){s=n.d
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
b5(a,b,c){var s,r,q,p,o,n=this,m=n.c.length,l=n.d,k=t.S,j=A.bw(l,k,k),i=b==null
if(i||c)k=B.af
else{k=A.m(k,t.L)
for(s=new A.a9(l,A.i(l).h("a9<1,2>")).gq(0);s.n();){r=s.d
q=r.a
p=n.c
o=r.b
if(!(o>=0&&o<p.length))return A.b(p,o)
k.i(0,q,p[o])}}s=!1
if(n.b)if(i){i=n.w
if(!(a>=0&&a<i.length))return A.b(i,a)
l=i[a]==null&&!l.K(a)}else l=s
else l=s
return new A.de(m,j,k,b,c,l)},
bL(a){return this.b5(a,null,!1)},
b4(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i
t.p.a(a)
for(s=this.gah(),r=s.length,q=t.S,p=t.N,o=t.H,n=t.O,m=0;m<s.length;s.length===r||(0,A.C)(s),++m){l=s[m]
k=a.j(0,l)
if(k==null){k=A.e([],n)
a.i(0,l,k)}j=this.Q
j===$&&A.r()
i=A.T([B.b,0,B.c,0],o,q)
J.ek(k,A.fe(j,l,!1,!1,!1,b,this.b5(l,c,d),new A.dg(),null,null,!1,B.e,B.e,new A.c_(A.m(q,p),i)))}},
b3(a,b){return this.b4(a,b,null,!1)},
aZ(a){var s,r=this
r.b=!1
r.Q=A.c1(a,r.e,r.f)
s=r.as
s.a.J(0)
s.b=null
s.d=s.c=!1
r.at=0},
b0(){var s,r,q,p,o,n,m=this,l=m.d
if(!B.a.U(m.gah(),l.gc4()))return null
s=new A.aU()
s.ac(m.f)
for(r=t.t,q=0;q<4;++q){if(l.K(q))continue
p=A.e([],r)
for(o=0;o<m.c.length;++o)if(!l.aI(o))p.push(o)
n=s.a3(p.length)
if(!(n>=0&&n<p.length))return A.b(p,n)
l.i(0,q,p[n])}return m.az()},
bY(a){var s
if(a<0){return A.b(B.C,a)
s=B.C[a]}else s=B.A
return s},
gbc(){var s,r,q,p,o,n=A.e([],t.eQ)
for(s=this.w,r=s.length,q=0;q<4;++q){if(!(q<r))return A.b(s,q)
p=s[q]
A:{if(p==null){o=1.8
break A}if(B.l===p){o=1
break A}o=B.k.aH(1.8,1,2.4)
break A}n.push(o)}return n},
cf(a){var s
A.y(a)
s=this.w
if(!(a>=0&&a<s.length))return A.b(s,a)
return s[a]==null},
gah(){var s,r,q,p=A.e([],t.t)
for(s=this.w,r=s.length,q=0;q<4;++q){if(!(q<r))return A.b(s,q)
if(s[q]==null)p.push(q)}return p},
aA(a){var s,r=this.Q
r===$&&A.r()
if(r.w!==B.f||r.dx)return!1
s=B.d.u(a-(B.d.u(r.ax+3,4)+1)+4,4)
if(s<2)return!1
if(A.l(r.as,t.n).length<=s-2){r=this.Q
r=this.ch.j(0,""+r.r+"-"+A.l(r.Q,t.F).length)
r=r==null?null:r.K(a)
r=r!==!0}else r=!1
return r},
bD(a){var s,r,q,p,o,n,m,l,k,j=this
t.p.a(a)
s=j.Q
s===$&&A.r()
if(s.w!==B.f)return
r=s.at
s=j.w
q=s.length
if(!(r>=0&&r<q))return A.b(s,r)
if(s[r]!=null)return
p=B.d.u(r+2,4)
if(!(p<q))return A.b(s,p)
if(s[p]==null||!j.aA(p))return
q=A.e([],t.t)
o=j.Q.x
if(!(p<o.length))return A.b(o,p)
o=A.l(o[p],t.L)
n=o.length
m=j.e
l=0
for(;l<n;++l)q.push(m.A(o[l],j.Q.z))
s=s[p]
if(s==null)s=B.r
o=j.z
k=A.iz(q,s,o)
if(k==null||o.E()<0.25)return
s=j.ch
q=j.Q
q=""+q.r+"-"+A.l(q.Q,t.F).length
o=s.j(0,q)
if(o==null){o=A.m(t.S,t.N)
s.i(0,q,o)
s=o}else s=o
s.i(0,p,k)
B.a.k(j.y,A.T(["t","signal","s",p,"k",k],t.N,t.X))
j.I(a,0)},
gZ(){var s,r=this.Q
r===$&&A.r()
s=r.cy
if(r.w!==B.h||s==null)return null
return""+r.r+"-"+s.b},
gc_(){var s=this.CW.j(0,this.gZ())
return s==null?B.e:s},
bh(a){var s,r,q,p=this,o=p.gZ(),n=p.Q
n===$&&A.r()
s=n.cy
r=!1
if(o!=null)if(s!=null){q=p.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(q[a]==null){q=(a&1)===0?B.b:B.c
if(q!==((s.a&1)===0?B.b:B.c))if(a!==n.ga_()){n=p.CW.j(0,o)
n=n==null?null:n.K(a)
n=n!==!0}else n=r
else n=r}else n=r}else n=r
else n=r
return n},
bZ(a){var s=this.Q
s===$&&A.r()
s=s.cy
s.toString
A:{if("accept"===a){s="Joga!"
break A}if("fold"===a){s="Corre!"
break A}s=s.b
if(!(s<4))return A.b(B.B,s)
s=B.B[s]+"!"
break A}return s},
aD(a,b){var s,r=this.CW,q=this.gZ()
q.toString
s=r.j(0,q)
if(s==null){s=A.m(t.S,t.N)
r.i(0,q,s)
r=s}else r=s
r.i(0,a,this.bZ(b))},
gaO(){var s,r,q,p=this,o=p.gZ(),n=p.Q
n===$&&A.r()
s=n.ga_()
if(o==null||s==null||p.e.ay>0)return!1
n=p.w
r=n.length
if(s>>>0!==s||s>=r)return A.b(n,s)
if(n[s]==null)return!1
q=B.d.u(s+2,4)
if(!(q<r))return A.b(n,q)
r=!1
if(n[q]==null)if(!p.cx.O(0,o)){n=p.CW.j(0,o)
n=n==null?null:n.K(q)
n=n!==!0}else n=r
else n=r
return n},
aq(a){var s,r=this.gc_().j(0,B.d.u(a+2,4))
if(r==null)return null
A:{if("Joga!"===r){s="accept"
break A}if("Corre!"===r){s="fold"
break A}s="raise"
break A}return s},
b_(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.p.a(a)
s=h.gZ()
r=h.Q
r===$&&A.r()
q=r.cy
if(s==null||q==null)return
p=r.ga_()
if(p==null)return
o=B.d.u(p+2,4)
r=h.w
if(!(o<r.length))return A.b(r,o)
if(r[o]!=null){n=h.CW.j(0,s)
n=n==null?null:n.K(o)
n=n===!0}else n=!0
if(n)return
r=r[o]
r.toString
n=h.bY(o)
m=h.gbc()
l=h.Q
k=l.cy
k.toString
j=A.e([new A.G(o),new A.P(o)],t.u)
if(k.b+1<5)j.push(new A.M(o))
i=new A.c0(m,r,h.z,n).aY(new A.be(l,o),j)
A:{if(i instanceof A.G){r="accept"
break A}if(i instanceof A.M){r="raise"
break A}r="fold"
break A}h.aD(o,r)
B.a.k(h.y,A.T(["t","suggest","s",o,"a",r],t.N,t.X))
h.I(a,850)},
ga6(){var s=this,r=!1
if(!s.b)if(s.e.ay<=0)if(!s.ay){r=s.Q
r===$&&A.r()
r=r.gaQ()&&B.a.U(s.gah(),new A.dh(s))}return r},
bg(a){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
s=!1
if(q[a]==null)if(r.ga6()){q=r.Q
q===$&&A.r()
q=q.aG(a)&&!r.ax.O(0,a)}else q=s
else q=s
return q},
aF(a,b){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(q[a]!=null||b.a!==a)throw A.d(A.U("seat "+a+" is not a person"))
if(r.b)throw A.d(A.U("drawing for the dealer"))
q=r.Q
q===$&&A.r()
q.a5(b)
B.a.k(r.y,A.fH(b))
s=A.m(t.S,t.Q)
r.I(s,0)
r.W(s)
return s},
gak(){var s,r,q,p,o,n,m=this,l=null
if(m.b)return l
s=m.Q
s===$&&A.r()
r=s.w
switch(r.a){case 1:s=s.at
r=m.w
if(!(s>=0&&s<r.length))return A.b(r,s)
if(!(r[s]==null))s=l
return s
case 2:case 0:if(r===B.i){q=s.db
q.toString
p=q}else p=((s.cy.a&1)===0?B.b:B.c)===B.b?B.c:B.b
o=s.ga_()
if(o!=null){s=m.w
if(o>>>0!==o||o>=s.length)return A.b(s,o)
s=s[o]==null}else s=!1
if(s)return o
if(r===B.h)return l
for(s=m.w,r=s.length,n=0;n<4;++n){if(((n&1)===0?B.b:B.c)===p){if(!(n<r))return A.b(s,n)
q=s[n]==null}else q=!1
if(q)return n}return l
case 3:case 4:return l}},
cm(a){var s,r,q,p,o,n=this
if(n.b){B.a.k(n.y,B.ag)
s=A.m(t.S,t.Q)
n.b7(s,n.b0())
n.W(s)
return s}if(n.gak()==null&&n.gaO()){r=n.gZ()
r.toString
n.cx.k(0,r)
B.a.k(n.y,B.aj)
s=A.m(t.S,t.Q)
n.W(s)
if(s.a===0)n.I(s,0)
return s}if(n.gak()==null&&n.ga6()){n.ay=!0
B.a.k(n.y,B.ah)
s=A.m(t.S,t.Q)
n.W(s)
if(s.a===0)n.I(s,0)
return s}q=n.gak()
if(q==null)throw A.d(A.U("nobody to wait for"))
r=n.Q
r===$&&A.r()
s=n.aF(q,new A.c0(null,B.r,n.z,B.A).c5(new A.be(r,q)))
r=n.y
p=B.a.ci(r,new A.di(q))
if(!(p>=0&&p<r.length))return A.b(r,p)
o=A.et(r[p],t.N,t.X)
o.i(0,"to",!0)
B.a.i(r,p,o)
if(a!=null&&n.Q.w!==B.m&&n.cj(q)>=a)n.aa(q).N(0,new A.dj(s))
return s},
cj(a){var s,r,q,p
for(s=this.y,r=A.x(s).h("bV<1>"),s=new A.bV(s,r),s=new A.ab(s,s.gm(0),r.h("ab<K.E>")),r=r.h("K.E"),q=0;s.n();){p=s.d
if(p==null)p=r.a(p)
if(!J.F(p.j(0,"s"),a))continue
if(!J.F(p.j(0,"to"),!0))break;++q}return q},
aa(a){var s,r,q=this
if(q.b)q.aZ(q.r)
s=q.Q
s===$&&A.r()
s.aa((a&1)===0?B.b:B.c)
B.a.k(q.y,A.T(["t","forfeit","s",a],t.N,t.X))
r=A.m(t.S,t.Q)
q.I(r,0)
return r},
c2(a,b){var s,r,q,p,o,n,m,l=this
t.f.a(b)
s=b.j(0,"t")
A:{if("blind"===s){r=b.j(0,"i")
r.toString
A.y(r)
q=l.Q
q===$&&A.r()
q=q.x
if(!(a>=0&&a<q.length))return A.b(q,a)
p=A.l(q[a],t.L)
if(r<0||r>=p.length)A.X(A.U("no card "+r))
if(!(r>=0&&r<p.length))return A.b(p,r)
r=l.aF(a,new A.L(p[r],!1,a))
break A}if("pick"===s){r=b.j(0,"i")
r.toString
A.y(r)
q=!0
if(l.b){o=l.w
if(!(a>=0&&a<o.length))return A.b(o,a)
if(o[a]==null){q=l.d
q=q.K(a)||r<0||r>=l.c.length||q.aI(r)}}if(q)A.X(A.U("cannot draw "+r))
l.d.i(0,a,r)
B.a.k(l.y,A.T(["t","pick","s",a,"i",r],t.N,t.X))
n=A.m(t.S,t.Q)
l.b3(n,0)
l.W(n)
r=n
break A}if("show"===s){if(!l.bg(a))A.X(A.U("nothing to show"))
r=l.Q
r===$&&A.r()
r.am(a)
B.a.k(l.y,A.T(["t","show","s",a],t.N,t.X))
n=A.m(t.S,t.Q)
l.I(n,0)
l.W(n)
r=n
break A}if("ready"===s){if(!l.bg(a))A.X(A.U("nothing to pass"))
l.ax.k(0,a)
B.a.k(l.y,A.T(["t","ready","s",a],t.N,t.X))
n=A.m(t.S,t.Q)
l.I(n,0)
l.W(n)
r=n
break A}if("suggest"===s){r=b.j(0,"a")
r.toString
A.W(r)
if(!l.bh(a))A.X(A.U("nothing to suggest"))
if(!B.a.O(B.a8,r))A.X(A.U("bad suggestion"))
if(r==="raise"){q=l.Q
q===$&&A.r()
q=q.cy.b+1>=5}else q=!1
if(q)A.X(A.U("no higher raise"))
l.aD(a,r)
B.a.k(l.y,A.T(["t","suggest","s",a,"a",r],t.N,t.X))
n=A.m(t.S,t.Q)
l.I(n,0)
l.W(n)
r=n
break A}if("signal"===s){r=b.j(0,"k")
r.toString
A.W(r)
q=l.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(!(q[a]==null&&l.aA(a)))A.X(A.U("no signal now"))
if(r!=="call"&&r!=="help")A.X(A.U("bad signal"))
q=l.ch
o=l.Q
o===$&&A.r()
o=""+o.r+"-"+A.l(o.Q,t.F).length
m=q.j(0,o)
if(m==null){m=A.m(t.S,t.N)
q.i(0,o,m)
q=m}else q=m
q.i(0,a,r)
B.a.k(l.y,A.T(["t","signal","s",a,"k",r],t.N,t.X))
n=A.m(t.S,t.Q)
l.I(n,0)
r=n
break A}r=A.et(b,t.N,t.X)
r.i(0,"s",a)
r=l.aF(a,A.fG(r))
break A}return r},
b7(a,b){var s,r,q=this
t.p.a(a)
s=b==null
r=s?q.r:b
q.b4(a,s?0:850,r,s)
q.aZ(r)
q.I(a,s?1800:2800)},
W(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
t.p.a(a5)
if(a4.b){for(s=a4.d,r=a4.z,q=a4.y,p=t.N,o=t.X,n=t.t,m=a4.w,l=m.length,k=0;k<4;++k){if(!(k<l))return A.b(m,k)
if(m[k]==null||s.K(k))continue
j=A.e([],n)
for(i=0;i<a4.c.length;++i)if(!s.aI(i))j.push(i)
h=r.a3(j.length)
if(!(h>=0&&h<j.length))return A.b(j,h)
s.i(0,k,j[h])
B.a.k(q,A.T(["t","pick","s",k,"i",s.j(0,k)],p,o))
a4.b3(a5,600)}if(s.a<4)return
a4.b7(a5,a4.az())}for(s=a4.w,r=s.length,q=a4.y,p=a4.z,o=a4.as,n=a4.ch,m=t.F,l=a4.ax,j=t.S,h=t.x;;){g=a4.Q
g===$&&A.r()
f=g.w
if(f===B.m)return
if(f===B.j){a4.bF(a5)
if(a4.ga6())return
g=A.bw(a4.Q.fy,j,h)
e=g.gt(g)?2200:3500
a4.Q.ao()
l.J(0)
a4.cy=a4.ay=!1
B.a.k(q,B.ak)
a4.I(a5,e)
continue}d=a4.bE()
if(d==null){a4.b_(a5)
a4.bD(a5)
return}if(a4.Q.w===B.h){g=B.d.u(d+2,4)
if(!(g<r))return A.b(s,g)
g=s[g]!=null&&a4.aq(d)==null}else g=!1
if(g)a4.b_(a5)
if(o.e)e=1400
else e=a4.Q.w===B.h&&a4.aq(d)!=null?1500:850
if(d>>>0!==d||d>=r)return A.b(s,d)
g=s[d]
g.toString
c=a4.gbc()
b=a4.Q
if(b.w===B.f){a=b.r
a0=A.a_(b.Q,!1,m)
a0.$flags=3
a=n.j(0,""+a+"-"+a0.length)
if(a==null)a=B.e}else a=B.e
a1=B.d.u(d+2,4)
a=a.j(0,a1)
a2=a4.Q.w===B.h?a4.aq(d):null
if(!(a1<r))return A.b(s,a1)
a3=new A.c0(c,g,p,B.A).bi(new A.be(b,d),s[a1]==null,a2,a)
a4.Q.a5(a3)
B.a.k(q,A.fH(a3))
a4.I(a5,e)}},
bE(){var s,r,q,p,o=this,n=null,m=o.Q
m===$&&A.r()
s=m.w
switch(s.a){case 1:m=m.at
s=o.w
if(!(m>=0&&m<s.length))return A.b(s,m)
if(s[m]==null)m=n
return m
case 2:case 0:if(s===B.i){r=m.db
r.toString
q=r}else q=((m.cy.a&1)===0?B.b:B.c)===B.b?B.c:B.b
if(s===B.h){m=m.ga_()
m.toString
s=o.w
if(!(m>=0&&m<s.length))return A.b(s,m)
if(s[m]==null||o.gaO())return n
return m}m=A.e([],t.t)
for(p=0;p<4;++p)if(((p&1)===0?B.b:B.c)===q)m.push(p)
if(B.a.U(m,o.gbl()))return n
return o.Q.ga_()
case 3:case 4:return n}},
I(b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this
t.p.a(b2)
s=b1.as
r=b1.Q
r===$&&A.r()
r=r.e
s.a5(A.eA(r,b1.at,null,A.x(r).c))
b1.at=b1.Q.e.length
for(r=b1.gah(),q=r.length,p=b1.w,o=p.length,n=b1.CW,m=b1.gbl(),l=t.O,k=t.S,j=t.N,i=t.H,h=t.L,g=b1.ax,f=b1.ch,e=t.F,d=0;d<r.length;r.length===q||(0,A.C)(r),++d){c=r[d]
b=b2.j(0,c)
if(b==null){b=A.e([],l)
b2.i(0,c,b)}a=b1.Q
a0=b1.b?new A.c_(A.m(k,j),A.T([B.b,0,B.c,0],i,k)):s
a1=b1.ga6()
if(!(c<o))return A.b(p,c)
a2=!1
if(p[c]==null)if(b1.ga6()){a2=b1.Q
if(a2.w===B.j)a3=a2.fx||a2.db!=null
else a3=!1
a4=!1
if(a3)if(!a2.fy.K(c)){a2=a2.x
if(!(c<a2.length))return A.b(a2,c)
a5=A.a_(a2[c],!1,h)
a5.$flags=3
a2=a5.length!==0}else a2=a4
else a2=a4
a2=a2&&!g.O(0,c)}a3=b1.bh(c)
a4=n.j(0,b1.gZ())
if(a4==null)a4=B.e
a6=p[c]==null&&b1.aA(c)
a7=b1.Q
if(a7.w===B.f){a8=a7.r
a5=A.a_(a7.Q,!1,e)
a5.$flags=3
a8=f.j(0,""+a8+"-"+a5.length)
a7=a8==null?B.e:a8}else a7=B.e
a7=a7.j(0,c)
a8=b1.Q
if(a8.w===B.f){a9=a8.r
a5=A.a_(a8.Q,!1,e)
a5.$flags=3
a9=f.j(0,""+a9+"-"+a5.length)
a8=a9==null?B.e:a9}else a8=B.e
a8=a8.j(0,(c+2)%4)
a9=b1.Q
if(a9.w===B.f){b0=a9.r
a5=A.a_(a9.Q,!1,e)
a5.$flags=3
b0=f.j(0,""+b0+"-"+a5.length)
a9=b0==null?B.e:b0}else a9=B.e
J.ek(b,A.fe(a,c,a2,a6,a3,b3,b1.b?b1.bL(c):null,m,a7,a8,a1,a9,a4,a0))}},
bF(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.p.a(a)
if(!g.cy){s=g.Q
s===$&&A.r()
s=!s.gaQ()||g.e.ay>0}else s=!0
if(s)return
g.cy=!0
s=g.y
B.a.k(s,B.ai)
for(r=t.N,q=t.X,p=g.z,o=g.w,n=o.length,m=t.L,l=0;l<4;++l){if(!(l<n))return A.b(o,l)
if(o[l]!=null){k=g.Q
k===$&&A.r()
if(k.w===B.j)j=k.fx||k.db!=null
else j=!1
i=!1
if(j)if(!k.fy.K(l)){k=k.x
if(!(l<k.length))return A.b(k,l)
h=A.a_(k[l],!1,m)
h.$flags=3
k=h.length!==0}else k=i
else k=i
k=!k}else k=!0
if(k)continue
if(p.E()>=0.001)continue
k=g.Q
k===$&&A.r()
k.am(l)
B.a.k(s,A.T(["t","show","s",l],r,q))
g.I(a,850)}}}
A.dg.prototype={
$1(a){return!1},
$S:1}
A.dh.prototype={
$1(a){var s,r
A.y(a)
s=this.a
r=s.Q
r===$&&A.r()
return r.aG(a)&&!s.ax.O(0,a)},
$S:1}
A.di.prototype={
$1(a){return J.F(t.f.a(a).j(0,"s"),this.a)},
$S:23}
A.dj.prototype={
$2(a,b){var s,r
A.y(a)
t.Q.a(b)
s=this.a
r=s.j(0,a)
if(r==null){r=A.e([],t.O)
s.i(0,a,r)
s=r}else s=r
return J.h1(s,b)},
$S:24}
A.e2.prototype={
$2(a,b){A.y(a)
return B.d.a2(A.y(b),a)},
$S:25}
A.aK.prototype={
a4(){return"ManilhaMode."+this.b}}
A.dM.prototype={
S(){var s,r=this,q=A.m(t.N,t.X)
q.i(0,"manilhas",r.c.b)
q.i(0,"coberta",r.w)
if(!r.x)q.i(0,"cobertaParceiro",!1)
q.i(0,"ferro",r.y)
q.i(0,"verNoTruco",r.z)
q.i(0,"verNaMaoDeOnze",r.Q)
q.i(0,"terceiraCarta",r.as)
q.i(0,"primeiraCarta",r.at)
q.i(0,"tempo",r.ax)
s=r.ay
if(s>0)q.i(0,"lento",s)
return q},
A(a,b){var s
switch(this.c.a){case 0:if(b!=null&&a.a===B.D[(b.a.a+1)%10])return 10+a.b.a
break
case 1:s=B.a.aJ(B.ac,a)
if(s>=0)return 10+s
break}return a.a.a}}
A.bd.prototype={
S(){var s,r=A.m(t.N,t.X)
r.i(0,"s",this.a)
s=this.b
if(s!=null)r.i(0,"c",s.gai())
if(this.c)r.i(0,"x",!0)
return r}}
A.cV.prototype={
S(){var s,r,q,p=A.m(t.N,t.X),o=A.e([],t.d)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.C)(s),++q)o.push(s[q].S())
p.i(0,"p",o)
o=this.b
if(o!=null)p.i(0,"w",o.b)
p.i(0,"t",this.c)
return p}}
A.ax.prototype={
S(){var s,r,q,p,o,n,m,l,k,j,i=this,h=t.N,g=A.m(h,t.X)
g.i(0,"me",i.a)
g.i(0,"rules",i.b.S())
g.i(0,"phase",i.c.b)
g.i(0,"turn",i.d)
g.i(0,"dealer",i.e)
g.i(0,"foot",i.f)
g.i(0,"hand#",i.r)
s=i.w
if(s!=null)g.i(0,"vira",s.gai())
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
for(q=i.ax,p=q.length,o=0;o<q.length;q.length===p||(0,A.C)(q),++o)r.push(q[o].S())
g.i(0,"rounds",r)
s=A.e([],s)
for(r=i.ay,q=r.length,o=0;o<r.length;r.length===q||(0,A.C)(r),++o)s.push(r[o].S())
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
for(p=r.length,o=0;o<r.length;r.length===p||(0,A.C)(r),++o){n=r[o]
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
if(r.gv(r)){q=A.m(h,t.a)
for(r=r.gL(),r=r.gq(r);r.n();){p=r.gp()
m=p.a
l=A.e([],s)
for(p=p.b,k=p.length,o=0;o<p.length;p.length===k||(0,A.C)(p),++o){n=p[o]
j=n.b.b
if(0>=j.length)return A.b(j,0)
l.push(n.a.c+j[0])}q.i(0,""+m,l)}g.i(0,"shown",q)}if(i.id)g.i(0,"reveal",!0)
if(i.k1)g.i(0,"canShow",!0)
if(i.k2)g.i(0,"canSuggest",!0)
if(i.k3)g.i(0,"canSignal",!0)
s=i.k4
if(s!=null)g.i(0,"mySignal",s)
s=i.ok
if(s!=null)g.i(0,"partnerSignal",s)
s=i.p1
if(s.gv(s)){r=A.m(h,h)
for(s=s.gL(),s=s.gq(s);s.n();){q=s.gp()
r.i(0,""+q.a,q.b)}g.i(0,"signals",r)}s=i.p2
if(s.gv(s)){h=A.m(h,h)
for(s=s.gL(),s=s.gq(s);s.n();){r=s.gp()
h.i(0,""+r.a,r.b)}g.i(0,"speech",h)}h=i.p3
if(h!=null)g.i(0,"toast",h)
if(i.p4)g.i(0,"showLast",!0)
h=i.R8
if(h>0)g.i(0,"delay",h)
h=i.RG
if(h!=null)g.i(0,"draw",h.S())
return g}}
A.dy.prototype={
$1(a){var s,r=a.a,q=a.c,p=!1
if(q){s=this.a
if(r!==s)p=r!==B.d.u(s+2,4)||!this.b.b.x}return new A.bd(r,p?null:a.b,q)},
$S:26}
A.de.prototype={
S(){var s,r,q,p,o=this,n=t.N,m=A.m(n,t.X)
m.i(0,"n",o.a)
s=A.m(n,t.S)
for(r=o.b.gL(),r=r.gq(r);r.n();){q=r.gp()
s.i(0,""+q.a,q.b)}m.i(0,"p",s)
s=o.c
if(s.gv(s)){n=A.m(n,n)
for(s=s.gL(),s=s.gq(s);s.n();){r=s.gp()
q=r.a
r=r.b
p=r.b.b
if(0>=p.length)return A.b(p,0)
n.i(0,""+q,r.a.c+p[0])}m.i(0,"c",n)}n=o.d
if(n!=null)m.i(0,"d",n)
if(o.e)m.i(0,"to",!0)
if(o.f)m.i(0,"can",!0)
return m}}
A.c_.prototype={
a5(a){var s,r,q,p,o,n,m=this
t.e6.a(a)
m.e=!1
for(s=a.$ti,r=new A.ab(a,a.gm(0),s.h("ab<K.E>")),s=s.h("K.E"),q=m.r,p=m.a;r.n();){o=r.d
if(o==null)o=s.a(o)
if(o instanceof A.b8){p.J(0)
m.b=null
m.d=!1
m.c=o.f
continue}if(o instanceof A.b3){m.c=m.e=m.d=!1
continue}if(o instanceof A.bf){p.i(0,o.a,o.c+"!")
continue}if(o instanceof A.bU){p.i(0,o.a,"Cai dentro!")
continue}if(o instanceof A.b7){o=o.a
p.i(0,o,"Corro.")
continue}if(o instanceof A.b5){n=o.a
p.i(0,n,o.b?"Vamos jogar!":"Corro.")
continue}if(o instanceof A.bh){m.e=m.d=!0
continue}if(o instanceof A.as){n=o.a
m.b=new A.cg(o.b,n)
continue}if(o instanceof A.aH){o=o.a
n=q.j(0,o)
n.toString
q.i(0,o,n+1)
continue}if(o instanceof A.aF){m.b=null
m.d=!1
continue}if(o instanceof A.b4)continue}},
cp(a){var s,r=this.b
if(r!=null){s=r.b
if(s==null)return"Embuchou tudo, ningu\xe9m marca."
s=s===a?"N\xf3s":"Eles"
return s+" +"+r.a}if(this.c)return"M\xe3o de ferro! Ningu\xe9m v\xea as cartas."
return null}}
A.aq.prototype={
a4(){return"GamePhase."+this.b}}
A.a4.prototype={}
A.L.prototype={
l(a){var s=this.b.l(0),r=this.c?", covered":""
return"PlayCard("+this.a+", "+s+r+")"}}
A.M.prototype={
l(a){return"Raise("+this.a+")"}}
A.G.prototype={
l(a){return"Accept("+this.a+")"}}
A.P.prototype={
l(a){return"Fold("+this.a+")"}}
A.O.prototype={}
A.b8.prototype={}
A.b5.prototype={}
A.b3.prototype={}
A.bf.prototype={}
A.bU.prototype={}
A.b7.prototype={}
A.bh.prototype={}
A.as.prototype={}
A.aH.prototype={}
A.b4.prototype={}
A.aF.prototype={}
A.a0.prototype={}
A.bW.prototype={}
A.dw.prototype={}
A.cB.prototype={
l(a){return"GameRuleError: "+this.a}}
A.dH.prototype={
gag(){var s,r,q=this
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
return q!==((s.a&1)===0?B.b:B.c)?r:B.d.u(r+1,4)
case 0:s=o.db
s.toString
p=B.d.u(o.f+1,4)
return((p&1)===0?B.b:B.c)===s?p:B.d.u(p+1,4)
default:return null}},
aV(a){return a.c?-1:this.b.A(a.b,this.z)},
ao(){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.w!==B.j)throw A.d(A.U("hand still in progress"));++i.r
i.f=B.d.u(i.f+1,4)
s=$.ej()
r=t.L
s=A.a6(s,r)
B.a.an(s,i.c)
q=s
s=t.aa
p=A.e([],s)
for(o=0;o<4;++o){n=o*3
p.push(B.a.bu(q,n,n+3))}i.x=p
s=A.e([],s)
for(p=i.x,n=p.length,m=0;m<p.length;p.length===n||(0,A.C)(p),++m){l=A.a_(p[m],!1,r)
l.$flags=3
s.push(l)}i.y=s
s=i.b
if(s.c===B.E){if(12>=q.length)return A.b(q,12)
r=q[12]}else r=null
i.z=r
B.a.J(i.Q)
B.a.J(i.as)
m=i.ay=0
i.ch=null
i.cx=i.CW=!1
i.cy=null
r=i.fx=!1
i.fy.J(0)
i.ax=i.at=B.d.u(i.f+1,4)
p=A.e([],t.c)
for(n=i.d,k=s.e;m<2;++m){j=B.a7[m]
if(n.j(0,j)===k)p.push(j)}n=p.length
k=n===2
i.dy=k
i.dx=k?s.y:r
s=n===1?B.a.ga7(p):null
i.db=s
i.w=s!=null?B.i:B.f
r=i.z
p=i.dx
B.a.k(i.e,new A.b8(i.y,r,s,p))},
bn(a){var s,r,q,p,o=this,n=(a&1)===0?B.b:B.c
switch(o.w.a){case 0:if(n!==o.db)return B.v
return A.e([new A.G(a),new A.P(a)],t.u)
case 2:if(a!==o.ga_())return B.v
s=A.e([new A.G(a),new A.P(a)],t.u)
if(o.cy.b+1<5)s.push(new A.M(a))
return s
case 1:if(a!==o.at)return B.v
s=A.e([],t.u)
r=o.x
if(!(a>=0&&a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.C)(r),++p)s.push(new A.L(r[p],!1,a))
if(o.gaf()){r=o.x
if(!(a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.C)(r),++p)s.push(new A.L(r[p],!0,a))}if(o.bf(a))s.push(new A.M(a))
return s
case 3:case 4:return B.v}},
gaf(){return this.b.w&&!this.dx&&this.Q.length!==0},
bf(a){var s=this,r=!1
if(s.w===B.f)if(a===s.at)if(s.db==null)if(!s.dy){r=s.ch
r=r!==((a&1)===0?B.b:B.c)&&s.ay+1<5}return r},
a5(a){var s=this,r=a.a
if(!B.a.U(s.bn(r),new A.dL(a)))throw A.d(A.U("illegal "+a.l(0)+" in "+s.w.l(0)))
A:{if(a instanceof A.L){s.bR(a)
break A}if(a instanceof A.M){s.bT(r)
break A}if(a instanceof A.G){s.bx(r)
break A}if(a instanceof A.P)s.bO(r)}},
bT(a){var s,r,q,p,o,n=this
n.fx=!0
s=n.cy
r=s==null
q=r?null:s.b
if(q==null)q=n.ay
if(!r){n.ay=s.b
n.ch=(s.a&1)===0?B.b:B.c
n.cx=n.CW}p=q+1
s=B.a.U(n.as,new A.dK())
if(p>=2){r=(a&1)===0?B.b:B.c
r=n.d.j(0,r)
r.toString
o=r>=9}else o=!1
n.CW=!s&&!o
n.cy=new A.dw(a,p)
n.w=B.h
r=n.b.d
if(!(p<5))return A.b(r,p)
B.a.k(n.e,new A.bf(a,r[p],B.B[p-1]))},
bx(a){var s,r,q=this
if(q.w===B.i){B.a.k(q.e,new A.b5(a,!0))
q.w=B.f
return}s=q.cy
r=s.b
q.ay=r
q.ch=(s.a&1)===0?B.b:B.c
q.cx=q.CW
q.cy=null
q.w=B.f
if(!(r<5))return A.b(q.b.d,r)
B.a.k(q.e,new A.bU(a))},
bO(a){var s,r,q,p=this
if(p.w===B.i){B.a.k(p.e,new A.b5(a,!1))
s=((a&1)===0?B.b:B.c)===B.b?B.c:B.b
p.au(s,B.a.gG(p.b.d))
return}B.a.k(p.e,new A.b7(a))
s=(p.cy.a&1)===0?B.b:B.c
r=p.b.d
q=p.ay
if(!(q<5))return A.b(r,q)
p.au(s,r[q])},
bR(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e={}
t.D.a(a)
s=f.x
r=a.a
if(!(r>=0&&r<s.length))return A.b(s,r)
q=a.b
B.a.cl(s[r],q)
s=f.as
p=a.c
B.a.k(s,new A.a0(r,q,p))
o=f.e
B.a.k(o,new A.b3(r,q,p))
r=s.length
if(r<4){f.at=B.d.u(f.at+1,4)
return}q=e.a=-2
for(p=f.b,n=0;n<s.length;s.length===r||(0,A.C)(s),++n,q=k){m=s[n]
l=m.c?-1:p.A(m.b,f.z)
k=Math.max(q,l)
e.a=k}r=A.x(s)
q=r.h("ae<1>")
j=A.a6(new A.ae(s,r.h("n(1)").a(new A.dI(e,f)),q),q.h("c.E"))
r=A.x(j)
i=new A.ac(j,r.h("B(1)").a(new A.dJ()),r.h("ac<1,B>")).aR(0)
h=i.a===1?i.ga7(0):null
r=A.l(s,t.n)
q=B.a.gG(j).a
p=f.Q
B.a.k(p,new A.bW(r,h,q))
B.a.J(s)
B.a.k(o,new A.bh(p.length))
g=A.iL(p)
if(g!=null){s=g.a
if(s==null)s=f.bB()
f.au(s,f.gag())}else f.ax=f.at=h==null?f.ax:q},
bB(){var s,r,q=this,p=q.ch
if(q.ay>0&&p!=null){if(q.cx)s=p
else s=p===B.b?B.c:B.b
return s}r=q.db
if(r!=null&&!q.dx)return r===B.b?B.c:B.b
return null},
au(a,b){var s,r,q,p,o=this
o.cy=null
s=o.e
r=a==null
B.a.k(s,new A.as(a,r?0:b))
if(!r){r=o.d
q=o.b.r
p=r.j(0,a)
p.toString
r.i(0,a,Math.min(q,p+b))
r=r.j(0,a)
r.toString
if(r>=q){o.fr=a
o.w=B.m
B.a.k(s,new A.aH(a))
return}}o.w=B.j},
aa(a){var s,r,q=this
if(q.w===B.m)return
s=a===B.b?B.c:B.b
q.cy=null
q.go=a
q.d.i(0,s,q.b.r)
q.fr=s
q.w=B.m
r=q.e
B.a.k(r,new A.aF())
B.a.k(r,new A.aH(s))},
gaQ(){if(this.w===B.j)var s=this.fx||this.db!=null
else s=!1
return s},
aG(a){var s=!1
if(this.gaQ())if(!this.fy.K(a)){s=this.x
if(!(a>=0&&a<s.length))return A.b(s,a)
s=A.l(s[a],t.L).length!==0}return s},
am(a){var s,r,q=this
if(!q.aG(a))throw A.d(A.U("nothing to show"))
s=q.x
if(!(a>=0&&a<s.length))return A.b(s,a)
r=t.L
q.fy.i(0,a,A.l(A.l(s[a],r),r))
B.a.k(q.e,new A.b4())}}
A.dL.prototype={
$1(a){return A.hy(t.M.a(a),this.a)},
$S:0}
A.dK.prototype={
$1(a){return!t.n.a(a).c},
$S:9}
A.dI.prototype={
$1(a){return this.b.aV(t.n.a(a))===this.a.a},
$S:9}
A.dJ.prototype={
$1(a){return(t.n.a(a).a&1)===0?B.b:B.c},
$S:27}
A.be.prototype={
gP(){var s,r=this.a
if(r.dx)r=B.u
else{s=this.b
r=r.x
if(!(s>=0&&s<r.length))return A.b(r,s)
s=A.l(r[s],t.L)
r=s}return r},
gaP(){var s,r,q,p,o,n,m,l,k=this.a,j=k.b
if(k.dy)return null
s=k.db
r=this.b
if(s!==((r&1)===0?B.b:B.c))q=s!=null&&j.Q||this.gbo()
else q=!0
s=B.d.u(r+2,4)
p=k.x
if(!(s<p.length))return A.b(p,s)
o=t.L
n=A.l(p[s],o)
if(q)return n
if(j.as&&k.f===r){p=k.y
if(!(s<p.length))return A.b(p,s)
p=A.l(p[s],o)
if(2>=p.length)return A.b(p,2)
m=p[2]
if(B.a.O(n,m))return A.e([m],t.Y)}if(j.at&&B.d.u(r+1,4)===k.f){r=k.y
if(!(s<r.length))return A.b(r,s)
o=A.l(r[s],o)
if(0>=o.length)return A.b(o,0)
l=o[0]
if(B.a.O(n,l))return A.e([l],t.Y)}return null},
gbo(){var s=this.a,r=!1
if(s.b.z)if(!s.dy)if(s.w===B.h){s=(s.cy.a&1)===0?B.b:B.c
s=s!==((this.b&1)===0?B.b:B.c)}else s=r
else s=r
else s=r
return s},
gcg(){var s,r,q,p,o,n,m=A.hr(this.gP(),t.L),l=this.a,k=l.z
if(k!=null)m.k(0,k)
k=this.gaP()
if(k!=null)m.T(0,k)
for(k=A.l(l.Q,t.F),s=k.length,r=0;r<s;++r)for(q=k[r].a,p=q.length,o=0;o<p;++o){n=q[o]
if(!n.c)m.k(0,n.b)}for(l=A.l(l.as,t.n),k=l.length,r=0;r<k;++r){n=l[r]
if(!n.c)m.k(0,n.b)}return m}}
A.B.prototype={
a4(){return"Team."+this.b}}
A.ee.prototype={
$1(a){return A.iW(A.W(a))},
$S:28};(function aliases(){var s=J.au.prototype
s.bv=s.l})();(function installTearOffs(){var s=hunkHelpers._instance_1u,r=hunkHelpers._static_1
s(A.a5.prototype,"gc4","K",10)
r(A,"iE","i2",2)
s(A.cC.prototype,"gbl","cf",1)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.o,null)
q(A.o,[A.eq,J.cE,A.bX,J.aC,A.c,A.bt,A.q,A.ap,A.z,A.dx,A.ab,A.bM,A.c6,A.aP,A.w,A.V,A.ba,A.bu,A.aR,A.av,A.dN,A.dv,A.dr,A.aI,A.bK,A.bJ,A.ad,A.d2,A.d7,A.cj,A.d6,A.c9,A.u,A.cb,A.cp,A.cx,A.cz,A.dT,A.d0,A.bY,A.dP,A.df,A.I,A.bR,A.bj,A.d3,A.aU,A.cu,A.c0,A.D,A.cC,A.dM,A.bd,A.cV,A.ax,A.de,A.c_,A.a4,A.O,A.a0,A.bW,A.dw,A.cB,A.dH,A.be])
q(J.cE,[J.cG,J.bB,J.bE,J.bD,J.bF,J.bC,J.b9])
q(J.bE,[J.au,J.j,A.bb,A.bP])
q(J.au,[J.cT,J.c3,J.at])
r(J.cF,A.bX)
r(J.dk,J.j)
q(J.bC,[J.bA,J.cH])
q(A.c,[A.bk,A.f,A.aL,A.ae,A.c7,A.aQ,A.bo])
r(A.aD,A.bk)
r(A.c8,A.aD)
q(A.q,[A.aE,A.a5,A.d4])
q(A.ap,[A.cw,A.dc,A.cv,A.cY,A.dm,A.ea,A.ec,A.dt,A.dR,A.dF,A.dz,A.dC,A.dE,A.dA,A.dG,A.e_,A.e0,A.e1,A.eg,A.eh,A.da,A.db,A.e4,A.e5,A.dg,A.dh,A.di,A.dy,A.dL,A.dK,A.dI,A.dJ,A.ee])
q(A.cw,[A.dd,A.dl,A.eb,A.ds,A.du,A.dU,A.dD,A.dB,A.e6,A.dj,A.e2])
q(A.z,[A.bI,A.c2,A.cI,A.d_,A.cW,A.d1,A.bH,A.cs,A.ak,A.c4,A.cZ,A.bi,A.cy])
q(A.f,[A.K,A.aa,A.aJ,A.a9,A.ca])
q(A.K,[A.bZ,A.ac,A.bV,A.d5])
r(A.by,A.aL)
q(A.V,[A.bl,A.am,A.bm])
r(A.an,A.bl)
q(A.am,[A.ai,A.bn,A.cg,A.aV])
r(A.ch,A.bm)
r(A.bp,A.ba)
r(A.aO,A.bp)
r(A.bv,A.aO)
r(A.J,A.bu)
q(A.av,[A.bx,A.ci])
r(A.ar,A.bx)
r(A.bS,A.c2)
q(A.cY,[A.cX,A.b2])
r(A.bG,A.a5)
q(A.bP,[A.cK,A.bc])
q(A.bc,[A.cc,A.ce])
r(A.cd,A.cc)
r(A.bN,A.cd)
r(A.cf,A.ce)
r(A.bO,A.cf)
q(A.bN,[A.cL,A.cM])
q(A.bO,[A.cN,A.cO,A.cP,A.cQ,A.cR,A.bQ,A.cS])
r(A.ck,A.d1)
r(A.aS,A.ci)
r(A.cJ,A.bH)
r(A.dn,A.cx)
q(A.cz,[A.dq,A.dp])
r(A.dS,A.dT)
q(A.ak,[A.bg,A.cD])
q(A.d0,[A.ah,A.a1,A.S,A.aK,A.aq,A.B])
q(A.cv,[A.e9,A.e8])
q(A.a4,[A.L,A.M,A.G,A.P])
q(A.O,[A.b8,A.b5,A.b3,A.bf,A.bU,A.b7,A.bh,A.as,A.aH,A.b4,A.aF])
s(A.cc,A.u)
s(A.cd,A.w)
s(A.ce,A.u)
s(A.cf,A.w)
s(A.bp,A.cp)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",k:"double",b_:"num",p:"String",n:"bool",bR:"Null",h:"List",o:"Object",E:"Map",H:"JSObject"},mangledNames:{},types:["n(a4)","n(a)","@(@)","@(p)","~(o?,o?)","n(D)","n(+(a,a))","B(+(a,a))","a()","n(a0)","n(o?)","@(@,p)","~(@,@)","n(L)","a(a,a0)","a(D,D)","k(D)","h<a>(a)","k(h<+(a,a)>,a,h<B?>)","n(S)","n(a1)","n(O)","~(B,p)","n(E<p,o?>)","~(a,h<ax>)","a(a,a)","bd(a0)","B(a0)","p(p)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;winner":a=>b=>b instanceof A.an&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.ai&&a.b(c.a)&&b.b(c.b),"2;gain,p":(a,b)=>c=>c instanceof A.bn&&a.b(c.a)&&b.b(c.b),"2;points,winner":(a,b)=>c=>c instanceof A.cg&&a.b(c.a)&&b.b(c.b),"2;reraises,truco":(a,b)=>c=>c instanceof A.aV&&a.b(c.a)&&b.b(c.b),"3;accepts,weight,win":(a,b,c)=>d=>d instanceof A.ch&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.hT(v.typeUniverse,JSON.parse('{"at":"au","cT":"au","c3":"au","j3":"bb","cG":{"n":[],"t":[]},"bB":{"t":[]},"bE":{"H":[]},"au":{"H":[]},"j":{"h":["1"],"f":["1"],"H":[],"c":["1"]},"cF":{"bX":[]},"dk":{"j":["1"],"h":["1"],"f":["1"],"H":[],"c":["1"]},"aC":{"A":["1"]},"bC":{"k":[],"b_":[]},"bA":{"k":[],"a":[],"b_":[],"t":[]},"cH":{"k":[],"b_":[],"t":[]},"b9":{"p":[],"t":[]},"bk":{"c":["2"]},"bt":{"A":["2"]},"aD":{"bk":["1","2"],"c":["2"],"c.E":"2"},"c8":{"aD":["1","2"],"bk":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"aE":{"q":["3","4"],"E":["3","4"],"q.K":"3","q.V":"4"},"bI":{"z":[]},"f":{"c":["1"]},"K":{"f":["1"],"c":["1"]},"bZ":{"K":["1"],"f":["1"],"c":["1"],"K.E":"1","c.E":"1"},"ab":{"A":["1"]},"aL":{"c":["2"],"c.E":"2"},"by":{"aL":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"bM":{"A":["2"]},"ac":{"K":["2"],"f":["2"],"c":["2"],"K.E":"2","c.E":"2"},"ae":{"c":["1"],"c.E":"1"},"c6":{"A":["1"]},"c7":{"c":["1"],"c.E":"1"},"aP":{"A":["1"]},"bV":{"K":["1"],"f":["1"],"c":["1"],"K.E":"1","c.E":"1"},"an":{"bl":[],"V":[]},"ai":{"am":[],"V":[]},"bn":{"am":[],"V":[]},"cg":{"am":[],"V":[]},"aV":{"am":[],"V":[]},"ch":{"bm":[],"V":[]},"bv":{"aO":["1","2"],"bp":["1","2"],"ba":["1","2"],"cp":["1","2"],"E":["1","2"]},"bu":{"E":["1","2"]},"J":{"bu":["1","2"],"E":["1","2"]},"aQ":{"c":["1"],"c.E":"1"},"aR":{"A":["1"]},"bx":{"av":["1"],"aN":["1"],"f":["1"],"c":["1"]},"ar":{"bx":["1"],"av":["1"],"aN":["1"],"f":["1"],"c":["1"]},"bS":{"z":[]},"cI":{"z":[]},"d_":{"z":[]},"ap":{"aG":[]},"cv":{"aG":[]},"cw":{"aG":[]},"cY":{"aG":[]},"cX":{"aG":[]},"b2":{"aG":[]},"cW":{"z":[]},"a5":{"q":["1","2"],"es":["1","2"],"E":["1","2"],"q.K":"1","q.V":"2"},"aa":{"f":["1"],"c":["1"],"c.E":"1"},"aI":{"A":["1"]},"aJ":{"f":["1"],"c":["1"],"c.E":"1"},"bK":{"A":["1"]},"a9":{"f":["I<1,2>"],"c":["I<1,2>"],"c.E":"I<1,2>"},"bJ":{"A":["I<1,2>"]},"bG":{"a5":["1","2"],"q":["1","2"],"es":["1","2"],"E":["1","2"],"q.K":"1","q.V":"2"},"am":{"V":[]},"bl":{"V":[]},"bm":{"V":[]},"bb":{"H":[],"t":[]},"bP":{"H":[]},"cK":{"H":[],"t":[]},"bc":{"Z":["1"],"H":[]},"bN":{"u":["k"],"h":["k"],"Z":["k"],"f":["k"],"H":[],"c":["k"],"w":["k"]},"bO":{"u":["a"],"h":["a"],"Z":["a"],"f":["a"],"H":[],"c":["a"],"w":["a"]},"cL":{"u":["k"],"h":["k"],"Z":["k"],"f":["k"],"H":[],"c":["k"],"w":["k"],"t":[],"u.E":"k","w.E":"k"},"cM":{"u":["k"],"h":["k"],"Z":["k"],"f":["k"],"H":[],"c":["k"],"w":["k"],"t":[],"u.E":"k","w.E":"k"},"cN":{"u":["a"],"h":["a"],"Z":["a"],"f":["a"],"H":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cO":{"u":["a"],"h":["a"],"Z":["a"],"f":["a"],"H":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cP":{"u":["a"],"h":["a"],"Z":["a"],"f":["a"],"H":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cQ":{"u":["a"],"h":["a"],"Z":["a"],"f":["a"],"H":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cR":{"u":["a"],"h":["a"],"Z":["a"],"f":["a"],"H":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"bQ":{"u":["a"],"h":["a"],"Z":["a"],"f":["a"],"H":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cS":{"u":["a"],"h":["a"],"Z":["a"],"f":["a"],"H":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"d1":{"z":[]},"ck":{"z":[]},"cj":{"A":["1"]},"bo":{"c":["1"],"c.E":"1"},"aS":{"av":["1"],"aN":["1"],"f":["1"],"c":["1"]},"c9":{"A":["1"]},"q":{"E":["1","2"]},"ca":{"f":["2"],"c":["2"],"c.E":"2"},"cb":{"A":["2"]},"ba":{"E":["1","2"]},"aO":{"bp":["1","2"],"ba":["1","2"],"cp":["1","2"],"E":["1","2"]},"av":{"aN":["1"],"f":["1"],"c":["1"]},"ci":{"av":["1"],"aN":["1"],"f":["1"],"c":["1"]},"d4":{"q":["p","@"],"E":["p","@"],"q.K":"p","q.V":"@"},"d5":{"K":["p"],"f":["p"],"c":["p"],"K.E":"p","c.E":"p"},"bH":{"z":[]},"cJ":{"z":[]},"k":{"b_":[]},"a":{"b_":[]},"h":{"f":["1"],"c":["1"]},"aN":{"f":["1"],"c":["1"]},"d0":{"b6":[]},"cs":{"z":[]},"c2":{"z":[]},"ak":{"z":[]},"bg":{"z":[]},"cD":{"z":[]},"c4":{"z":[]},"cZ":{"z":[]},"bi":{"z":[]},"cy":{"z":[]},"bY":{"z":[]},"bj":{"hv":[]},"d3":{"ew":[]},"aU":{"ew":[]},"ah":{"b6":[]},"a1":{"b6":[]},"S":{"b6":[]},"aK":{"b6":[]},"L":{"a4":[]},"as":{"O":[]},"aq":{"b6":[]},"M":{"a4":[]},"G":{"a4":[]},"P":{"a4":[]},"b8":{"O":[]},"b5":{"O":[]},"b3":{"O":[]},"bf":{"O":[]},"bU":{"O":[]},"b7":{"O":[]},"bh":{"O":[]},"aH":{"O":[]},"b4":{"O":[]},"aF":{"O":[]},"B":{"b6":[]},"hm":{"h":["a"],"f":["a"],"c":["a"]},"hC":{"h":["a"],"f":["a"],"c":["a"]},"hB":{"h":["a"],"f":["a"],"c":["a"]},"hk":{"h":["a"],"f":["a"],"c":["a"]},"hz":{"h":["a"],"f":["a"],"c":["a"]},"hl":{"h":["a"],"f":["a"],"c":["a"]},"hA":{"h":["a"],"f":["a"],"c":["a"]},"hi":{"h":["k"],"f":["k"],"c":["k"]},"hj":{"h":["k"],"f":["k"],"c":["k"]}}'))
A.hS(v.typeUniverse,JSON.parse('{"bc":1,"ci":1,"cx":2,"cz":2}'))
var u={c:"max must be in range 0 < max \u2264 2^32, was "}
var t=(function rtii(){var s=A.a8
return{q:s("G"),r:s("ah"),L:s("D"),J:s("J<p,o?>"),V:s("f<@>"),C:s("z"),A:s("P"),Z:s("aG"),M:s("a4"),E:s("O"),I:s("ar<a1>"),B:s("as"),e6:s("c<O>"),hf:s("c<@>"),Y:s("j<D>"),u:s("j<a4>"),aL:s("j<O>"),aa:s("j<h<D>>"),ez:s("j<E<p,o>>"),d:s("j<E<p,o?>>"),cE:s("j<a0>"),fG:s("j<bd>"),v:s("j<+(a,a)>"),aV:s("j<+accepts,weight,win(n,k,k)>"),eF:s("j<bW>"),fd:s("j<cV>"),s:s("j<p>"),O:s("j<ax>"),c:s("j<B>"),eQ:s("j<k>"),b:s("j<@>"),t:s("j<a>"),bj:s("j<ah?>"),w:s("j<B?>"),e:s("j<a?>"),T:s("bB"),m:s("H"),h:s("at"),aU:s("Z<@>"),x:s("h<D>"),U:s("h<a4>"),gD:s("h<+(a,a)>"),a:s("h<p>"),Q:s("h<ax>"),j:s("h<@>"),bW:s("h<a>"),W:s("h<o?>"),gP:s("h<B?>"),d1:s("aK"),G:s("E<@,@>"),a2:s("E<a,p>"),f:s("E<p,o?>"),p:s("E<a,h<ax>>"),P:s("bR"),K:s("o"),n:s("a0"),D:s("L"),bA:s("M"),gs:s("S"),gT:s("j4"),bQ:s("+()"),R:s("+(a,a)"),F:s("bW"),cq:s("aN<p>"),N:s("p"),_:s("a1"),H:s("B"),dm:s("t"),ak:s("c3"),hc:s("c7<L>"),ay:s("aP<as>"),y:s("n"),i:s("k"),z:s("@"),S:s("a"),gU:s("ah?"),eH:s("f_<bR>?"),an:s("H?"),bU:s("h<+accepts,weight,win(n,k,k)>?"),k:s("h<@>?"),fF:s("E<@,@>?"),X:s("o?"),dk:s("p?"),l:s("B?"),g:s("d6?"),fQ:s("n?"),cD:s("k?"),h6:s("a?"),cg:s("b_?"),o:s("b_"),cA:s("~(p,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a0=J.cE.prototype
B.a=J.j.prototype
B.d=J.bA.prototype
B.k=J.bC.prototype
B.q=J.b9.prototype
B.a1=J.at.prototype
B.a2=J.bE.prototype
B.N=J.cT.prototype
B.H=J.c3.prototype
B.l=new A.ah(0,"easy")
B.r=new A.ah(1,"medium")
B.o=new A.ah(2,"hard")
B.A=new A.cu()
B.I=function getTagFallback(o) {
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
B.J=function(hooks) { return hooks; }

B.K=new A.dn()
B.p=new A.dx()
B.X=new A.d3()
B.O=new A.S("A",7,"ace")
B.x=new A.a1(1,"espadas")
B.L=new A.D(B.O,B.x)
B.i=new A.aq(0,"decision")
B.f=new A.aq(1,"playing")
B.h=new A.aq(2,"raisePending")
B.j=new A.aq(3,"handOver")
B.m=new A.aq(4,"gameOver")
B.a3=new A.dp(null)
B.a4=new A.dq(null)
B.w=new A.a1(0,"ouros")
B.y=new A.a1(2,"copas")
B.z=new A.a1(3,"paus")
B.t=s([B.w,B.x,B.y,B.z],A.a8("j<a1>"))
B.E=new A.aK(0,"vira")
B.ad=new A.aK(1,"fixed")
B.a5=s([B.E,B.ad],A.a8("j<aK>"))
B.a6=s([B.l,B.r,B.o],A.a8("j<ah>"))
B.b=new A.B(0,"a")
B.c=new A.B(1,"b")
B.a7=s([B.b,B.c],t.c)
B.B=s(["Truco","Seis","Nove","Doze"],t.s)
B.a8=s(["accept","fold","raise"],t.s)
B.C=s([],A.a8("j<cu>"))
B.u=s([],t.Y)
B.v=s([],t.u)
B.aL=s([],t.d)
B.a9=s([],t.b)
B.aa=s([],t.v)
B.ab=s([1,3,6,9,12],t.t)
B.Q=new A.S("4",0,"four")
B.aq=new A.S("5",1,"five")
B.P=new A.S("6",2,"six")
B.G=new A.S("7",3,"seven")
B.ar=new A.S("Q",4,"queen")
B.ao=new A.S("J",5,"jack")
B.ap=new A.S("K",6,"king")
B.as=new A.S("2",8,"two")
B.an=new A.S("3",9,"three")
B.D=s([B.Q,B.aq,B.P,B.G,B.ar,B.ao,B.ap,B.O,B.as,B.an],A.a8("j<S>"))
B.Y=new A.D(B.G,B.w)
B.Z=new A.D(B.G,B.y)
B.a_=new A.D(B.Q,B.z)
B.ac=s([B.Y,B.L,B.Z,B.a_],t.Y)
B.am={game_casal_maior:0,game_casal_menor:1,game_casal_preto:2,game_casal_vermelho:3}
B.aw=new A.ar([B.z,B.y],t.I)
B.av=new A.ar([B.w,B.x],t.I)
B.ax=new A.ar([B.x,B.z],t.I)
B.ay=new A.ar([B.w,B.y],t.I)
B.ae=new A.J(B.am,[B.aw,B.av,B.ax,B.ay],A.a8("J<p,aN<a1>>"))
B.F={}
B.af=new A.J(B.F,[],A.a8("J<a,D>"))
B.M=new A.J(B.F,[],A.a8("J<a,h<o?>>"))
B.e=new A.J(B.F,[],A.a8("J<a,p>"))
B.n={t:0}
B.ag=new A.J(B.n,["draw-end"],t.J)
B.ah=new A.J(B.n,["reveal-end"],t.J)
B.ai=new A.J(B.n,["bots-reveal"],t.J)
B.aj=new A.J(B.n,["opine-end"],t.J)
B.ak=new A.J(B.n,["next"],t.J)
B.al=new A.J(B.n,["draw"],t.J)
B.at=new A.an(B.b)
B.au=new A.an(B.c)
B.az=A.af("j_")
B.aA=A.af("j0")
B.aB=A.af("hi")
B.aC=A.af("hj")
B.aD=A.af("hk")
B.aE=A.af("hl")
B.aF=A.af("hm")
B.aG=A.af("o")
B.aH=A.af("hz")
B.aI=A.af("hA")
B.aJ=A.af("hB")
B.aK=A.af("hC")})();(function staticFields(){$.dQ=null
$.a3=A.e([],A.a8("j<o>"))
$.f8=null
$.eW=null
$.eV=null
$.fK=null
$.fI=null
$.fM=null
$.e3=null
$.ed=null
$.eO=null
$.dV=A.e([],A.a8("j<h<o>?>"))})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"j2","fP",()=>A.e7("_$dart_dartClosure"))
s($,"j1","eT",()=>A.e7("_$dart_dartClosure_dartJSInterop"))
s($,"jg","h_",()=>A.e([new J.cF()],A.a8("j<bX>")))
s($,"j5","fQ",()=>A.al(A.dO({
toString:function(){return"$receiver$"}})))
s($,"j6","fR",()=>A.al(A.dO({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"j7","fS",()=>A.al(A.dO(null)))
s($,"j8","fT",()=>A.al(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"jb","fW",()=>A.al(A.dO(void 0)))
s($,"jc","fX",()=>A.al(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"ja","fV",()=>A.al(A.fh(null)))
s($,"j9","fU",()=>A.al(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"je","fZ",()=>A.al(A.fh(void 0)))
s($,"jd","fY",()=>A.al(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"jf","ei",()=>A.eR(B.aG))
s($,"jh","ej",()=>{var r,q,p,o=[]
for(r=0;r<10;++r){q=B.D[r]
for(p=0;p<4;++p)o.push(A.h8(q,B.t[p]))}return A.l(o,t.L)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bb,SharedArrayBuffer:A.bb,ArrayBufferView:A.bP,DataView:A.cK,Float32Array:A.cL,Float64Array:A.cM,Int16Array:A.cN,Int32Array:A.cO,Int8Array:A.cP,Uint16Array:A.cQ,Uint32Array:A.cR,Uint8ClampedArray:A.bQ,CanvasPixelArray:A.bQ,Uint8Array:A.cS})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bc.$nativeSuperclassTag="ArrayBufferView"
A.cc.$nativeSuperclassTag="ArrayBufferView"
A.cd.$nativeSuperclassTag="ArrayBufferView"
A.bN.$nativeSuperclassTag="ArrayBufferView"
A.ce.$nativeSuperclassTag="ArrayBufferView"
A.cf.$nativeSuperclassTag="ArrayBufferView"
A.bO.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$2$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.iT
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()