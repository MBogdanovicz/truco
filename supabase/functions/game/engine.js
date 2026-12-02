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
if(a[b]!==s){A.iW(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.eH(b)
return new s(c,this)}:function(){if(s===null)s=A.eH(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.eH(a).prototype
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
eO(a,b,c,d){return{i:a,p:b,e:c,x:d}},
eI(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.eM==null){A.iK()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.d(A.fb("Return interceptor for "+A.u(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.dO
if(o==null)o=$.dO=A.e4(n)
p=q[o]}if(p!=null)return p
p=A.iP(a)
if(p!=null)return p
if(typeof a=="function")return B.a2
s=Object.getPrototypeOf(a)
if(s==null)return B.N
if(s===Object.prototype)return B.N
if(typeof q=="function"){o=$.dO
if(o==null)o=$.dO=A.e4(n)
Object.defineProperty(q,o,{value:B.G,enumerable:false,writable:true,configurable:true})
return B.G}return B.G},
eZ(a,b){if(a<0||a>4294967295)throw A.d(A.aN(a,0,4294967295,"length",null))
return J.hk(new Array(a),b)},
em(a,b){if(a<0)throw A.d(A.d5("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
el(a,b){if(a<0)throw A.d(A.d5("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
hk(a,b){var s=A.e(a,b.h("j<0>"))
s.$flags=1
return s},
aC(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bw.prototype
return J.cC.prototype}if(typeof a=="string")return J.b6.prototype
if(a==null)return J.bx.prototype
if(typeof a=="boolean")return J.cB.prototype
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.av.prototype
if(typeof a=="symbol")return J.bB.prototype
if(typeof a=="bigint")return J.bz.prototype
return a}if(a instanceof A.o)return a
return J.eI(a)},
d4(a){if(typeof a=="string")return J.b6.prototype
if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.av.prototype
if(typeof a=="symbol")return J.bB.prototype
if(typeof a=="bigint")return J.bz.prototype
return a}if(a instanceof A.o)return a
return J.eI(a)},
cj(a){if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.av.prototype
if(typeof a=="symbol")return J.bB.prototype
if(typeof a=="bigint")return J.bz.prototype
return a}if(a instanceof A.o)return a
return J.eI(a)},
P(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aC(a).A(a,b)},
ah(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.iO(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.d4(a).j(a,b)},
fW(a,b,c){return J.cj(a).i(a,b,c)},
eh(a,b){return J.cj(a).k(a,b)},
fX(a,b){return J.cj(a).V(a,b)},
ei(a,b){return J.cj(a).J(a,b)},
a6(a){return J.aC(a).gD(a)},
fY(a){return J.d4(a).gt(a)},
fZ(a){return J.cj(a).gv(a)},
aE(a){return J.cj(a).gq(a)},
aY(a){return J.d4(a).gm(a)},
h_(a){return J.aC(a).gE(a)},
ck(a){return J.aC(a).l(a)},
cz:function cz(){},
cB:function cB(){},
bx:function bx(){},
bA:function bA(){},
aw:function aw(){},
cP:function cP(){},
c_:function c_(){},
av:function av(){},
bz:function bz(){},
bB:function bB(){},
j:function j(a){this.$ti=a},
cA:function cA(){},
dh:function dh(a){this.$ti=a},
aF:function aF(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
by:function by(){},
bw:function bw(){},
cC:function cC(){},
b6:function b6(){}},A={en:function en(){},
h5(a,b,c){if(t.V.b(a))return new A.c4(a,b.h("@<0>").C(c).h("c4<1,2>"))
return new A.aG(a,b.h("@<0>").C(c).h("aG<1,2>"))},
hl(a){return new A.bE("Field '"+a+"' has not been initialized.")},
ay(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
ez(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
iw(a,b,c){return a},
eN(a){var s,r
for(s=$.a4.length,r=0;r<s;++r)if(a===$.a4[r])return!0
return!1},
ey(a,b,c,d){A.ew(b,"start")
if(c!=null){A.ew(c,"end")
if(b>c)A.Y(A.aN(b,0,c,"start",null))}return new A.bV(a,b,c,d.h("bV<0>"))},
hp(a,b,c,d){if(t.V.b(a))return new A.bu(a,b,c.h("@<0>").C(d).h("bu<1,2>"))
return new A.aM(a,b,c.h("@<0>").C(d).h("aM<1,2>"))},
bv(){return new A.bf("No element")},
eY(){return new A.bf("Too many elements")},
bh:function bh(){},
bq:function bq(a,b){this.a=a
this.$ti=b},
aG:function aG(a,b){this.a=a
this.$ti=b},
c4:function c4(a,b){this.a=a
this.$ti=b},
aH:function aH(a,b){this.a=a
this.$ti=b},
d9:function d9(a,b){this.a=a
this.b=b},
d8:function d8(a){this.a=a},
bE:function bE(a){this.a=a},
du:function du(){},
f:function f(){},
G:function G(){},
bV:function bV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
ac:function ac(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aM:function aM(a,b,c){this.a=a
this.b=b
this.$ti=c},
bu:function bu(a,b,c){this.a=a
this.b=b
this.$ti=c},
bI:function bI(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a0:function a0(a,b,c){this.a=a
this.b=b
this.$ti=c},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
c2:function c2(a,b,c){this.a=a
this.b=b
this.$ti=c},
c3:function c3(a,b){this.a=a
this.$ti=b},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
w:function w(){},
bR:function bR(a,b){this.a=a
this.$ti=b},
cs(a,b,c){var s,r,q,p,o,n,m,l=A.i(a),k=A.a9(new A.a_(a,l.h("a_<1>")),!0,b),j=k.length,i=0
for(;;){if(!(i<j)){s=!0
break}r=k[i]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++i}if(s){q={}
for(p=0,i=0;i<k.length;k.length===j||(0,A.B)(k),++i,p=o){r=k[i]
c.a(a.j(0,r))
o=p+1
q[r]=p}n=A.a9(new A.bH(a,l.h("bH<2>")),!0,c)
m=new A.L(q,n,b.h("@<0>").C(c).h("L<1,2>"))
m.$keys=k
return m}return new A.bs(A.hm(a,b,c),b.h("@<0>").C(c).h("bs<1,2>"))},
hb(){throw A.d(A.c1("Cannot modify constant Set"))},
fJ(a){var s=A.fI(a)
if(s!=null)return s
return"minified:"+a},
iO(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
u(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ck(a)
return s},
bP(a){var s,r=$.f3
if(r==null)r=$.f3=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
cQ(a){var s,r,q,p
if(a instanceof A.o)return A.W(A.al(a),null)
s=J.aC(a)
if(s===B.a1||s===B.a3||t.ak.b(a)){r=B.I(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.W(A.al(a),null)},
f4(a){var s,r,q
if(a==null||typeof a=="number"||A.eE(a))return J.ck(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.U)return a.l(0)
if(a instanceof A.af)return a.b7(!0)
s=$.fV()
for(r=0;r<1;++r){q=s[r].cg(a)
if(q!=null)return q}return"Instance of '"+A.cQ(a)+"'"},
Q(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.d.b6(s,10)|55296)>>>0,s&1023|56320)}throw A.d(A.aN(a,0,1114111,null,null))},
b(a,b){if(a==null)J.aY(a)
throw A.d(A.fC(a,b))},
fC(a,b){var s,r="index"
if(!A.eF(b))return new A.am(!0,b,r,null)
s=J.aY(a)
if(b<0||b>=s)return A.ej(b,s,a,r)
return A.ev(b,r)},
iu(a){return new A.am(!0,a,null,null)},
d(a){return A.O(a,new Error())},
O(a,b){var s
if(a==null)a=new A.bZ()
b.dartException=a
s=A.iX
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
iX(){return J.ck(this.dartException)},
Y(a,b){throw A.O(a,b==null?new Error():b)},
aD(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.Y(A.i0(a,b,c),s)},
i0(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.c0("'"+s+"': Cannot "+o+" "+l+k+n)},
B(a){throw A.d(A.X(a))},
ao(a){var s,r,q,p,o,n
a=A.iT(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.e([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.dL(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
dM(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
fa(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
eo(a,b){var s=b==null,r=s?null:b.method
return new A.cD(a,r,s?null:b.receiver)},
eQ(a){if(a==null)return new A.ds(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.aX(a,a.dartException)
return A.it(a)},
aX(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
it(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.d.b6(r,16)&8191)===10)switch(q){case 438:return A.aX(a,A.eo(A.u(s)+" (Error "+q+")",null))
case 445:case 5007:A.u(s)
return A.aX(a,new A.bO())}}if(a instanceof TypeError){p=$.fL()
o=$.fM()
n=$.fN()
m=$.fO()
l=$.fR()
k=$.fS()
j=$.fQ()
$.fP()
i=$.fU()
h=$.fT()
g=p.U(s)
if(g!=null)return A.aX(a,A.eo(A.a3(s),g))
else{g=o.U(s)
if(g!=null){g.method="call"
return A.aX(a,A.eo(A.a3(s),g))}else if(n.U(s)!=null||m.U(s)!=null||l.U(s)!=null||k.U(s)!=null||j.U(s)!=null||m.U(s)!=null||i.U(s)!=null||h.U(s)!=null){A.a3(s)
return A.aX(a,new A.bO())}}return A.aX(a,new A.cW(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bU()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aX(a,new A.am(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bU()
return a},
eP(a){if(a==null)return J.a6(a)
if(typeof a=="object")return A.bP(a)
return J.a6(a)},
iy(a){if(typeof a=="number")return B.m.gD(a)
if(a instanceof A.d3)return A.bP(a)
if(a instanceof A.af)return a.gD(a)
return A.eP(a)},
iE(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
i8(a,b,c,d,e,f){t.Z.a(a)
switch(A.C(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.dN("Unsupported number of arguments for wrapped closure"))},
iz(a,b){var s=a.$identity
if(!!s)return s
s=A.iA(a,b)
a.$identity=s
return s},
iA(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.i8)},
ha(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cT().constructor.prototype):Object.create(new A.aZ(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.eW(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.h6(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.eW(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
h6(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.h1)}throw A.d("Error in functionType of tearoff")},
h7(a,b,c,d){var s=A.eV
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
eW(a,b,c,d){if(c)return A.h9(a,b,d)
return A.h7(b.length,d,a,b)},
h8(a,b,c,d){var s=A.eV,r=A.h2
switch(b?-1:a){case 0:throw A.d(new A.cS("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
h9(a,b,c){var s,r
if($.eT==null)$.eT=A.eS("interceptor")
if($.eU==null)$.eU=A.eS("receiver")
s=b.length
r=A.h8(s,c,a,b)
return r},
eH(a){return A.ha(a)},
h1(a,b){return A.ch(v.typeUniverse,A.al(a.a),b)},
eV(a){return a.a},
h2(a){return a.b},
eS(a){var s,r,q,p=new A.aZ("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.d(A.d5("Field name "+a+" not found."))},
e4(a){return v.getIsolateTag(a)},
iP(a){var s,r,q,p,o,n=A.a3($.fD.$1(a)),m=$.e0[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.ea[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fs($.fB.$2(a,n))
if(q!=null){m=$.e0[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.ea[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.ec(s)
$.e0[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.ea[n]=s
return s}if(p==="-"){o=A.ec(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.fG(a,s)
if(p==="*")throw A.d(A.fb(n))
if(v.leafTags[n]===true){o=A.ec(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.fG(a,s)},
fG(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.eO(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
ec(a){return J.eO(a,!1,null,!!a.$iZ)},
iR(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.ec(s)
else return J.eO(s,c,null,null)},
iK(){if(!0===$.eM)return
$.eM=!0
A.iL()},
iL(){var s,r,q,p,o,n,m,l
$.e0=Object.create(null)
$.ea=Object.create(null)
A.iJ()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.fH.$1(o)
if(n!=null){m=A.iR(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
iJ(){var s,r,q,p,o,n,m=B.S()
m=A.bo(B.T,A.bo(B.U,A.bo(B.J,A.bo(B.J,A.bo(B.V,A.bo(B.W,A.bo(B.X(B.I),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.fD=new A.e7(p)
$.fB=new A.e8(o)
$.fH=new A.e9(n)},
bo(a,b){return a(b)||b},
iC(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iT(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
ap:function ap(a){this.a=a},
ak:function ak(a,b){this.a=a
this.b=b},
cb:function cb(a,b){this.a=a
this.b=b},
bs:function bs(a,b){this.a=a
this.$ti=b},
br:function br(){},
L:function L(a,b,c){this.a=a
this.b=b
this.$ti=c},
c5:function c5(a,b){this.a=a
this.$ti=b},
aR:function aR(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bt:function bt(){},
at:function at(a,b){this.a=a
this.$ti=b},
cy:function cy(){},
b5:function b5(a,b){this.a=a
this.$ti=b},
bT:function bT(){},
dL:function dL(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bO:function bO(){},
cD:function cD(a,b,c){this.a=a
this.b=b
this.c=c},
cW:function cW(a){this.a=a},
ds:function ds(a){this.a=a},
U:function U(){},
co:function co(){},
cp:function cp(){},
cU:function cU(){},
cT:function cT(){},
aZ:function aZ(a,b){this.a=a
this.b=b},
cS:function cS(a){this.a=a},
a8:function a8(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dj:function dj(a,b){this.a=a
this.b=b},
di:function di(a){this.a=a},
dn:function dn(a,b){this.a=a
this.b=b
this.c=null},
a_:function a_(a,b){this.a=a
this.$ti=b},
aK:function aK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bH:function bH(a,b){this.a=a
this.$ti=b},
bG:function bG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ab:function ab(a,b){this.a=a
this.$ti=b},
bF:function bF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bC:function bC(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
e7:function e7(a){this.a=a},
e8:function e8(a){this.a=a},
e9:function e9(a){this.a=a},
af:function af(){},
aV:function aV(){},
bi:function bi(){},
b8:function b8(){},
bL:function bL(){},
cG:function cG(){},
b9:function b9(){},
bJ:function bJ(){},
bK:function bK(){},
cH:function cH(){},
cI:function cI(){},
cJ:function cJ(){},
cK:function cK(){},
cL:function cL(){},
cM:function cM(){},
cN:function cN(){},
bM:function bM(){},
cO:function cO(){},
c7:function c7(){},
c8:function c8(){},
c9:function c9(){},
ca:function ca(){},
ex(a,b){var s=b.c
return s==null?b.c=A.cf(a,"eX",[b.x]):s},
f6(a){var s=a.w
if(s===6||s===7)return A.f6(a.x)
return s===11||s===12},
hr(a){return a.as},
a5(a){return A.dT(v.typeUniverse,a,!1)},
iN(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.aB(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
aB(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.aB(a1,s,a3,a4)
if(r===s)return a2
return A.fj(a1,r,!0)
case 7:s=a2.x
r=A.aB(a1,s,a3,a4)
if(r===s)return a2
return A.fi(a1,r,!0)
case 8:q=a2.y
p=A.bn(a1,q,a3,a4)
if(p===q)return a2
return A.cf(a1,a2.x,p)
case 9:o=a2.x
n=A.aB(a1,o,a3,a4)
m=a2.y
l=A.bn(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.eB(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bn(a1,j,a3,a4)
if(i===j)return a2
return A.fk(a1,k,i)
case 11:h=a2.x
g=A.aB(a1,h,a3,a4)
f=a2.y
e=A.iq(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.fh(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bn(a1,d,a3,a4)
o=a2.x
n=A.aB(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.eC(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.d(A.cm("Attempted to substitute unexpected RTI kind "+a0))}},
bn(a,b,c,d){var s,r,q,p,o=b.length,n=A.dU(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aB(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
ir(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.dU(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aB(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
iq(a,b,c,d){var s,r=b.a,q=A.bn(a,r,c,d),p=b.b,o=A.bn(a,p,c,d),n=b.c,m=A.ir(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.cZ()
s.a=q
s.b=o
s.c=m
return s},
e(a,b){a[v.arrayRti]=b
return a},
e_(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.iH(s)
return a.$S()}return null},
iM(a,b){var s
if(A.f6(b))if(a instanceof A.U){s=A.e_(a)
if(s!=null)return s}return A.al(a)},
al(a){if(a instanceof A.o)return A.i(a)
if(Array.isArray(a))return A.x(a)
return A.eD(J.aC(a))},
x(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
i(a){var s=a.$ti
return s!=null?s:A.eD(a)},
eD(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.i7(a,s)},
i7(a,b){var s=a instanceof A.U?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.hR(v.typeUniverse,s.name)
b.$ccache=r
return r},
iH(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.dT(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
iG(a){return A.aq(A.i(a))},
eJ(a){var s=A.e_(a)
return A.aq(s==null?A.al(a):s)},
eG(a){var s
if(a instanceof A.af)return A.iD(a.$r,a.au())
s=a instanceof A.U?A.e_(a):null
if(s!=null)return s
if(t.dm.b(a))return J.h_(a).a
if(Array.isArray(a))return A.x(a)
return A.al(a)},
aq(a){var s=a.r
return s==null?a.r=new A.d3(a):s},
iD(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.b(q,0)
s=A.ch(v.typeUniverse,A.eG(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.b(q,r)
s=A.fm(v.typeUniverse,s,A.eG(q[r]))}return A.ch(v.typeUniverse,s,a)},
ag(a){return A.aq(A.dT(v.typeUniverse,a,!1))},
i6(a){var s=this
s.b=A.ip(s)
return s.b(a)},
ip(a){var s,r,q,p,o
if(a===t.K)return A.ie
if(A.aW(a))return A.ij
s=a.w
if(s===6)return A.i4
if(s===1)return A.fx
if(s===7)return A.i9
r=A.io(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aW)){a.f="$i"+q
if(q==="h")return A.ic
if(a===t.m)return A.ib
return A.ii}}else if(s===10){p=A.iC(a.x,a.y)
o=p==null?A.fx:p
return o==null?A.fr(o):o}return A.i2},
io(a){if(a.w===8){if(a===t.S)return A.eF
if(a===t.i||a===t.o)return A.id
if(a===t.N)return A.ih
if(a===t.y)return A.eE}return null},
i5(a){var s=this,r=A.i1
if(A.aW(s))r=A.hY
else if(s===t.K)r=A.fr
else if(A.bp(s)){r=A.i3
if(s===t.h6)r=A.fp
else if(s===t.dk)r=A.fs
else if(s===t.fQ)r=A.bm
else if(s===t.cg)r=A.dV
else if(s===t.cD)r=A.hV
else if(s===t.an)r=A.hX}else if(s===t.S)r=A.C
else if(s===t.N)r=A.a3
else if(s===t.y)r=A.hT
else if(s===t.o)r=A.fq
else if(s===t.i)r=A.hU
else if(s===t.m)r=A.hW
s.a=r
return s.a(a)},
i2(a){var s=this
if(a==null)return A.bp(s)
return A.fE(v.typeUniverse,A.iM(a,s),s)},
i4(a){if(a==null)return!0
return this.x.b(a)},
ii(a){var s,r=this
if(a==null)return A.bp(r)
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.aC(a)[s]},
ic(a){var s,r=this
if(a==null)return A.bp(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.aC(a)[s]},
ib(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
fw(a){if(typeof a=="object"){if(a instanceof A.o)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
i1(a){var s=this
if(a==null){if(A.bp(s))return a}else if(s.b(a))return a
throw A.O(A.ft(a,s),new Error())},
i3(a){var s=this
if(a==null||s.b(a))return a
throw A.O(A.ft(a,s),new Error())},
ft(a,b){return new A.bk("TypeError: "+A.fc(a,A.W(b,null)))},
ix(a,b,c,d){if(A.fE(v.typeUniverse,a,b))return a
throw A.O(A.hJ("The type argument '"+A.W(a,null)+"' is not a subtype of the type variable bound '"+A.W(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
fc(a,b){return A.cu(a)+": type '"+A.W(A.eG(a),null)+"' is not a subtype of type '"+b+"'"},
hJ(a){return new A.bk("TypeError: "+a)},
aa(a,b){return new A.bk("TypeError: "+A.fc(a,b))},
i9(a){var s=this
return s.x.b(a)||A.ex(v.typeUniverse,s).b(a)},
ie(a){return a!=null},
fr(a){if(a!=null)return a
throw A.O(A.aa(a,"Object"),new Error())},
ij(a){return!0},
hY(a){return a},
fx(a){return!1},
eE(a){return!0===a||!1===a},
hT(a){if(!0===a)return!0
if(!1===a)return!1
throw A.O(A.aa(a,"bool"),new Error())},
bm(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.O(A.aa(a,"bool?"),new Error())},
hU(a){if(typeof a=="number")return a
throw A.O(A.aa(a,"double"),new Error())},
hV(a){if(typeof a=="number")return a
if(a==null)return a
throw A.O(A.aa(a,"double?"),new Error())},
eF(a){return typeof a=="number"&&Math.floor(a)===a},
C(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.O(A.aa(a,"int"),new Error())},
fp(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.O(A.aa(a,"int?"),new Error())},
id(a){return typeof a=="number"},
fq(a){if(typeof a=="number")return a
throw A.O(A.aa(a,"num"),new Error())},
dV(a){if(typeof a=="number")return a
if(a==null)return a
throw A.O(A.aa(a,"num?"),new Error())},
ih(a){return typeof a=="string"},
a3(a){if(typeof a=="string")return a
throw A.O(A.aa(a,"String"),new Error())},
fs(a){if(typeof a=="string")return a
if(a==null)return a
throw A.O(A.aa(a,"String?"),new Error())},
hW(a){if(A.fw(a))return a
throw A.O(A.aa(a,"JSObject"),new Error())},
hX(a){if(a==null)return a
if(A.fw(a))return a
throw A.O(A.aa(a,"JSObject?"),new Error())},
fy(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.W(a[q],b)
return s},
im(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.fy(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.W(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
fu(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.W(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.W(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.W(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.W(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.W(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
W(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.W(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.W(a.x,b)+">"
if(l===8){p=A.is(a.x)
o=a.y
return o.length>0?p+("<"+A.fy(o,b)+">"):p}if(l===10)return A.im(a,b)
if(l===11)return A.fu(a,b,null)
if(l===12)return A.fu(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.b(b,n)
return b[n]}return"?"},
is(a){var s=A.fI(a)
if(s!=null)return s
return"minified:"+a},
hS(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
hR(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.dT(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cg(a,5,"#")
q=A.dU(s)
for(p=0;p<s;++p)q[p]=r
o=A.cf(a,b,q)
n[b]=o
return o}else return m},
hQ(a,b){return A.fn(a.tR,b)},
hP(a,b){return A.fn(a.eT,b)},
dT(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.fl(a,null,b,!1)
r.set(b,s)
return s},
ch(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.fl(a,b,c,!0)
q.set(c,r)
return r},
fm(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.eB(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
fl(a,b,c,d){return A.hH(A.hB(a,b,c,d))},
aA(a,b){b.a=A.i5
b.b=A.i6
return b},
cg(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ad(null,null)
s.w=b
s.as=c
r=A.aA(a,s)
a.eC.set(c,r)
return r},
fj(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.hN(a,b,r,c)
a.eC.set(r,s)
return s},
hN(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aW(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.bp(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.ad(null,null)
q.w=6
q.x=b
q.as=c
return A.aA(a,q)},
fi(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.hL(a,b,r,c)
a.eC.set(r,s)
return s},
hL(a,b,c,d){var s,r
if(d){s=b.w
if(A.aW(b)||b===t.K)return b
else if(s===1)return A.cf(a,"eX",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.ad(null,null)
r.w=7
r.x=b
r.as=c
return A.aA(a,r)},
hO(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ad(null,null)
s.w=13
s.x=b
s.as=q
r=A.aA(a,s)
a.eC.set(q,r)
return r},
ce(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
hK(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cf(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.ce(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ad(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aA(a,r)
a.eC.set(p,q)
return q},
eB(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.ce(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ad(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aA(a,o)
a.eC.set(q,n)
return n},
fk(a,b,c){var s,r,q="+"+(b+"("+A.ce(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ad(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aA(a,s)
a.eC.set(q,r)
return r},
fh(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.ce(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.ce(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.hK(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ad(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aA(a,p)
a.eC.set(r,o)
return o},
eC(a,b,c,d){var s,r=b.as+("<"+A.ce(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.hM(a,b,c,r,d)
a.eC.set(r,s)
return s},
hM(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.dU(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aB(a,b,r,0)
m=A.bn(a,c,r,0)
return A.eC(a,n,m,c!==m)}}l=new A.ad(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aA(a,l)},
hB(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
hH(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.hD(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.fe(a,r,l,k,!1)
else if(q===46)r=A.fe(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.aT(a.u,a.e,k.pop()))
break
case 94:k.push(A.hO(a.u,k.pop()))
break
case 35:k.push(A.cg(a.u,5,"#"))
break
case 64:k.push(A.cg(a.u,2,"@"))
break
case 126:k.push(A.cg(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.hF(a,k)
break
case 38:A.hE(a,k)
break
case 63:p=a.u
k.push(A.fj(p,A.aT(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.fi(p,A.aT(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.hC(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.ff(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.hI(a.u,a.e,o)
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
hD(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
fe(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.hS(s,o.x)[p]
if(n==null)A.Y('No "'+p+'" in "'+A.hr(o)+'"')
d.push(A.ch(s,o,n))}else d.push(p)
return m},
hF(a,b){var s,r=a.u,q=A.fd(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cf(r,p,q))
else{s=A.aT(r,a.e,p)
switch(s.w){case 11:b.push(A.eC(r,s,q,a.n))
break
default:b.push(A.eB(r,s,q))
break}}},
hC(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.fd(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.aT(p,a.e,o)
q=new A.cZ()
q.a=s
q.b=n
q.c=m
b.push(A.fh(p,r,q))
return
case-4:b.push(A.fk(p,b.pop(),s))
return
default:throw A.d(A.cm("Unexpected state under `()`: "+A.u(o)))}},
hE(a,b){var s=b.pop()
if(0===s){b.push(A.cg(a.u,1,"0&"))
return}if(1===s){b.push(A.cg(a.u,4,"1&"))
return}throw A.d(A.cm("Unexpected extended operation "+A.u(s)))},
fd(a,b){var s=b.splice(a.p)
A.ff(a.u,a.e,s)
a.p=b.pop()
return s},
aT(a,b,c){if(typeof c=="string")return A.cf(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.hG(a,b,c)}else return c},
ff(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.aT(a,b,c[s])},
hI(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.aT(a,b,c[s])},
hG(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.d(A.cm("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.d(A.cm("Bad index "+c+" for "+b.l(0)))},
fE(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.J(a,b,null,c,null)
r.set(c,s)}return s},
J(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aW(d))return!0
s=b.w
if(s===4)return!0
if(A.aW(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.J(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.J(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.J(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.J(a,b.x,c,d,e))return!1
return A.J(a,A.ex(a,b),c,d,e)}if(s===6)return A.J(a,p,c,d,e)&&A.J(a,b.x,c,d,e)
if(q===7){if(A.J(a,b,c,d.x,e))return!0
return A.J(a,b,c,A.ex(a,d),e)}if(q===6)return A.J(a,b,c,p,e)||A.J(a,b,c,d.x,e)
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
if(!A.J(a,j,c,i,e)||!A.J(a,i,e,j,c))return!1}return A.fv(a,b.x,c,d.x,e)}if(q===11){if(b===t.h)return!0
if(p)return!1
return A.fv(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.ia(a,b,c,d,e)}if(o&&q===10)return A.ig(a,b,c,d,e)
return!1},
fv(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.J(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.J(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.J(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.J(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.J(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
ia(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.ch(a,b,r[o])
return A.fo(a,p,null,c,d.y,e)}return A.fo(a,b.y,null,c,d.y,e)},
fo(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.J(a,b[s],d,e[s],f))return!1
return!0},
ig(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.J(a,r[s],c,q[s],e))return!1
return!0},
bp(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aW(a))if(s!==6)r=s===7&&A.bp(a.x)
return r},
aW(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
fn(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
dU(a){return a>0?new Array(a):v.typeUniverse.sEA},
ad:function ad(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cZ:function cZ(){this.c=this.b=this.a=null},
d3:function d3(a){this.a=a},
cY:function cY(){},
bk:function bk(a){this.a=a},
fg(a,b,c){return 0},
cd:function cd(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bj:function bj(a,b){this.a=a
this.$ti=b},
f0(a,b){return new A.a8(a.h("@<0>").C(b).h("a8<1,2>"))},
T(a,b,c){return b.h("@<0>").C(c).h("ep<1,2>").a(A.iE(a,new A.a8(b.h("@<0>").C(c).h("a8<1,2>"))))},
k(a,b){return new A.a8(a.h("@<0>").C(b).h("a8<1,2>"))},
f1(a){return new A.aS(a.h("aS<0>"))},
cF(a){return new A.aS(a.h("aS<0>"))},
eA(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
hm(a,b,c){var s=A.f0(b,c)
a.M(0,new A.dp(s,b,c))
return s},
eq(a,b,c){var s=A.f0(b,c)
s.V(0,a)
return s},
hn(a,b){var s=A.f1(b)
s.V(0,a)
return s},
es(a){var s,r
if(A.eN(a))return"{...}"
s=new A.bg("")
try{r={}
B.a.k($.a4,a)
s.a+="{"
r.a=!0
a.M(0,new A.dr(r,s))
s.a+="}"}finally{if(0>=$.a4.length)return A.b($.a4,-1)
$.a4.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
aS:function aS(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
d2:function d2(a){this.a=a
this.c=this.b=null},
c6:function c6(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
dp:function dp(a,b,c){this.a=a
this.b=b
this.c=c},
v:function v(){},
t:function t(){},
dq:function dq(a){this.a=a},
dr:function dr(a,b){this.a=a
this.b=b},
ci:function ci(){},
b7:function b7(){},
aP:function aP(a,b){this.a=a
this.$ti=b},
ax:function ax(){},
cc:function cc(){},
bl:function bl(){},
il(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.eQ(r)
q=String(s)
throw A.d(new A.db(q))}q=A.dW(p)
return q},
dW(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.d0(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.dW(a[s])
return a},
f_(a,b,c){return new A.bD(a,b)},
i_(a){return a.P()},
hz(a,b){return new A.dP(a,[],A.iB())},
hA(a,b,c){var s,r=new A.bg(""),q=A.hz(r,b)
q.ai(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
d0:function d0(a,b){this.a=a
this.b=b
this.c=null},
d1:function d1(a){this.a=a},
cq:function cq(){},
ct:function ct(){},
bD:function bD(a,b){this.a=a
this.b=b},
cE:function cE(a,b){this.a=a
this.b=b},
dk:function dk(){},
dm:function dm(a){this.b=a},
dl:function dl(a){this.a=a},
dQ:function dQ(){},
dR:function dR(a,b){this.a=a
this.b=b},
dP:function dP(a,b,c){this.c=a
this.a=b
this.b=c},
er(a,b,c,d){var s,r=c?J.em(a,d):J.eZ(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
a9(a,b,c){var s,r=A.e([],c.h("j<0>"))
for(s=J.aE(a);s.n();)B.a.k(r,c.a(s.gp()))
if(b)return r
r.$flags=1
return r},
aj(a,b){var s,r
if(Array.isArray(a))return A.e(a.slice(0),b.h("j<0>"))
s=A.e([],b.h("j<0>"))
for(r=J.aE(a);r.n();)B.a.k(s,r.gp())
return s},
ho(a,b,c){var s,r=J.em(a,c)
for(s=0;s<a;++s)B.a.i(r,s,b.$1(s))
return r},
l(a,b){var s=A.a9(a,!1,b)
s.$flags=3
return s},
f8(a,b,c){var s=J.aE(b)
if(!s.n())return a
if(c.length===0){do a+=A.u(s.gp())
while(s.n())}else{a+=A.u(s.gp())
while(s.n())a=a+c+A.u(s.gp())}return a},
hd(a,b,c){var s,r
for(s=0;s<3;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.h0(b,"name","No enum value with that name"))},
hc(a,b){var s,r,q=A.k(t.N,b)
for(s=0;s<2;++s){r=a[s]
q.i(0,r.b,r)}return q},
cu(a){if(typeof a=="number"||A.eE(a)||a==null)return J.ck(a)
if(typeof a=="string")return JSON.stringify(a)
return A.f4(a)},
cm(a){return new A.cl(a)},
d5(a){return new A.am(!1,null,null,a)},
h0(a,b,c){return new A.am(!0,a,b,c)},
f5(a){var s=null
return new A.bd(s,s,!1,s,s,a)},
ev(a,b){return new A.bd(null,null,!0,a,b,"Value not in range")},
aN(a,b,c,d,e){return new A.bd(b,c,!0,a,d,"Invalid value")},
hq(a,b,c){if(0>a||a>c)throw A.d(A.aN(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.aN(b,a,c,"end",null))
return b}return c},
ew(a,b){if(a<0)throw A.d(A.aN(a,0,null,b,null))
return a},
ej(a,b,c,d){return new A.cx(b,!0,a,d,"Index out of range")},
c1(a){return new A.c0(a)},
fb(a){return new A.cV(a)},
f7(a){return new A.bf(a)},
X(a){return new A.cr(a)},
hj(a,b,c){var s,r
if(A.eN(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.e([],t.s)
B.a.k($.a4,a)
try{A.ik(a,s)}finally{if(0>=$.a4.length)return A.b($.a4,-1)
$.a4.pop()}r=A.f8(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ek(a,b,c){var s,r
if(A.eN(a))return b+"..."+c
s=new A.bg(b)
B.a.k($.a4,a)
try{r=s
r.a=A.f8(r.a,a,", ")}finally{if(0>=$.a4.length)return A.b($.a4,-1)
$.a4.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
ik(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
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
f2(a,b,c,d,e){return new A.aH(a,b.h("@<0>").C(c).C(d).C(e).h("aH<1,2,3,4>"))},
et(a,b,c,d){var s
if(B.h===c){s=J.a6(a)
b=J.a6(b)
return A.ez(A.ay(A.ay($.ef(),s),b))}if(B.h===d){s=J.a6(a)
b=J.a6(b)
c=J.a6(c)
return A.ez(A.ay(A.ay(A.ay($.ef(),s),b),c))}s=J.a6(a)
b=J.a6(b)
c=J.a6(c)
d=J.a6(d)
d=A.ez(A.ay(A.ay(A.ay(A.ay($.ef(),s),b),c),d))
return d},
cX:function cX(){},
z:function z(){},
cl:function cl(a){this.a=a},
bZ:function bZ(){},
am:function am(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bd:function bd(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cx:function cx(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
c0:function c0(a){this.a=a},
cV:function cV(a){this.a=a},
bf:function bf(a){this.a=a},
cr:function cr(a){this.a=a},
bU:function bU(){},
dN:function dN(a){this.a=a},
db:function db(a){this.a=a},
c:function c(){},
H:function H(a,b,c){this.a=a
this.b=b
this.$ti=c},
bN:function bN(){},
o:function o(){},
bg:function bg(a){this.a=a},
fF(a,b,c){A.ix(c,t.o,"T","max")
return Math.max(c.a(a),c.a(b))},
d_:function d_(){},
aU:function aU(){this.b=this.a=0},
iv(a,b,c,d,e,f){return new A.dX(e,c,b,a,d).$3(a,f,d)},
iV(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.aj(a1,t.l),c=A.aj(a,t.R)
for(s=A.x(c),r=s.h("n(1)"),s=s.h("ae<1>"),q=s.h("c.E"),p=b,o=a2;;){n={}
m=A.eK(d)
if(m!=null)return m.a
while(l=c.length,l<4){if(!(o>=0&&o<4))return A.b(a0,o)
k=a0[o]
if(p!=null&&p.a===o){j=B.a.aH(k,p.b)
p=null}else j=A.eL(k,c,d,o)
B.a.k(c,new A.ak(o,B.a.bi(k,j)))
o=B.d.B(o+1,4)}i=n.a=-2
for(h=0;h<l;++h,i=g){g=Math.max(i,c[h].b)
n.a=g}f=A.aj(new A.ae(c,r.a(new A.ed(n)),s),q)
l=A.x(f)
e=new A.a0(f,l.h("A(1)").a(new A.ee()),l.h("a0<1,A>")).aO(0)
B.a.k(d,e.a===1?e.ga4(0):null)
o=B.a.gK(f).a
B.a.G(c)}},
eL(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=new A.e6(a)
if(a.length===1)return 0
s=(d&1)===0?B.b:B.c
if(c.length!==0)r=B.a.gK(c)!==s||c.length>1
else r=!1
q=b.length
if(q===0){if(c.length!==0)return r?new A.e5(a).$0():f.$0()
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
if(c.length!==0&&B.a.gK(c)===s){g=B.a.aH(a,p)
if(g>=0)return g}return f.$0()},
ai:function ai(a,b){this.a=a
this.b=b},
cn:function cn(){},
bX:function bX(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dD:function dD(){},
dw:function dw(){},
dz:function dz(){},
dA:function dA(a){this.a=a},
dB:function dB(a){this.a=a},
dy:function dy(a){this.a=a},
dC:function dC(a,b){this.a=a
this.b=b},
dx:function dx(a,b,c){this.a=a
this.b=b
this.c=c},
dE:function dE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dX:function dX(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dY:function dY(a){this.a=a},
dZ:function dZ(){},
ed:function ed(a){this.a=a},
ee:function ee(){},
e6:function e6(a){this.a=a},
e5:function e5(a){this.a=a},
h3(a,b){return new A.y(a,b)},
h4(a){return new A.y(B.a.bd(B.C,new A.d6(a)),B.a.bd(B.r,new A.d7(a)))},
a2:function a2(a,b){this.a=a
this.b=b},
R:function R(a,b,c){this.c=a
this.a=b
this.b=c},
y:function y(a,b){this.a=a
this.b=b},
d6:function d6(a){this.a=a},
d7:function d7(a){this.a=a},
iF(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=t.S,a6=A.k(a5,t.cq)
for(s=t.N,r=0;r<4;++r)a6.i(0,r,A.cF(s))
if(B.a.R(a7,new A.e1()))return a6
q=new A.e3(a6)
p=A.cF(t.H)
o=A.k(a5,t.L)
for(a5=a7.length,s=t._,n=!1,m=null,l=1,k=0,j=!1,i=!1,h=0;h<a7.length;a7.length===a5||(0,A.B)(a7),++h){g=a7[h]
A:{if(g instanceof A.b4){o.G(0)
m=g
l=1
k=0
j=!1
i=!1
break A}if(g instanceof A.bc){k=g.b
break A}if(g instanceof A.b3){p.k(0,(g.a&1)===0?B.b:B.c)
i=k===6
j=!0
break A}if(g instanceof A.b_){if(l===3&&!g.c)o.i(0,g.a,g.b)
break A}if(g instanceof A.be){l=g.a+1
break A}if(g instanceof A.au){f=g.a
e=m!=null
if(e&&m.e==null&&g.b>1)n=!0
if(!e||f==null)continue
if(i)q.$2(f,"game_seis_burro")
e=!j
if(e&&g.b===12)q.$2(f,"game_truco_12")
if(m.f)q.$2(f,"game_iron_hand")
for(d=m.d,c=m.b,r=0;r<4;++r){if(((r&1)===0?B.b:B.c)!==f)continue
if(e&&J.P(o.j(0,r),B.L))a6.j(0,r).k(0,"game_ace_river")
b=c.length
if(b!==4)continue
if(!(r<b))return A.b(c,r)
a=c[r]
if(a.length===3&&B.a.aF(a,new A.e2()))a6.j(0,r).k(0,"game_666")
b=A.cF(s)
for(a0=a.length,a1=0;a1<a.length;a.length===a0||(0,A.B)(a),++a1){a2=a[a1]
if(a8.u(a2,d)>=10){a3=a8.u(a2,d)-10
if(!(a3>=0&&a3<4))return A.b(B.r,a3)
b.k(0,B.r[a3])}}for(a0=B.af.gL(),a0=a0.gq(a0);a0.n();){a3=a0.gp()
a4=a3.a
if(b.bW(a3.b))a6.j(0,r).k(0,a4)}}break A}if(g instanceof A.aI||g instanceof A.b0)break A
if(g instanceof A.aJ){if(!n)q.$2(g.a,"game_comadre")
e=g.a
if(p.S(0,e))q.$2(e,"game_ran_won")
break A}}}return a6},
e1:function e1(){},
e3:function e3(a){this.a=a},
e2:function e2(){},
fA(a){var s
A:{if(a instanceof A.I){s=A.k(t.N,t.X)
s.i(0,"t","play")
s.i(0,"s",a.a)
s.i(0,"c",a.b.gag())
if(a.c)s.i(0,"x",!0)
break A}if(a instanceof A.N){s=A.T(["t","raise","s",a.a],t.N,t.X)
break A}if(a instanceof A.K){s=A.T(["t","accept","s",a.a],t.N,t.X)
break A}if(a instanceof A.S){s=A.T(["t","fold","s",a.a],t.N,t.X)
break A}s=null}return s},
fz(a){var s,r,q=a.j(0,"s")
q.toString
A.C(q)
s=a.j(0,"t")
A:{if("play"===s){r=a.j(0,"c")
r.toString
q=new A.I(A.h4(A.a3(r)),J.P(a.j(0,"x"),!0),q)
break A}if("raise"===s){q=new A.N(q)
break A}if("accept"===s){q=new A.K(q)
break A}if("fold"===s){q=new A.S(q)
break A}q=A.Y(A.V("unknown action "+A.u(a.j(0,"t"))))}return q},
cw:function cw(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
_.cx=!1},
dd:function dd(){},
dc:function dc(a){this.a=a},
de:function de(a){this.a=a},
df:function df(a){this.a=a},
dg:function dg(a){this.a=a},
aL:function aL(a,b){this.a=a
this.b=b},
dK:function dK(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
f9(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=new A.bb(b7,b8),b4=new A.dv(b8,b7),b5=(b8&1)===0?B.b:B.c,b6=b7.w
A:{if(B.j===b6){s=b7.ga_()===b8&&c4.$1(b8)
break A}if(B.i===b6){s=b7.db===b5&&c4.$1(b8)
break A}s=!1
break A}r=b7.w
q=b7.at
p=b7.f
o=B.d.B(b7.ax+3,4)
n=b7.r
m=b7.z
l=b7.gae()
k=b7.ay
j=b7.cy
i=b7.db
h=b7.dx
g=t.S
f=A.cs(b7.d,t.H,g)
e=A.e([],t.fd)
for(d=A.l(b7.Q,t.F),c=d.length,b=t.fG,a=0;a<c;++a){a0=d[a]
a1=A.e([],b)
for(a2=a0.a,a3=a2.length,a4=0;a4<a3;++a4)a1.push(b4.$1(a2[a4]))
e.push(new A.cR(a1,a0.b,a0.c))}d=A.e([],b)
for(c=A.l(b7.as,t.n),b=c.length,a=0;a<b;++a)d.push(b4.$1(c[a]))
c=b3.gT()
b=A.e([],t.t)
for(a1=t.L,a5=0;a5<4;++a5){a2=b7.x
if(!(a5<a2.length))return A.b(a2,a5)
a6=A.a9(a2[a5],!1,a1)
a6.$flags=3
b.push(a6.length)}a1=b3.gaM()
a2=b3.gbh()
a3=b7.gac()
a7=b7.b8(b8)
a8=b7.w===B.e&&b7.at===b8
a9=b7.fr
b0=b7.go
b1=A.cs(b7.fy,g,t.x)
b2=t.z
b2=A.eq(c9.a,b2,b2)
b2.V(0,c8)
return new A.az(b8,b7.b,r,q,p,o,n,m,l,k,j,i,h,f,e,d,c,b,a1,a2,a3,a7,s,a8,a9,b0,b1,c7,b9,c1,c0,c5,c6,A.cs(b2,g,t.N),c9.cf(b5),c9.d,c2,c3)},
ht(){var s=t.S
return new A.bW(A.k(s,t.N),A.T([B.b,0,B.c,0],t.H,s))},
ba:function ba(a,b,c){this.a=a
this.b=b
this.c=c},
cR:function cR(a,b,c){this.a=a
this.b=b
this.c=c},
az:function az(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8){var _=this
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
_.R8=b8},
dv:function dv(a,b){this.a=a
this.b=b},
da:function da(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bW:function bW(a,b){var _=this
_.a=a
_.b=null
_.e=_.d=_.c=!1
_.r=b},
V(a){return new A.cv(a)},
bY(a,b,c){var s,r,q,p,o,n=t.S,m=A.T([B.b,0,B.c,0],t.H,n),l=A.e([],t.aL),k=t.x,j=J.el(4,k)
for(s=t.Y,r=0;r<4;++r)j[r]=A.e([],s)
q=J.el(4,k)
for(r=0;r<4;++r)q[r]=A.e([],s)
s=A.e([],t.eF)
p=A.e([],t.cE)
o=new A.aU()
o.a9(c)
n=new A.dF(b,o,m,l,B.d.B(a+3,4),B.k,j,q,s,p,A.k(n,k))
n.al()
return n},
hu(a,b){var s,r,q,p,o=null
A:{s=a instanceof A.I
r=!1
if(s){r=b instanceof A.I
q=a
p=b}else{q=o
p=q}if(r){r=s?p:b
t.D.a(r)
r=q.b.A(0,r.b)&&q.c===r.c&&q.a===r.a
break A}r=!1
if(a instanceof A.N){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.N
q=a}else q=o
if(r){r=s?p:b
t.bA.a(r)
r=q.a===r.a
break A}r=!1
if(a instanceof A.K){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.K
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
iI(a){var s,r,q=A.e([],t.w)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.B)(a),++r)q.push(a[r].b)
return A.eK(q)},
eK(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=0,q=0,p=0;p<s;++p){o=a[p]
if(o===B.b)++r
if(o===B.c)++q}if(r>=2)return B.at
if(q>=2)return B.au
if(s>=2){n=a[0]
m=a[1]
l=n==null
if(!l&&m==null)return new A.ap(n)
if(l&&m!=null)return new A.ap(m)}if(s===3){if(2>=s)return A.b(a,2)
s=a[2]
return new A.ap(s==null?a[0]:s)}return null},
as:function as(a,b){this.a=a
this.b=b},
a7:function a7(){},
I:function I(a,b,c){this.b=a
this.c=b
this.a=c},
N:function N(a){this.a=a},
K:function K(a){this.a=a},
S:function S(a){this.a=a},
M:function M(){},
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
bc:function bc(a,b,c){this.a=a
this.b=b
this.c=c},
bQ:function bQ(a){this.a=a},
b3:function b3(a){this.a=a},
be:function be(a){this.a=a},
au:function au(a,b){this.a=a
this.b=b},
aJ:function aJ(a){this.a=a},
b0:function b0(){},
aI:function aI(){},
a1:function a1(a,b,c){this.a=a
this.b=b
this.c=c},
bS:function bS(a,b,c){this.a=a
this.b=b
this.c=c},
dt:function dt(a,b){this.a=a
this.b=b},
cv:function cv(a){this.a=a},
dF:function dF(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
dJ:function dJ(a){this.a=a},
dI:function dI(){},
dG:function dG(a,b){this.a=a
this.b=b},
dH:function dH(){},
bb:function bb(a,b){this.a=a
this.b=b},
A:function A(a,b){this.a=a
this.b=b},
iU(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="forfeit",b1=t.G,b2=t.N,b3=t.X,b4=b1.a(B.K.bZ(b6,a9)).O(0,b2,b3),b5=J.ah(b4,"rules")
b5.toString
b5=b1.a(b5).O(0,b2,b3)
h=A.hc(B.a6,t.d1).j(0,b5.j(0,"manilhas"))
g=A.bm(b5.j(0,"coberta"))
f=A.bm(b5.j(0,"cobertaParceiro"))
e=A.bm(b5.j(0,"ferro"))
d=A.bm(b5.j(0,"verNoTruco"))
c=A.bm(b5.j(0,"verNaMaoDeOnze"))
b=A.bm(b5.j(0,"terceiraCarta"))
a=A.dV(b5.j(0,"tempo"))
a=a==null?a9:B.m.bj(a)
b5=A.dV(b5.j(0,"lento"))
b5=b5==null?a9:B.m.bj(b5)
if(h==null)h=B.D
if(a==null)a=20
if(b5==null)b5=0
b5=new A.dK("paulista","Truco",h,B.ac,11,3,12,g!==!1,f!==!1,e!==!1,d!==!1,c!==!1,b!==!1,a,b5)
a=J.ah(b4,"seed")
a.toString
A.C(a)
b=J.ah(b4,"firstDealer")
b.toString
A.C(b)
c=J.P(J.ah(b4,"drawDealer"),!0)
d=A.e([],t.bj)
h=J.ah(b4,"bots")
h.toString
t.j.a(h)
g=h.length
f=t.r
a0=0
for(;a0<h.length;h.length===g||(0,A.B)(h),++a0){a1=h[a0]
d.push(a1==null?a9:A.hd(B.a7,A.a3(a1),f))}h=t.d
g=A.e([],h)
f=t.k.a(J.ah(b4,"log"))
if(f==null)f=B.aa
e=f.length
a0=0
for(;a0<f.length;f.length===e||(0,A.B)(f),++a0)g.push(b1.a(f[a0]).O(0,b2,b3))
f=t.S
e=A.ht()
a2=t.a2
a3=A.l(d,t.gU)
if(!c)a4=g.length!==0&&J.P(B.a.gK(g).j(0,"t"),"draw")
else a4=!0
a5=new A.cw(a4,B.t,A.k(f,f),b5,a,b,a3,A.e([],h),B.Y,e,A.cF(f),A.k(b2,a2),A.k(b2,a2))
a5.bp(d,c,b,g,a9,b5,a,B.B)
s=a5
r=null
q=null
a=t.fF.a(J.ah(b4,"act"))
p=a==null?a9:a.O(0,b2,b3)
try{if(A.eF(J.ah(b4,b0))){b1=J.ah(b4,b0)
b1.toString
a6=s.a7(A.C(b1))}else if(J.P(J.ah(b4,"timeout"),!0)){b1=s.cc(A.fp(J.ah(b4,"missLimit")))
a6=b1}else{if(p==null){b1=s
a7=A.k(f,t.Q)
b1.Y(a7)
if(a7.a===0)b1.H(a7,0)
b1=a7}else{b5=p.j(0,"seat")
b5.toString
A.C(b5)
h=p.j(0,"action")
h.toString
b3=s.bV(b5,b1.a(h).O(0,b2,b3))
b1=b3}a6=b1}o=a6
n=A.k(f,t.W)
for(b1=o,b1=new A.ab(b1,A.i(b1).h("ab<1,2>")).gq(0);b1.n();){b3=b1.d
b3.toString
m=b3
b3=m.a
l=[]
for(b5=m.b,h=b5.length,a0=0;a0<b5.length;b5.length===h||(0,A.B)(b5),++a0){k=b5[a0]
J.eh(l,k.P())}J.fW(n,b3,l)}r=n}catch(a8){n=A.eQ(a8)
if(n instanceof A.cv){j=n
q=j.a
r=B.M}else{i=n
q=A.u(i)
r=B.M}}n=s.Q
n===$&&A.q()
l=t.K
b1=A.k(b2,l)
b1.i(0,"log",s.y)
b3=A.k(b2,t.W)
for(b5=r.gL(),b5=b5.gq(b5);b5.n();){h=b5.gp()
b3.i(0,""+h.a,h.b)}b1.i(0,"frames",b3)
b1.i(0,"phase",n.w.b)
b3=n.fr
if(b3!=null)b1.i(0,"winner",b3.b)
b3=n.d
b1.i(0,"scores",A.e([b3.j(0,B.b),b3.j(0,B.c)],t.e))
b1.i(0,"dealer",n.f)
b3=s.gaP()
if(b3!=null)b1.i(0,"waitingFor",b3)
if(s.ga3())b1.i(0,"reveal",!0)
if(s.b)b1.i(0,"draw",!0)
b3=A.e([],t.ez)
for(b5=n.e,h=B.a.gq(b5),g=new A.aQ(h,t.ay),f=t.B;g.n();){e=f.a(h.gp())
d=A.k(b2,l)
c=e.a
if(c!=null)d.i(0,"w",c.b)
d.i(0,"p",e.b)
b3.push(d)}b1.i(0,"hands",b3)
if(n.w===B.l){l=A.k(b2,t.a)
for(b2=A.iF(b5,n.b),b2=new A.ab(b2,A.i(b2).h("ab<1,2>")).gq(0);b2.n();){m=b2.d
b3=m.b
if(b3.gv(b3)){b5=m.a
b3=A.aj(b3,A.i(b3).c)
l.i(0,""+b5,b3)}}b1.i(0,"feats",l)}n=n.go
if(n!=null)b1.i(0,b0,n.b)
n=q
if(n!=null)b1.i(0,"error",n)
return B.K.c0(b1,a9)},
iQ(){var s,r=v.G.globalThis,q=new A.eb()
if(typeof q=="function")A.Y(A.d5("Attempting to rewrap a JS function."))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.hZ,q)
s[$.eR()]=q
r.trucoEngine=s},
eb:function eb(){},
fI(a){return v.mangledGlobalNames[a]},
iW(a){throw A.O(new A.bE("Field '"+a+"' has been assigned during initialization."),new Error())},
q(){throw A.O(A.hl(""),new Error())},
hZ(a,b,c){t.Z.a(a)
if(A.C(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.en.prototype={}
J.cz.prototype={
A(a,b){return a===b},
gD(a){return A.bP(a)},
l(a){return"Instance of '"+A.cQ(a)+"'"},
gE(a){return A.aq(A.eD(this))}}
J.cB.prototype={
l(a){return String(a)},
gD(a){return a?519018:218159},
gE(a){return A.aq(t.y)},
$ir:1,
$in:1}
J.bx.prototype={
A(a,b){return null==b},
l(a){return"null"},
gD(a){return 0},
$ir:1}
J.bA.prototype={$iF:1}
J.aw.prototype={
gD(a){return 0},
l(a){return String(a)}}
J.cP.prototype={}
J.c_.prototype={}
J.av.prototype={
l(a){var s=a[$.fK()]
if(s==null)s=a[$.eR()]
if(s==null)return this.bo(a)
return"JavaScript function for "+J.ck(s)},
$ian:1}
J.bz.prototype={
gD(a){return 0},
l(a){return String(a)}}
J.bB.prototype={
gD(a){return 0},
l(a){return String(a)}}
J.j.prototype={
k(a,b){A.x(a).c.a(b)
a.$flags&1&&A.aD(a,29)
a.push(b)},
bi(a,b){a.$flags&1&&A.aD(a,"removeAt",1)
if(b<0||b>=a.length)throw A.d(A.ev(b,null))
return a.splice(b,1)[0]},
cb(a,b){var s
a.$flags&1&&A.aD(a,"remove",1)
for(s=0;s<a.length;++s)if(J.P(a[s],b)){a.splice(s,1)
return!0}return!1},
V(a,b){var s,r
A.x(a).h("c<1>").a(b)
a.$flags&1&&A.aD(a,"addAll",2)
if(Array.isArray(b)){this.bs(a,b)
return}for(s=b.length,r=0;r<b.length;b.length===s||(0,A.B)(b),++r)a.push(b[r])},
bs(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.d(A.X(a))
for(r=0;r<s;++r)a.push(b[r])},
G(a){a.$flags&1&&A.aD(a,"clear","clear")
a.length=0},
c7(a,b){var s,r=A.er(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.u(a[s]))
return r.join(b)},
aG(a,b,c,d){var s,r,q
d.a(b)
A.x(a).C(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.d(A.X(a))}return r},
bd(a,b){var s,r,q
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.d(A.X(a))}throw A.d(A.bv())},
J(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
bn(a,b,c){var s=a.length
if(b>s)throw A.d(A.aN(b,0,s,"start",null))
if(c<b||c>s)throw A.d(A.aN(c,b,s,"end",null))
if(b===c)return A.e([],A.x(a))
return A.e(a.slice(b,c),A.x(a))},
gK(a){if(a.length>0)return a[0]
throw A.d(A.bv())},
gbf(a){var s=a.length
if(s>0)return a[s-1]
throw A.d(A.bv())},
ga4(a){var s=a.length
if(s===1){if(0>=s)return A.b(a,0)
return a[0]}if(s===0)throw A.d(A.bv())
throw A.d(A.eY())},
R(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.d(A.X(a))}return!1},
aF(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.d(A.X(a))}return!0},
bm(a,b){var s,r,q,p,o,n=A.x(a)
n.h("a(1,1)?").a(b)
a.$flags&2&&A.aD(a,"sort")
s=a.length
if(s<2)return
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.cn()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.iz(b,2))
if(p>0)this.bM(a,p)},
bM(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
ak(a,b){var s,r,q,p
a.$flags&2&&A.aD(a,"shuffle")
s=a.length
while(s>1){r=b.Z(s);--s
q=a.length
if(!(s<q))return A.b(a,s)
p=a[s]
if(!(r>=0&&r<q))return A.b(a,r)
a[s]=a[r]
a[r]=p}},
aH(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.b(a,s)
if(J.P(a[s],b))return s}return-1},
S(a,b){var s
for(s=0;s<a.length;++s)if(J.P(a[s],b))return!0
return!1},
gt(a){return a.length===0},
gv(a){return a.length!==0},
l(a){return A.ek(a,"[","]")},
gq(a){return new J.aF(a,a.length,A.x(a).h("aF<1>"))},
gD(a){return A.bP(a)},
gm(a){return a.length},
i(a,b,c){A.x(a).c.a(c)
a.$flags&2&&A.aD(a)
if(!(b>=0&&b<a.length))throw A.d(A.fC(a,b))
a[b]=c},
c9(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length-1
if(s<0)return-1
for(r=s;r>=0;--r){if(!(r<a.length))return A.b(a,r)
if(b.$1(a[r]))return r}return-1},
$if:1,
$ic:1,
$ih:1}
J.cA.prototype={
cg(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cQ(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.dh.prototype={}
J.aF.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.B(q)
throw A.d(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iD:1}
J.by.prototype={
ad(a,b){var s
A.fq(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaK(b)
if(this.gaK(a)===s)return 0
if(this.gaK(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaK(a){return a===0?1/a<0:a<0},
bj(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.d(A.c1(""+a+".toInt()"))},
bb(a,b,c){if(this.ad(b,c)>0)throw A.d(A.iu(b))
if(this.ad(a,b)<0)return b
if(this.ad(a,c)>0)return c
return a},
l(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
B(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
X(a,b){return(a|0)===a?a/b|0:this.bS(a,b)},
bS(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.d(A.c1("Result of truncating division is "+A.u(s)+": "+A.u(a)+" ~/ "+b))},
b6(a,b){var s
if(a>0)s=this.bO(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bO(a,b){return b>31?0:a>>>b},
gE(a){return A.aq(t.o)},
$im:1,
$iar:1}
J.bw.prototype={
gE(a){return A.aq(t.S)},
$ir:1,
$ia:1}
J.cC.prototype={
gE(a){return A.aq(t.i)},
$ir:1}
J.b6.prototype={
a5(a,b,c){return a.substring(b,A.hq(b,c,a.length))},
l(a){return a},
gD(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gE(a){return A.aq(t.N)},
gm(a){return a.length},
$ir:1,
$ip:1}
A.bh.prototype={
gq(a){var s=this.a
return new A.bq(s.gq(s),A.i(this).h("bq<1,2>"))},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gv(a){var s=this.a
return s.gv(s)},
l(a){return this.a.l(0)}}
A.bq.prototype={
n(){return this.a.n()},
gp(){return this.$ti.y[1].a(this.a.gp())},
$iD:1}
A.aG.prototype={}
A.c4.prototype={$if:1}
A.aH.prototype={
O(a,b,c){return new A.aH(this.a,this.$ti.h("@<1,2>").C(b).C(c).h("aH<1,2,3,4>"))},
j(a,b){return this.$ti.h("4?").a(this.a.j(0,b))},
M(a,b){this.a.M(0,new A.d9(this,this.$ti.h("~(3,4)").a(b)))},
gN(){var s=this.$ti
return A.h5(this.a.gN(),s.c,s.y[2])},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gv(a){var s=this.a
return s.gv(s)},
gL(){return this.a.gL().aL(0,new A.d8(this),this.$ti.h("H<3,4>"))}}
A.d9.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.d8.prototype={
$1(a){var s=this.a.$ti
s.h("H<1,2>").a(a)
return new A.H(s.y[2].a(a.a),s.y[3].a(a.b),s.h("H<3,4>"))},
$S(){return this.a.$ti.h("H<3,4>(H<1,2>)")}}
A.bE.prototype={
l(a){return"LateInitializationError: "+this.a}}
A.du.prototype={}
A.f.prototype={}
A.G.prototype={
gq(a){var s=this
return new A.ac(s,s.gm(s),A.i(s).h("ac<G.E>"))},
gt(a){return this.gm(this)===0},
aL(a,b,c){var s=A.i(this)
return new A.a0(this,s.C(c).h("1(G.E)").a(b),s.h("@<G.E>").C(c).h("a0<1,2>"))},
aG(a,b,c,d){var s,r,q,p=this
d.a(b)
A.i(p).C(d).h("1(1,G.E)").a(c)
s=p.gm(p)
for(r=b,q=0;q<s;++q){r=c.$2(r,p.J(0,q))
if(s!==p.gm(p))throw A.d(A.X(p))}return r},
aO(a){var s,r=this,q=A.f1(A.i(r).h("G.E"))
for(s=0;s<r.gm(r);++s)q.k(0,r.J(0,s))
return q}}
A.bV.prototype={
gbE(){var s=J.aY(this.a),r=this.c
if(r==null||r>s)return s
return r},
gbP(){var s=J.aY(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.aY(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
J(a,b){var s=this,r=s.gbP()+b
if(b<0||r>=s.gbE())throw A.d(A.ej(b,s.gm(0),s,"index"))
return J.ei(s.a,r)},
ce(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.d4(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.em(0,n):J.eZ(0,n)}r=A.er(s,m.J(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.i(r,q,m.J(n,o+q))
if(m.gm(n)<l)throw A.d(A.X(p))}return r},
cd(a){return this.ce(0,!0)}}
A.ac.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=J.d4(q),o=p.gm(q)
if(r.b!==o)throw A.d(A.X(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.J(q,s);++r.c
return!0},
$iD:1}
A.aM.prototype={
gq(a){return new A.bI(J.aE(this.a),this.b,A.i(this).h("bI<1,2>"))},
gm(a){return J.aY(this.a)},
gt(a){return J.fY(this.a)}}
A.bu.prototype={$if:1}
A.bI.prototype={
n(){var s=this,r=s.b
if(r.n()){s.a=s.c.$1(r.gp())
return!0}s.a=null
return!1},
gp(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iD:1}
A.a0.prototype={
gm(a){return J.aY(this.a)},
J(a,b){return this.b.$1(J.ei(this.a,b))}}
A.ae.prototype={
gq(a){return new A.c2(J.aE(this.a),this.b,this.$ti.h("c2<1>"))}}
A.c2.prototype={
n(){var s,r
for(s=this.a,r=this.b;s.n();)if(r.$1(s.gp()))return!0
return!1},
gp(){return this.a.gp()},
$iD:1}
A.c3.prototype={
gq(a){return new A.aQ(J.aE(this.a),this.$ti.h("aQ<1>"))}}
A.aQ.prototype={
n(){var s,r
for(s=this.a,r=this.$ti.c;s.n();)if(r.b(s.gp()))return!0
return!1},
gp(){return this.$ti.c.a(this.a.gp())},
$iD:1}
A.w.prototype={
sm(a,b){throw A.d(A.c1("Cannot change the length of a fixed-length list"))},
k(a,b){A.al(a).h("w.E").a(b)
throw A.d(A.c1("Cannot add to a fixed-length list"))},
V(a,b){A.al(a).h("c<w.E>").a(b)
throw A.d(A.c1("Cannot add to a fixed-length list"))}}
A.bR.prototype={
gm(a){return this.a.length},
J(a,b){var s=this.a
return J.ei(s,s.length-1-b)}}
A.ap.prototype={$r:"+winner(1)",$s:1}
A.ak.prototype={$r:"+(1,2)",$s:2}
A.cb.prototype={$r:"+points,winner(1,2)",$s:3}
A.bs.prototype={}
A.br.prototype={
O(a,b,c){var s=A.i(this)
return A.f2(this,s.c,s.y[1],b,c)},
gt(a){return this.gm(this)===0},
gv(a){return this.gm(this)!==0},
l(a){return A.es(this)},
gL(){return new A.bj(this.c2(),A.i(this).h("bj<H<1,2>>"))},
c2(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gL(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gN(),o=o.gq(o),n=A.i(s),m=n.y[1],n=n.h("H<1,2>")
case 2:if(!o.n()){r=3
break}l=o.gp()
k=s.j(0,l)
r=4
return a.b=new A.H(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iE:1}
A.L.prototype={
gm(a){return this.b.length},
gb3(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
I(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.I(b))return null
return this.b[this.a[b]]},
M(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gb3()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gN(){return new A.c5(this.gb3(),this.$ti.h("c5<1>"))}}
A.c5.prototype={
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
$iD:1}
A.bt.prototype={
k(a,b){A.i(this).c.a(b)
A.hb()}}
A.at.prototype={
gm(a){return this.a.length},
gt(a){return this.a.length===0},
gv(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.aR(s,s.length,this.$ti.h("aR<1>"))},
bH(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.bC(o.$ti.h("bC<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.B)(s),++q){p=s[q]
n.i(0,p,p)}o.$map=n}return n},
S(a,b){return this.bH().I(b)}}
A.cy.prototype={
A(a,b){if(b==null)return!1
return b instanceof A.b5&&this.a.A(0,b.a)&&A.eJ(this)===A.eJ(b)},
gD(a){return A.et(this.a,A.eJ(this),B.h,B.h)},
l(a){var s=B.a.c7([A.aq(this.$ti.c)],", ")
return this.a.l(0)+" with "+("<"+s+">")}}
A.b5.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.iN(A.e_(this.a),this.$ti)}}
A.bT.prototype={}
A.dL.prototype={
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
A.bO.prototype={
l(a){return"Null check operator used on a null value"}}
A.cD.prototype={
l(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cW.prototype={
l(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.ds.prototype={
l(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.U.prototype={
l(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.fJ(r==null?"unknown":r)+"'"},
$ian:1,
gcm(){return this},
$C:"$1",
$R:1,
$D:null}
A.co.prototype={$C:"$0",$R:0}
A.cp.prototype={$C:"$2",$R:2}
A.cU.prototype={}
A.cT.prototype={
l(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.fJ(s)+"'"}}
A.aZ.prototype={
A(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aZ))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.eP(this.a)^A.bP(this.$_target))>>>0},
l(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cQ(this.a)+"'")}}
A.cS.prototype={
l(a){return"RuntimeError: "+this.a}}
A.a8.prototype={
gm(a){return this.a},
gt(a){return this.a===0},
gv(a){return this.a!==0},
gN(){return new A.a_(this,A.i(this).h("a_<1>"))},
gL(){return new A.ab(this,A.i(this).h("ab<1,2>"))},
I(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.c3(a)},
c3(a){var s=this.d
if(s==null)return!1
return this.ah(this.b2(s,a),a)>=0},
aE(a){return new A.a_(this,A.i(this).h("a_<1>")).R(0,new A.dj(this,a))},
V(a,b){A.i(this).h("E<1,2>").a(b).M(0,new A.di(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.c4(b)},
c4(a){var s,r,q=this.d
if(q==null)return null
s=this.b2(q,a)
r=this.ah(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.i(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.aR(s==null?q.b=q.az():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.aR(r==null?q.c=q.az():r,b,c)}else q.c5(b,c)},
c5(a,b){var s,r,q,p,o=this,n=A.i(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.az()
r=o.aI(a)
q=s[r]
if(q==null)s[r]=[o.an(a,b)]
else{p=o.ah(q,a)
if(p>=0)q[p].b=b
else q.push(o.an(a,b))}},
G(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.b4()}},
M(a,b){var s,r,q=this
A.i(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.d(A.X(q))
s=s.c}},
aR(a,b,c){var s,r=A.i(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.an(b,c)
else s.b=c},
b4(){this.r=this.r+1&1073741823},
an(a,b){var s=this,r=A.i(s),q=new A.dn(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.b4()
return q},
aI(a){return J.a6(a)&1073741823},
b2(a,b){return a[this.aI(b)]},
ah(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.P(a[r].a,b))return r
return-1},
l(a){return A.es(this)},
az(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iep:1}
A.dj.prototype={
$1(a){var s=this.a
return J.P(s.j(0,A.i(s).c.a(a)),this.b)},
$S(){return A.i(this.a).h("n(1)")}}
A.di.prototype={
$2(a,b){var s=this.a,r=A.i(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.i(this.a).h("~(1,2)")}}
A.dn.prototype={}
A.a_.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aK(s,s.r,s.e,this.$ti.h("aK<1>"))}}
A.aK.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.X(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iD:1}
A.bH.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bG(s,s.r,s.e,this.$ti.h("bG<1>"))}}
A.bG.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.X(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iD:1}
A.ab.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bF(s,s.r,s.e,this.$ti.h("bF<1,2>"))}}
A.bF.prototype={
gp(){var s=this.d
s.toString
return s},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.X(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.H(s.a,s.b,r.$ti.h("H<1,2>"))
r.c=s.c
return!0}},
$iD:1}
A.bC.prototype={
aI(a){return A.iy(a)&1073741823},
ah(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.P(a[r].a,b))return r
return-1}}
A.e7.prototype={
$1(a){return this.a(a)},
$S:3}
A.e8.prototype={
$2(a,b){return this.a(a,b)},
$S:10}
A.e9.prototype={
$1(a){return this.a(A.a3(a))},
$S:11}
A.af.prototype={
l(a){return this.b7(!1)},
b7(a){var s,r,q,p,o,n=this.bF(),m=this.au(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.b(m,q)
o=m[q]
l=a?l+A.f4(o):l+A.u(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
bF(){var s,r=this.$s
while($.dS.length<=r)B.a.k($.dS,null)
s=$.dS[r]
if(s==null){s=this.bA()
B.a.i($.dS,r,s)}return s},
bA(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.el(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.i(j,q,r[s])}}return A.l(j,k)}}
A.aV.prototype={
au(){return[this.a,this.b]},
A(a,b){if(b==null)return!1
return b instanceof A.aV&&this.$s===b.$s&&J.P(this.a,b.a)&&J.P(this.b,b.b)},
gD(a){return A.et(this.$s,this.a,this.b,B.h)}}
A.bi.prototype={
au(){return[this.a]},
A(a,b){if(b==null)return!1
return b instanceof A.bi&&this.$s===b.$s&&J.P(this.a,b.a)},
gD(a){return A.et(this.$s,this.a,B.h,B.h)}}
A.b8.prototype={
gE(a){return B.az},
$ir:1}
A.bL.prototype={}
A.cG.prototype={
gE(a){return B.aA},
$ir:1}
A.b9.prototype={
gm(a){return a.length},
$iZ:1}
A.bJ.prototype={$if:1,$ic:1,$ih:1}
A.bK.prototype={$if:1,$ic:1,$ih:1}
A.cH.prototype={
gE(a){return B.aB},
$ir:1}
A.cI.prototype={
gE(a){return B.aC},
$ir:1}
A.cJ.prototype={
gE(a){return B.aD},
$ir:1}
A.cK.prototype={
gE(a){return B.aE},
$ir:1}
A.cL.prototype={
gE(a){return B.aF},
$ir:1}
A.cM.prototype={
gE(a){return B.aH},
$ir:1}
A.cN.prototype={
gE(a){return B.aI},
$ir:1}
A.bM.prototype={
gE(a){return B.aJ},
gm(a){return a.length},
$ir:1}
A.cO.prototype={
gE(a){return B.aK},
gm(a){return a.length},
$ir:1}
A.c7.prototype={}
A.c8.prototype={}
A.c9.prototype={}
A.ca.prototype={}
A.ad.prototype={
h(a){return A.ch(v.typeUniverse,this,a)},
C(a){return A.fm(v.typeUniverse,this,a)}}
A.cZ.prototype={}
A.d3.prototype={
l(a){return A.W(this.a,null)}}
A.cY.prototype={
l(a){return this.a}}
A.bk.prototype={}
A.cd.prototype={
gp(){var s=this.b
return s==null?this.$ti.c.a(s):s},
bN(a,b){var s,r,q
a=A.C(a)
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
o.d=null}q=o.bN(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.fg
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
o.a=A.fg
throw n
return!1}if(0>=p.length)return A.b(p,-1)
o.a=p.pop()
m=1
continue}throw A.d(A.f7("sync*"))}return!1},
co(a){var s,r,q=this
if(a instanceof A.bj){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.k(r,q.a)
q.a=s
return 2}else{q.d=J.aE(a)
return 2}},
$iD:1}
A.bj.prototype={
gq(a){return new A.cd(this.a(),this.$ti.h("cd<1>"))}}
A.aS.prototype={
gq(a){var s=this,r=new A.c6(s,s.r,A.i(s).h("c6<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gt(a){return this.a===0},
gv(a){return this.a!==0},
S(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.bB(b)},
bB(a){var s=this.d
if(s==null)return!1
return this.b0(s[this.aX(a)],a)>=0},
k(a,b){var s,r,q=this
A.i(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.aS(s==null?q.b=A.eA():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.aS(r==null?q.c=A.eA():r,b)}else return q.br(b)},
br(a){var s,r,q,p=this
A.i(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.eA()
r=p.aX(a)
q=s[r]
if(q==null)s[r]=[p.aA(a)]
else{if(p.b0(q,a)>=0)return!1
q.push(p.aA(a))}return!0},
G(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.aW()}},
aS(a,b){A.i(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.aA(b)
return!0},
aW(){this.r=this.r+1&1073741823},
aA(a){var s,r=this,q=new A.d2(A.i(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.aW()
return q},
aX(a){return J.a6(a)&1073741823},
b0(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.P(a[r].a,b))return r
return-1}}
A.d2.prototype={}
A.c6.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.d(A.X(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iD:1}
A.dp.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:12}
A.v.prototype={
gq(a){return new A.ac(a,a.length,A.al(a).h("ac<v.E>"))},
J(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gt(a){return a.length===0},
gv(a){return a.length!==0},
k(a,b){var s
A.al(a).h("v.E").a(b)
s=a.length
this.sm(a,s+1)
if(!(s<a.length))return A.b(a,s)
a[s]=b},
V(a,b){var s,r,q
A.al(a).h("c<v.E>").a(b)
s=a.length
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.B)(b),++q){this.k(a,b[q]);++s}},
l(a){return A.ek(a,"[","]")}}
A.t.prototype={
O(a,b,c){var s=A.i(this)
return A.f2(this,s.h("t.K"),s.h("t.V"),b,c)},
M(a,b){var s,r,q,p=A.i(this)
p.h("~(t.K,t.V)").a(b)
for(s=this.gN(),s=s.gq(s),p=p.h("t.V");s.n();){r=s.gp()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
gL(){return this.gN().aL(0,new A.dq(this),A.i(this).h("H<t.K,t.V>"))},
gm(a){var s=this.gN()
return s.gm(s)},
gt(a){var s=this.gN()
return s.gt(s)},
gv(a){var s=this.gN()
return s.gv(s)},
l(a){return A.es(this)},
$iE:1}
A.dq.prototype={
$1(a){var s=this.a,r=A.i(s)
r.h("t.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("t.V").a(s)
return new A.H(a,s,r.h("H<t.K,t.V>"))},
$S(){return A.i(this.a).h("H<t.K,t.V>(t.K)")}}
A.dr.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.u(a)
r.a=(r.a+=s)+": "
s=A.u(b)
r.a+=s},
$S:4}
A.ci.prototype={}
A.b7.prototype={
O(a,b,c){return this.a.O(0,b,c)},
j(a,b){return this.a.j(0,b)},
M(a,b){this.a.M(0,A.i(this).h("~(1,2)").a(b))},
gt(a){var s=this.a
return s.gt(s)},
gv(a){var s=this.a
return s.gv(s)},
gm(a){var s=this.a
return s.gm(s)},
l(a){return this.a.l(0)},
gL(){return this.a.gL()},
$iE:1}
A.aP.prototype={
O(a,b,c){return new A.aP(this.a.O(0,b,c),b.h("@<0>").C(c).h("aP<1,2>"))}}
A.ax.prototype={
gt(a){return this.gm(this)===0},
gv(a){return this.gm(this)!==0},
V(a,b){var s
for(s=J.aE(A.i(this).h("c<1>").a(b));s.n();)this.k(0,s.gp())},
bW(a){var s
for(s=a.gq(a);s.n();)if(!this.S(0,s.gp()))return!1
return!0},
ga4(a){var s,r=this
if(r.gm(r)>1)throw A.d(A.eY())
s=r.gq(r)
if(!s.n())throw A.d(A.bv())
return s.gp()},
l(a){return A.ek(this,"{","}")},
$if:1,
$ic:1,
$iaO:1}
A.cc.prototype={}
A.bl.prototype={}
A.d0.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.bK(b):s}},
gm(a){return this.b==null?this.c.a:this.aa().length},
gt(a){return this.gm(0)===0},
gv(a){return this.gm(0)>0},
gN(){if(this.b==null){var s=this.c
return new A.a_(s,A.i(s).h("a_<1>"))}return new A.d1(this)},
M(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.M(0,b)
s=o.aa()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.dW(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.d(A.X(o))}},
aa(){var s=t.k.a(this.c)
if(s==null)s=this.c=A.e(Object.keys(this.a),t.s)
return s},
bK(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.dW(this.a[a])
return this.b[a]=s}}
A.d1.prototype={
gm(a){return this.a.gm(0)},
J(a,b){var s=this.a
if(s.b==null)s=s.gN().J(0,b)
else{s=s.aa()
if(!(b>=0&&b<s.length))return A.b(s,b)
s=s[b]}return s},
gq(a){var s=this.a
if(s.b==null){s=s.gN()
s=s.gq(s)}else{s=s.aa()
s=new J.aF(s,s.length,A.x(s).h("aF<1>"))}return s}}
A.cq.prototype={}
A.ct.prototype={}
A.bD.prototype={
l(a){var s=A.cu(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.cE.prototype={
l(a){return"Cyclic error in JSON stringify"}}
A.dk.prototype={
bZ(a,b){var s=A.il(a,this.gc_().a)
return s},
c0(a,b){var s=A.hA(a,this.gc1().b,null)
return s},
gc1(){return B.a5},
gc_(){return B.a4}}
A.dm.prototype={}
A.dl.prototype={}
A.dQ.prototype={
bl(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.o.a5(a,r,q)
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
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.o.a5(a,r,q)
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
break}}else if(p===34||p===92){if(q>r)s.a+=B.o.a5(a,r,q)
r=q+1
o=A.Q(92)
s.a+=o
o=A.Q(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.o.a5(a,r,m)},
ao(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.d(new A.cE(a,null))}B.a.k(s,a)},
ai(a){var s,r,q,p,o=this
if(o.bk(a))return
o.ao(a)
try{s=o.b.$1(a)
if(!o.bk(s)){q=A.f_(a,null,o.gb5())
throw A.d(q)}q=o.a
if(0>=q.length)return A.b(q,-1)
q.pop()}catch(p){r=A.eQ(p)
q=A.f_(a,r,o.gb5())
throw A.d(q)}},
bk(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.m.l(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bl(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.ao(a)
q.cj(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return!0}else if(t.G.b(a)){q.ao(a)
r=q.ck(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return r}else return!1},
cj(a){var s,r=this.c
r.a+="["
if(J.fZ(a)){if(0>=a.length)return A.b(a,0)
this.ai(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.ai(a[s])}}r.a+="]"},
ck(a){var s,r,q,p,o,n,m=this,l={}
if(a.gt(a)){m.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.er(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.M(0,new A.dR(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bl(A.a3(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.b(r,n)
m.ai(r[n])}p.a+="}"
return!0}}
A.dR.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.i(s,r.a++,a)
B.a.i(s,r.a++,b)},
$S:4}
A.dP.prototype={
gb5(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.cX.prototype={
l(a){return this.a0()},
$ib2:1}
A.z.prototype={}
A.cl.prototype={
l(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cu(s)
return"Assertion failed"}}
A.bZ.prototype={}
A.am.prototype={
gar(){return"Invalid argument"+(!this.a?"(s)":"")},
gaq(){return""},
l(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.u(p),n=s.gar()+q+o
if(!s.a)return n
return n+s.gaq()+": "+A.cu(s.gaJ())},
gaJ(){return this.b}}
A.bd.prototype={
gaJ(){return A.dV(this.b)},
gar(){return"RangeError"},
gaq(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.u(q):""
else if(q==null)s=": Not greater than or equal to "+A.u(r)
else if(q>r)s=": Not in inclusive range "+A.u(r)+".."+A.u(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.u(r)
return s}}
A.cx.prototype={
gaJ(){return A.C(this.b)},
gar(){return"RangeError"},
gaq(){if(A.C(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.c0.prototype={
l(a){return"Unsupported operation: "+this.a}}
A.cV.prototype={
l(a){return"UnimplementedError: "+this.a}}
A.bf.prototype={
l(a){return"Bad state: "+this.a}}
A.cr.prototype={
l(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cu(s)+"."}}
A.bU.prototype={
l(a){return"Stack Overflow"},
$iz:1}
A.dN.prototype={
l(a){return"Exception: "+this.a}}
A.db.prototype={
l(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException"
return r}}
A.c.prototype={
aL(a,b,c){var s=A.i(this)
return A.hp(this,s.C(c).h("1(c.E)").a(b),s.h("c.E"),c)},
R(a,b){var s
A.i(this).h("n(c.E)").a(b)
for(s=this.gq(this);s.n();)if(b.$1(s.gp()))return!0
return!1},
gm(a){var s,r=this.gq(this)
for(s=0;r.n();)++s
return s},
gt(a){return!this.gq(this).n()},
gv(a){return!this.gt(this)},
gK(a){var s=this.gq(this)
if(!s.n())throw A.d(A.bv())
return s.gp()},
J(a,b){var s,r
A.ew(b,"index")
s=this.gq(this)
for(r=b;s.n();){if(r===0)return s.gp();--r}throw A.d(A.ej(b,b-r,this,"index"))},
l(a){return A.hj(this,"(",")")}}
A.H.prototype={
l(a){return"MapEntry("+A.u(this.a)+": "+A.u(this.b)+")"}}
A.bN.prototype={
gD(a){return A.o.prototype.gD.call(this,0)},
l(a){return"null"}}
A.o.prototype={$io:1,
A(a,b){return this===b},
gD(a){return A.bP(this)},
l(a){return"Instance of '"+A.cQ(this)+"'"},
gE(a){return A.iG(this)},
toString(){return this.l(this)}}
A.bg.prototype={
gm(a){return this.a.length},
l(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ihs:1}
A.d_.prototype={
Z(a){if(a<=0||a>4294967296)throw A.d(A.f5(u.c+a))
return Math.random()*a>>>0},
F(){return Math.random()},
$ieu:1}
A.aU.prototype={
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
if(a<=0||a>4294967296)throw A.d(A.f5(u.c+a))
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
$ieu:1}
A.ai.prototype={
a0(){return"AiLevel."+this.b}}
A.cn.prototype={}
A.bX.prototype={
bc(a,b){var s,r,q,p,o,n=this
n.d=b
s=a.a
r=a.b
q=s.bg(r)
if(q.length===0)throw A.d(A.f7("no legal action for "+r))
if(s.dx){s=t.hc
p=new A.ae(new A.c3(q,s),s.h("n(c.E)").a(new A.dD()),s.h("ae<c.E>"))
return p.J(0,n.b.Z(p.gm(0)))}o=s.w
A:{if(B.i===o){s=n.bC(a)
break A}if(B.j===o){s=n.aT(a,q)
break A}s=n.bI(a,q)
break A}return s},
bY(a){return this.bc(a,null)},
ga6(){switch(this.a.a){case 0:var s=0
break
case 1:s=40
break
case 2:s=220
break
default:s=null}return s},
bC(a){var s,r,q,p,o,n,m=this,l=m.a
if(l===B.q){l=a.b
return m.b.F()<0.6?new A.K(l):new A.S(l)}s=m.a8(a,m.ga6())
if(l===B.n){l=(B.d.B(a.a.f+1,4)&1)===0?B.b:B.c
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
if(n+p>=r.r)return new A.K(o)
return s>(q-p)/(2*q)+m.a1(0.08)?new A.K(o):new A.S(o)},
aT(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h=B.a.R(t.U.a(b),new A.dw()),g=i.a
if(g===B.q){s=i.b.F()
if(h&&s<0.05)return new A.N(a.b)
g=a.b
return s<B.m.bb(0.65,0.1,0.95)?new A.K(g):new A.S(g)}r=a.a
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
g=g===B.n
if(g)q=q>=2?0.12:0
else q=0.08
k=o-q
q=a.b
o=((q&1)===0?B.b:B.c)===B.b?B.c:B.b
o=r.d.j(0,o)
o.toString
if(o+m>=p.r)return h&&k>0.7?new A.N(q):new A.K(q)
if(h&&k>0.78+i.a1(0.05))return new A.N(q)
j=g&&i.b.F()<0.06
return(2*k-1)*l>-m+i.a1(0.3)||j?new A.K(q):new A.S(q)},
bI(a,b){t.U.a(b)
if(B.a.R(b,new A.dz())&&this.bT(a))return new A.N(a.b)
return this.bz(a,b)},
bT(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=a.b,f=(g&1)===0?B.b:B.c,e=a.a
f=e.d.j(0,f)
f.toString
s=e.b
if(f+e.gae()>=s.r)return!1
f=e.as
r=t.n
q=A.l(f,r).length===0
p=e.Q
o=t.F
n=A.l(p,o).length===0?null:B.a.gbf(A.l(p,o))
m=q&&n!=null&&n.b!=null&&n.c===g
switch(h.a.a){case 0:return h.b.F()<B.m.bb(0.08,0.01,0.5)
case 1:if(m)return h.b.F()<0.01
return h.a8(a,h.ga6())>0.72+h.a1(0.06)||h.b.F()<0.03
case 2:if(m)return h.b.F()<0.01
l=B.a.aG(A.l(f,r),-2,new A.dA(a),t.S)
g=A.e([],t.Y)
if(!q){for(f=a.gT(),r=f.length,k=0;k<r;++k){j=f[k]
if(s.u(j,e.z)>l)g.push(j)}q=!1}i=h.a8(a,h.ga6())
if(g.length!==0&&a.gT().length>1)for(f=g.length,k=0;k<g.length;g.length===f||(0,A.B)(g),++k)i=Math.max(i,h.ci(a,g[k],h.ga6()))
if(i>0.9&&a.gT().length>1)if(!(g.length!==0&&a.gT().length===2)&&h.b.F()<0.8)return!1
if(A.l(p,o).length===0&&q){if(i>0.85+h.a1(0.03))return h.b.F()<0.35
if(B.a.aF(a.gT(),new A.dB(a)))return h.b.F()<0.3
return!1}if(i>0.62+h.a1(0.03))return!0
return A.l(p,o).length!==0&&i<0.3&&h.b.F()<0.04}},
a1(a){return(this.b.F()*2-1)*a},
bz(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
t.U.a(b)
s=a.gT()
r=e.a
q=r===B.q
if(q&&e.b.F()<0.55){r=s.length
q=e.b.Z(r)
if(!(q>=0&&q<r))return A.b(s,q)
return new A.I(s[q],!1,a.b)}p=e.d
if(p!=null&&s.length>1&&!q){r=A.aj(s,t.L)
B.a.bm(r,new A.dy(a))
r=p==="help"?B.a.gbf(r):B.a.gK(r)
return new A.I(r,!1,a.b)}r=r===B.n
if(r&&s.length>1)o=e.bu(a)
else{q=A.e([],t.t)
for(n=s.length,m=a.a,l=m.b,k=0;k<n;++k)q.push(l.u(s[k],m.z))
j=A.e([],t.v)
for(i=A.l(m.as,t.n),h=i.length,k=0;k<h;++k){g=i[k]
f=g.c?-1:l.u(g.b,m.z)
j.push(new A.ak(g.a,f))}l=A.e([],t.w)
for(m=A.l(m.Q,t.F),i=m.length,k=0;k<i;++k)l.push(m[k].b)
q=A.eL(q,j,l,a.b)
if(!(q>=0&&q<n))return A.b(s,q)
o=s[q]}if(r&&a.a.gac()&&!e.bU(a,o)&&e.b.F()<0.5)return new A.I(o,!0,a.b)
q=!1
if(r){r=a.a
if(r.gac())if(A.l(r.as,t.n).length===0){n=r.Q
m=t.F
if(A.l(n,m).length===1){q=B.a.gK(A.l(n,m))
n=(a.b&1)===0?B.b:B.c
r=q.b===n&&s.length>1&&r.b.u(o,r.z)<10&&e.a8(a,120)>0.9}else r=q}else r=q
else r=q}else r=q
if(r)return new A.I(o,!0,a.b)
return new A.I(o,!1,a.b)},
bU(a,b){var s=a.a,r=s.b.u(b,s.z)
return B.a.aF(A.l(s.as,t.n),new A.dC(a,r))},
bu(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a6.gT(),a5=A.e([],t.t)
for(s=a4.length,r=a6.a,q=r.b,p=0;p<s;++p)a5.push(q.u(a4[p],r.z))
o=A.e([],t.v)
for(n=r.as,m=t.n,l=A.l(n,m),k=l.length,p=0;p<k;++p){j=l[p]
i=j.c?-1:q.u(j.b,r.z)
o.push(new A.ak(j.a,i))}l=a6.b
k=A.e([],t.w)
for(i=r.Q,h=t.F,g=A.l(i,h),f=g.length,p=0;p<f;++p)k.push(g[p].b)
a5=A.eL(a5,o,k,l)
if(!(a5>=0&&a5<s))return A.b(a4,a5)
e=a4[a5]
d=new A.dx(this,a6,this.b.Z(1073741824))
c=A.l(i,h).length===0?null:B.a.gK(A.l(i,h))
b=!1
if(c!=null){a5=c.b
if(a5!=null)a5=a5===((l&1)===0?B.b:B.c)
else a5=!0
if(a5){if(A.l(n,m).length!==0){a5=(l&1)===0?B.b:B.c
a5=r.d.j(0,a5)
a5.toString
a5=a5+r.gae()>=q.r}else a5=b
b=a5}}a5=d.$1(e)
o=b?0:0.005
if(typeof a5!=="number")return a5.cl()
a=a5+o
for(a0=e,p=0;p<s;++p){a1=a4[p]
if(a1.A(0,e))continue
a2=d.$1(a1)
if(!(a2>a+1e-9))a3=b&&Math.abs(a2-a)<1e-9&&q.u(a1,r.z)>q.u(a0,r.z)
else a3=!0
if(a3){a=a2
a0=a1}}return a0},
aQ(b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
if(c2<=0)return 0.5
s=c1==null?this.b:c1
r=b9.gc8()
q=A.e([],t.Y)
for(p=$.eg(),o=p.length,n=0;n<o;++n){m=p[n]
if(!r.S(0,m))q.push(m)}p=b9.b
l=B.d.B(p+2,4)
k=b9.gaM()
if(k!=null){o=k.length
j=b9.a.x
if(!(l<j.length))return A.b(j,l)
i=o===A.l(j[l],t.L).length}else i=!1
if(this.a===B.n){o=b9.a
j=o.cy
if(j==null)j=null
else j=(j.a&1)===0?B.b:B.c
h=(p&1)===0
if(j!==((h?B.b:B.c)===B.b?B.c:B.b)){o=o.ch
o=o===((h?B.b:B.c)===B.b?B.c:B.b)
g=o}else g=!0}else g=!1
for(o=b9.a,j=o.b,h=c0==null,f=o.Q,e=t.F,d=t.w,c=o.as,b=t.n,a=t.v,a0=t.bW,a1=p+1,a2=l+1,a3=0,a4=0,a5=0;a5<c2;++a5){a6={}
B.a.ak(q,s)
a6.a=0
a7=A.ho(4,new A.dE(a6,b9,l,k,q),a0)
a8=1
if(g)for(a9=[B.d.B(a1,4),B.d.B(a2,4)],n=0;n<2;++n){b0=a9[n]
if(!(b0>=0&&b0<4))return A.b(a7,b0)
b1=a7[b0]
b2=b1.length
b3=0
for(;b3<b2;++b3)if(b1[b3]>=8)a8*=1.8}a9=A.e([],a)
b4=A.a9(c,!1,b)
b4.$flags=3
b1=b4
b2=b1.length
n=0
for(;n<b2;++n){b5=b1[n]
b6=b5.c?-1:j.u(b5.b,o.z)
a9.push(new A.ak(b5.a,b6))}b1=A.e([],d)
b4=A.a9(f,!1,e)
b4.$flags=3
b2=b4
b6=b2.length
n=0
for(;n<b6;++n)b1.push(b2[n].b)
b7=h?null:new A.ak(p,j.u(c0,o.z))
a4+=a8
if(i){b2=o.at
a3+=a8*A.iv(a9,b7,a7,b1,(p&1)===0?B.b:B.c,b2)
continue}b8=A.iV(a9,b7,a7,b1,o.at)
if(b8===((p&1)===0?B.b:B.c))a3+=a8
else if(b8==null)a3+=a8/2}return a3/a4},
a8(a,b){return this.aQ(a,null,null,b)},
ci(a,b,c){return this.aQ(a,b,null,c)}}
A.dD.prototype={
$1(a){return!t.D.a(a).c},
$S:13}
A.dw.prototype={
$1(a){return t.M.a(a) instanceof A.N},
$S:0}
A.dz.prototype={
$1(a){return t.M.a(a) instanceof A.N},
$S:0}
A.dA.prototype={
$2(a,b){return Math.max(A.C(a),this.a.a.am(t.n.a(b)))},
$S:14}
A.dB.prototype={
$1(a){var s=this.a.a
return s.b.u(t.L.a(a),s.z)<=3},
$S:5}
A.dy.prototype={
$2(a,b){var s,r=t.L
r.a(a)
r.a(b)
r=this.a.a
s=r.b
return B.d.ad(s.u(a,r.z),s.u(b,r.z))},
$S:15}
A.dC.prototype={
$1(a){return this.a.a.am(t.n.a(a))<this.b},
$S:1}
A.dx.prototype={
$1(a){var s=new A.aU()
s.a9(this.c)
return this.a.aQ(this.b,a,s,160)},
$S:16}
A.dE.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(a===i.b){s=A.e([],t.t)
for(r=i.gT(),q=r.length,i=i.a,p=i.b,o=0;o<q;++o)s.push(p.u(r[o],i.z))
return s}if(a===j.c){s=j.d
n=s==null?B.t:s}else n=B.t
i=i.a
s=i.x
if(!(a<s.length))return A.b(s,a)
m=A.l(s[a],t.L).length-n.length
s=A.e([],t.t)
for(r=n.length,q=i.b,o=0;o<n.length;n.length===r||(0,A.B)(n),++o)s.push(q.u(n[o],i.z))
for(r=j.e,p=j.a,l=0;l<m;++l){k=p.a+l
if(!(k>=0&&k<r.length))return A.b(r,k)
s.push(q.u(r[k],i.z))}p.a+=m
return s},
$S:17}
A.dX.prototype={
$3(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
t.gD.a(a4)
t.gP.a(a6)
s=A.eK(a6)
if(s!=null){r=s.a
if(r==null)r=0.5
else r=r===a3.a?1:0
return r}r=a4.length
if(r===4){q={}
p=q.a=-2
for(o=0;o<r;++o,p=n){n=Math.max(p,a4[o].b)
q.a=n}r=A.x(a4)
p=r.h("ae<1>")
m=A.aj(new A.ae(a4,r.h("n(1)").a(new A.dY(q)),p),p.h("c.E"))
r=A.x(m)
l=new A.a0(m,r.h("A(1)").a(new A.dZ()),r.h("a0<1,A>")).aO(0)
r=B.a.gK(m)
p=A.aj(a6,t.l)
p.push(l.a===1?l.ga4(0):null)
return a3.$3(B.ab,r.a,p)}r=a3.b
if(!(a5>=0&&a5<4))return A.b(r,a5)
k=r[a5]
if(k.length===0)return 0.5
r=(a5&1)===0?B.b:B.c
j=r===a3.a
i=A.cF(t.S)
for(r=a5+1,p=A.x(k).c,h=t.R,g=a3.c,f=g!=null,e=a3.d,d=a3.e,c=k.$flags|0,b=null,a=0;a<k.length;++a){a0=k[a]
if(!i.k(0,a0))continue
if(f&&a4.length===e.length&&a6.length===d.length&&a5===g.a&&a0!==g.b)continue
B.a.bi(k,a)
a1=A.aj(a4,h)
a1.push(new A.ak(a5,a0))
a2=a3.$3(a1,B.d.B(r,4),a6)
p.a(a0)
c&1&&A.aD(k,"insert",2)
a1=k.length
if(a>a1)A.Y(A.ev(a,null))
k.splice(a,0,a0)
if(b!=null)a1=j?a2>b:a2<b
else a1=!0
if(a1)b=a2
if(j?b===1:b===0)break}return b==null?0.5:b},
$S:18}
A.dY.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.dZ.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.ed.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.ee.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.e6.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o<s[q])q=p}return q},
$S:8}
A.e5.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o>s[q])q=p}return q},
$S:8}
A.a2.prototype={
a0(){return"Suit."+this.b}}
A.R.prototype={
a0(){return"Rank."+this.b}}
A.y.prototype={
gag(){var s=this.b.b
if(0>=s.length)return A.b(s,0)
return this.a.c+s[0]},
A(a,b){if(b==null)return!1
return b instanceof A.y&&b.a===this.a&&b.b===this.b},
gD(a){return this.a.a*4+this.b.a},
l(a){return this.gag()}}
A.d6.prototype={
$1(a){var s=this.a
return t.gs.a(a).c===B.o.a5(s,0,s.length-1)},
$S:19}
A.d7.prototype={
$1(a){var s,r,q,p=t._.a(a).b
if(0>=p.length)return A.b(p,0)
p=p[0]
s=this.a
r=s.length
q=r-1
if(!(q>=0))return A.b(s,q)
return p===s[q]},
$S:20}
A.e1.prototype={
$1(a){return t.E.a(a) instanceof A.aI},
$S:21}
A.e3.prototype={
$2(a,b){var s,r
t.H.a(a)
for(s=this.a,r=0;r<4;++r)if(((r&1)===0?B.b:B.c)===a)s.j(0,r).k(0,b)},
$S:22}
A.e2.prototype={
$1(a){return t.L.a(a).a===B.P},
$S:5}
A.cw.prototype={
bp(a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4="s"
if(a3.a){if(a8.length===0)B.a.k(a3.y,B.al)
a3.b=!0
s=A.aj($.eg(),t.L)
r=a3.f
q=new A.aU()
q.a9((r^625341585)>>>0)
B.a.ak(s,q)
a3.c=A.ey(s,0,A.iw(20,"count",t.S),A.x(s).c).cd(0)
s=a3.e
a3.Q=A.bY(3,s,(r^1540483477)>>>0)
p=r
r=s
s=p}else{s=a3.e
r=a3.f
a3.Q=A.bY(a3.r,s,r)
p=r
r=s
s=p}for(q=a8.length,o=a3.y,n=t.f,m=a3.r,l=a3.as,k=l.a,j=a3.ch,i=t.F,h=t.S,g=t.N,f=a3.ax,e=a3.d,d=0;d<a8.length;a8.length===q||(0,A.B)(a8),++d){c=n.a(a8[d])
b=c.j(0,"t")
a=J.aC(b)
if(!a.A(b,"draw"))if(a.A(b,"pick")){a=c.j(0,a4)
a.toString
A.C(a)
a0=c.j(0,"i")
a0.toString
e.i(0,a,A.C(a0))
if(e.a===4){a=a3.av()
a3.b=!1
a3.Q=A.bY(a,r,s)
k.G(0)
l.b=null
l.d=l.c=!1
a3.at=0}}else if(a.A(b,"draw-end")){a=a3.aV()
if(a==null)a=m
a3.b=!1
a3.Q=A.bY(a,r,s)
k.G(0)
l.b=null
l.d=l.c=!1
a3.at=0}else if(a.A(b,"next")){a=a3.Q
a===$&&A.q()
a.al()
f.G(0)
a3.cx=a3.ay=!1}else if(a.A(b,"show")){a=a3.Q
a===$&&A.q()
a0=c.j(0,a4)
a0.toString
a.aj(A.C(a0))}else if(a.A(b,"ready")){a=c.j(0,a4)
a.toString
f.k(0,A.C(a))}else if(a.A(b,"reveal-end"))a3.ay=!0
else if(a.A(b,"bots-reveal"))a3.cx=!0
else if(a.A(b,"signal")){a=a3.Q
a===$&&A.q()
a0=a.r
a1=A.a9(a.Q,!1,i)
a1.$flags=3
a0=""+a0+"-"+a1.length
a=j.j(0,a0)
if(a==null){a=A.k(h,g)
j.i(0,a0,a)}a0=c.j(0,a4)
a0.toString
A.C(a0)
a2=c.j(0,"k")
a2.toString
a.i(0,a0,A.a3(a2))}else if(a.A(b,"suggest")){a=c.j(0,a4)
a.toString
A.C(a)
a0=c.j(0,"a")
a0.toString
a3.aB(a,A.a3(a0))}else if(J.P(c.j(0,"t"),"forfeit")){if(a3.b){a3.b=!1
a3.Q=A.bY(m,r,s)
k.G(0)
l.b=null
l.d=l.c=!1
a3.at=0}a=a3.Q
a===$&&A.q()
a0=c.j(0,a4)
a0.toString
a.a7((A.C(a0)&1)===0?B.b:B.c)}else{a=a3.Q
a===$&&A.q()
a.a2(A.fz(c))}B.a.k(o,c)}if(!a3.b){s=a3.Q
s===$&&A.q()
s=s.e
l.a2(A.ey(s,a3.at,null,A.x(s).c))}s=a3.Q
s===$&&A.q()
a3.at=s.e.length},
av(){var s,r,q,p,o=this.d,n=A.i(o),m=new A.a_(o,n.h("a_<1>")).gK(0)
for(n=new A.aK(o,o.r,o.e,n.h("aK<1>"));n.n();){s=n.d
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
b_(a,b,c){var s,r,q,p,o,n=this,m=n.c.length,l=n.d,k=t.S,j=A.cs(l,k,k),i=b==null
if(i||c)k=B.ag
else{k=A.k(k,t.L)
for(s=new A.ab(l,A.i(l).h("ab<1,2>")).gq(0);s.n();){r=s.d
q=r.a
p=n.c
o=r.b
if(!(o>=0&&o<p.length))return A.b(p,o)
k.i(0,q,p[o])}}s=!1
if(n.b)if(i){i=n.w
if(!(a>=0&&a<i.length))return A.b(i,a)
l=i[a]==null&&!l.I(a)}else l=s
else l=s
return new A.da(m,j,k,b,c,l)},
bD(a){return this.b_(a,null,!1)},
aZ(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i
t.p.a(a)
for(s=this.gaf(),r=s.length,q=t.S,p=t.N,o=t.H,n=t.O,m=0;m<s.length;s.length===r||(0,A.B)(s),++m){l=s[m]
k=a.j(0,l)
if(k==null){k=A.e([],n)
a.i(0,l,k)}j=this.Q
j===$&&A.q()
i=A.T([B.b,0,B.c,0],o,q)
J.eh(k,A.f9(j,l,!1,!1,!1,b,this.b_(l,c,d),new A.dd(),null,null,!1,B.f,new A.bW(A.k(q,p),i)))}},
aY(a,b){return this.aZ(a,b,null,!1)},
aU(a){var s,r=this
r.b=!1
r.Q=A.bY(a,r.e,r.f)
s=r.as
s.a.G(0)
s.b=null
s.d=s.c=!1
r.at=0},
aV(){var s,r,q,p,o,n,m=this,l=m.d
if(!B.a.R(m.gaf(),l.gbX()))return null
s=new A.aU()
s.a9(m.f)
for(r=t.t,q=0;q<4;++q){if(l.I(q))continue
p=A.e([],r)
for(o=0;o<m.c.length;++o)if(!l.aE(o))p.push(o)
n=s.Z(p.length)
if(!(n>=0&&n<p.length))return A.b(p,n)
l.i(0,q,p[n])}return m.av()},
bQ(a){var s
if(a<0){return A.b(B.B,a)
s=B.B[a]}else s=B.z
return s},
c6(a){var s
A.C(a)
s=this.w
if(!(a>=0&&a<s.length))return A.b(s,a)
return s[a]==null},
gaf(){var s,r,q,p=A.e([],t.t)
for(s=this.w,r=s.length,q=0;q<4;++q){if(!(q<r))return A.b(s,q)
if(s[q]==null)p.push(q)}return p},
aw(a){var s,r=this.Q
r===$&&A.q()
if(r.w!==B.e||r.dx)return!1
s=B.d.B(a-(B.d.B(r.ax+3,4)+1)+4,4)
if(s<2)return!1
if(A.l(r.as,t.n).length<=s-2){r=this.Q
r=this.ch.j(0,""+r.r+"-"+A.l(r.Q,t.F).length)
r=r==null?null:r.I(a)
r=r!==!0}else r=!1
return r},
bv(a){var s,r,q,p,o,n,m,l,k=this
t.p.a(a)
s=k.Q
s===$&&A.q()
if(s.w!==B.e)return
r=s.at
s=k.w
q=s.length
if(!(r>=0&&r<q))return A.b(s,r)
if(s[r]!=null)return
p=B.d.B(r+2,4)
if(!(p<q))return A.b(s,p)
if(s[p]==null||!k.aw(p))return
s=k.Q.x
if(!(p<s.length))return A.b(s,p)
s=A.l(s[p],t.L)
q=A.x(s)
o=t.S
n=new A.a0(s,q.h("a(1)").a(new A.dc(k)),q.h("a0<1,a>")).aG(0,-1,B.R,o)
if(n>=10)m="call"
else m=n<=6?"help":null
if(m==null||k.z.F()<0.25)return
s=k.ch
q=k.Q
q=""+q.r+"-"+A.l(q.Q,t.F).length
l=s.j(0,q)
if(l==null){o=A.k(o,t.N)
s.i(0,q,o)
s=o}else s=l
s.i(0,p,m)
B.a.k(k.y,A.T(["t","signal","s",p,"k",m],t.N,t.X))
k.H(a,0)},
gab(){var s,r=this.Q
r===$&&A.q()
s=r.cy
if(r.w!==B.j||s==null)return null
return""+r.r+"-"+s.b},
ba(a){var s,r,q,p=this,o=p.gab(),n=p.Q
n===$&&A.q()
s=n.cy
r=!1
if(o!=null)if(s!=null){q=p.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(q[a]==null){q=(a&1)===0?B.b:B.c
if(q!==((s.a&1)===0?B.b:B.c))if(a!==n.ga_()){n=p.CW.j(0,o)
n=n==null?null:n.I(a)
n=n!==!0}else n=r
else n=r}else n=r}else n=r
else n=r
return n},
bR(a){var s=this.Q
s===$&&A.q()
s=s.cy
s.toString
A:{if("accept"===a){s="Joga!"
break A}if("fold"===a){s="Corre!"
break A}s=s.b
if(!(s<4))return A.b(B.A,s)
s=B.A[s]+"!"
break A}return s},
aB(a,b){var s,r=this.CW,q=this.gab()
q.toString
s=r.j(0,q)
if(s==null){s=A.k(t.S,t.N)
r.i(0,q,s)
r=s}else r=s
r.i(0,a,this.bR(b))},
bw(a){var s,r,q,p,o,n,m,l,k,j,i=this
t.p.a(a)
s=i.gab()
r=i.Q
r===$&&A.q()
q=r.cy
if(s==null||q==null)return
p=r.ga_()
if(p!=null){r=i.w
if(p>>>0!==p||p>=r.length)return A.b(r,p)
r=r[p]!=null}else r=!0
if(r)return
o=B.d.B(p+2,4)
r=i.w
if(!(o<r.length))return A.b(r,o)
if(r[o]!=null){n=i.CW.j(0,s)
n=n==null?null:n.I(o)
n=n===!0}else n=!0
if(n)return
r=r[o]
r.toString
n=i.bQ(o)
m=i.Q
l=m.cy
l.toString
k=A.e([new A.K(o),new A.S(o)],t.u)
if(l.b+1<5)k.push(new A.N(o))
j=new A.bX(r,i.z,n).aT(new A.bb(m,o),k)
A:{if(j instanceof A.K){r="accept"
break A}if(j instanceof A.N){r="raise"
break A}r="fold"
break A}i.aB(o,r)
B.a.k(i.y,A.T(["t","suggest","s",o,"a",r],t.N,t.X))
i.H(a,850)},
ga3(){var s=this,r=!1
if(!s.b)if(s.e.ax<=0)if(!s.ay){r=s.Q
r===$&&A.q()
r=r.gaN()&&B.a.R(s.gaf(),new A.de(s))}return r},
b9(a){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
s=!1
if(q[a]==null)if(r.ga3()){q=r.Q
q===$&&A.q()
q=q.aD(a)&&!r.ax.S(0,a)}else q=s
else q=s
return q},
aC(a,b){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(q[a]!=null||b.a!==a)throw A.d(A.V("seat "+a+" is not a person"))
if(r.b)throw A.d(A.V("drawing for the dealer"))
q=r.Q
q===$&&A.q()
q.a2(b)
B.a.k(r.y,A.fA(b))
s=A.k(t.S,t.Q)
r.H(s,0)
r.Y(s)
return s},
gaP(){var s,r,q,p,o,n,m=this,l=null
if(m.b)return l
s=m.Q
s===$&&A.q()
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
if(r===B.j)return l
for(s=m.w,r=s.length,n=0;n<4;++n){if(((n&1)===0?B.b:B.c)===p){if(!(n<r))return A.b(s,n)
q=s[n]==null}else q=!1
if(q)return n}return l
case 3:case 4:return l}},
cc(a){var s,r,q,p,o,n=this
if(n.b){B.a.k(n.y,B.ah)
s=A.k(t.S,t.Q)
n.b1(s,n.aV())
n.Y(s)
return s}if(n.gaP()==null&&n.ga3()){n.ay=!0
B.a.k(n.y,B.ai)
s=A.k(t.S,t.Q)
n.Y(s)
if(s.a===0)n.H(s,0)
return s}r=n.gaP()
if(r==null)throw A.d(A.V("nobody to wait for"))
q=n.Q
q===$&&A.q()
s=n.aC(r,new A.bX(B.H,n.z,B.z).bY(new A.bb(q,r)))
q=n.y
p=B.a.c9(q,new A.df(r))
if(!(p>=0&&p<q.length))return A.b(q,p)
o=A.eq(q[p],t.N,t.X)
o.i(0,"to",!0)
B.a.i(q,p,o)
if(a!=null&&n.Q.w!==B.l&&n.ca(r)>=a)n.a7(r).M(0,new A.dg(s))
return s},
ca(a){var s,r,q,p
for(s=this.y,r=A.x(s).h("bR<1>"),s=new A.bR(s,r),s=new A.ac(s,s.gm(0),r.h("ac<G.E>")),r=r.h("G.E"),q=0;s.n();){p=s.d
if(p==null)p=r.a(p)
if(!J.P(p.j(0,"s"),a))continue
if(!J.P(p.j(0,"to"),!0))break;++q}return q},
a7(a){var s,r,q=this
if(q.b)q.aU(q.r)
s=q.Q
s===$&&A.q()
s.a7((a&1)===0?B.b:B.c)
B.a.k(q.y,A.T(["t","forfeit","s",a],t.N,t.X))
r=A.k(t.S,t.Q)
q.H(r,0)
return r},
bV(a,b){var s,r,q,p,o,n,m,l=this
t.f.a(b)
s=b.j(0,"t")
A:{if("blind"===s){r=b.j(0,"i")
r.toString
A.C(r)
q=l.Q
q===$&&A.q()
q=q.x
if(!(a>=0&&a<q.length))return A.b(q,a)
p=A.l(q[a],t.L)
if(r<0||r>=p.length)A.Y(A.V("no card "+r))
if(!(r>=0&&r<p.length))return A.b(p,r)
r=l.aC(a,new A.I(p[r],!1,a))
break A}if("pick"===s){r=b.j(0,"i")
r.toString
A.C(r)
q=!0
if(l.b){o=l.w
if(!(a>=0&&a<o.length))return A.b(o,a)
if(o[a]==null){q=l.d
q=q.I(a)||r<0||r>=l.c.length||q.aE(r)}}if(q)A.Y(A.V("cannot draw "+r))
l.d.i(0,a,r)
B.a.k(l.y,A.T(["t","pick","s",a,"i",r],t.N,t.X))
n=A.k(t.S,t.Q)
l.aY(n,0)
l.Y(n)
r=n
break A}if("show"===s){if(!l.b9(a))A.Y(A.V("nothing to show"))
r=l.Q
r===$&&A.q()
r.aj(a)
B.a.k(l.y,A.T(["t","show","s",a],t.N,t.X))
n=A.k(t.S,t.Q)
l.H(n,0)
l.Y(n)
r=n
break A}if("ready"===s){if(!l.b9(a))A.Y(A.V("nothing to pass"))
l.ax.k(0,a)
B.a.k(l.y,A.T(["t","ready","s",a],t.N,t.X))
n=A.k(t.S,t.Q)
l.H(n,0)
l.Y(n)
r=n
break A}if("suggest"===s){r=b.j(0,"a")
r.toString
A.a3(r)
if(!l.ba(a))A.Y(A.V("nothing to suggest"))
if(!B.a.S(B.a9,r))A.Y(A.V("bad suggestion"))
if(r==="raise"){q=l.Q
q===$&&A.q()
q=q.cy.b+1>=5}else q=!1
if(q)A.Y(A.V("no higher raise"))
l.aB(a,r)
B.a.k(l.y,A.T(["t","suggest","s",a,"a",r],t.N,t.X))
n=A.k(t.S,t.Q)
l.H(n,0)
r=n
break A}if("signal"===s){r=b.j(0,"k")
r.toString
A.a3(r)
q=l.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(!(q[a]==null&&l.aw(a)))A.Y(A.V("no signal now"))
if(r!=="call"&&r!=="help")A.Y(A.V("bad signal"))
q=l.ch
o=l.Q
o===$&&A.q()
o=""+o.r+"-"+A.l(o.Q,t.F).length
m=q.j(0,o)
if(m==null){m=A.k(t.S,t.N)
q.i(0,o,m)
q=m}else q=m
q.i(0,a,r)
B.a.k(l.y,A.T(["t","signal","s",a,"k",r],t.N,t.X))
n=A.k(t.S,t.Q)
l.H(n,0)
r=n
break A}r=A.eq(b,t.N,t.X)
r.i(0,"s",a)
r=l.aC(a,A.fz(r))
break A}return r},
b1(a,b){var s,r,q=this
t.p.a(a)
s=b==null
r=s?q.r:b
q.aZ(a,s?0:850,r,s)
q.aU(r)
q.H(a,s?1800:2800)},
Y(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this
t.p.a(a2)
if(a1.b){for(s=a1.d,r=a1.z,q=a1.y,p=t.N,o=t.X,n=t.t,m=a1.w,l=m.length,k=0;k<4;++k){if(!(k<l))return A.b(m,k)
if(m[k]==null||s.I(k))continue
j=A.e([],n)
for(i=0;i<a1.c.length;++i)if(!s.aE(i))j.push(i)
h=r.Z(j.length)
if(!(h>=0&&h<j.length))return A.b(j,h)
s.i(0,k,j[h])
B.a.k(q,A.T(["t","pick","s",k,"i",s.j(0,k)],p,o))
a1.aY(a2,600)}if(s.a<4)return
a1.b1(a2,a1.av())}for(s=a1.y,r=a1.w,q=r.length,p=a1.z,o=a1.as,n=a1.ch,m=t.F,l=a1.ax,j=t.S,h=t.x;;){g=a1.Q
g===$&&A.q()
f=g.w
if(f===B.l)return
if(f===B.k){a1.by(a2)
if(a1.ga3())return
g=A.cs(a1.Q.fy,j,h)
e=g.gt(g)?2200:3500
a1.Q.al()
l.G(0)
a1.cx=a1.ay=!1
B.a.k(s,B.ak)
a1.H(a2,e)
continue}d=a1.bx()
if(d==null){a1.bw(a2)
a1.bv(a2)
return}e=o.e?1400:850
if(d>>>0!==d||d>=q)return A.b(r,d)
g=r[d]
g.toString
c=a1.Q
if(c.w===B.e){b=c.r
a=A.a9(c.Q,!1,m)
a.$flags=3
b=n.j(0,""+b+"-"+a.length)
if(b==null)b=B.f}else b=B.f
a0=new A.bX(g,p,B.z).bc(new A.bb(c,d),b.j(0,B.d.B(d+2,4)))
a1.Q.a2(a0)
B.a.k(s,A.fA(a0))
a1.H(a2,e)}},
bx(){var s,r,q,p,o=this,n=null,m=o.Q
m===$&&A.q()
s=m.w
switch(s.a){case 1:m=m.at
s=o.w
if(!(m>=0&&m<s.length))return A.b(s,m)
if(s[m]==null)m=n
return m
case 2:case 0:if(s===B.i){r=m.db
r.toString
q=r}else q=((m.cy.a&1)===0?B.b:B.c)===B.b?B.c:B.b
if(s===B.j){m=m.ga_()
m.toString
s=o.w
if(!(m>=0&&m<s.length))return A.b(s,m)
if(s[m]==null)m=n
return m}m=A.e([],t.t)
for(p=0;p<4;++p)if(((p&1)===0?B.b:B.c)===q)m.push(p)
if(B.a.R(m,o.gbe()))return n
return o.Q.ga_()
case 3:case 4:return n}},
H(b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this
t.p.a(b1)
s=b0.as
r=b0.Q
r===$&&A.q()
r=r.e
s.a2(A.ey(r,b0.at,null,A.x(r).c))
b0.at=b0.Q.e.length
for(r=b0.gaf(),q=r.length,p=b0.w,o=p.length,n=b0.CW,m=b0.gbe(),l=t.O,k=t.S,j=t.N,i=t.H,h=t.L,g=b0.ax,f=b0.ch,e=t.F,d=0;d<r.length;r.length===q||(0,A.B)(r),++d){c=r[d]
b=b1.j(0,c)
if(b==null){b=A.e([],l)
b1.i(0,c,b)}a=b0.Q
a0=b0.b?new A.bW(A.k(k,j),A.T([B.b,0,B.c,0],i,k)):s
a1=b0.ga3()
if(!(c<o))return A.b(p,c)
a2=!1
if(p[c]==null)if(b0.ga3()){a2=b0.Q
if(a2.w===B.k)a3=a2.fx||a2.db!=null
else a3=!1
a4=!1
if(a3)if(!a2.fy.I(c)){a2=a2.x
if(!(c<a2.length))return A.b(a2,c)
a5=A.a9(a2[c],!1,h)
a5.$flags=3
a2=a5.length!==0}else a2=a4
else a2=a4
a2=a2&&!g.S(0,c)}a3=b0.ba(c)
a4=n.j(0,b0.gab())
if(a4==null)a4=B.f
a6=p[c]==null&&b0.aw(c)
a7=b0.Q
if(a7.w===B.e){a8=a7.r
a5=A.a9(a7.Q,!1,e)
a5.$flags=3
a8=f.j(0,""+a8+"-"+a5.length)
a7=a8==null?B.f:a8}else a7=B.f
a7=a7.j(0,c)
a8=b0.Q
if(a8.w===B.e){a9=a8.r
a5=A.a9(a8.Q,!1,e)
a5.$flags=3
a9=f.j(0,""+a9+"-"+a5.length)
a8=a9==null?B.f:a9}else a8=B.f
a8=a8.j(0,(c+2)%4)
J.eh(b,A.f9(a,c,a2,a6,a3,b2,b0.b?b0.bD(c):null,m,a7,a8,a1,a4,a0))}},
by(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.p.a(a)
if(!g.cx){s=g.Q
s===$&&A.q()
s=!s.gaN()||g.e.ax>0}else s=!0
if(s)return
g.cx=!0
s=g.y
B.a.k(s,B.aj)
for(r=t.N,q=t.X,p=g.z,o=g.w,n=o.length,m=t.L,l=0;l<4;++l){if(!(l<n))return A.b(o,l)
if(o[l]!=null){k=g.Q
k===$&&A.q()
if(k.w===B.k)j=k.fx||k.db!=null
else j=!1
i=!1
if(j)if(!k.fy.I(l)){k=k.x
if(!(l<k.length))return A.b(k,l)
h=A.a9(k[l],!1,m)
h.$flags=3
k=h.length!==0}else k=i
else k=i
k=!k}else k=!0
if(k)continue
if(p.F()>=0.001)continue
k=g.Q
k===$&&A.q()
k.aj(l)
B.a.k(s,A.T(["t","show","s",l],r,q))
g.H(a,850)}}}
A.dd.prototype={
$1(a){return!1},
$S:2}
A.dc.prototype={
$1(a){var s,r
t.L.a(a)
s=this.a
r=s.Q
r===$&&A.q()
return s.e.u(a,r.z)},
$S:23}
A.de.prototype={
$1(a){var s,r
A.C(a)
s=this.a
r=s.Q
r===$&&A.q()
return r.aD(a)&&!s.ax.S(0,a)},
$S:2}
A.df.prototype={
$1(a){return J.P(t.f.a(a).j(0,"s"),this.a)},
$S:24}
A.dg.prototype={
$2(a,b){var s,r
A.C(a)
t.Q.a(b)
s=this.a
r=s.j(0,a)
if(r==null){r=A.e([],t.O)
s.i(0,a,r)
s=r}else s=r
return J.fX(s,b)},
$S:25}
A.aL.prototype={
a0(){return"ManilhaMode."+this.b}}
A.dK.prototype={
P(){var s,r=this,q=A.k(t.N,t.X)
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
u(a,b){var s
switch(this.c.a){case 0:if(b!=null&&a.a===B.C[(b.a.a+1)%10])return 10+a.b.a
break
case 1:s=B.a.aH(B.ad,a)
if(s>=0)return 10+s
break}return a.a.a}}
A.ba.prototype={
P(){var s,r=A.k(t.N,t.X)
r.i(0,"s",this.a)
s=this.b
if(s!=null)r.i(0,"c",s.gag())
if(this.c)r.i(0,"x",!0)
return r}}
A.cR.prototype={
P(){var s,r,q,p=A.k(t.N,t.X),o=A.e([],t.d)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.B)(s),++q)o.push(s[q].P())
p.i(0,"p",o)
o=this.b
if(o!=null)p.i(0,"w",o.b)
p.i(0,"t",this.c)
return p}}
A.az.prototype={
P(){var s,r,q,p,o,n,m,l,k,j,i=this,h=t.N,g=A.k(h,t.X)
g.i(0,"me",i.a)
g.i(0,"rules",i.b.P())
g.i(0,"phase",i.c.b)
g.i(0,"turn",i.d)
g.i(0,"dealer",i.e)
g.i(0,"foot",i.f)
g.i(0,"hand#",i.r)
s=i.w
if(s!=null)g.i(0,"vira",s.gag())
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
for(q=i.ax,p=q.length,o=0;o<q.length;q.length===p||(0,A.B)(q),++o)r.push(q[o].P())
g.i(0,"rounds",r)
s=A.e([],s)
for(r=i.ay,q=r.length,o=0;o<r.length;r.length===q||(0,A.B)(r),++o)s.push(r[o].P())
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
for(p=r.length,o=0;o<r.length;r.length===p||(0,A.B)(r),++o){n=r[o]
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
if(r.gv(r)){q=A.k(h,t.a)
for(r=r.gL(),r=r.gq(r);r.n();){p=r.gp()
m=p.a
l=A.e([],s)
for(p=p.b,k=p.length,o=0;o<p.length;p.length===k||(0,A.B)(p),++o){n=p[o]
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
if(s.gv(s)){h=A.k(h,h)
for(s=s.gL(),s=s.gq(s);s.n();){r=s.gp()
h.i(0,""+r.a,r.b)}g.i(0,"speech",h)}h=i.p2
if(h!=null)g.i(0,"toast",h)
if(i.p3)g.i(0,"showLast",!0)
h=i.p4
if(h>0)g.i(0,"delay",h)
h=i.R8
if(h!=null)g.i(0,"draw",h.P())
return g}}
A.dv.prototype={
$1(a){var s,r=a.a,q=a.c,p=!1
if(q){s=this.a
if(r!==s)p=r!==B.d.B(s+2,4)||!this.b.b.x}return new A.ba(r,p?null:a.b,q)},
$S:26}
A.da.prototype={
P(){var s,r,q,p,o=this,n=t.N,m=A.k(n,t.X)
m.i(0,"n",o.a)
s=A.k(n,t.S)
for(r=o.b.gL(),r=r.gq(r);r.n();){q=r.gp()
s.i(0,""+q.a,q.b)}m.i(0,"p",s)
s=o.c
if(s.gv(s)){n=A.k(n,n)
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
A.bW.prototype={
a2(a){var s,r,q,p,o,n,m=this
t.e6.a(a)
m.e=!1
for(s=a.$ti,r=new A.ac(a,a.gm(0),s.h("ac<G.E>")),s=s.h("G.E"),q=m.r,p=m.a;r.n();){o=r.d
if(o==null)o=s.a(o)
if(o instanceof A.b4){p.G(0)
m.b=null
m.d=!1
m.c=o.f
continue}if(o instanceof A.b_){m.c=m.e=m.d=!1
continue}if(o instanceof A.bc){p.i(0,o.a,o.c+"!")
continue}if(o instanceof A.bQ){p.i(0,o.a,"Cai dentro!")
continue}if(o instanceof A.b3){o=o.a
p.i(0,o,"Corro.")
continue}if(o instanceof A.b1){n=o.a
p.i(0,n,o.b?"Vamos jogar!":"Corro.")
continue}if(o instanceof A.be){m.e=m.d=!0
continue}if(o instanceof A.au){n=o.a
m.b=new A.cb(o.b,n)
continue}if(o instanceof A.aJ){o=o.a
n=q.j(0,o)
n.toString
q.i(0,o,n+1)
continue}if(o instanceof A.aI){m.b=null
m.d=!1
continue}if(o instanceof A.b0)continue}},
cf(a){var s,r=this.b
if(r!=null){s=r.b
if(s==null)return"Embuchou tudo, ningu\xe9m marca."
s=s===a?"N\xf3s":"Eles"
return s+" +"+r.a}if(this.c)return"M\xe3o de ferro! Ningu\xe9m v\xea as cartas."
return null}}
A.as.prototype={
a0(){return"GamePhase."+this.b}}
A.a7.prototype={}
A.I.prototype={
l(a){var s=this.b.l(0),r=this.c?", covered":""
return"PlayCard("+this.a+", "+s+r+")"}}
A.N.prototype={
l(a){return"Raise("+this.a+")"}}
A.K.prototype={
l(a){return"Accept("+this.a+")"}}
A.S.prototype={
l(a){return"Fold("+this.a+")"}}
A.M.prototype={}
A.b4.prototype={}
A.b1.prototype={}
A.b_.prototype={}
A.bc.prototype={}
A.bQ.prototype={}
A.b3.prototype={}
A.be.prototype={}
A.au.prototype={}
A.aJ.prototype={}
A.b0.prototype={}
A.aI.prototype={}
A.a1.prototype={}
A.bS.prototype={}
A.dt.prototype={}
A.cv.prototype={
l(a){return"GameRuleError: "+this.a}}
A.dF.prototype={
gae(){var s,r,q=this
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
return q!==((s.a&1)===0?B.b:B.c)?r:B.d.B(r+1,4)
case 0:s=o.db
s.toString
p=B.d.B(o.f+1,4)
return((p&1)===0?B.b:B.c)===s?p:B.d.B(p+1,4)
default:return null}},
am(a){return a.c?-1:this.b.u(a.b,this.z)},
al(){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.w!==B.k)throw A.d(A.V("hand still in progress"));++i.r
i.f=B.d.B(i.f+1,4)
s=$.eg()
r=t.L
s=A.aj(s,r)
B.a.ak(s,i.c)
q=s
s=t.aa
p=A.e([],s)
for(o=0;o<4;++o){n=o*3
p.push(B.a.bn(q,n,n+3))}i.x=p
s=A.e([],s)
for(p=i.x,n=p.length,m=0;m<p.length;p.length===n||(0,A.B)(p),++m){l=A.a9(p[m],!1,r)
l.$flags=3
s.push(l)}i.y=s
s=i.b
if(s.c===B.D){if(12>=q.length)return A.b(q,12)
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
i.ax=i.at=B.d.B(i.f+1,4)
p=A.e([],t.c)
for(n=i.d,k=s.e;m<2;++m){j=B.a8[m]
if(n.j(0,j)===k)p.push(j)}n=p.length
k=n===2
i.dy=k
i.dx=k?s.y:r
s=n===1?B.a.ga4(p):null
i.db=s
i.w=s!=null?B.i:B.e
r=i.z
p=i.dx
B.a.k(i.e,new A.b4(i.y,r,s,p))},
bg(a){var s,r,q,p,o=this,n=(a&1)===0?B.b:B.c
switch(o.w.a){case 0:if(n!==o.db)return B.u
return A.e([new A.K(a),new A.S(a)],t.u)
case 2:if(a!==o.ga_())return B.u
s=A.e([new A.K(a),new A.S(a)],t.u)
if(o.cy.b+1<5)s.push(new A.N(a))
return s
case 1:if(a!==o.at)return B.u
s=A.e([],t.u)
r=o.x
if(!(a>=0&&a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.B)(r),++p)s.push(new A.I(r[p],!1,a))
if(o.gac()){r=o.x
if(!(a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.B)(r),++p)s.push(new A.I(r[p],!0,a))}if(o.b8(a))s.push(new A.N(a))
return s
case 3:case 4:return B.u}},
gac(){return this.b.w&&!this.dx&&this.Q.length!==0},
b8(a){var s=this,r=!1
if(s.w===B.e)if(a===s.at)if(s.db==null)if(!s.dy){r=s.ch
r=r!==((a&1)===0?B.b:B.c)&&s.ay+1<5}return r},
a2(a){var s=this,r=a.a
if(!B.a.R(s.bg(r),new A.dJ(a)))throw A.d(A.V("illegal "+a.l(0)+" in "+s.w.l(0)))
A:{if(a instanceof A.I){s.bJ(a)
break A}if(a instanceof A.N){s.bL(r)
break A}if(a instanceof A.K){s.bq(r)
break A}if(a instanceof A.S)s.bG(r)}},
bL(a){var s,r,q,p,o,n=this
n.fx=!0
s=n.cy
r=s==null
q=r?null:s.b
if(q==null)q=n.ay
if(!r){n.ay=s.b
n.ch=(s.a&1)===0?B.b:B.c
n.cx=n.CW}p=q+1
s=B.a.R(n.as,new A.dI())
if(p>=2){r=(a&1)===0?B.b:B.c
r=n.d.j(0,r)
r.toString
o=r>=9}else o=!1
n.CW=!s&&!o
n.cy=new A.dt(a,p)
n.w=B.j
r=n.b.d
if(!(p<5))return A.b(r,p)
B.a.k(n.e,new A.bc(a,r[p],B.A[p-1]))},
bq(a){var s,r,q=this
if(q.w===B.i){B.a.k(q.e,new A.b1(a,!0))
q.w=B.e
return}s=q.cy
r=s.b
q.ay=r
q.ch=(s.a&1)===0?B.b:B.c
q.cx=q.CW
q.cy=null
q.w=B.e
if(!(r<5))return A.b(q.b.d,r)
B.a.k(q.e,new A.bQ(a))},
bG(a){var s,r,q,p=this
if(p.w===B.i){B.a.k(p.e,new A.b1(a,!1))
s=((a&1)===0?B.b:B.c)===B.b?B.c:B.b
p.ap(s,B.a.gK(p.b.d))
return}B.a.k(p.e,new A.b3(a))
s=(p.cy.a&1)===0?B.b:B.c
r=p.b.d
q=p.ay
if(!(q<5))return A.b(r,q)
p.ap(s,r[q])},
bJ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e={}
t.D.a(a)
s=f.x
r=a.a
if(!(r>=0&&r<s.length))return A.b(s,r)
q=a.b
B.a.cb(s[r],q)
s=f.as
p=a.c
B.a.k(s,new A.a1(r,q,p))
o=f.e
B.a.k(o,new A.b_(r,q,p))
r=s.length
if(r<4){f.at=B.d.B(f.at+1,4)
return}q=e.a=-2
for(p=f.b,n=0;n<s.length;s.length===r||(0,A.B)(s),++n,q=k){m=s[n]
l=m.c?-1:p.u(m.b,f.z)
k=Math.max(q,l)
e.a=k}r=A.x(s)
q=r.h("ae<1>")
j=A.aj(new A.ae(s,r.h("n(1)").a(new A.dG(e,f)),q),q.h("c.E"))
r=A.x(j)
i=new A.a0(j,r.h("A(1)").a(new A.dH()),r.h("a0<1,A>")).aO(0)
h=i.a===1?i.ga4(0):null
r=A.l(s,t.n)
q=B.a.gK(j).a
p=f.Q
B.a.k(p,new A.bS(r,h,q))
B.a.G(s)
B.a.k(o,new A.be(p.length))
g=A.iI(p)
if(g!=null){s=g.a
if(s==null)s=f.bt()
f.ap(s,f.gae())}else f.ax=f.at=h==null?f.ax:q},
bt(){var s,r,q=this,p=q.ch
if(q.ay>0&&p!=null){if(q.cx)s=p
else s=p===B.b?B.c:B.b
return s}r=q.db
if(r!=null&&!q.dx)return r===B.b?B.c:B.b
return null},
ap(a,b){var s,r,q,p,o=this
o.cy=null
s=o.e
r=a==null
B.a.k(s,new A.au(a,r?0:b))
if(!r){r=o.d
q=o.b.r
p=r.j(0,a)
p.toString
r.i(0,a,Math.min(q,p+b))
r=r.j(0,a)
r.toString
if(r>=q){o.fr=a
o.w=B.l
B.a.k(s,new A.aJ(a))
return}}o.w=B.k},
a7(a){var s,r,q=this
if(q.w===B.l)return
s=a===B.b?B.c:B.b
q.cy=null
q.go=a
q.d.i(0,s,q.b.r)
q.fr=s
q.w=B.l
r=q.e
B.a.k(r,new A.aI())
B.a.k(r,new A.aJ(s))},
gaN(){if(this.w===B.k)var s=this.fx||this.db!=null
else s=!1
return s},
aD(a){var s=!1
if(this.gaN())if(!this.fy.I(a)){s=this.x
if(!(a>=0&&a<s.length))return A.b(s,a)
s=A.l(s[a],t.L).length!==0}return s},
aj(a){var s,r,q=this
if(!q.aD(a))throw A.d(A.V("nothing to show"))
s=q.x
if(!(a>=0&&a<s.length))return A.b(s,a)
r=t.L
q.fy.i(0,a,A.l(A.l(s[a],r),r))
B.a.k(q.e,new A.b0())}}
A.dJ.prototype={
$1(a){return A.hu(t.M.a(a),this.a)},
$S:0}
A.dI.prototype={
$1(a){return!t.n.a(a).c},
$S:1}
A.dG.prototype={
$1(a){return this.b.am(t.n.a(a))===this.a.a},
$S:1}
A.dH.prototype={
$1(a){return(t.n.a(a).a&1)===0?B.b:B.c},
$S:27}
A.bb.prototype={
gT(){var s,r=this.a
if(r.dx)r=B.t
else{s=this.b
r=r.x
if(!(s>=0&&s<r.length))return A.b(r,s)
s=A.l(r[s],t.L)
r=s}return r},
gaM(){var s,r,q,p,o,n,m,l=this.a,k=l.b
if(l.dy)return null
s=l.db
r=this.b
if(s!==((r&1)===0?B.b:B.c))q=s!=null&&k.Q||this.gbh()
else q=!0
s=B.d.B(r+2,4)
p=l.x
if(!(s<p.length))return A.b(p,s)
o=t.L
n=A.l(p[s],o)
if(q)return n
if(k.as&&l.f===r){r=l.y
if(!(s<r.length))return A.b(r,s)
o=A.l(r[s],o)
if(2>=o.length)return A.b(o,2)
m=o[2]
if(B.a.S(n,m))return A.e([m],t.Y)}return null},
gbh(){var s=this.a,r=!1
if(s.b.z)if(!s.dy)if(s.w===B.j){s=(s.cy.a&1)===0?B.b:B.c
s=s!==((this.b&1)===0?B.b:B.c)}else s=r
else s=r
else s=r
return s},
gc8(){var s,r,q,p,o,n,m=A.hn(this.gT(),t.L),l=this.a,k=l.z
if(k!=null)m.k(0,k)
k=this.gaM()
if(k!=null)m.V(0,k)
for(k=A.l(l.Q,t.F),s=k.length,r=0;r<s;++r)for(q=k[r].a,p=q.length,o=0;o<p;++o){n=q[o]
if(!n.c)m.k(0,n.b)}for(l=A.l(l.as,t.n),k=l.length,r=0;r<k;++r){n=l[r]
if(!n.c)m.k(0,n.b)}return m}}
A.A.prototype={
a0(){return"Team."+this.b}}
A.eb.prototype={
$1(a){return A.iU(A.a3(a))},
$S:28};(function aliases(){var s=J.aw.prototype
s.bo=s.l})();(function installTearOffs(){var s=hunkHelpers._instance_1u,r=hunkHelpers._static_1,q=hunkHelpers.installStaticTearOff
s(A.a8.prototype,"gbX","I",9)
r(A,"iB","i_",3)
q(A,"iS",2,null,["$1$2","$2"],["fF",function(a,b){return A.fF(a,b,t.o)}],29,0)
s(A.cw.prototype,"gbe","c6",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.o,null)
q(A.o,[A.en,J.cz,A.bT,J.aF,A.c,A.bq,A.t,A.U,A.z,A.du,A.ac,A.bI,A.c2,A.aQ,A.w,A.af,A.b7,A.br,A.aR,A.ax,A.dL,A.ds,A.dn,A.aK,A.bG,A.bF,A.ad,A.cZ,A.d3,A.cd,A.d2,A.c6,A.v,A.ci,A.cq,A.ct,A.dQ,A.cX,A.bU,A.dN,A.db,A.H,A.bN,A.bg,A.d_,A.aU,A.cn,A.bX,A.y,A.cw,A.dK,A.ba,A.cR,A.az,A.da,A.bW,A.a7,A.M,A.a1,A.bS,A.dt,A.cv,A.dF,A.bb])
q(J.cz,[J.cB,J.bx,J.bA,J.bz,J.bB,J.by,J.b6])
q(J.bA,[J.aw,J.j,A.b8,A.bL])
q(J.aw,[J.cP,J.c_,J.av])
r(J.cA,A.bT)
r(J.dh,J.j)
q(J.by,[J.bw,J.cC])
q(A.c,[A.bh,A.f,A.aM,A.ae,A.c3,A.c5,A.bj])
r(A.aG,A.bh)
r(A.c4,A.aG)
q(A.t,[A.aH,A.a8,A.d0])
q(A.U,[A.cp,A.d8,A.cy,A.co,A.cU,A.dj,A.e7,A.e9,A.dq,A.dD,A.dw,A.dz,A.dB,A.dC,A.dx,A.dE,A.dX,A.dY,A.dZ,A.ed,A.ee,A.d6,A.d7,A.e1,A.e2,A.dd,A.dc,A.de,A.df,A.dv,A.dJ,A.dI,A.dG,A.dH,A.eb])
q(A.cp,[A.d9,A.di,A.e8,A.dp,A.dr,A.dR,A.dA,A.dy,A.e3,A.dg])
q(A.z,[A.bE,A.bZ,A.cD,A.cW,A.cS,A.cY,A.bD,A.cl,A.am,A.c0,A.cV,A.bf,A.cr])
q(A.f,[A.G,A.a_,A.bH,A.ab])
q(A.G,[A.bV,A.a0,A.bR,A.d1])
r(A.bu,A.aM)
q(A.af,[A.bi,A.aV])
r(A.ap,A.bi)
q(A.aV,[A.ak,A.cb])
r(A.bl,A.b7)
r(A.aP,A.bl)
r(A.bs,A.aP)
r(A.L,A.br)
q(A.ax,[A.bt,A.cc])
r(A.at,A.bt)
r(A.b5,A.cy)
r(A.bO,A.bZ)
q(A.cU,[A.cT,A.aZ])
r(A.bC,A.a8)
q(A.bL,[A.cG,A.b9])
q(A.b9,[A.c7,A.c9])
r(A.c8,A.c7)
r(A.bJ,A.c8)
r(A.ca,A.c9)
r(A.bK,A.ca)
q(A.bJ,[A.cH,A.cI])
q(A.bK,[A.cJ,A.cK,A.cL,A.cM,A.cN,A.bM,A.cO])
r(A.bk,A.cY)
r(A.aS,A.cc)
r(A.cE,A.bD)
r(A.dk,A.cq)
q(A.ct,[A.dm,A.dl])
r(A.dP,A.dQ)
q(A.am,[A.bd,A.cx])
q(A.cX,[A.ai,A.a2,A.R,A.aL,A.as,A.A])
q(A.co,[A.e6,A.e5])
q(A.a7,[A.I,A.N,A.K,A.S])
q(A.M,[A.b4,A.b1,A.b_,A.bc,A.bQ,A.b3,A.be,A.au,A.aJ,A.b0,A.aI])
s(A.c7,A.v)
s(A.c8,A.w)
s(A.c9,A.v)
s(A.ca,A.w)
s(A.bl,A.ci)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",m:"double",ar:"num",p:"String",n:"bool",bN:"Null",h:"List",o:"Object",E:"Map",F:"JSObject"},mangledNames:{},types:["n(a7)","n(a1)","n(a)","@(@)","~(o?,o?)","n(y)","n(+(a,a))","A(+(a,a))","a()","n(o?)","@(@,p)","@(p)","~(@,@)","n(I)","a(a,a1)","a(y,y)","m(y)","h<a>(a)","m(h<+(a,a)>,a,h<A?>)","n(R)","n(a2)","n(M)","~(A,p)","a(y)","n(E<p,o?>)","~(a,h<az>)","ba(a1)","A(a1)","p(p)","0^(0^,0^)<ar>"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;winner":a=>b=>b instanceof A.ap&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.ak&&a.b(c.a)&&b.b(c.b),"2;points,winner":(a,b)=>c=>c instanceof A.cb&&a.b(c.a)&&b.b(c.b)}}
A.hQ(v.typeUniverse,JSON.parse('{"av":"aw","cP":"aw","c_":"aw","j1":"b8","cB":{"n":[],"r":[]},"bx":{"r":[]},"bA":{"F":[]},"aw":{"F":[]},"j":{"h":["1"],"f":["1"],"F":[],"c":["1"]},"cA":{"bT":[]},"dh":{"j":["1"],"h":["1"],"f":["1"],"F":[],"c":["1"]},"aF":{"D":["1"]},"by":{"m":[],"ar":[]},"bw":{"m":[],"a":[],"ar":[],"r":[]},"cC":{"m":[],"ar":[],"r":[]},"b6":{"p":[],"r":[]},"bh":{"c":["2"]},"bq":{"D":["2"]},"aG":{"bh":["1","2"],"c":["2"],"c.E":"2"},"c4":{"aG":["1","2"],"bh":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"aH":{"t":["3","4"],"E":["3","4"],"t.K":"3","t.V":"4"},"bE":{"z":[]},"f":{"c":["1"]},"G":{"f":["1"],"c":["1"]},"bV":{"G":["1"],"f":["1"],"c":["1"],"G.E":"1","c.E":"1"},"ac":{"D":["1"]},"aM":{"c":["2"],"c.E":"2"},"bu":{"aM":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"bI":{"D":["2"]},"a0":{"G":["2"],"f":["2"],"c":["2"],"G.E":"2","c.E":"2"},"ae":{"c":["1"],"c.E":"1"},"c2":{"D":["1"]},"c3":{"c":["1"],"c.E":"1"},"aQ":{"D":["1"]},"bR":{"G":["1"],"f":["1"],"c":["1"],"G.E":"1","c.E":"1"},"ap":{"bi":[],"af":[]},"ak":{"aV":[],"af":[]},"cb":{"aV":[],"af":[]},"bs":{"aP":["1","2"],"bl":["1","2"],"b7":["1","2"],"ci":["1","2"],"E":["1","2"]},"br":{"E":["1","2"]},"L":{"br":["1","2"],"E":["1","2"]},"c5":{"c":["1"],"c.E":"1"},"aR":{"D":["1"]},"bt":{"ax":["1"],"aO":["1"],"f":["1"],"c":["1"]},"at":{"bt":["1"],"ax":["1"],"aO":["1"],"f":["1"],"c":["1"]},"cy":{"U":[],"an":[]},"b5":{"U":[],"an":[]},"bO":{"z":[]},"cD":{"z":[]},"cW":{"z":[]},"U":{"an":[]},"co":{"U":[],"an":[]},"cp":{"U":[],"an":[]},"cU":{"U":[],"an":[]},"cT":{"U":[],"an":[]},"aZ":{"U":[],"an":[]},"cS":{"z":[]},"a8":{"t":["1","2"],"ep":["1","2"],"E":["1","2"],"t.K":"1","t.V":"2"},"a_":{"f":["1"],"c":["1"],"c.E":"1"},"aK":{"D":["1"]},"bH":{"f":["1"],"c":["1"],"c.E":"1"},"bG":{"D":["1"]},"ab":{"f":["H<1,2>"],"c":["H<1,2>"],"c.E":"H<1,2>"},"bF":{"D":["H<1,2>"]},"bC":{"a8":["1","2"],"t":["1","2"],"ep":["1","2"],"E":["1","2"],"t.K":"1","t.V":"2"},"aV":{"af":[]},"bi":{"af":[]},"b8":{"F":[],"r":[]},"bL":{"F":[]},"cG":{"F":[],"r":[]},"b9":{"Z":["1"],"F":[]},"bJ":{"v":["m"],"h":["m"],"Z":["m"],"f":["m"],"F":[],"c":["m"],"w":["m"]},"bK":{"v":["a"],"h":["a"],"Z":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"]},"cH":{"v":["m"],"h":["m"],"Z":["m"],"f":["m"],"F":[],"c":["m"],"w":["m"],"r":[],"v.E":"m","w.E":"m"},"cI":{"v":["m"],"h":["m"],"Z":["m"],"f":["m"],"F":[],"c":["m"],"w":["m"],"r":[],"v.E":"m","w.E":"m"},"cJ":{"v":["a"],"h":["a"],"Z":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"r":[],"v.E":"a","w.E":"a"},"cK":{"v":["a"],"h":["a"],"Z":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"r":[],"v.E":"a","w.E":"a"},"cL":{"v":["a"],"h":["a"],"Z":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"r":[],"v.E":"a","w.E":"a"},"cM":{"v":["a"],"h":["a"],"Z":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"r":[],"v.E":"a","w.E":"a"},"cN":{"v":["a"],"h":["a"],"Z":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"r":[],"v.E":"a","w.E":"a"},"bM":{"v":["a"],"h":["a"],"Z":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"r":[],"v.E":"a","w.E":"a"},"cO":{"v":["a"],"h":["a"],"Z":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"r":[],"v.E":"a","w.E":"a"},"cY":{"z":[]},"bk":{"z":[]},"cd":{"D":["1"]},"bj":{"c":["1"],"c.E":"1"},"aS":{"ax":["1"],"aO":["1"],"f":["1"],"c":["1"]},"c6":{"D":["1"]},"t":{"E":["1","2"]},"b7":{"E":["1","2"]},"aP":{"bl":["1","2"],"b7":["1","2"],"ci":["1","2"],"E":["1","2"]},"ax":{"aO":["1"],"f":["1"],"c":["1"]},"cc":{"ax":["1"],"aO":["1"],"f":["1"],"c":["1"]},"d0":{"t":["p","@"],"E":["p","@"],"t.K":"p","t.V":"@"},"d1":{"G":["p"],"f":["p"],"c":["p"],"G.E":"p","c.E":"p"},"bD":{"z":[]},"cE":{"z":[]},"m":{"ar":[]},"a":{"ar":[]},"h":{"f":["1"],"c":["1"]},"aO":{"f":["1"],"c":["1"]},"cX":{"b2":[]},"cl":{"z":[]},"bZ":{"z":[]},"am":{"z":[]},"bd":{"z":[]},"cx":{"z":[]},"c0":{"z":[]},"cV":{"z":[]},"bf":{"z":[]},"cr":{"z":[]},"bU":{"z":[]},"bg":{"hs":[]},"d_":{"eu":[]},"aU":{"eu":[]},"ai":{"b2":[]},"a2":{"b2":[]},"R":{"b2":[]},"aL":{"b2":[]},"I":{"a7":[]},"au":{"M":[]},"as":{"b2":[]},"N":{"a7":[]},"K":{"a7":[]},"S":{"a7":[]},"b4":{"M":[]},"b1":{"M":[]},"b_":{"M":[]},"bc":{"M":[]},"bQ":{"M":[]},"b3":{"M":[]},"be":{"M":[]},"aJ":{"M":[]},"b0":{"M":[]},"aI":{"M":[]},"A":{"b2":[]},"hi":{"h":["a"],"f":["a"],"c":["a"]},"hy":{"h":["a"],"f":["a"],"c":["a"]},"hx":{"h":["a"],"f":["a"],"c":["a"]},"hg":{"h":["a"],"f":["a"],"c":["a"]},"hv":{"h":["a"],"f":["a"],"c":["a"]},"hh":{"h":["a"],"f":["a"],"c":["a"]},"hw":{"h":["a"],"f":["a"],"c":["a"]},"he":{"h":["m"],"f":["m"],"c":["m"]},"hf":{"h":["m"],"f":["m"],"c":["m"]}}'))
A.hP(v.typeUniverse,JSON.parse('{"b9":1,"cc":1,"cq":2,"ct":2}'))
var u={c:"max must be in range 0 < max \u2264 2^32, was "}
var t=(function rtii(){var s=A.a5
return{q:s("K"),r:s("ai"),L:s("y"),J:s("L<p,o?>"),V:s("f<@>"),C:s("z"),A:s("S"),Z:s("an"),M:s("a7"),E:s("M"),I:s("at<a2>"),B:s("au"),e6:s("c<M>"),hf:s("c<@>"),Y:s("j<y>"),u:s("j<a7>"),aL:s("j<M>"),aa:s("j<h<y>>"),ez:s("j<E<p,o>>"),d:s("j<E<p,o?>>"),cE:s("j<a1>"),fG:s("j<ba>"),v:s("j<+(a,a)>"),eF:s("j<bS>"),fd:s("j<cR>"),s:s("j<p>"),O:s("j<az>"),c:s("j<A>"),b:s("j<@>"),t:s("j<a>"),bj:s("j<ai?>"),w:s("j<A?>"),e:s("j<a?>"),T:s("bx"),m:s("F"),h:s("av"),aU:s("Z<@>"),x:s("h<y>"),U:s("h<a7>"),gD:s("h<+(a,a)>"),a:s("h<p>"),Q:s("h<az>"),j:s("h<@>"),bW:s("h<a>"),W:s("h<o?>"),gP:s("h<A?>"),d1:s("aL"),G:s("E<@,@>"),a2:s("E<a,p>"),f:s("E<p,o?>"),p:s("E<a,h<az>>"),P:s("bN"),K:s("o"),n:s("a1"),D:s("I"),bA:s("N"),gs:s("R"),gT:s("j2"),bQ:s("+()"),R:s("+(a,a)"),F:s("bS"),cq:s("aO<p>"),N:s("p"),_:s("a2"),H:s("A"),dm:s("r"),ak:s("c_"),hc:s("c3<I>"),ay:s("aQ<au>"),y:s("n"),i:s("m"),z:s("@"),S:s("a"),gU:s("ai?"),eH:s("eX<bN>?"),an:s("F?"),k:s("h<@>?"),fF:s("E<@,@>?"),X:s("o?"),dk:s("p?"),l:s("A?"),g:s("d2?"),fQ:s("n?"),cD:s("m?"),h6:s("a?"),cg:s("ar?"),o:s("ar"),cA:s("~(p,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a1=J.cz.prototype
B.a=J.j.prototype
B.d=J.bw.prototype
B.m=J.by.prototype
B.o=J.b6.prototype
B.a2=J.av.prototype
B.a3=J.bA.prototype
B.N=J.cP.prototype
B.G=J.c_.prototype
B.q=new A.ai(0,"easy")
B.H=new A.ai(1,"medium")
B.n=new A.ai(2,"hard")
B.R=new A.b5(A.iS(),A.a5("b5<a>"))
B.z=new A.cn()
B.I=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.S=function() {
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
B.X=function(getTagFallback) {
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
B.T=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.W=function(hooks) {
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
B.V=function(hooks) {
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
B.U=function(hooks) {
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

B.K=new A.dk()
B.h=new A.du()
B.Y=new A.d_()
B.O=new A.R("A",7,"ace")
B.w=new A.a2(1,"espadas")
B.L=new A.y(B.O,B.w)
B.i=new A.as(0,"decision")
B.e=new A.as(1,"playing")
B.j=new A.as(2,"raisePending")
B.k=new A.as(3,"handOver")
B.l=new A.as(4,"gameOver")
B.a4=new A.dl(null)
B.a5=new A.dm(null)
B.v=new A.a2(0,"ouros")
B.x=new A.a2(2,"copas")
B.y=new A.a2(3,"paus")
B.r=s([B.v,B.w,B.x,B.y],A.a5("j<a2>"))
B.D=new A.aL(0,"vira")
B.ae=new A.aL(1,"fixed")
B.a6=s([B.D,B.ae],A.a5("j<aL>"))
B.a7=s([B.q,B.H,B.n],A.a5("j<ai>"))
B.b=new A.A(0,"a")
B.c=new A.A(1,"b")
B.a8=s([B.b,B.c],t.c)
B.A=s(["Truco","Seis","Nove","Doze"],t.s)
B.a9=s(["accept","fold","raise"],t.s)
B.B=s([],A.a5("j<cn>"))
B.t=s([],t.Y)
B.u=s([],t.u)
B.aL=s([],t.d)
B.aa=s([],t.b)
B.ab=s([],t.v)
B.ac=s([1,3,6,9,12],t.t)
B.Q=new A.R("4",0,"four")
B.aq=new A.R("5",1,"five")
B.P=new A.R("6",2,"six")
B.F=new A.R("7",3,"seven")
B.ar=new A.R("Q",4,"queen")
B.ao=new A.R("J",5,"jack")
B.ap=new A.R("K",6,"king")
B.as=new A.R("2",8,"two")
B.an=new A.R("3",9,"three")
B.C=s([B.Q,B.aq,B.P,B.F,B.ar,B.ao,B.ap,B.O,B.as,B.an],A.a5("j<R>"))
B.Z=new A.y(B.F,B.v)
B.a_=new A.y(B.F,B.x)
B.a0=new A.y(B.Q,B.y)
B.ad=s([B.Z,B.L,B.a_,B.a0],t.Y)
B.am={game_casal_maior:0,game_casal_menor:1,game_casal_preto:2,game_casal_vermelho:3}
B.aw=new A.at([B.y,B.x],t.I)
B.av=new A.at([B.v,B.w],t.I)
B.ax=new A.at([B.w,B.y],t.I)
B.ay=new A.at([B.v,B.x],t.I)
B.af=new A.L(B.am,[B.aw,B.av,B.ax,B.ay],A.a5("L<p,aO<a2>>"))
B.E={}
B.ag=new A.L(B.E,[],A.a5("L<a,y>"))
B.M=new A.L(B.E,[],A.a5("L<a,h<o?>>"))
B.f=new A.L(B.E,[],A.a5("L<a,p>"))
B.p={t:0}
B.ah=new A.L(B.p,["draw-end"],t.J)
B.ai=new A.L(B.p,["reveal-end"],t.J)
B.aj=new A.L(B.p,["bots-reveal"],t.J)
B.ak=new A.L(B.p,["next"],t.J)
B.al=new A.L(B.p,["draw"],t.J)
B.at=new A.ap(B.b)
B.au=new A.ap(B.c)
B.az=A.ag("iY")
B.aA=A.ag("iZ")
B.aB=A.ag("he")
B.aC=A.ag("hf")
B.aD=A.ag("hg")
B.aE=A.ag("hh")
B.aF=A.ag("hi")
B.aG=A.ag("o")
B.aH=A.ag("hv")
B.aI=A.ag("hw")
B.aJ=A.ag("hx")
B.aK=A.ag("hy")})();(function staticFields(){$.dO=null
$.a4=A.e([],A.a5("j<o>"))
$.f3=null
$.eU=null
$.eT=null
$.fD=null
$.fB=null
$.fH=null
$.e0=null
$.ea=null
$.eM=null
$.dS=A.e([],A.a5("j<h<o>?>"))})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"j0","fK",()=>A.e4("_$dart_dartClosure"))
s($,"j_","eR",()=>A.e4("_$dart_dartClosure_dartJSInterop"))
s($,"je","fV",()=>A.e([new J.cA()],A.a5("j<bT>")))
s($,"j3","fL",()=>A.ao(A.dM({
toString:function(){return"$receiver$"}})))
s($,"j4","fM",()=>A.ao(A.dM({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"j5","fN",()=>A.ao(A.dM(null)))
s($,"j6","fO",()=>A.ao(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"j9","fR",()=>A.ao(A.dM(void 0)))
s($,"ja","fS",()=>A.ao(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"j8","fQ",()=>A.ao(A.fa(null)))
s($,"j7","fP",()=>A.ao(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"jc","fU",()=>A.ao(A.fa(void 0)))
s($,"jb","fT",()=>A.ao(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"jd","ef",()=>A.eP(B.aG))
s($,"jf","eg",()=>{var r,q,p,o=[]
for(r=0;r<10;++r){q=B.C[r]
for(p=0;p<4;++p)o.push(A.h3(q,B.r[p]))}return A.l(o,t.L)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.b8,SharedArrayBuffer:A.b8,ArrayBufferView:A.bL,DataView:A.cG,Float32Array:A.cH,Float64Array:A.cI,Int16Array:A.cJ,Int32Array:A.cK,Int8Array:A.cL,Uint16Array:A.cM,Uint32Array:A.cN,Uint8ClampedArray:A.bM,CanvasPixelArray:A.bM,Uint8Array:A.cO})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.b9.$nativeSuperclassTag="ArrayBufferView"
A.c7.$nativeSuperclassTag="ArrayBufferView"
A.c8.$nativeSuperclassTag="ArrayBufferView"
A.bJ.$nativeSuperclassTag="ArrayBufferView"
A.c9.$nativeSuperclassTag="ArrayBufferView"
A.ca.$nativeSuperclassTag="ArrayBufferView"
A.bK.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.iQ
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()