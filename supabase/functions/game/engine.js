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
if(a[b]!==s){A.iZ(b)}a[b]=r}var q=a[b]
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
eR(a,b,c,d){return{i:a,p:b,e:c,x:d}},
eL(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.eP==null){A.iN()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.d(A.fh("Return interceptor for "+A.u(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.dP
if(o==null)o=$.dP=A.e6(n)
p=q[o]}if(p!=null)return p
p=A.iS(a)
if(p!=null)return p
if(typeof a=="function")return B.a2
s=Object.getPrototypeOf(a)
if(s==null)return B.N
if(s===Object.prototype)return B.N
if(typeof q=="function"){o=$.dP
if(o==null)o=$.dP=A.e6(n)
Object.defineProperty(q,o,{value:B.G,enumerable:false,writable:true,configurable:true})
return B.G}return B.G},
f2(a,b){if(a<0||a>4294967295)throw A.d(A.aO(a,0,4294967295,"length",null))
return J.ho(new Array(a),b)},
eo(a,b){if(a<0)throw A.d(A.d7("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
en(a,b){if(a<0)throw A.d(A.d7("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
ho(a,b){var s=A.e(a,b.h("j<0>"))
s.$flags=1
return s},
aC(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bz.prototype
return J.cE.prototype}if(typeof a=="string")return J.b8.prototype
if(a==null)return J.bA.prototype
if(typeof a=="boolean")return J.cD.prototype
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.av.prototype
if(typeof a=="symbol")return J.bE.prototype
if(typeof a=="bigint")return J.bC.prototype
return a}if(a instanceof A.o)return a
return J.eL(a)},
d6(a){if(typeof a=="string")return J.b8.prototype
if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.av.prototype
if(typeof a=="symbol")return J.bE.prototype
if(typeof a=="bigint")return J.bC.prototype
return a}if(a instanceof A.o)return a
return J.eL(a)},
cm(a){if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.av.prototype
if(typeof a=="symbol")return J.bE.prototype
if(typeof a=="bigint")return J.bC.prototype
return a}if(a instanceof A.o)return a
return J.eL(a)},
P(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aC(a).A(a,b)},
ah(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.iR(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.d6(a).j(a,b)},
h0(a,b,c){return J.cm(a).i(a,b,c)},
ej(a,b){return J.cm(a).k(a,b)},
h1(a,b){return J.cm(a).V(a,b)},
ek(a,b){return J.cm(a).L(a,b)},
a6(a){return J.aC(a).gD(a)},
h2(a){return J.d6(a).gt(a)},
h3(a){return J.cm(a).gu(a)},
aE(a){return J.cm(a).gq(a)},
b_(a){return J.d6(a).gm(a)},
h4(a){return J.aC(a).gE(a)},
cn(a){return J.aC(a).l(a)},
cB:function cB(){},
cD:function cD(){},
bA:function bA(){},
bD:function bD(){},
aw:function aw(){},
cR:function cR(){},
c1:function c1(){},
av:function av(){},
bC:function bC(){},
bE:function bE(){},
j:function j(a){this.$ti=a},
cC:function cC(){},
dj:function dj(a){this.$ti=a},
aF:function aF(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bB:function bB(){},
bz:function bz(){},
cE:function cE(){},
b8:function b8(){}},A={ep:function ep(){},
eZ(a,b,c){if(t.V.b(a))return new A.c6(a,b.h("@<0>").C(c).h("c6<1,2>"))
return new A.aG(a,b.h("@<0>").C(c).h("aG<1,2>"))},
hp(a){return new A.bH("Field '"+a+"' has not been initialized.")},
ay(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
eB(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
iz(a,b,c){return a},
eQ(a){var s,r
for(s=$.a4.length,r=0;r<s;++r)if(a===$.a4[r])return!0
return!1},
eA(a,b,c,d){A.ey(b,"start")
if(c!=null){A.ey(c,"end")
if(b>c)A.Z(A.aO(b,0,c,"start",null))}return new A.bX(a,b,c,d.h("bX<0>"))},
f7(a,b,c,d){if(t.V.b(a))return new A.bx(a,b,c.h("@<0>").C(d).h("bx<1,2>"))
return new A.aN(a,b,c.h("@<0>").C(d).h("aN<1,2>"))},
by(){return new A.bh("No element")},
f1(){return new A.bh("Too many elements")},
bj:function bj(){},
bs:function bs(a,b){this.a=a
this.$ti=b},
aG:function aG(a,b){this.a=a
this.$ti=b},
c6:function c6(a,b){this.a=a
this.$ti=b},
aH:function aH(a,b){this.a=a
this.$ti=b},
db:function db(a,b){this.a=a
this.b=b},
da:function da(a){this.a=a},
bH:function bH(a){this.a=a},
dw:function dw(){},
f:function f(){},
G:function G(){},
bX:function bX(a,b,c,d){var _=this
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
aN:function aN(a,b,c){this.a=a
this.b=b
this.$ti=c},
bx:function bx(a,b,c){this.a=a
this.b=b
this.$ti=c},
bK:function bK(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a1:function a1(a,b,c){this.a=a
this.b=b
this.$ti=c},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
c4:function c4(a,b,c){this.a=a
this.b=b
this.$ti=c},
c5:function c5(a,b){this.a=a
this.$ti=b},
aR:function aR(a,b){this.a=a
this.$ti=b},
w:function w(){},
bT:function bT(a,b){this.a=a
this.$ti=b},
bv(a,b,c){var s,r,q,p,o,n,m,l=A.a0(a.gG(),!0,b),k=l.length,j=0
for(;;){if(!(j<k)){s=!0
break}r=l[j]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++j}if(s){q={}
for(p=0,j=0;j<l.length;l.length===k||(0,A.C)(l),++j,p=o){r=l[j]
c.a(a.j(0,r))
o=p+1
q[r]=p}n=A.a0(a.gY(),!0,c)
m=new A.L(q,n,b.h("@<0>").C(c).h("L<1,2>"))
m.$keys=l
return m}return new A.bu(A.hq(a,b,c),b.h("@<0>").C(c).h("bu<1,2>"))},
hf(){throw A.d(A.c3("Cannot modify constant Set"))},
fO(a){var s=A.fN(a)
if(s!=null)return s
return"minified:"+a},
iR(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
u(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cn(a)
return s},
bR(a){var s,r=$.f8
if(r==null)r=$.f8=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
cS(a){var s,r,q,p
if(a instanceof A.o)return A.W(A.al(a),null)
s=J.aC(a)
if(s===B.a1||s===B.a3||t.ak.b(a)){r=B.I(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.W(A.al(a),null)},
f9(a){var s,r,q
if(a==null||typeof a=="number"||A.eG(a))return J.cn(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.U)return a.l(0)
if(a instanceof A.af)return a.bb(!0)
s=$.h_()
for(r=0;r<1;++r){q=s[r].cl(a)
if(q!=null)return q}return"Instance of '"+A.cS(a)+"'"},
R(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.d.b9(s,10)|55296)>>>0,s&1023|56320)}throw A.d(A.aO(a,0,1114111,null,null))},
b(a,b){if(a==null)J.b_(a)
throw A.d(A.eK(a,b))},
eK(a,b){var s,r="index"
if(!A.eH(b))return new A.am(!0,b,r,null)
s=J.b_(a)
if(b<0||b>=s)return A.el(b,s,a,r)
return A.ex(b,r)},
ix(a){return new A.am(!0,a,null,null)},
d(a){return A.O(a,new Error())},
O(a,b){var s
if(a==null)a=new A.c0()
b.dartException=a
s=A.j_
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
j_(){return J.cn(this.dartException)},
Z(a,b){throw A.O(a,b==null?new Error():b)},
aD(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.Z(A.i3(a,b,c),s)},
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
return new A.c2("'"+s+"': Cannot "+o+" "+l+k+n)},
C(a){throw A.d(A.X(a))},
ao(a){var s,r,q,p,o,n
a=A.iW(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.e([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.dM(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
dN(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
fg(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
eq(a,b){var s=b==null,r=s?null:b.method
return new A.cF(a,r,s?null:b.receiver)},
eT(a){if(a==null)return new A.du(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.aZ(a,a.dartException)
return A.iw(a)},
aZ(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
iw(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.d.b9(r,16)&8191)===10)switch(q){case 438:return A.aZ(a,A.eq(A.u(s)+" (Error "+q+")",null))
case 445:case 5007:A.u(s)
return A.aZ(a,new A.bQ())}}if(a instanceof TypeError){p=$.fQ()
o=$.fR()
n=$.fS()
m=$.fT()
l=$.fW()
k=$.fX()
j=$.fV()
$.fU()
i=$.fZ()
h=$.fY()
g=p.U(s)
if(g!=null)return A.aZ(a,A.eq(A.Y(s),g))
else{g=o.U(s)
if(g!=null){g.method="call"
return A.aZ(a,A.eq(A.Y(s),g))}else if(n.U(s)!=null||m.U(s)!=null||l.U(s)!=null||k.U(s)!=null||j.U(s)!=null||m.U(s)!=null||i.U(s)!=null||h.U(s)!=null){A.Y(s)
return A.aZ(a,new A.bQ())}}return A.aZ(a,new A.cY(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bW()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aZ(a,new A.am(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bW()
return a},
eS(a){if(a==null)return J.a6(a)
if(typeof a=="object")return A.bR(a)
return J.a6(a)},
iB(a){if(typeof a=="number")return B.l.gD(a)
if(a instanceof A.d5)return A.bR(a)
if(a instanceof A.af)return a.gD(a)
return A.eS(a)},
iH(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
ib(a,b,c,d,e,f){t.Z.a(a)
switch(A.D(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.dO("Unsupported number of arguments for wrapped closure"))},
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
s=h?Object.create(new A.cV().constructor.prototype):Object.create(new A.b0(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.f_(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.ha(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.f_(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
ha(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.h6)}throw A.d("Error in functionType of tearoff")},
hb(a,b,c,d){var s=A.eY
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
f_(a,b,c,d){if(c)return A.hd(a,b,d)
return A.hb(b.length,d,a,b)},
hc(a,b,c,d){var s=A.eY,r=A.h7
switch(b?-1:a){case 0:throw A.d(new A.cU("Intercepted function with no arguments."))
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
if($.eW==null)$.eW=A.eV("interceptor")
if($.eX==null)$.eX=A.eV("receiver")
s=b.length
r=A.hc(s,c,a,b)
return r},
eJ(a){return A.he(a)},
h6(a,b){return A.ck(v.typeUniverse,A.al(a.a),b)},
eY(a){return a.a},
h7(a){return a.b},
eV(a){var s,r,q,p=new A.b0("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.d(A.d7("Field name "+a+" not found."))},
e6(a){return v.getIsolateTag(a)},
iS(a){var s,r,q,p,o,n=A.Y($.fI.$1(a)),m=$.e2[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.ec[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fy($.fH.$2(a,n))
if(q!=null){m=$.e2[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.ec[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.ee(s)
$.e2[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.ec[n]=s
return s}if(p==="-"){o=A.ee(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.fL(a,s)
if(p==="*")throw A.d(A.fh(n))
if(v.leafTags[n]===true){o=A.ee(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.fL(a,s)},
fL(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.eR(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
ee(a){return J.eR(a,!1,null,!!a.$ia_)},
iU(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.ee(s)
else return J.eR(s,c,null,null)},
iN(){if(!0===$.eP)return
$.eP=!0
A.iO()},
iO(){var s,r,q,p,o,n,m,l
$.e2=Object.create(null)
$.ec=Object.create(null)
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
iM(){var s,r,q,p,o,n,m=B.S()
m=A.bq(B.T,A.bq(B.U,A.bq(B.J,A.bq(B.J,A.bq(B.V,A.bq(B.W,A.bq(B.X(B.I),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.fI=new A.e9(p)
$.fH=new A.ea(o)
$.fM=new A.eb(n)},
bq(a,b){return a(b)||b},
iF(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iW(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
ap:function ap(a){this.a=a},
ak:function ak(a,b){this.a=a
this.b=b},
ce:function ce(a,b){this.a=a
this.b=b},
bu:function bu(a,b){this.a=a
this.$ti=b},
bt:function bt(){},
L:function L(a,b,c){this.a=a
this.b=b
this.$ti=c},
aS:function aS(a,b){this.a=a
this.$ti=b},
aT:function aT(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bw:function bw(){},
at:function at(a,b){this.a=a
this.$ti=b},
cA:function cA(){},
b7:function b7(a,b){this.a=a
this.$ti=b},
bV:function bV(){},
dM:function dM(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bQ:function bQ(){},
cF:function cF(a,b,c){this.a=a
this.b=b
this.c=c},
cY:function cY(a){this.a=a},
du:function du(a){this.a=a},
U:function U(){},
cr:function cr(){},
cs:function cs(){},
cW:function cW(){},
cV:function cV(){},
b0:function b0(a,b){this.a=a
this.b=b},
cU:function cU(a){this.a=a},
a8:function a8(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dl:function dl(a,b){this.a=a
this.b=b},
dk:function dk(a){this.a=a},
dq:function dq(a,b){this.a=a
this.b=b
this.c=null},
ab:function ab(a,b){this.a=a
this.$ti=b},
aK:function aK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aL:function aL(a,b){this.a=a
this.$ti=b},
bJ:function bJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aa:function aa(a,b){this.a=a
this.$ti=b},
bI:function bI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bF:function bF(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
e9:function e9(a){this.a=a},
ea:function ea(a){this.a=a},
eb:function eb(a){this.a=a},
af:function af(){},
aX:function aX(){},
bk:function bk(){},
ba:function ba(){},
bN:function bN(){},
cI:function cI(){},
bb:function bb(){},
bL:function bL(){},
bM:function bM(){},
cJ:function cJ(){},
cK:function cK(){},
cL:function cL(){},
cM:function cM(){},
cN:function cN(){},
cO:function cO(){},
cP:function cP(){},
bO:function bO(){},
cQ:function cQ(){},
ca:function ca(){},
cb:function cb(){},
cc:function cc(){},
cd:function cd(){},
ez(a,b){var s=b.c
return s==null?b.c=A.ci(a,"f0",[b.x]):s},
fb(a){var s=a.w
if(s===6||s===7)return A.fb(a.x)
return s===11||s===12},
hu(a){return a.as},
a5(a){return A.dV(v.typeUniverse,a,!1)},
iQ(a,b){var s,r,q,p,o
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
return A.fp(a1,r,!0)
case 7:s=a2.x
r=A.aB(a1,s,a3,a4)
if(r===s)return a2
return A.fo(a1,r,!0)
case 8:q=a2.y
p=A.bp(a1,q,a3,a4)
if(p===q)return a2
return A.ci(a1,a2.x,p)
case 9:o=a2.x
n=A.aB(a1,o,a3,a4)
m=a2.y
l=A.bp(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.eD(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bp(a1,j,a3,a4)
if(i===j)return a2
return A.fq(a1,k,i)
case 11:h=a2.x
g=A.aB(a1,h,a3,a4)
f=a2.y
e=A.it(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.fn(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bp(a1,d,a3,a4)
o=a2.x
n=A.aB(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.eE(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.d(A.cp("Attempted to substitute unexpected RTI kind "+a0))}},
bp(a,b,c,d){var s,r,q,p,o=b.length,n=A.dW(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aB(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
iu(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.dW(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aB(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
it(a,b,c,d){var s,r=b.a,q=A.bp(a,r,c,d),p=b.b,o=A.bp(a,p,c,d),n=b.c,m=A.iu(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.d0()
s.a=q
s.b=o
s.c=m
return s},
e(a,b){a[v.arrayRti]=b
return a},
e1(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.iK(s)
return a.$S()}return null},
iP(a,b){var s
if(A.fb(b))if(a instanceof A.U){s=A.e1(a)
if(s!=null)return s}return A.al(a)},
al(a){if(a instanceof A.o)return A.i(a)
if(Array.isArray(a))return A.x(a)
return A.eF(J.aC(a))},
x(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
i(a){var s=a.$ti
return s!=null?s:A.eF(a)},
eF(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.ia(a,s)},
ia(a,b){var s=a instanceof A.U?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.hU(v.typeUniverse,s.name)
b.$ccache=r
return r},
iK(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.dV(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
iJ(a){return A.aq(A.i(a))},
eM(a){var s=A.e1(a)
return A.aq(s==null?A.al(a):s)},
eI(a){var s
if(a instanceof A.af)return A.iG(a.$r,a.au())
s=a instanceof A.U?A.e1(a):null
if(s!=null)return s
if(t.dm.b(a))return J.h4(a).a
if(Array.isArray(a))return A.x(a)
return A.al(a)},
aq(a){var s=a.r
return s==null?a.r=new A.d5(a):s},
iG(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.b(q,0)
s=A.ck(v.typeUniverse,A.eI(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.b(q,r)
s=A.fs(v.typeUniverse,s,A.eI(q[r]))}return A.ck(v.typeUniverse,s,a)},
ag(a){return A.aq(A.dV(v.typeUniverse,a,!1))},
i9(a){var s=this
s.b=A.is(s)
return s.b(a)},
is(a){var s,r,q,p,o
if(a===t.K)return A.ii
if(A.aY(a))return A.im
s=a.w
if(s===6)return A.i7
if(s===1)return A.fD
if(s===7)return A.ic
r=A.ir(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aY)){a.f="$i"+q
if(q==="h")return A.ig
if(a===t.m)return A.ie
return A.il}}else if(s===10){p=A.iF(a.x,a.y)
o=p==null?A.fD:p
return o==null?A.fx(o):o}return A.i5},
ir(a){if(a.w===8){if(a===t.S)return A.eH
if(a===t.i||a===t.o)return A.ih
if(a===t.N)return A.ik
if(a===t.y)return A.eG}return null},
i8(a){var s=this,r=A.i4
if(A.aY(s))r=A.i0
else if(s===t.K)r=A.fx
else if(A.br(s)){r=A.i6
if(s===t.h6)r=A.fv
else if(s===t.dk)r=A.fy
else if(s===t.fQ)r=A.bo
else if(s===t.cg)r=A.dX
else if(s===t.cD)r=A.hY
else if(s===t.an)r=A.i_}else if(s===t.S)r=A.D
else if(s===t.N)r=A.Y
else if(s===t.y)r=A.hW
else if(s===t.o)r=A.fw
else if(s===t.i)r=A.hX
else if(s===t.m)r=A.hZ
s.a=r
return s.a(a)},
i5(a){var s=this
if(a==null)return A.br(s)
return A.fJ(v.typeUniverse,A.iP(a,s),s)},
i7(a){if(a==null)return!0
return this.x.b(a)},
il(a){var s,r=this
if(a==null)return A.br(r)
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.aC(a)[s]},
ig(a){var s,r=this
if(a==null)return A.br(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.aC(a)[s]},
ie(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
fC(a){if(typeof a=="object"){if(a instanceof A.o)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
i4(a){var s=this
if(a==null){if(A.br(s))return a}else if(s.b(a))return a
throw A.O(A.fz(a,s),new Error())},
i6(a){var s=this
if(a==null||s.b(a))return a
throw A.O(A.fz(a,s),new Error())},
fz(a,b){return new A.bm("TypeError: "+A.fi(a,A.W(b,null)))},
iA(a,b,c,d){if(A.fJ(v.typeUniverse,a,b))return a
throw A.O(A.hM("The type argument '"+A.W(a,null)+"' is not a subtype of the type variable bound '"+A.W(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
fi(a,b){return A.cw(a)+": type '"+A.W(A.eI(a),null)+"' is not a subtype of type '"+b+"'"},
hM(a){return new A.bm("TypeError: "+a)},
a9(a,b){return new A.bm("TypeError: "+A.fi(a,b))},
ic(a){var s=this
return s.x.b(a)||A.ez(v.typeUniverse,s).b(a)},
ii(a){return a!=null},
fx(a){if(a!=null)return a
throw A.O(A.a9(a,"Object"),new Error())},
im(a){return!0},
i0(a){return a},
fD(a){return!1},
eG(a){return!0===a||!1===a},
hW(a){if(!0===a)return!0
if(!1===a)return!1
throw A.O(A.a9(a,"bool"),new Error())},
bo(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.O(A.a9(a,"bool?"),new Error())},
hX(a){if(typeof a=="number")return a
throw A.O(A.a9(a,"double"),new Error())},
hY(a){if(typeof a=="number")return a
if(a==null)return a
throw A.O(A.a9(a,"double?"),new Error())},
eH(a){return typeof a=="number"&&Math.floor(a)===a},
D(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.O(A.a9(a,"int"),new Error())},
fv(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.O(A.a9(a,"int?"),new Error())},
ih(a){return typeof a=="number"},
fw(a){if(typeof a=="number")return a
throw A.O(A.a9(a,"num"),new Error())},
dX(a){if(typeof a=="number")return a
if(a==null)return a
throw A.O(A.a9(a,"num?"),new Error())},
ik(a){return typeof a=="string"},
Y(a){if(typeof a=="string")return a
throw A.O(A.a9(a,"String"),new Error())},
fy(a){if(typeof a=="string")return a
if(a==null)return a
throw A.O(A.a9(a,"String?"),new Error())},
hZ(a){if(A.fC(a))return a
throw A.O(A.a9(a,"JSObject"),new Error())},
i_(a){if(a==null)return a
if(A.fC(a))return a
throw A.O(A.a9(a,"JSObject?"),new Error())},
fE(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.W(a[q],b)
return s},
iq(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.fE(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.W(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
fA(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(l===8){p=A.iv(a.x)
o=a.y
return o.length>0?p+("<"+A.fE(o,b)+">"):p}if(l===10)return A.iq(a,b)
if(l===11)return A.fA(a,b,null)
if(l===12)return A.fA(a.x,b,a.y)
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
if(m==null)return A.dV(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cj(a,5,"#")
q=A.dW(s)
for(p=0;p<s;++p)q[p]=r
o=A.ci(a,b,q)
n[b]=o
return o}else return m},
hT(a,b){return A.ft(a.tR,b)},
hS(a,b){return A.ft(a.eT,b)},
dV(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.fr(a,null,b,!1)
r.set(b,s)
return s},
ck(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.fr(a,b,c,!0)
q.set(c,r)
return r},
fs(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.eD(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
fr(a,b,c,d){return A.hK(A.hE(a,b,c,d))},
aA(a,b){b.a=A.i8
b.b=A.i9
return b},
cj(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ad(null,null)
s.w=b
s.as=c
r=A.aA(a,s)
a.eC.set(c,r)
return r},
fp(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.hQ(a,b,r,c)
a.eC.set(r,s)
return s},
hQ(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aY(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.br(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.ad(null,null)
q.w=6
q.x=b
q.as=c
return A.aA(a,q)},
fo(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.hO(a,b,r,c)
a.eC.set(r,s)
return s},
hO(a,b,c,d){var s,r
if(d){s=b.w
if(A.aY(b)||b===t.K)return b
else if(s===1)return A.ci(a,"f0",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.ad(null,null)
r.w=7
r.x=b
r.as=c
return A.aA(a,r)},
hR(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ad(null,null)
s.w=13
s.x=b
s.as=q
r=A.aA(a,s)
a.eC.set(q,r)
return r},
ch(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
hN(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
ci(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.ch(c)+">"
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
eD(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.ch(r)+">")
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
fq(a,b,c){var s,r,q="+"+(b+"("+A.ch(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ad(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aA(a,s)
a.eC.set(q,r)
return r},
fn(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.ch(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.ch(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.hN(i)+"}"}r=n+(g+")")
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
eE(a,b,c,d){var s,r=b.as+("<"+A.ch(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.hP(a,b,c,r,d)
a.eC.set(r,s)
return s},
hP(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.dW(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aB(a,b,r,0)
m=A.bp(a,c,r,0)
return A.eE(a,n,m,c!==m)}}l=new A.ad(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aA(a,l)},
hE(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
hK(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.hG(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.fk(a,r,l,k,!1)
else if(q===46)r=A.fk(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.aV(a.u,a.e,k.pop()))
break
case 94:k.push(A.hR(a.u,k.pop()))
break
case 35:k.push(A.cj(a.u,5,"#"))
break
case 64:k.push(A.cj(a.u,2,"@"))
break
case 126:k.push(A.cj(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.hI(a,k)
break
case 38:A.hH(a,k)
break
case 63:p=a.u
k.push(A.fp(p,A.aV(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.fo(p,A.aV(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.hF(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.fl(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.hL(a.u,a.e,o)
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
return A.aV(a.u,a.e,m)},
hG(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
fk(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.hV(s,o.x)[p]
if(n==null)A.Z('No "'+p+'" in "'+A.hu(o)+'"')
d.push(A.ck(s,o,n))}else d.push(p)
return m},
hI(a,b){var s,r=a.u,q=A.fj(a,b),p=b.pop()
if(typeof p=="string")b.push(A.ci(r,p,q))
else{s=A.aV(r,a.e,p)
switch(s.w){case 11:b.push(A.eE(r,s,q,a.n))
break
default:b.push(A.eD(r,s,q))
break}}},
hF(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.fj(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.aV(p,a.e,o)
q=new A.d0()
q.a=s
q.b=n
q.c=m
b.push(A.fn(p,r,q))
return
case-4:b.push(A.fq(p,b.pop(),s))
return
default:throw A.d(A.cp("Unexpected state under `()`: "+A.u(o)))}},
hH(a,b){var s=b.pop()
if(0===s){b.push(A.cj(a.u,1,"0&"))
return}if(1===s){b.push(A.cj(a.u,4,"1&"))
return}throw A.d(A.cp("Unexpected extended operation "+A.u(s)))},
fj(a,b){var s=b.splice(a.p)
A.fl(a.u,a.e,s)
a.p=b.pop()
return s},
aV(a,b,c){if(typeof c=="string")return A.ci(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.hJ(a,b,c)}else return c},
fl(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.aV(a,b,c[s])},
hL(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.aV(a,b,c[s])},
hJ(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.d(A.cp("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.d(A.cp("Bad index "+c+" for "+b.l(0)))},
fJ(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.K(a,b,null,c,null)
r.set(c,s)}return s},
K(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aY(d))return!0
s=b.w
if(s===4)return!0
if(A.aY(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.K(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.K(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.K(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.K(a,b.x,c,d,e))return!1
return A.K(a,A.ez(a,b),c,d,e)}if(s===6)return A.K(a,p,c,d,e)&&A.K(a,b.x,c,d,e)
if(q===7){if(A.K(a,b,c,d.x,e))return!0
return A.K(a,b,c,A.ez(a,d),e)}if(q===6)return A.K(a,b,c,p,e)||A.K(a,b,c,d.x,e)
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
if(!A.K(a,j,c,i,e)||!A.K(a,i,e,j,c))return!1}return A.fB(a,b.x,c,d.x,e)}if(q===11){if(b===t.h)return!0
if(p)return!1
return A.fB(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.id(a,b,c,d,e)}if(o&&q===10)return A.ij(a,b,c,d,e)
return!1},
fB(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.K(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.K(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.K(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.K(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.K(a3,e[a+2],a7,g,a5))return!1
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
for(o=0;o<q;++o)p[o]=A.ck(a,b,r[o])
return A.fu(a,p,null,c,d.y,e)}return A.fu(a,b.y,null,c,d.y,e)},
fu(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.K(a,b[s],d,e[s],f))return!1
return!0},
ij(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.K(a,r[s],c,q[s],e))return!1
return!0},
br(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aY(a))if(s!==6)r=s===7&&A.br(a.x)
return r},
aY(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
ft(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
dW(a){return a>0?new Array(a):v.typeUniverse.sEA},
ad:function ad(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
d0:function d0(){this.c=this.b=this.a=null},
d5:function d5(a){this.a=a},
d_:function d_(){},
bm:function bm(a){this.a=a},
fm(a,b,c){return 0},
cg:function cg(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bl:function bl(a,b){this.a=a
this.$ti=b},
f4(a,b){return new A.a8(a.h("@<0>").C(b).h("a8<1,2>"))},
T(a,b,c){return b.h("@<0>").C(c).h("er<1,2>").a(A.iH(a,new A.a8(b.h("@<0>").C(c).h("a8<1,2>"))))},
k(a,b){return new A.a8(a.h("@<0>").C(b).h("a8<1,2>"))},
f5(a){return new A.aU(a.h("aU<0>"))},
cH(a){return new A.aU(a.h("aU<0>"))},
eC(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
hq(a,b,c){var s=A.f4(b,c)
a.N(0,new A.dr(s,b,c))
return s},
es(a,b,c){var s=A.f4(b,c)
s.V(0,a)
return s},
hr(a,b){var s=A.f5(b)
s.V(0,a)
return s},
eu(a){var s,r
if(A.eQ(a))return"{...}"
s=new A.bi("")
try{r={}
B.a.k($.a4,a)
s.a+="{"
r.a=!0
a.N(0,new A.dt(r,s))
s.a+="}"}finally{if(0>=$.a4.length)return A.b($.a4,-1)
$.a4.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
aU:function aU(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
d4:function d4(a){this.a=a
this.c=this.b=null},
c7:function c7(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
dr:function dr(a,b,c){this.a=a
this.b=b
this.c=c},
v:function v(){},
q:function q(){},
ds:function ds(a){this.a=a},
dt:function dt(a,b){this.a=a
this.b=b},
c8:function c8(a,b){this.a=a
this.$ti=b},
c9:function c9(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cl:function cl(){},
b9:function b9(){},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
ax:function ax(){},
cf:function cf(){},
bn:function bn(){},
ip(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.eT(r)
q=String(s)
throw A.d(new A.dd(q))}q=A.dY(p)
return q},
dY(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.d2(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.dY(a[s])
return a},
f3(a,b,c){return new A.bG(a,b)},
i2(a){return a.P()},
hC(a,b){return new A.dR(a,[],A.iE())},
hD(a,b,c){var s,r=new A.bi(""),q=A.hC(r,b)
q.aj(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
d2:function d2(a,b){this.a=a
this.b=b
this.c=null},
dQ:function dQ(a){this.a=a},
d3:function d3(a){this.a=a},
ct:function ct(){},
cv:function cv(){},
bG:function bG(a,b){this.a=a
this.b=b},
cG:function cG(a,b){this.a=a
this.b=b},
dm:function dm(){},
dp:function dp(a){this.b=a},
dn:function dn(a){this.a=a},
dS:function dS(){},
dT:function dT(a,b){this.a=a
this.b=b},
dR:function dR(a,b,c){this.c=a
this.a=b
this.b=c},
et(a,b,c,d){var s,r=c?J.eo(a,d):J.f2(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
a0(a,b,c){var s,r=A.e([],c.h("j<0>"))
for(s=J.aE(a);s.n();)B.a.k(r,c.a(s.gp()))
if(b)return r
r.$flags=1
return r},
aj(a,b){var s,r
if(Array.isArray(a))return A.e(a.slice(0),b.h("j<0>"))
s=A.e([],b.h("j<0>"))
for(r=J.aE(a);r.n();)B.a.k(s,r.gp())
return s},
hs(a,b,c){var s,r=J.eo(a,c)
for(s=0;s<a;++s)B.a.i(r,s,b.$1(s))
return r},
l(a,b){var s=A.a0(a,!1,b)
s.$flags=3
return s},
fd(a,b,c){var s=J.aE(b)
if(!s.n())return a
if(c.length===0){do a+=A.u(s.gp())
while(s.n())}else{a+=A.u(s.gp())
while(s.n())a=a+c+A.u(s.gp())}return a},
hh(a,b,c){var s,r
for(s=0;s<3;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.h5(b,"name","No enum value with that name"))},
hg(a,b){var s,r,q=A.k(t.N,b)
for(s=0;s<2;++s){r=a[s]
q.i(0,r.b,r)}return q},
cw(a){if(typeof a=="number"||A.eG(a)||a==null)return J.cn(a)
if(typeof a=="string")return JSON.stringify(a)
return A.f9(a)},
cp(a){return new A.co(a)},
d7(a){return new A.am(!1,null,null,a)},
h5(a,b,c){return new A.am(!0,a,b,c)},
fa(a){var s=null
return new A.bf(s,s,!1,s,s,a)},
ex(a,b){return new A.bf(null,null,!0,a,b,"Value not in range")},
aO(a,b,c,d,e){return new A.bf(b,c,!0,a,d,"Invalid value")},
ht(a,b,c){if(0>a||a>c)throw A.d(A.aO(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.aO(b,a,c,"end",null))
return b}return c},
ey(a,b){if(a<0)throw A.d(A.aO(a,0,null,b,null))
return a},
el(a,b,c,d){return new A.cz(b,!0,a,d,"Index out of range")},
c3(a){return new A.c2(a)},
fh(a){return new A.cX(a)},
fc(a){return new A.bh(a)},
X(a){return new A.cu(a)},
hn(a,b,c){var s,r
if(A.eQ(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.e([],t.s)
B.a.k($.a4,a)
try{A.io(a,s)}finally{if(0>=$.a4.length)return A.b($.a4,-1)
$.a4.pop()}r=A.fd(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
em(a,b,c){var s,r
if(A.eQ(a))return b+"..."+c
s=new A.bi(b)
B.a.k($.a4,a)
try{r=s
r.a=A.fd(r.a,a,", ")}finally{if(0>=$.a4.length)return A.b($.a4,-1)
$.a4.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
io(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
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
f6(a,b,c,d,e){return new A.aH(a,b.h("@<0>").C(c).C(d).C(e).h("aH<1,2,3,4>"))},
ev(a,b,c,d){var s
if(B.h===c){s=J.a6(a)
b=J.a6(b)
return A.eB(A.ay(A.ay($.eh(),s),b))}if(B.h===d){s=J.a6(a)
b=J.a6(b)
c=J.a6(c)
return A.eB(A.ay(A.ay(A.ay($.eh(),s),b),c))}s=J.a6(a)
b=J.a6(b)
c=J.a6(c)
d=J.a6(d)
d=A.eB(A.ay(A.ay(A.ay(A.ay($.eh(),s),b),c),d))
return d},
cZ:function cZ(){},
z:function z(){},
co:function co(a){this.a=a},
c0:function c0(){},
am:function am(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bf:function bf(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cz:function cz(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
c2:function c2(a){this.a=a},
cX:function cX(a){this.a=a},
bh:function bh(a){this.a=a},
cu:function cu(a){this.a=a},
bW:function bW(){},
dO:function dO(a){this.a=a},
dd:function dd(a){this.a=a},
c:function c(){},
H:function H(a,b,c){this.a=a
this.b=b
this.$ti=c},
bP:function bP(){},
o:function o(){},
bi:function bi(a){this.a=a},
fK(a,b,c){A.iA(c,t.o,"T","max")
return Math.max(c.a(a),c.a(b))},
d1:function d1(){},
aW:function aW(){this.b=this.a=0},
ff(a){var s=a.a
return s.db==null&&!s.dy&&s.ay+1<5},
iy(a,b,c,d,e,f){return new A.dZ(e,c,b,a,d).$3(a,f,d)},
iY(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.aj(a1,t.l),c=A.aj(a,t.R)
for(s=A.x(c),r=s.h("n(1)"),s=s.h("ae<1>"),q=s.h("c.E"),p=b,o=a2;;){n={}
m=A.eN(d)
if(m!=null)return m.a
while(l=c.length,l<4){if(!(o>=0&&o<4))return A.b(a0,o)
k=a0[o]
if(p!=null&&p.a===o){j=B.a.aH(k,p.b)
p=null}else j=A.eO(k,c,d,o)
B.a.k(c,new A.ak(o,B.a.bm(k,j)))
o=B.d.B(o+1,4)}i=n.a=-2
for(h=0;h<l;++h,i=g){g=Math.max(i,c[h].b)
n.a=g}f=A.aj(new A.ae(c,r.a(new A.ef(n)),s),q)
l=A.x(f)
e=new A.a1(f,l.h("B(1)").a(new A.eg()),l.h("a1<1,B>")).aO(0)
B.a.k(d,e.a===1?e.ga7(0):null)
o=B.a.gI(f).a
B.a.H(c)}},
eO(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=new A.e8(a),c=new A.e7(a)
if(a.length===1)return 0
s=(a1&1)===0?B.b:B.c
if(a0.length!==0)r=B.a.gI(a0)!==s||a0.length>1
else r=!1
q=b.length
if(q===0){if(a0.length!==0)return r?c.$0():d.$0()
return d.$0()}for(p=-2,o=-2,n=0;n<q;++n){m=b[n]
l=m.b
if(((m.a&1)===0?B.b:B.c)===s)o=Math.max(o,l)
else p=Math.max(p,l)}if(q===1)q=((B.a.gI(b).a&1)===0?B.b:B.c)!==s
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
if(m!==0)if(m===1){m=B.a.gI(a0)
m=m!==(s===B.b?B.c:B.b)&&B.a.j(a,c.$0())>p
h=m}if(h&&!i)return c.$0()
q=q?o:-2
g=Math.max(p,q)
for(q=a.length,f=-1,j=0;j<q;++j){m=a[j]
if(m>g)if(f>=0){if(!(f>=0&&f<q))return A.b(a,f)
m=m<a[f]}else m=!0
else m=!1
if(m)f=j}if(f>=0)return f
if(a0.length!==0&&B.a.gI(a0)===s){e=B.a.aH(a,p)
if(e>=0)return e}return d.$0()},
ai:function ai(a,b){this.a=a
this.b=b},
cq:function cq(){},
bZ:function bZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
dE:function dE(){},
dy:function dy(){},
dB:function dB(){},
dC:function dC(a){this.a=a},
dD:function dD(a){this.a=a},
dA:function dA(a){this.a=a},
dz:function dz(a,b,c){this.a=a
this.b=b
this.c=c},
dF:function dF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dZ:function dZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
e_:function e_(a){this.a=a},
e0:function e0(){},
ef:function ef(a){this.a=a},
eg:function eg(){},
e8:function e8(a){this.a=a},
e7:function e7(a){this.a=a},
h8(a,b){return new A.y(a,b)},
h9(a){return new A.y(B.a.bh(B.C,new A.d8(a)),B.a.bh(B.r,new A.d9(a)))},
a3:function a3(a,b){this.a=a
this.b=b},
S:function S(a,b,c){this.c=a
this.a=b
this.b=c},
y:function y(a,b){this.a=a
this.b=b},
d8:function d8(a){this.a=a},
d9:function d9(a){this.a=a},
iI(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=t.S,a6=A.k(a5,t.cq)
for(s=t.N,r=0;r<4;++r)a6.i(0,r,A.cH(s))
if(B.a.R(a7,new A.e3()))return a6
q=new A.e5(a6)
p=A.cH(t.H)
o=A.k(a5,t.L)
for(a5=a7.length,s=t._,n=!1,m=null,l=1,k=0,j=!1,i=!1,h=0;h<a7.length;a7.length===a5||(0,A.C)(a7),++h){g=a7[h]
A:{if(g instanceof A.b6){o.H(0)
m=g
l=1
k=0
j=!1
i=!1
break A}if(g instanceof A.be){k=g.b
break A}if(g instanceof A.b5){p.k(0,(g.a&1)===0?B.b:B.c)
i=k===6
j=!0
break A}if(g instanceof A.b1){if(l===3&&!g.c)o.i(0,g.a,g.b)
break A}if(g instanceof A.bg){l=g.a+1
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
if(a.length===3&&B.a.bg(a,new A.e4()))a6.j(0,r).k(0,"game_666")
b=A.cH(s)
for(a0=a.length,a1=0;a1<a.length;a.length===a0||(0,A.C)(a),++a1){a2=a[a1]
if(a8.v(a2,d)>=10){a3=a8.v(a2,d)-10
if(!(a3>=0&&a3<4))return A.b(B.r,a3)
b.k(0,B.r[a3])}}for(a0=B.af.gM(),a0=a0.gq(a0);a0.n();){a3=a0.gp()
a4=a3.a
if(b.c_(a3.b))a6.j(0,r).k(0,a4)}}break A}if(g instanceof A.aI||g instanceof A.b2)break A
if(g instanceof A.aJ){if(!n)q.$2(g.a,"game_comadre")
e=g.a
if(p.S(0,e))q.$2(e,"game_ran_won")
break A}}}return a6},
e3:function e3(){},
e5:function e5(a){this.a=a},
e4:function e4(){},
fG(a){var s
A:{if(a instanceof A.J){s=A.k(t.N,t.X)
s.i(0,"t","play")
s.i(0,"s",a.a)
s.i(0,"c",a.b.gah())
if(a.c)s.i(0,"x",!0)
break A}if(a instanceof A.N){s=A.T(["t","raise","s",a.a],t.N,t.X)
break A}if(a instanceof A.I){s=A.T(["t","accept","s",a.a],t.N,t.X)
break A}if(a instanceof A.Q){s=A.T(["t","fold","s",a.a],t.N,t.X)
break A}s=null}return s},
fF(a){var s,r,q=a.j(0,"s")
q.toString
A.D(q)
s=a.j(0,"t")
A:{if("play"===s){r=a.j(0,"c")
r.toString
q=new A.J(A.h9(A.Y(r)),J.P(a.j(0,"x"),!0),q)
break A}if("raise"===s){q=new A.N(q)
break A}if("accept"===s){q=new A.I(q)
break A}if("fold"===s){q=new A.Q(q)
break A}q=A.Z(A.V("unknown action "+A.u(a.j(0,"t"))))}return q},
cy:function cy(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
df:function df(){},
de:function de(a){this.a=a},
dg:function dg(a){this.a=a},
dh:function dh(a){this.a=a},
di:function di(a){this.a=a},
aM:function aM(a,b){this.a=a
this.b=b},
dL:function dL(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
fe(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=new A.bd(b9,c0),b6=new A.dx(c0,b9),b7=(c0&1)===0?B.b:B.c,b8=b9.w
A:{if(B.j===b8){s=b9.ga0()===c0&&c6.$1(c0)
break A}if(B.i===b8){s=b9.db===b7&&c6.$1(c0)
break A}s=!1
break A}r=b9.w
q=b9.at
p=b9.f
o=B.d.B(b9.ax+3,4)
n=b9.r
m=b9.z
l=b9.gaf()
k=b9.ay
j=b9.cy
i=b9.db
h=b9.dx
g=t.S
f=A.bv(b9.d,t.H,g)
e=A.e([],t.fd)
for(d=A.l(b9.Q,t.F),c=d.length,b=t.fG,a=0;a<c;++a){a0=d[a]
a1=A.e([],b)
for(a2=a0.a,a3=a2.length,a4=0;a4<a3;++a4)a1.push(b6.$1(a2[a4]))
e.push(new A.cT(a1,a0.b,a0.c))}d=A.e([],b)
for(c=A.l(b9.as,t.n),b=c.length,a=0;a<b;++a)d.push(b6.$1(c[a]))
c=b5.gT()
b=A.e([],t.t)
for(a1=t.L,a5=0;a5<4;++a5){a2=b9.x
if(!(a5<a2.length))return A.b(a2,a5)
a6=A.a0(a2[a5],!1,a1)
a6.$flags=3
b.push(a6.length)}a1=b5.gaM()
a2=b5.gbl()
a3=b9.gae()
a7=b9.bc(c0)
a8=b9.w===B.e&&b9.at===c0
a9=b9.fr
b0=b9.go
b1=A.bv(b9.fy,g,t.x)
b2=t.N
b3=A.bv(d0,g,b2)
b4=t.z
b4=A.es(d2.a,b4,b4)
b4.V(0,d1)
return new A.az(c0,b9.b,r,q,p,o,n,m,l,k,j,i,h,f,e,d,c,b,a1,a2,a3,a7,s,a8,a9,b0,b1,c9,c1,c3,c2,c7,c8,b3,A.bv(b4,g,b2),d2.ck(b7),d2.d,c4,c5)},
hw(){var s=t.S
return new A.bY(A.k(s,t.N),A.T([B.b,0,B.c,0],t.H,s))},
bc:function bc(a,b,c){this.a=a
this.b=b
this.c=c},
cT:function cT(a,b,c){this.a=a
this.b=b
this.c=c},
az:function az(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9){var _=this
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
dx:function dx(a,b){this.a=a
this.b=b},
dc:function dc(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bY:function bY(a,b){var _=this
_.a=a
_.b=null
_.e=_.d=_.c=!1
_.r=b},
V(a){return new A.cx(a)},
c_(a,b,c){var s,r,q,p,o,n=t.S,m=A.T([B.b,0,B.c,0],t.H,n),l=A.e([],t.aL),k=t.x,j=J.en(4,k)
for(s=t.Y,r=0;r<4;++r)j[r]=A.e([],s)
q=J.en(4,k)
for(r=0;r<4;++r)q[r]=A.e([],s)
s=A.e([],t.eF)
p=A.e([],t.cE)
o=new A.aW()
o.ac(c)
n=new A.dG(b,o,m,l,B.d.B(a+3,4),B.k,j,q,s,p,A.k(n,k))
n.am()
return n},
hx(a,b){var s,r,q,p,o=null
A:{s=a instanceof A.J
r=!1
if(s){r=b instanceof A.J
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
if(a instanceof A.I){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.I
q=a}else q=o
if(r){r=s?p:b
t.q.a(r)
r=q.a===r.a
break A}r=!1
if(a instanceof A.Q){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.Q
q=a}else q=o
if(r){r=s?p:b
t.A.a(r)
r=q.a===r.a
break A}r=!1
break A}return r},
iL(a){var s,r,q=A.e([],t.w)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.C)(a),++r)q.push(a[r].b)
return A.eN(q)},
eN(a){var s,r,q,p,o,n,m,l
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
J:function J(a,b,c){this.b=a
this.c=b
this.a=c},
N:function N(a){this.a=a},
I:function I(a){this.a=a},
Q:function Q(a){this.a=a},
M:function M(){},
b6:function b6(a,b,c,d){var _=this
_.b=a
_.d=b
_.e=c
_.f=d},
b3:function b3(a,b){this.a=a
this.b=b},
b1:function b1(a,b,c){this.a=a
this.b=b
this.c=c},
be:function be(a,b,c){this.a=a
this.b=b
this.c=c},
bS:function bS(a){this.a=a},
b5:function b5(a){this.a=a},
bg:function bg(a){this.a=a},
au:function au(a,b){this.a=a
this.b=b},
aJ:function aJ(a){this.a=a},
b2:function b2(){},
aI:function aI(){},
a2:function a2(a,b,c){this.a=a
this.b=b
this.c=c},
bU:function bU(a,b,c){this.a=a
this.b=b
this.c=c},
dv:function dv(a,b){this.a=a
this.b=b},
cx:function cx(a){this.a=a},
dG:function dG(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
dK:function dK(a){this.a=a},
dJ:function dJ(){},
dH:function dH(a,b){this.a=a
this.b=b},
dI:function dI(){},
bd:function bd(a,b){this.a=a
this.b=b},
B:function B(a,b){this.a=a
this.b=b},
iX(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="forfeit",b1=t.G,b2=t.N,b3=t.X,b4=b1.a(B.K.c2(b6,a9)).O(0,b2,b3),b5=J.ah(b4,"rules")
b5.toString
b5=b1.a(b5).O(0,b2,b3)
h=A.hg(B.a6,t.d1).j(0,b5.j(0,"manilhas"))
g=A.bo(b5.j(0,"coberta"))
f=A.bo(b5.j(0,"cobertaParceiro"))
e=A.bo(b5.j(0,"ferro"))
d=A.bo(b5.j(0,"verNoTruco"))
c=A.bo(b5.j(0,"verNaMaoDeOnze"))
b=A.bo(b5.j(0,"terceiraCarta"))
a=A.dX(b5.j(0,"tempo"))
a=a==null?a9:B.l.bn(a)
b5=A.dX(b5.j(0,"lento"))
b5=b5==null?a9:B.l.bn(b5)
if(h==null)h=B.D
if(a==null)a=20
if(b5==null)b5=0
b5=new A.dL("paulista","Truco",h,B.ac,11,3,12,g!==!1,f!==!1,e!==!1,d!==!1,c!==!1,b!==!1,a,b5)
a=J.ah(b4,"seed")
a.toString
A.D(a)
b=J.ah(b4,"firstDealer")
b.toString
A.D(b)
c=J.P(J.ah(b4,"drawDealer"),!0)
d=A.e([],t.bj)
h=J.ah(b4,"bots")
h.toString
t.j.a(h)
g=h.length
f=t.r
a0=0
for(;a0<h.length;h.length===g||(0,A.C)(h),++a0){a1=h[a0]
d.push(a1==null?a9:A.hh(B.a7,A.Y(a1),f))}h=t.d
g=A.e([],h)
f=t.k.a(J.ah(b4,"log"))
if(f==null)f=B.aa
e=f.length
a0=0
for(;a0<f.length;f.length===e||(0,A.C)(f),++a0)g.push(b1.a(f[a0]).O(0,b2,b3))
f=t.S
e=A.hw()
a2=t.a2
a3=A.l(d,t.gU)
if(!c)a4=g.length!==0&&J.P(B.a.gI(g).j(0,"t"),"draw")
else a4=!0
a5=new A.cy(a4,B.t,A.k(f,f),b5,a,b,a3,A.e([],h),B.Y,e,A.cH(f),A.k(b2,a2),A.k(b2,a2))
a5.bt(d,c,b,g,a9,b5,a,B.B)
s=a5
r=null
q=null
a=t.fF.a(J.ah(b4,"act"))
p=a==null?a9:a.O(0,b2,b3)
try{if(A.eH(J.ah(b4,b0))){b1=J.ah(b4,b0)
b1.toString
a6=s.ab(A.D(b1))}else if(J.P(J.ah(b4,"timeout"),!0)){b1=s.cg(A.fv(J.ah(b4,"missLimit")))
a6=b1}else{if(p==null){b1=s
a7=A.k(f,t.Q)
b1.Z(a7)
if(a7.a===0)b1.J(a7,0)
b1=a7}else{b5=p.j(0,"seat")
b5.toString
A.D(b5)
h=p.j(0,"action")
h.toString
b3=s.bZ(b5,b1.a(h).O(0,b2,b3))
b1=b3}a6=b1}o=a6
n=A.k(f,t.W)
for(b1=o,b1=new A.aa(b1,A.i(b1).h("aa<1,2>")).gq(0);b1.n();){b3=b1.d
b3.toString
m=b3
b3=m.a
l=[]
for(b5=m.b,h=b5.length,a0=0;a0<b5.length;b5.length===h||(0,A.C)(b5),++a0){k=b5[a0]
J.ej(l,k.P())}J.h0(n,b3,l)}r=n}catch(a8){n=A.eT(a8)
if(n instanceof A.cx){j=n
q=j.a
r=B.M}else{i=n
q=A.u(i)
r=B.M}}n=s.Q
n===$&&A.r()
l=t.K
b1=A.k(b2,l)
b1.i(0,"log",s.y)
b3=A.k(b2,t.W)
for(b5=r.gM(),b5=b5.gq(b5);b5.n();){h=b5.gp()
b3.i(0,""+h.a,h.b)}b1.i(0,"frames",b3)
b1.i(0,"phase",n.w.b)
b3=n.fr
if(b3!=null)b1.i(0,"winner",b3.b)
b3=n.d
b1.i(0,"scores",A.e([b3.j(0,B.b),b3.j(0,B.c)],t.e))
b1.i(0,"dealer",n.f)
b3=s.gaP()
if(b3!=null)b1.i(0,"waitingFor",b3)
if(s.ga5())b1.i(0,"reveal",!0)
if(s.b)b1.i(0,"draw",!0)
b3=A.e([],t.ez)
for(b5=n.e,h=B.a.gq(b5),g=new A.aR(h,t.ay),f=t.B;g.n();){e=f.a(h.gp())
d=A.k(b2,l)
c=e.a
if(c!=null)d.i(0,"w",c.b)
d.i(0,"p",e.b)
b3.push(d)}b1.i(0,"hands",b3)
if(n.w===B.m){l=A.k(b2,t.a)
for(b2=A.iI(b5,n.b),b2=new A.aa(b2,A.i(b2).h("aa<1,2>")).gq(0);b2.n();){m=b2.d
b3=m.b
if(b3.gu(b3)){b5=m.a
b3=A.aj(b3,A.i(b3).c)
l.i(0,""+b5,b3)}}b1.i(0,"feats",l)}n=n.go
if(n!=null)b1.i(0,b0,n.b)
n=q
if(n!=null)b1.i(0,"error",n)
return B.K.c4(b1,a9)},
iT(){var s,r=v.G.globalThis,q=new A.ed()
if(typeof q=="function")A.Z(A.d7("Attempting to rewrap a JS function."))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.i1,q)
s[$.eU()]=q
r.trucoEngine=s},
ed:function ed(){},
fN(a){return v.mangledGlobalNames[a]},
iZ(a){throw A.O(new A.bH("Field '"+a+"' has been assigned during initialization."),new Error())},
r(){throw A.O(A.hp(""),new Error())},
i1(a,b,c){t.Z.a(a)
if(A.D(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.ep.prototype={}
J.cB.prototype={
A(a,b){return a===b},
gD(a){return A.bR(a)},
l(a){return"Instance of '"+A.cS(a)+"'"},
gE(a){return A.aq(A.eF(this))}}
J.cD.prototype={
l(a){return String(a)},
gD(a){return a?519018:218159},
gE(a){return A.aq(t.y)},
$it:1,
$in:1}
J.bA.prototype={
A(a,b){return null==b},
l(a){return"null"},
gD(a){return 0},
$it:1}
J.bD.prototype={$iF:1}
J.aw.prototype={
gD(a){return 0},
l(a){return String(a)}}
J.cR.prototype={}
J.c1.prototype={}
J.av.prototype={
l(a){var s=a[$.fP()]
if(s==null)s=a[$.eU()]
if(s==null)return this.bs(a)
return"JavaScript function for "+J.cn(s)},
$ian:1}
J.bC.prototype={
gD(a){return 0},
l(a){return String(a)}}
J.bE.prototype={
gD(a){return 0},
l(a){return String(a)}}
J.j.prototype={
k(a,b){A.x(a).c.a(b)
a.$flags&1&&A.aD(a,29)
a.push(b)},
bm(a,b){a.$flags&1&&A.aD(a,"removeAt",1)
if(b<0||b>=a.length)throw A.d(A.ex(b,null))
return a.splice(b,1)[0]},
cf(a,b){var s
a.$flags&1&&A.aD(a,"remove",1)
for(s=0;s<a.length;++s)if(J.P(a[s],b)){a.splice(s,1)
return!0}return!1},
V(a,b){var s,r
A.x(a).h("c<1>").a(b)
a.$flags&1&&A.aD(a,"addAll",2)
if(Array.isArray(b)){this.bw(a,b)
return}for(s=b.length,r=0;r<b.length;b.length===s||(0,A.C)(b),++r)a.push(b[r])},
bw(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.d(A.X(a))
for(r=0;r<s;++r)a.push(b[r])},
H(a){a.$flags&1&&A.aD(a,"clear","clear")
a.length=0},
cb(a,b){var s,r=A.et(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.u(a[s]))
return r.join(b)},
aG(a,b,c,d){var s,r,q
d.a(b)
A.x(a).C(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.d(A.X(a))}return r},
bh(a,b){var s,r,q
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.d(A.X(a))}throw A.d(A.by())},
L(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
br(a,b,c){var s=a.length
if(b>s)throw A.d(A.aO(b,0,s,"start",null))
if(c<b||c>s)throw A.d(A.aO(c,b,s,"end",null))
if(b===c)return A.e([],A.x(a))
return A.e(a.slice(b,c),A.x(a))},
gI(a){if(a.length>0)return a[0]
throw A.d(A.by())},
gbj(a){var s=a.length
if(s>0)return a[s-1]
throw A.d(A.by())},
ga7(a){var s=a.length
if(s===1){if(0>=s)return A.b(a,0)
return a[0]}if(s===0)throw A.d(A.by())
throw A.d(A.f1())},
R(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.d(A.X(a))}return!1},
bg(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.d(A.X(a))}return!0},
bq(a,b){var s,r,q,p,o,n=A.x(a)
n.h("a(1,1)?").a(b)
a.$flags&2&&A.aD(a,"sort")
s=a.length
if(s<2)return
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.cr()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.iC(b,2))
if(p>0)this.bR(a,p)},
bR(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
al(a,b){var s,r,q,p
a.$flags&2&&A.aD(a,"shuffle")
s=a.length
while(s>1){r=b.a_(s);--s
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
gu(a){return a.length!==0},
l(a){return A.em(a,"[","]")},
gq(a){return new J.aF(a,a.length,A.x(a).h("aF<1>"))},
gD(a){return A.bR(a)},
gm(a){return a.length},
j(a,b){if(!(b>=0&&b<a.length))throw A.d(A.eK(a,b))
return a[b]},
i(a,b,c){A.x(a).c.a(c)
a.$flags&2&&A.aD(a)
if(!(b>=0&&b<a.length))throw A.d(A.eK(a,b))
a[b]=c},
cd(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length-1
if(s<0)return-1
for(r=s;r>=0;--r){if(!(r<a.length))return A.b(a,r)
if(b.$1(a[r]))return r}return-1},
$if:1,
$ic:1,
$ih:1}
J.cC.prototype={
cl(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cS(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.dj.prototype={}
J.aF.prototype={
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
J.bB.prototype={
a4(a,b){var s
A.fw(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaK(b)
if(this.gaK(a)===s)return 0
if(this.gaK(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaK(a){return a===0?1/a<0:a<0},
bn(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.d(A.c3(""+a+".toInt()"))},
aE(a,b,c){if(this.a4(b,c)>0)throw A.d(A.ix(b))
if(this.a4(a,b)<0)return b
if(this.a4(a,c)>0)return c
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
X(a,b){return(a|0)===a?a/b|0:this.bX(a,b)},
bX(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.d(A.c3("Result of truncating division is "+A.u(s)+": "+A.u(a)+" ~/ "+b))},
b9(a,b){var s
if(a>0)s=this.bT(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bT(a,b){return b>31?0:a>>>b},
gE(a){return A.aq(t.o)},
$im:1,
$iar:1}
J.bz.prototype={
gaR(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
gE(a){return A.aq(t.S)},
$it:1,
$ia:1}
J.cE.prototype={
gE(a){return A.aq(t.i)},
$it:1}
J.b8.prototype={
a8(a,b,c){return a.substring(b,A.ht(b,c,a.length))},
l(a){return a},
gD(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gE(a){return A.aq(t.N)},
gm(a){return a.length},
$it:1,
$ip:1}
A.bj.prototype={
gq(a){var s=this.a
return new A.bs(s.gq(s),A.i(this).h("bs<1,2>"))},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
l(a){return this.a.l(0)}}
A.bs.prototype={
n(){return this.a.n()},
gp(){return this.$ti.y[1].a(this.a.gp())},
$iA:1}
A.aG.prototype={}
A.c6.prototype={$if:1}
A.aH.prototype={
O(a,b,c){return new A.aH(this.a,this.$ti.h("@<1,2>").C(b).C(c).h("aH<1,2,3,4>"))},
j(a,b){return this.$ti.h("4?").a(this.a.j(0,b))},
N(a,b){this.a.N(0,new A.db(this,this.$ti.h("~(3,4)").a(b)))},
gG(){var s=this.$ti
return A.eZ(this.a.gG(),s.c,s.y[2])},
gY(){var s=this.$ti
return A.eZ(this.a.gY(),s.y[1],s.y[3])},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
gM(){return this.a.gM().aL(0,new A.da(this),this.$ti.h("H<3,4>"))}}
A.db.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.da.prototype={
$1(a){var s=this.a.$ti
s.h("H<1,2>").a(a)
return new A.H(s.y[2].a(a.a),s.y[3].a(a.b),s.h("H<3,4>"))},
$S(){return this.a.$ti.h("H<3,4>(H<1,2>)")}}
A.bH.prototype={
l(a){return"LateInitializationError: "+this.a}}
A.dw.prototype={}
A.f.prototype={}
A.G.prototype={
gq(a){var s=this
return new A.ac(s,s.gm(s),A.i(s).h("ac<G.E>"))},
gt(a){return this.gm(this)===0},
aL(a,b,c){var s=A.i(this)
return new A.a1(this,s.C(c).h("1(G.E)").a(b),s.h("@<G.E>").C(c).h("a1<1,2>"))},
aG(a,b,c,d){var s,r,q,p=this
d.a(b)
A.i(p).C(d).h("1(1,G.E)").a(c)
s=p.gm(p)
for(r=b,q=0;q<s;++q){r=c.$2(r,p.L(0,q))
if(s!==p.gm(p))throw A.d(A.X(p))}return r},
aO(a){var s,r=this,q=A.f5(A.i(r).h("G.E"))
for(s=0;s<r.gm(r);++s)q.k(0,r.L(0,s))
return q}}
A.bX.prototype={
gbJ(){var s=J.b_(this.a),r=this.c
if(r==null||r>s)return s
return r},
gbU(){var s=J.b_(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.b_(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
L(a,b){var s=this,r=s.gbU()+b
if(b<0||r>=s.gbJ())throw A.d(A.el(b,s.gm(0),s,"index"))
return J.ek(s.a,r)},
cj(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.d6(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.eo(0,n):J.f2(0,n)}r=A.et(s,m.L(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.i(r,q,m.L(n,o+q))
if(m.gm(n)<l)throw A.d(A.X(p))}return r},
ci(a){return this.cj(0,!0)}}
A.ac.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=J.d6(q),o=p.gm(q)
if(r.b!==o)throw A.d(A.X(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.L(q,s);++r.c
return!0},
$iA:1}
A.aN.prototype={
gq(a){return new A.bK(J.aE(this.a),this.b,A.i(this).h("bK<1,2>"))},
gm(a){return J.b_(this.a)},
gt(a){return J.h2(this.a)}}
A.bx.prototype={$if:1}
A.bK.prototype={
n(){var s=this,r=s.b
if(r.n()){s.a=s.c.$1(r.gp())
return!0}s.a=null
return!1},
gp(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iA:1}
A.a1.prototype={
gm(a){return J.b_(this.a)},
L(a,b){return this.b.$1(J.ek(this.a,b))}}
A.ae.prototype={
gq(a){return new A.c4(J.aE(this.a),this.b,this.$ti.h("c4<1>"))}}
A.c4.prototype={
n(){var s,r
for(s=this.a,r=this.b;s.n();)if(r.$1(s.gp()))return!0
return!1},
gp(){return this.a.gp()},
$iA:1}
A.c5.prototype={
gq(a){return new A.aR(J.aE(this.a),this.$ti.h("aR<1>"))}}
A.aR.prototype={
n(){var s,r
for(s=this.a,r=this.$ti.c;s.n();)if(r.b(s.gp()))return!0
return!1},
gp(){return this.$ti.c.a(this.a.gp())},
$iA:1}
A.w.prototype={
sm(a,b){throw A.d(A.c3("Cannot change the length of a fixed-length list"))},
k(a,b){A.al(a).h("w.E").a(b)
throw A.d(A.c3("Cannot add to a fixed-length list"))},
V(a,b){A.al(a).h("c<w.E>").a(b)
throw A.d(A.c3("Cannot add to a fixed-length list"))}}
A.bT.prototype={
gm(a){return this.a.length},
L(a,b){var s=this.a
return J.ek(s,s.length-1-b)}}
A.ap.prototype={$r:"+winner(1)",$s:1}
A.ak.prototype={$r:"+(1,2)",$s:2}
A.ce.prototype={$r:"+points,winner(1,2)",$s:3}
A.bu.prototype={}
A.bt.prototype={
O(a,b,c){var s=A.i(this)
return A.f6(this,s.c,s.y[1],b,c)},
gt(a){return this.gm(this)===0},
gu(a){return this.gm(this)!==0},
l(a){return A.eu(this)},
gM(){return new A.bl(this.c6(),A.i(this).h("bl<H<1,2>>"))},
c6(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gM(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gG(),o=o.gq(o),n=A.i(s),m=n.y[1],n=n.h("H<1,2>")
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
gb5(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
K(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.K(b))return null
return this.b[this.a[b]]},
N(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gb5()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gG(){return new A.aS(this.gb5(),this.$ti.h("aS<1>"))},
gY(){return new A.aS(this.b,this.$ti.h("aS<2>"))}}
A.aS.prototype={
gm(a){return this.a.length},
gt(a){return 0===this.a.length},
gu(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.aT(s,s.length,this.$ti.h("aT<1>"))}}
A.aT.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iA:1}
A.bw.prototype={
k(a,b){A.i(this).c.a(b)
A.hf()}}
A.at.prototype={
gm(a){return this.a.length},
gt(a){return this.a.length===0},
gu(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.aT(s,s.length,this.$ti.h("aT<1>"))},
bM(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.bF(o.$ti.h("bF<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.C)(s),++q){p=s[q]
n.i(0,p,p)}o.$map=n}return n},
S(a,b){return this.bM().K(b)}}
A.cA.prototype={
A(a,b){if(b==null)return!1
return b instanceof A.b7&&this.a.A(0,b.a)&&A.eM(this)===A.eM(b)},
gD(a){return A.ev(this.a,A.eM(this),B.h,B.h)},
l(a){var s=B.a.cb([A.aq(this.$ti.c)],", ")
return this.a.l(0)+" with "+("<"+s+">")}}
A.b7.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.iQ(A.e1(this.a),this.$ti)}}
A.bV.prototype={}
A.dM.prototype={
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
A.bQ.prototype={
l(a){return"Null check operator used on a null value"}}
A.cF.prototype={
l(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cY.prototype={
l(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.du.prototype={
l(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.U.prototype={
l(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.fO(r==null?"unknown":r)+"'"},
$ian:1,
gcq(){return this},
$C:"$1",
$R:1,
$D:null}
A.cr.prototype={$C:"$0",$R:0}
A.cs.prototype={$C:"$2",$R:2}
A.cW.prototype={}
A.cV.prototype={
l(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.fO(s)+"'"}}
A.b0.prototype={
A(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.b0))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.eS(this.a)^A.bR(this.$_target))>>>0},
l(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cS(this.a)+"'")}}
A.cU.prototype={
l(a){return"RuntimeError: "+this.a}}
A.a8.prototype={
gm(a){return this.a},
gt(a){return this.a===0},
gu(a){return this.a!==0},
gG(){return new A.ab(this,A.i(this).h("ab<1>"))},
gY(){return new A.aL(this,A.i(this).h("aL<2>"))},
gM(){return new A.aa(this,A.i(this).h("aa<1,2>"))},
K(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.c7(a)},
c7(a){var s=this.d
if(s==null)return!1
return this.ai(this.b4(s,a),a)>=0},
aF(a){return new A.ab(this,A.i(this).h("ab<1>")).R(0,new A.dl(this,a))},
V(a,b){A.i(this).h("E<1,2>").a(b).N(0,new A.dk(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.c8(b)},
c8(a){var s,r,q=this.d
if(q==null)return null
s=this.b4(q,a)
r=this.ai(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.i(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.aT(s==null?q.b=q.az():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.aT(r==null?q.c=q.az():r,b,c)}else q.c9(b,c)},
c9(a,b){var s,r,q,p,o=this,n=A.i(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.az()
r=o.aI(a)
q=s[r]
if(q==null)s[r]=[o.an(a,b)]
else{p=o.ai(q,a)
if(p>=0)q[p].b=b
else q.push(o.an(a,b))}},
H(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.b6()}},
N(a,b){var s,r,q=this
A.i(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.d(A.X(q))
s=s.c}},
aT(a,b,c){var s,r=A.i(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.an(b,c)
else s.b=c},
b6(){this.r=this.r+1&1073741823},
an(a,b){var s=this,r=A.i(s),q=new A.dq(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.b6()
return q},
aI(a){return J.a6(a)&1073741823},
b4(a,b){return a[this.aI(b)]},
ai(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.P(a[r].a,b))return r
return-1},
l(a){return A.eu(this)},
az(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ier:1}
A.dl.prototype={
$1(a){var s=this.a
return J.P(s.j(0,A.i(s).c.a(a)),this.b)},
$S(){return A.i(this.a).h("n(1)")}}
A.dk.prototype={
$2(a,b){var s=this.a,r=A.i(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.i(this.a).h("~(1,2)")}}
A.dq.prototype={}
A.ab.prototype={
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
$iA:1}
A.aL.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bJ(s,s.r,s.e,this.$ti.h("bJ<1>"))}}
A.bJ.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.X(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iA:1}
A.aa.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bI(s,s.r,s.e,this.$ti.h("bI<1,2>"))}}
A.bI.prototype={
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
$iA:1}
A.bF.prototype={
aI(a){return A.iB(a)&1073741823},
ai(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.P(a[r].a,b))return r
return-1}}
A.e9.prototype={
$1(a){return this.a(a)},
$S:2}
A.ea.prototype={
$2(a,b){return this.a(a,b)},
$S:11}
A.eb.prototype={
$1(a){return this.a(A.Y(a))},
$S:3}
A.af.prototype={
l(a){return this.bb(!1)},
bb(a){var s,r,q,p,o,n=this.bK(),m=this.au(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.b(m,q)
o=m[q]
l=a?l+A.f9(o):l+A.u(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
bK(){var s,r=this.$s
while($.dU.length<=r)B.a.k($.dU,null)
s=$.dU[r]
if(s==null){s=this.bF()
B.a.i($.dU,r,s)}return s},
bF(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.en(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.i(j,q,r[s])}}return A.l(j,k)}}
A.aX.prototype={
au(){return[this.a,this.b]},
A(a,b){if(b==null)return!1
return b instanceof A.aX&&this.$s===b.$s&&J.P(this.a,b.a)&&J.P(this.b,b.b)},
gD(a){return A.ev(this.$s,this.a,this.b,B.h)}}
A.bk.prototype={
au(){return[this.a]},
A(a,b){if(b==null)return!1
return b instanceof A.bk&&this.$s===b.$s&&J.P(this.a,b.a)},
gD(a){return A.ev(this.$s,this.a,B.h,B.h)}}
A.ba.prototype={
gE(a){return B.az},
$it:1}
A.bN.prototype={}
A.cI.prototype={
gE(a){return B.aA},
$it:1}
A.bb.prototype={
gm(a){return a.length},
$ia_:1}
A.bL.prototype={$if:1,$ic:1,$ih:1}
A.bM.prototype={$if:1,$ic:1,$ih:1}
A.cJ.prototype={
gE(a){return B.aB},
$it:1}
A.cK.prototype={
gE(a){return B.aC},
$it:1}
A.cL.prototype={
gE(a){return B.aD},
$it:1}
A.cM.prototype={
gE(a){return B.aE},
$it:1}
A.cN.prototype={
gE(a){return B.aF},
$it:1}
A.cO.prototype={
gE(a){return B.aH},
$it:1}
A.cP.prototype={
gE(a){return B.aI},
$it:1}
A.bO.prototype={
gE(a){return B.aJ},
gm(a){return a.length},
$it:1}
A.cQ.prototype={
gE(a){return B.aK},
gm(a){return a.length},
$it:1}
A.ca.prototype={}
A.cb.prototype={}
A.cc.prototype={}
A.cd.prototype={}
A.ad.prototype={
h(a){return A.ck(v.typeUniverse,this,a)},
C(a){return A.fs(v.typeUniverse,this,a)}}
A.d0.prototype={}
A.d5.prototype={
l(a){return A.W(this.a,null)}}
A.d_.prototype={
l(a){return this.a}}
A.bm.prototype={}
A.cg.prototype={
gp(){var s=this.b
return s==null?this.$ti.c.a(s):s},
bS(a,b){var s,r,q
a=A.D(a)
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
o.d=null}q=o.bS(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.fm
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
o.a=A.fm
throw n
return!1}if(0>=p.length)return A.b(p,-1)
o.a=p.pop()
m=1
continue}throw A.d(A.fc("sync*"))}return!1},
cs(a){var s,r,q=this
if(a instanceof A.bl){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.k(r,q.a)
q.a=s
return 2}else{q.d=J.aE(a)
return 2}},
$iA:1}
A.bl.prototype={
gq(a){return new A.cg(this.a(),this.$ti.h("cg<1>"))}}
A.aU.prototype={
gq(a){var s=this,r=new A.c7(s,s.r,A.i(s).h("c7<1>"))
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
return t.g.a(r[b])!=null}else return this.bG(b)},
bG(a){var s=this.d
if(s==null)return!1
return this.b2(s[this.aZ(a)],a)>=0},
k(a,b){var s,r,q=this
A.i(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.aU(s==null?q.b=A.eC():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.aU(r==null?q.c=A.eC():r,b)}else return q.bv(b)},
bv(a){var s,r,q,p=this
A.i(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.eC()
r=p.aZ(a)
q=s[r]
if(q==null)s[r]=[p.aA(a)]
else{if(p.b2(q,a)>=0)return!1
q.push(p.aA(a))}return!0},
H(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.aY()}},
aU(a,b){A.i(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.aA(b)
return!0},
aY(){this.r=this.r+1&1073741823},
aA(a){var s,r=this,q=new A.d4(A.i(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.aY()
return q},
aZ(a){return J.a6(a)&1073741823},
b2(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.P(a[r].a,b))return r
return-1}}
A.d4.prototype={}
A.c7.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.d(A.X(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iA:1}
A.dr.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:12}
A.v.prototype={
gq(a){return new A.ac(a,a.length,A.al(a).h("ac<v.E>"))},
L(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gt(a){return a.length===0},
gu(a){return a.length!==0},
k(a,b){var s
A.al(a).h("v.E").a(b)
s=a.length
this.sm(a,s+1)
if(!(s<a.length))return A.b(a,s)
a[s]=b},
V(a,b){var s,r,q
A.al(a).h("c<v.E>").a(b)
s=a.length
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.C)(b),++q){this.k(a,b[q]);++s}},
l(a){return A.em(a,"[","]")}}
A.q.prototype={
O(a,b,c){var s=A.i(this)
return A.f6(this,s.h("q.K"),s.h("q.V"),b,c)},
N(a,b){var s,r,q,p=A.i(this)
p.h("~(q.K,q.V)").a(b)
for(s=this.gG(),s=s.gq(s),p=p.h("q.V");s.n();){r=s.gp()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
gM(){return this.gG().aL(0,new A.ds(this),A.i(this).h("H<q.K,q.V>"))},
gm(a){var s=this.gG()
return s.gm(s)},
gt(a){var s=this.gG()
return s.gt(s)},
gu(a){var s=this.gG()
return s.gu(s)},
gY(){return new A.c8(this,A.i(this).h("c8<q.K,q.V>"))},
l(a){return A.eu(this)},
$iE:1}
A.ds.prototype={
$1(a){var s=this.a,r=A.i(s)
r.h("q.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("q.V").a(s)
return new A.H(a,s,r.h("H<q.K,q.V>"))},
$S(){return A.i(this.a).h("H<q.K,q.V>(q.K)")}}
A.dt.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.u(a)
r.a=(r.a+=s)+": "
s=A.u(b)
r.a+=s},
$S:4}
A.c8.prototype={
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
gq(a){var s=this.a,r=s.gG()
return new A.c9(r.gq(r),s,this.$ti.h("c9<1,2>"))}}
A.c9.prototype={
n(){var s=this,r=s.a
if(r.n()){s.c=s.b.j(0,r.gp())
return!0}s.c=null
return!1},
gp(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iA:1}
A.cl.prototype={}
A.b9.prototype={
O(a,b,c){return this.a.O(0,b,c)},
j(a,b){return this.a.j(0,b)},
N(a,b){this.a.N(0,A.i(this).h("~(1,2)").a(b))},
gt(a){var s=this.a
return s.gt(s)},
gu(a){var s=this.a
return s.gu(s)},
gm(a){var s=this.a
return s.gm(s)},
gG(){return this.a.gG()},
l(a){return this.a.l(0)},
gY(){return this.a.gY()},
gM(){return this.a.gM()},
$iE:1}
A.aQ.prototype={
O(a,b,c){return new A.aQ(this.a.O(0,b,c),b.h("@<0>").C(c).h("aQ<1,2>"))}}
A.ax.prototype={
gt(a){return this.gm(this)===0},
gu(a){return this.gm(this)!==0},
V(a,b){var s
for(s=J.aE(A.i(this).h("c<1>").a(b));s.n();)this.k(0,s.gp())},
c_(a){var s
for(s=a.gq(a);s.n();)if(!this.S(0,s.gp()))return!1
return!0},
ga7(a){var s,r=this
if(r.gm(r)>1)throw A.d(A.f1())
s=r.gq(r)
if(!s.n())throw A.d(A.by())
return s.gp()},
l(a){return A.em(this,"{","}")},
$if:1,
$ic:1,
$iaP:1}
A.cf.prototype={}
A.bn.prototype={}
A.d2.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.bP(b):s}},
gm(a){return this.b==null?this.c.a:this.a9().length},
gt(a){return this.gm(0)===0},
gu(a){return this.gm(0)>0},
gG(){if(this.b==null){var s=this.c
return new A.ab(s,A.i(s).h("ab<1>"))}return new A.d3(this)},
gY(){var s,r=this
if(r.b==null){s=r.c
return new A.aL(s,A.i(s).h("aL<2>"))}return A.f7(r.a9(),new A.dQ(r),t.N,t.z)},
N(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.N(0,b)
s=o.a9()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.dY(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.d(A.X(o))}},
a9(){var s=t.k.a(this.c)
if(s==null)s=this.c=A.e(Object.keys(this.a),t.s)
return s},
bP(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.dY(this.a[a])
return this.b[a]=s}}
A.dQ.prototype={
$1(a){return this.a.j(0,A.Y(a))},
$S:3}
A.d3.prototype={
gm(a){return this.a.gm(0)},
L(a,b){var s=this.a
if(s.b==null)s=s.gG().L(0,b)
else{s=s.a9()
if(!(b>=0&&b<s.length))return A.b(s,b)
s=s[b]}return s},
gq(a){var s=this.a
if(s.b==null){s=s.gG()
s=s.gq(s)}else{s=s.a9()
s=new J.aF(s,s.length,A.x(s).h("aF<1>"))}return s}}
A.ct.prototype={}
A.cv.prototype={}
A.bG.prototype={
l(a){var s=A.cw(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.cG.prototype={
l(a){return"Cyclic error in JSON stringify"}}
A.dm.prototype={
c2(a,b){var s=A.ip(a,this.gc3().a)
return s},
c4(a,b){var s=A.hD(a,this.gc5().b,null)
return s},
gc5(){return B.a5},
gc3(){return B.a4}}
A.dp.prototype={}
A.dn.prototype={}
A.dS.prototype={
bp(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.p.a8(a,r,q)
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
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.p.a8(a,r,q)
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
break}}else if(p===34||p===92){if(q>r)s.a+=B.p.a8(a,r,q)
r=q+1
o=A.R(92)
s.a+=o
o=A.R(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.p.a8(a,r,m)},
ao(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.d(new A.cG(a,null))}B.a.k(s,a)},
aj(a){var s,r,q,p,o=this
if(o.bo(a))return
o.ao(a)
try{s=o.b.$1(a)
if(!o.bo(s)){q=A.f3(a,null,o.gb7())
throw A.d(q)}q=o.a
if(0>=q.length)return A.b(q,-1)
q.pop()}catch(p){r=A.eT(p)
q=A.f3(a,r,o.gb7())
throw A.d(q)}},
bo(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.l.l(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bp(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.ao(a)
q.cn(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return!0}else if(t.G.b(a)){q.ao(a)
r=q.co(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return r}else return!1},
cn(a){var s,r=this.c
r.a+="["
if(J.h3(a)){if(0>=a.length)return A.b(a,0)
this.aj(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.aj(a[s])}}r.a+="]"},
co(a){var s,r,q,p,o,n,m=this,l={}
if(a.gt(a)){m.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.et(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.N(0,new A.dT(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bp(A.Y(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.b(r,n)
m.aj(r[n])}p.a+="}"
return!0}}
A.dT.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.i(s,r.a++,a)
B.a.i(s,r.a++,b)},
$S:4}
A.dR.prototype={
gb7(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.cZ.prototype={
l(a){return this.a1()},
$ib4:1}
A.z.prototype={}
A.co.prototype={
l(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cw(s)
return"Assertion failed"}}
A.c0.prototype={}
A.am.prototype={
gar(){return"Invalid argument"+(!this.a?"(s)":"")},
gaq(){return""},
l(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.u(p),n=s.gar()+q+o
if(!s.a)return n
return n+s.gaq()+": "+A.cw(s.gaJ())},
gaJ(){return this.b}}
A.bf.prototype={
gaJ(){return A.dX(this.b)},
gar(){return"RangeError"},
gaq(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.u(q):""
else if(q==null)s=": Not greater than or equal to "+A.u(r)
else if(q>r)s=": Not in inclusive range "+A.u(r)+".."+A.u(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.u(r)
return s}}
A.cz.prototype={
gaJ(){return A.D(this.b)},
gar(){return"RangeError"},
gaq(){if(A.D(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.c2.prototype={
l(a){return"Unsupported operation: "+this.a}}
A.cX.prototype={
l(a){return"UnimplementedError: "+this.a}}
A.bh.prototype={
l(a){return"Bad state: "+this.a}}
A.cu.prototype={
l(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cw(s)+"."}}
A.bW.prototype={
l(a){return"Stack Overflow"},
$iz:1}
A.dO.prototype={
l(a){return"Exception: "+this.a}}
A.dd.prototype={
l(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException"
return r}}
A.c.prototype={
aL(a,b,c){var s=A.i(this)
return A.f7(this,s.C(c).h("1(c.E)").a(b),s.h("c.E"),c)},
R(a,b){var s
A.i(this).h("n(c.E)").a(b)
for(s=this.gq(this);s.n();)if(b.$1(s.gp()))return!0
return!1},
gm(a){var s,r=this.gq(this)
for(s=0;r.n();)++s
return s},
gt(a){return!this.gq(this).n()},
gu(a){return!this.gt(this)},
gI(a){var s=this.gq(this)
if(!s.n())throw A.d(A.by())
return s.gp()},
L(a,b){var s,r
A.ey(b,"index")
s=this.gq(this)
for(r=b;s.n();){if(r===0)return s.gp();--r}throw A.d(A.el(b,b-r,this,"index"))},
l(a){return A.hn(this,"(",")")}}
A.H.prototype={
l(a){return"MapEntry("+A.u(this.a)+": "+A.u(this.b)+")"}}
A.bP.prototype={
gD(a){return A.o.prototype.gD.call(this,0)},
l(a){return"null"}}
A.o.prototype={$io:1,
A(a,b){return this===b},
gD(a){return A.bR(this)},
l(a){return"Instance of '"+A.cS(this)+"'"},
gE(a){return A.iJ(this)},
toString(){return this.l(this)}}
A.bi.prototype={
gm(a){return this.a.length},
l(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ihv:1}
A.d1.prototype={
a_(a){if(a<=0||a>4294967296)throw A.d(A.fa(u.c+a))
return Math.random()*a>>>0},
F(){return Math.random()},
$iew:1}
A.aW.prototype={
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
l.W()
l.W()
l.W()
l.W()},
W(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.d.X(o-n+(q-p)+(m-r),4294967296)>>>0},
a_(a){var s,r,q,p=this
if(a<=0||a>4294967296)throw A.d(A.fa(u.c+a))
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
$iew:1}
A.ai.prototype={
a1(){return"AiLevel."+this.b}}
A.cq.prototype={}
A.bZ.prototype={
bf(a,b){var s,r,q,p,o,n=this
n.e=b
s=a.a
r=a.b
q=s.bk(r)
if(q.length===0)throw A.d(A.fc("no legal action for "+r))
if(s.dx){s=t.hc
p=new A.ae(new A.c5(q,s),s.h("n(c.E)").a(new A.dE()),s.h("ae<c.E>"))
return p.L(0,n.c.a_(p.gm(0)))}o=s.w
A:{if(B.i===o){s=n.bH(a)
break A}if(B.j===o){s=n.aV(a,q)
break A}s=n.bN(a,q)
break A}return s},
c1(a){return this.bf(a,null)},
gaa(){switch(this.b.a){case 0:var s=0
break
case 1:s=40
break
case 2:s=220
break
default:s=null}return s},
bH(a){var s,r,q,p,o,n,m=this,l=m.b
if(l===B.n){l=a.b
return m.c.F()<0.6?new A.I(l):new A.Q(l)}s=m.a6(a,m.gaa())
if(l===B.o){l=(B.d.B(a.a.f+1,4)&1)===0?B.b:B.c
l=l===((a.b&1)===0?B.b:B.c)}else l=!1
if(l)s-=0.08
l=a.a
r=l.b
q=r.f
p=B.a.gI(r.d)
o=a.b
n=((o&1)===0?B.b:B.c)===B.b?B.c:B.b
n=l.d.j(0,n)
n.toString
if(n+p>=r.r)return new A.I(o)
return s>(q-p)/(2*q)+m.a2(0.08)?new A.I(o):new A.Q(o)},
aV(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=B.a.R(t.U.a(b),new A.dy()),f=h.b
if(f===B.n){s=h.ba(a)
if(s===!1)return new A.Q(a.b)
if(s===!0)return new A.I(a.b)
r=h.c.F()
if(g&&r<0.05)return new A.N(a.b)
f=a.b
return r<B.l.aE(0.65,0.1,0.95)?new A.I(f):new A.Q(f)}q=a.a
p=q.cy
p.toString
o=q.b
n=o.d
m=q.ay
if(!(m<5))return A.b(n,m)
l=n[m]
p=p.b
if(!(p<5))return A.b(n,p)
k=n[p]
n=h.a6(a,h.gaa())
f=f===B.o
if(f)p=p>=2?0.12:0
else p=0.08
j=n-p
p=a.b
n=((p&1)===0?B.b:B.c)===B.b?B.c:B.b
n=q.d.j(0,n)
n.toString
if(n+l>=o.r)return g&&j>0.7?new A.N(p):new A.I(p)
if(g&&j>0.78+h.a2(0.05))return new A.N(p)
i=f&&j>0.2&&h.c.F()<0.06
return(2*j-1)*k>-l+h.a2(0.3)||i?new A.I(p):new A.Q(p)},
ba(a){var s=this.a6(a,40)
if(s<=0.001)return!1
if(s>=0.999)return!0
return null},
bN(a,b){t.U.a(b)
if(B.a.R(b,new A.dB())&&this.bY(a))return new A.N(a.b)
return this.bE(a,b)},
bY(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=a.b,f=(g&1)===0?B.b:B.c,e=a.a
f=e.d.j(0,f)
f.toString
s=e.b
if(f+e.gaf()>=s.r)return!1
f=e.as
r=t.n
q=A.l(f,r).length===0
p=e.Q
o=t.F
n=A.l(p,o).length===0?null:B.a.gbj(A.l(p,o))
m=q&&n!=null&&n.b!=null&&n.c===g
switch(h.b.a){case 0:if(h.ba(a)===!1)return!1
return h.c.F()<B.l.aE(0.08,0.01,0.5)
case 1:if(m)return h.c.F()<0.01
return h.a6(a,h.gaa())>0.72+h.a2(0.06)||h.c.F()<0.03
case 2:if(m)return h.c.F()<0.01
l=B.a.aG(A.l(f,r),-2,new A.dC(a),t.S)
g=A.e([],t.Y)
if(!q){for(f=a.gT(),r=f.length,k=0;k<r;++k){j=f[k]
if(s.v(j,e.z)>l)g.push(j)}q=!1}i=h.a6(a,h.gaa())
if(g.length!==0&&a.gT().length>1)for(f=g.length,k=0;k<g.length;g.length===f||(0,A.C)(g),++k)i=Math.max(i,h.cm(a,g[k],h.gaa()))
if(i>0.9&&a.gT().length>1)if(!(g.length!==0&&a.gT().length===2)&&h.c.F()<0.8)return!1
if(A.l(p,o).length===0&&q){if(i>0.85+h.a2(0.03))return h.c.F()<0.35
if(B.a.bg(a.gT(),new A.dD(a)))return h.c.F()<0.3
return!1}if(i>0.62+h.a2(0.03))return!0
return A.l(p,o).length!==0&&i<0.3&&h.c.F()<0.04}},
a2(a){return(this.c.F()*2-1)*a},
bE(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
t.U.a(b)
s=a.gT()
r=e.b
q=r===B.n
if(q&&e.c.F()<0.55){r=s.length
q=e.c.a_(r)
if(!(q>=0&&q<r))return A.b(s,q)
return new A.J(s[q],!1,a.b)}p=e.e
if(p!=null&&s.length>1&&!q){r=A.aj(s,t.L)
B.a.bq(r,new A.dA(a))
r=p==="help"?B.a.gbj(r):B.a.gI(r)
return new A.J(r,!1,a.b)}r=r===B.o
if(r&&s.length>1)o=e.by(a)
else{q=A.e([],t.t)
for(n=s.length,m=a.a,l=m.b,k=0;k<n;++k)q.push(l.v(s[k],m.z))
j=A.e([],t.v)
for(i=A.l(m.as,t.n),h=i.length,k=0;k<h;++k){g=i[k]
f=g.c?-1:l.v(g.b,m.z)
j.push(new A.ak(g.a,f))}l=A.e([],t.w)
for(m=A.l(m.Q,t.F),i=m.length,k=0;k<i;++k)l.push(m[k].b)
q=A.eO(q,j,l,a.b)
if(!(q>=0&&q<n))return A.b(s,q)
o=s[q]}if(r&&a.a.gae()&&s.length>1&&A.ff(a)&&e.bD(a,o)&&e.c.F()<0.5)return new A.J(o,!0,a.b)
q=!1
if(r){r=a.a
if(r.gae())if(A.l(r.as,t.n).length===0){n=r.Q
m=t.F
if(A.l(n,m).length===1){q=B.a.gI(A.l(n,m))
n=(a.b&1)===0?B.b:B.c
r=q.b===n&&s.length>1&&A.ff(a)&&r.b.v(o,r.z)<10&&e.a6(a,120)>0.9}else r=q}else r=q
else r=q}else r=q
if(r)return new A.J(o,!0,a.b)
return new A.J(o,!1,a.b)},
bD(a,b){var s,r,q,p,o,n,m,l=a.a,k=l.as,j=t.n
if(A.l(k,j).length===0)return!1
for(k=A.l(k,j),j=k.length,s=a.b,r=-1,q=-1,p=0;p<j;++p){o=k[p]
n=o.c?-1:l.b.v(o.b,l.z)
m=(o.a&1)===0?B.b:B.c
if(m===((s&1)===0?B.b:B.c))r=Math.max(r,n)
else q=Math.max(q,n)}return B.d.gaR(B.d.a4(Math.max(r,l.b.v(b,l.z)),q))===B.d.gaR(B.d.a4(r,q))},
by(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a6.gT(),a5=A.e([],t.t)
for(s=a4.length,r=a6.a,q=r.b,p=0;p<s;++p)a5.push(q.v(a4[p],r.z))
o=A.e([],t.v)
for(n=r.as,m=t.n,l=A.l(n,m),k=l.length,p=0;p<k;++p){j=l[p]
i=j.c?-1:q.v(j.b,r.z)
o.push(new A.ak(j.a,i))}l=a6.b
k=A.e([],t.w)
for(i=r.Q,h=t.F,g=A.l(i,h),f=g.length,p=0;p<f;++p)k.push(g[p].b)
a5=A.eO(a5,o,k,l)
if(!(a5>=0&&a5<s))return A.b(a4,a5)
e=a4[a5]
d=new A.dz(this,a6,this.c.a_(1073741824))
c=A.l(i,h).length===0?null:B.a.gI(A.l(i,h))
b=!1
if(c!=null){a5=c.b
if(a5!=null)a5=a5===((l&1)===0?B.b:B.c)
else a5=!0
if(a5){if(A.l(n,m).length!==0){a5=(l&1)===0?B.b:B.c
a5=r.d.j(0,a5)
a5.toString
a5=a5+r.gaf()>=q.r}else a5=b
b=a5}}a5=d.$1(e)
o=b?0:0.005
if(typeof a5!=="number")return a5.cp()
a=a5+o
for(a0=e,p=0;p<s;++p){a1=a4[p]
if(a1.A(0,e))continue
a2=d.$1(a1)
if(!(a2>a+1e-9))a3=b&&Math.abs(a2-a)<1e-9&&q.v(a1,r.z)>q.v(a0,r.z)
else a3=!0
if(a3){a=a2
a0=a1}}return a0},
aQ(c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null
if(c6<=0)return 0.5
s=c5==null?this.c:c5
r=c3.gcc()
q=A.e([],t.Y)
for(p=$.ei(),o=p.length,n=0;n<o;++n){m=p[n]
if(!r.S(0,m))q.push(m)}p=c3.b
l=B.d.B(p+2,4)
k=c3.gaM()
if(k!=null){o=k.length
j=c3.a.x
if(!(l<j.length))return A.b(j,l)
i=o===A.l(j[l],t.L).length}else i=!1
if(this.b===B.o){o=c3.a
j=o.cy
if(j==null)j=c2
else j=(j.a&1)===0?B.b:B.c
h=(p&1)===0
if(j!==((h?B.b:B.c)===B.b?B.c:B.b)){o=o.ch
o=o===((h?B.b:B.c)===B.b?B.c:B.b)
g=o}else g=!0}else g=!1
o=c3.a
j=o.cy
if(j==null)h=c2
else h=(j.a&1)===0?B.b:B.c
f=(p&1)===0
e=h===((f?B.b:B.c)===B.b?B.c:B.b)?j.a:c2
if(e==null)d=1.8
else{j=this.a
if(j==null)j=c2
else{if(e>>>0!==e||e>=j.length)return A.b(j,e)
j=j[e]}d=j==null?1.8:j}for(j=o.b,h=c4==null,c=o.Q,b=t.F,a=t.w,a0=o.as,a1=t.n,a2=t.v,a3=t.bW,a4=p+1,a5=l+1,a6=0,a7=0,a8=0;a8<c6;++a8){a9={}
B.a.al(q,s)
a9.a=0
b0=A.hs(4,new A.dF(a9,c3,l,k,q),a3)
b1=1
if(g)for(b2=[B.d.B(a4,4),B.d.B(a5,4)],n=0;n<2;++n){b3=b2[n]
if(!(b3>=0&&b3<4))return A.b(b0,b3)
b4=b0[b3]
b5=b4.length
b6=0
for(;b6<b5;++b6)if(b4[b6]>=8)b1*=d}b2=A.e([],a2)
b7=A.a0(a0,!1,a1)
b7.$flags=3
b4=b7
b5=b4.length
n=0
for(;n<b5;++n){b8=b4[n]
b9=b8.c?-1:j.v(b8.b,o.z)
b2.push(new A.ak(b8.a,b9))}b4=A.e([],a)
b7=A.a0(c,!1,b)
b7.$flags=3
b5=b7
b9=b5.length
n=0
for(;n<b9;++n)b4.push(b5[n].b)
c0=h?c2:new A.ak(p,j.v(c4,o.z))
a7+=b1
if(i){b5=o.at
a6+=b1*A.iy(b2,c0,b0,b4,f?B.b:B.c,b5)
continue}c1=A.iY(b2,c0,b0,b4,o.at)
if(c1===(f?B.b:B.c))a6+=b1
else if(c1==null)a6+=b1/2}return a6/a7},
a6(a,b){return this.aQ(a,null,null,b)},
cm(a,b,c){return this.aQ(a,b,null,c)}}
A.dE.prototype={
$1(a){return!t.D.a(a).c},
$S:13}
A.dy.prototype={
$1(a){return t.M.a(a) instanceof A.N},
$S:0}
A.dB.prototype={
$1(a){return t.M.a(a) instanceof A.N},
$S:0}
A.dC.prototype={
$2(a,b){return Math.max(A.D(a),this.a.a.aS(t.n.a(b)))},
$S:14}
A.dD.prototype={
$1(a){var s=this.a.a
return s.b.v(t.L.a(a),s.z)<=3},
$S:5}
A.dA.prototype={
$2(a,b){var s,r=t.L
r.a(a)
r.a(b)
r=this.a.a
s=r.b
return B.d.a4(s.v(a,r.z),s.v(b,r.z))},
$S:15}
A.dz.prototype={
$1(a){var s=new A.aW()
s.ac(this.c)
return this.a.aQ(this.b,a,s,160)},
$S:16}
A.dF.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(a===i.b){s=A.e([],t.t)
for(r=i.gT(),q=r.length,i=i.a,p=i.b,o=0;o<q;++o)s.push(p.v(r[o],i.z))
return s}if(a===j.c){s=j.d
n=s==null?B.t:s}else n=B.t
i=i.a
s=i.x
if(!(a<s.length))return A.b(s,a)
m=A.l(s[a],t.L).length-n.length
s=A.e([],t.t)
for(r=n.length,q=i.b,o=0;o<n.length;n.length===r||(0,A.C)(n),++o)s.push(q.v(n[o],i.z))
for(r=j.e,p=j.a,l=0;l<m;++l){k=p.a+l
if(!(k>=0&&k<r.length))return A.b(r,k)
s.push(q.v(r[k],i.z))}p.a+=m
return s},
$S:17}
A.dZ.prototype={
$3(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
t.gD.a(a4)
t.gP.a(a6)
s=A.eN(a6)
if(s!=null){r=s.a
if(r==null)r=0.5
else r=r===a3.a?1:0
return r}r=a4.length
if(r===4){q={}
p=q.a=-2
for(o=0;o<r;++o,p=n){n=Math.max(p,a4[o].b)
q.a=n}r=A.x(a4)
p=r.h("ae<1>")
m=A.aj(new A.ae(a4,r.h("n(1)").a(new A.e_(q)),p),p.h("c.E"))
r=A.x(m)
l=new A.a1(m,r.h("B(1)").a(new A.e0()),r.h("a1<1,B>")).aO(0)
r=B.a.gI(m)
p=A.aj(a6,t.l)
p.push(l.a===1?l.ga7(0):null)
return a3.$3(B.ab,r.a,p)}r=a3.b
if(!(a5>=0&&a5<4))return A.b(r,a5)
k=r[a5]
if(k.length===0)return 0.5
r=(a5&1)===0?B.b:B.c
j=r===a3.a
i=A.cH(t.S)
for(r=a5+1,p=A.x(k).c,h=t.R,g=a3.c,f=g!=null,e=a3.d,d=a3.e,c=k.$flags|0,b=null,a=0;a<k.length;++a){a0=k[a]
if(!i.k(0,a0))continue
if(f&&a4.length===e.length&&a6.length===d.length&&a5===g.a&&a0!==g.b)continue
B.a.bm(k,a)
a1=A.aj(a4,h)
a1.push(new A.ak(a5,a0))
a2=a3.$3(a1,B.d.B(r,4),a6)
p.a(a0)
c&1&&A.aD(k,"insert",2)
a1=k.length
if(a>a1)A.Z(A.ex(a,null))
k.splice(a,0,a0)
if(b!=null)a1=j?a2>b:a2<b
else a1=!0
if(a1)b=a2
if(j?b===1:b===0)break}return b==null?0.5:b},
$S:18}
A.e_.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.e0.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.ef.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.eg.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.e8.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o<s[q])q=p}return q},
$S:8}
A.e7.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o>s[q])q=p}return q},
$S:8}
A.a3.prototype={
a1(){return"Suit."+this.b}}
A.S.prototype={
a1(){return"Rank."+this.b}}
A.y.prototype={
gah(){var s=this.b.b
if(0>=s.length)return A.b(s,0)
return this.a.c+s[0]},
A(a,b){if(b==null)return!1
return b instanceof A.y&&b.a===this.a&&b.b===this.b},
gD(a){return this.a.a*4+this.b.a},
l(a){return this.gah()}}
A.d8.prototype={
$1(a){var s=this.a
return t.gs.a(a).c===B.p.a8(s,0,s.length-1)},
$S:19}
A.d9.prototype={
$1(a){var s,r,q,p=t._.a(a).b
if(0>=p.length)return A.b(p,0)
p=p[0]
s=this.a
r=s.length
q=r-1
if(!(q>=0))return A.b(s,q)
return p===s[q]},
$S:20}
A.e3.prototype={
$1(a){return t.E.a(a) instanceof A.aI},
$S:21}
A.e5.prototype={
$2(a,b){var s,r
t.H.a(a)
for(s=this.a,r=0;r<4;++r)if(((r&1)===0?B.b:B.c)===a)s.j(0,r).k(0,b)},
$S:22}
A.e4.prototype={
$1(a){return t.L.a(a).a===B.P},
$S:5}
A.cy.prototype={
bt(a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4="s"
if(a3.a){if(a8.length===0)B.a.k(a3.y,B.al)
a3.b=!0
s=A.aj($.ei(),t.L)
r=a3.f
q=new A.aW()
q.ac((r^625341585)>>>0)
B.a.al(s,q)
a3.c=A.eA(s,0,A.iz(20,"count",t.S),A.x(s).c).ci(0)
s=a3.e
a3.Q=A.c_(3,s,(r^1540483477)>>>0)
p=r
r=s
s=p}else{s=a3.e
r=a3.f
a3.Q=A.c_(a3.r,s,r)
p=r
r=s
s=p}for(q=a8.length,o=a3.y,n=t.f,m=a3.r,l=a3.as,k=l.a,j=a3.ch,i=t.F,h=t.S,g=t.N,f=a3.ax,e=a3.d,d=0;d<a8.length;a8.length===q||(0,A.C)(a8),++d){c=n.a(a8[d])
b=c.j(0,"t")
a=J.aC(b)
if(!a.A(b,"draw"))if(a.A(b,"pick")){a=c.j(0,a4)
a.toString
A.D(a)
a0=c.j(0,"i")
a0.toString
e.i(0,a,A.D(a0))
if(e.a===4){a=a3.av()
a3.b=!1
a3.Q=A.c_(a,r,s)
k.H(0)
l.b=null
l.d=l.c=!1
a3.at=0}}else if(a.A(b,"draw-end")){a=a3.aX()
if(a==null)a=m
a3.b=!1
a3.Q=A.c_(a,r,s)
k.H(0)
l.b=null
l.d=l.c=!1
a3.at=0}else if(a.A(b,"next")){a=a3.Q
a===$&&A.r()
a.am()
f.H(0)
a3.cx=a3.ay=!1}else if(a.A(b,"show")){a=a3.Q
a===$&&A.r()
a0=c.j(0,a4)
a0.toString
a.ak(A.D(a0))}else if(a.A(b,"ready")){a=c.j(0,a4)
a.toString
f.k(0,A.D(a))}else if(a.A(b,"reveal-end"))a3.ay=!0
else if(a.A(b,"bots-reveal"))a3.cx=!0
else if(a.A(b,"signal")){a=a3.Q
a===$&&A.r()
a0=a.r
a1=A.a0(a.Q,!1,i)
a1.$flags=3
a0=""+a0+"-"+a1.length
a=j.j(0,a0)
if(a==null){a=A.k(h,g)
j.i(0,a0,a)}a0=c.j(0,a4)
a0.toString
A.D(a0)
a2=c.j(0,"k")
a2.toString
a.i(0,a0,A.Y(a2))}else if(a.A(b,"suggest")){a=c.j(0,a4)
a.toString
A.D(a)
a0=c.j(0,"a")
a0.toString
a3.aB(a,A.Y(a0))}else if(J.P(c.j(0,"t"),"forfeit")){if(a3.b){a3.b=!1
a3.Q=A.c_(m,r,s)
k.H(0)
l.b=null
l.d=l.c=!1
a3.at=0}a=a3.Q
a===$&&A.r()
a0=c.j(0,a4)
a0.toString
a.ab((A.D(a0)&1)===0?B.b:B.c)}else{a=a3.Q
a===$&&A.r()
a.a3(A.fF(c))}B.a.k(o,c)}if(!a3.b){s=a3.Q
s===$&&A.r()
s=s.e
l.a3(A.eA(s,a3.at,null,A.x(s).c))}s=a3.Q
s===$&&A.r()
a3.at=s.e.length},
av(){var s,r,q,p,o=this.d,n=A.i(o),m=new A.ab(o,n.h("ab<1>")).gI(0)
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
b1(a,b,c){var s,r,q,p,o,n=this,m=n.c.length,l=n.d,k=t.S,j=A.bv(l,k,k),i=b==null
if(i||c)k=B.ag
else{k=A.k(k,t.L)
for(s=new A.aa(l,A.i(l).h("aa<1,2>")).gq(0);s.n();){r=s.d
q=r.a
p=n.c
o=r.b
if(!(o>=0&&o<p.length))return A.b(p,o)
k.i(0,q,p[o])}}s=!1
if(n.b)if(i){i=n.w
if(!(a>=0&&a<i.length))return A.b(i,a)
l=i[a]==null&&!l.K(a)}else l=s
else l=s
return new A.dc(m,j,k,b,c,l)},
bI(a){return this.b1(a,null,!1)},
b0(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i
t.p.a(a)
for(s=this.gag(),r=s.length,q=t.S,p=t.N,o=t.H,n=t.O,m=0;m<s.length;s.length===r||(0,A.C)(s),++m){l=s[m]
k=a.j(0,l)
if(k==null){k=A.e([],n)
a.i(0,l,k)}j=this.Q
j===$&&A.r()
i=A.T([B.b,0,B.c,0],o,q)
J.ej(k,A.fe(j,l,!1,!1,!1,b,this.b1(l,c,d),new A.df(),null,null,!1,B.f,B.f,new A.bY(A.k(q,p),i)))}},
b_(a,b){return this.b0(a,b,null,!1)},
aW(a){var s,r=this
r.b=!1
r.Q=A.c_(a,r.e,r.f)
s=r.as
s.a.H(0)
s.b=null
s.d=s.c=!1
r.at=0},
aX(){var s,r,q,p,o,n,m=this,l=m.d
if(!B.a.R(m.gag(),l.gc0()))return null
s=new A.aW()
s.ac(m.f)
for(r=t.t,q=0;q<4;++q){if(l.K(q))continue
p=A.e([],r)
for(o=0;o<m.c.length;++o)if(!l.aF(o))p.push(o)
n=s.a_(p.length)
if(!(n>=0&&n<p.length))return A.b(p,n)
l.i(0,q,p[n])}return m.av()},
bV(a){var s
if(a<0){return A.b(B.B,a)
s=B.B[a]}else s=B.z
return s},
gb8(){var s,r,q,p,o,n=A.e([],t.eQ)
for(s=this.w,r=s.length,q=0;q<4;++q){if(!(q<r))return A.b(s,q)
p=s[q]
A:{if(p==null){o=1.8
break A}if(B.n===p){o=1
break A}o=B.l.aE(1.8,1,2.4)
break A}n.push(o)}return n},
ca(a){var s
A.D(a)
s=this.w
if(!(a>=0&&a<s.length))return A.b(s,a)
return s[a]==null},
gag(){var s,r,q,p=A.e([],t.t)
for(s=this.w,r=s.length,q=0;q<4;++q){if(!(q<r))return A.b(s,q)
if(s[q]==null)p.push(q)}return p},
aw(a){var s,r=this.Q
r===$&&A.r()
if(r.w!==B.e||r.dx)return!1
s=B.d.B(a-(B.d.B(r.ax+3,4)+1)+4,4)
if(s<2)return!1
if(A.l(r.as,t.n).length<=s-2){r=this.Q
r=this.ch.j(0,""+r.r+"-"+A.l(r.Q,t.F).length)
r=r==null?null:r.K(a)
r=r!==!0}else r=!1
return r},
bz(a){var s,r,q,p,o,n,m,l,k=this
t.p.a(a)
s=k.Q
s===$&&A.r()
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
n=new A.a1(s,q.h("a(1)").a(new A.de(k)),q.h("a1<1,a>")).aG(0,-1,B.R,o)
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
k.J(a,0)},
gad(){var s,r=this.Q
r===$&&A.r()
s=r.cy
if(r.w!==B.j||s==null)return null
return""+r.r+"-"+s.b},
be(a){var s,r,q,p=this,o=p.gad(),n=p.Q
n===$&&A.r()
s=n.cy
r=!1
if(o!=null)if(s!=null){q=p.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(q[a]==null){q=(a&1)===0?B.b:B.c
if(q!==((s.a&1)===0?B.b:B.c))if(a!==n.ga0()){n=p.CW.j(0,o)
n=n==null?null:n.K(a)
n=n!==!0}else n=r
else n=r}else n=r}else n=r
else n=r
return n},
bW(a){var s=this.Q
s===$&&A.r()
s=s.cy
s.toString
A:{if("accept"===a){s="Joga!"
break A}if("fold"===a){s="Corre!"
break A}s=s.b
if(!(s<4))return A.b(B.A,s)
s=B.A[s]+"!"
break A}return s},
aB(a,b){var s,r=this.CW,q=this.gad()
q.toString
s=r.j(0,q)
if(s==null){s=A.k(t.S,t.N)
r.i(0,q,s)
r=s}else r=s
r.i(0,a,this.bW(b))},
bA(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.p.a(a)
s=h.gad()
r=h.Q
r===$&&A.r()
q=r.cy
if(s==null||q==null)return
p=r.ga0()
if(p!=null){r=h.w
if(p>>>0!==p||p>=r.length)return A.b(r,p)
r=r[p]!=null}else r=!0
if(r)return
o=B.d.B(p+2,4)
r=h.w
if(!(o<r.length))return A.b(r,o)
if(r[o]!=null){n=h.CW.j(0,s)
n=n==null?null:n.K(o)
n=n===!0}else n=!0
if(n)return
r=r[o]
r.toString
n=h.bV(o)
m=h.gb8()
l=h.Q
k=l.cy
k.toString
j=A.e([new A.I(o),new A.Q(o)],t.u)
if(k.b+1<5)j.push(new A.N(o))
i=new A.bZ(m,r,h.z,n).aV(new A.bd(l,o),j)
A:{if(i instanceof A.I){r="accept"
break A}if(i instanceof A.N){r="raise"
break A}r="fold"
break A}h.aB(o,r)
B.a.k(h.y,A.T(["t","suggest","s",o,"a",r],t.N,t.X))
h.J(a,850)},
ga5(){var s=this,r=!1
if(!s.b)if(s.e.ax<=0)if(!s.ay){r=s.Q
r===$&&A.r()
r=r.gaN()&&B.a.R(s.gag(),new A.dg(s))}return r},
bd(a){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
s=!1
if(q[a]==null)if(r.ga5()){q=r.Q
q===$&&A.r()
q=q.aD(a)&&!r.ax.S(0,a)}else q=s
else q=s
return q},
aC(a,b){var s,r=this,q=r.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(q[a]!=null||b.a!==a)throw A.d(A.V("seat "+a+" is not a person"))
if(r.b)throw A.d(A.V("drawing for the dealer"))
q=r.Q
q===$&&A.r()
q.a3(b)
B.a.k(r.y,A.fG(b))
s=A.k(t.S,t.Q)
r.J(s,0)
r.Z(s)
return s},
gaP(){var s,r,q,p,o,n,m=this,l=null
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
o=s.ga0()
if(o!=null){s=m.w
if(o>>>0!==o||o>=s.length)return A.b(s,o)
s=s[o]==null}else s=!1
if(s)return o
if(r===B.j)return l
for(s=m.w,r=s.length,n=0;n<4;++n){if(((n&1)===0?B.b:B.c)===p){if(!(n<r))return A.b(s,n)
q=s[n]==null}else q=!1
if(q)return n}return l
case 3:case 4:return l}},
cg(a){var s,r,q,p,o,n=this
if(n.b){B.a.k(n.y,B.ah)
s=A.k(t.S,t.Q)
n.b3(s,n.aX())
n.Z(s)
return s}if(n.gaP()==null&&n.ga5()){n.ay=!0
B.a.k(n.y,B.ai)
s=A.k(t.S,t.Q)
n.Z(s)
if(s.a===0)n.J(s,0)
return s}r=n.gaP()
if(r==null)throw A.d(A.V("nobody to wait for"))
q=n.Q
q===$&&A.r()
s=n.aC(r,new A.bZ(null,B.H,n.z,B.z).c1(new A.bd(q,r)))
q=n.y
p=B.a.cd(q,new A.dh(r))
if(!(p>=0&&p<q.length))return A.b(q,p)
o=A.es(q[p],t.N,t.X)
o.i(0,"to",!0)
B.a.i(q,p,o)
if(a!=null&&n.Q.w!==B.m&&n.ce(r)>=a)n.ab(r).N(0,new A.di(s))
return s},
ce(a){var s,r,q,p
for(s=this.y,r=A.x(s).h("bT<1>"),s=new A.bT(s,r),s=new A.ac(s,s.gm(0),r.h("ac<G.E>")),r=r.h("G.E"),q=0;s.n();){p=s.d
if(p==null)p=r.a(p)
if(!J.P(p.j(0,"s"),a))continue
if(!J.P(p.j(0,"to"),!0))break;++q}return q},
ab(a){var s,r,q=this
if(q.b)q.aW(q.r)
s=q.Q
s===$&&A.r()
s.ab((a&1)===0?B.b:B.c)
B.a.k(q.y,A.T(["t","forfeit","s",a],t.N,t.X))
r=A.k(t.S,t.Q)
q.J(r,0)
return r},
bZ(a,b){var s,r,q,p,o,n,m,l=this
t.f.a(b)
s=b.j(0,"t")
A:{if("blind"===s){r=b.j(0,"i")
r.toString
A.D(r)
q=l.Q
q===$&&A.r()
q=q.x
if(!(a>=0&&a<q.length))return A.b(q,a)
p=A.l(q[a],t.L)
if(r<0||r>=p.length)A.Z(A.V("no card "+r))
if(!(r>=0&&r<p.length))return A.b(p,r)
r=l.aC(a,new A.J(p[r],!1,a))
break A}if("pick"===s){r=b.j(0,"i")
r.toString
A.D(r)
q=!0
if(l.b){o=l.w
if(!(a>=0&&a<o.length))return A.b(o,a)
if(o[a]==null){q=l.d
q=q.K(a)||r<0||r>=l.c.length||q.aF(r)}}if(q)A.Z(A.V("cannot draw "+r))
l.d.i(0,a,r)
B.a.k(l.y,A.T(["t","pick","s",a,"i",r],t.N,t.X))
n=A.k(t.S,t.Q)
l.b_(n,0)
l.Z(n)
r=n
break A}if("show"===s){if(!l.bd(a))A.Z(A.V("nothing to show"))
r=l.Q
r===$&&A.r()
r.ak(a)
B.a.k(l.y,A.T(["t","show","s",a],t.N,t.X))
n=A.k(t.S,t.Q)
l.J(n,0)
l.Z(n)
r=n
break A}if("ready"===s){if(!l.bd(a))A.Z(A.V("nothing to pass"))
l.ax.k(0,a)
B.a.k(l.y,A.T(["t","ready","s",a],t.N,t.X))
n=A.k(t.S,t.Q)
l.J(n,0)
l.Z(n)
r=n
break A}if("suggest"===s){r=b.j(0,"a")
r.toString
A.Y(r)
if(!l.be(a))A.Z(A.V("nothing to suggest"))
if(!B.a.S(B.a9,r))A.Z(A.V("bad suggestion"))
if(r==="raise"){q=l.Q
q===$&&A.r()
q=q.cy.b+1>=5}else q=!1
if(q)A.Z(A.V("no higher raise"))
l.aB(a,r)
B.a.k(l.y,A.T(["t","suggest","s",a,"a",r],t.N,t.X))
n=A.k(t.S,t.Q)
l.J(n,0)
r=n
break A}if("signal"===s){r=b.j(0,"k")
r.toString
A.Y(r)
q=l.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(!(q[a]==null&&l.aw(a)))A.Z(A.V("no signal now"))
if(r!=="call"&&r!=="help")A.Z(A.V("bad signal"))
q=l.ch
o=l.Q
o===$&&A.r()
o=""+o.r+"-"+A.l(o.Q,t.F).length
m=q.j(0,o)
if(m==null){m=A.k(t.S,t.N)
q.i(0,o,m)
q=m}else q=m
q.i(0,a,r)
B.a.k(l.y,A.T(["t","signal","s",a,"k",r],t.N,t.X))
n=A.k(t.S,t.Q)
l.J(n,0)
r=n
break A}r=A.es(b,t.N,t.X)
r.i(0,"s",a)
r=l.aC(a,A.fF(r))
break A}return r},
b3(a,b){var s,r,q=this
t.p.a(a)
s=b==null
r=s?q.r:b
q.b0(a,s?0:850,r,s)
q.aW(r)
q.J(a,s?1800:2800)},
Z(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this
t.p.a(a3)
if(a2.b){for(s=a2.d,r=a2.z,q=a2.y,p=t.N,o=t.X,n=t.t,m=a2.w,l=m.length,k=0;k<4;++k){if(!(k<l))return A.b(m,k)
if(m[k]==null||s.K(k))continue
j=A.e([],n)
for(i=0;i<a2.c.length;++i)if(!s.aF(i))j.push(i)
h=r.a_(j.length)
if(!(h>=0&&h<j.length))return A.b(j,h)
s.i(0,k,j[h])
B.a.k(q,A.T(["t","pick","s",k,"i",s.j(0,k)],p,o))
a2.b_(a3,600)}if(s.a<4)return
a2.b3(a3,a2.av())}for(s=a2.y,r=a2.w,q=r.length,p=a2.z,o=a2.as,n=a2.ch,m=t.F,l=a2.ax,j=t.S,h=t.x;;){g=a2.Q
g===$&&A.r()
f=g.w
if(f===B.m)return
if(f===B.k){a2.bC(a3)
if(a2.ga5())return
g=A.bv(a2.Q.fy,j,h)
e=g.gt(g)?2200:3500
a2.Q.am()
l.H(0)
a2.cx=a2.ay=!1
B.a.k(s,B.ak)
a2.J(a3,e)
continue}d=a2.bB()
if(d==null){a2.bA(a3)
a2.bz(a3)
return}e=o.e?1400:850
if(d>>>0!==d||d>=q)return A.b(r,d)
g=r[d]
g.toString
c=a2.gb8()
b=a2.Q
if(b.w===B.e){a=b.r
a0=A.a0(b.Q,!1,m)
a0.$flags=3
a=n.j(0,""+a+"-"+a0.length)
if(a==null)a=B.f}else a=B.f
a1=new A.bZ(c,g,p,B.z).bf(new A.bd(b,d),a.j(0,B.d.B(d+2,4)))
a2.Q.a3(a1)
B.a.k(s,A.fG(a1))
a2.J(a3,e)}},
bB(){var s,r,q,p,o=this,n=null,m=o.Q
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
if(s===B.j){m=m.ga0()
m.toString
s=o.w
if(!(m>=0&&m<s.length))return A.b(s,m)
if(s[m]==null)m=n
return m}m=A.e([],t.t)
for(p=0;p<4;++p)if(((p&1)===0?B.b:B.c)===q)m.push(p)
if(B.a.R(m,o.gbi()))return n
return o.Q.ga0()
case 3:case 4:return n}},
J(b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this
t.p.a(b2)
s=b1.as
r=b1.Q
r===$&&A.r()
r=r.e
s.a3(A.eA(r,b1.at,null,A.x(r).c))
b1.at=b1.Q.e.length
for(r=b1.gag(),q=r.length,p=b1.w,o=p.length,n=b1.CW,m=b1.gbi(),l=t.O,k=t.S,j=t.N,i=t.H,h=t.L,g=b1.ax,f=b1.ch,e=t.F,d=0;d<r.length;r.length===q||(0,A.C)(r),++d){c=r[d]
b=b2.j(0,c)
if(b==null){b=A.e([],l)
b2.i(0,c,b)}a=b1.Q
a0=b1.b?new A.bY(A.k(k,j),A.T([B.b,0,B.c,0],i,k)):s
a1=b1.ga5()
if(!(c<o))return A.b(p,c)
a2=!1
if(p[c]==null)if(b1.ga5()){a2=b1.Q
if(a2.w===B.k)a3=a2.fx||a2.db!=null
else a3=!1
a4=!1
if(a3)if(!a2.fy.K(c)){a2=a2.x
if(!(c<a2.length))return A.b(a2,c)
a5=A.a0(a2[c],!1,h)
a5.$flags=3
a2=a5.length!==0}else a2=a4
else a2=a4
a2=a2&&!g.S(0,c)}a3=b1.be(c)
a4=n.j(0,b1.gad())
if(a4==null)a4=B.f
a6=p[c]==null&&b1.aw(c)
a7=b1.Q
if(a7.w===B.e){a8=a7.r
a5=A.a0(a7.Q,!1,e)
a5.$flags=3
a8=f.j(0,""+a8+"-"+a5.length)
a7=a8==null?B.f:a8}else a7=B.f
a7=a7.j(0,c)
a8=b1.Q
if(a8.w===B.e){a9=a8.r
a5=A.a0(a8.Q,!1,e)
a5.$flags=3
a9=f.j(0,""+a9+"-"+a5.length)
a8=a9==null?B.f:a9}else a8=B.f
a8=a8.j(0,(c+2)%4)
a9=b1.Q
if(a9.w===B.e){b0=a9.r
a5=A.a0(a9.Q,!1,e)
a5.$flags=3
b0=f.j(0,""+b0+"-"+a5.length)
a9=b0==null?B.f:b0}else a9=B.f
J.ej(b,A.fe(a,c,a2,a6,a3,b3,b1.b?b1.bI(c):null,m,a7,a8,a1,a9,a4,a0))}},
bC(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.p.a(a)
if(!g.cx){s=g.Q
s===$&&A.r()
s=!s.gaN()||g.e.ax>0}else s=!0
if(s)return
g.cx=!0
s=g.y
B.a.k(s,B.aj)
for(r=t.N,q=t.X,p=g.z,o=g.w,n=o.length,m=t.L,l=0;l<4;++l){if(!(l<n))return A.b(o,l)
if(o[l]!=null){k=g.Q
k===$&&A.r()
if(k.w===B.k)j=k.fx||k.db!=null
else j=!1
i=!1
if(j)if(!k.fy.K(l)){k=k.x
if(!(l<k.length))return A.b(k,l)
h=A.a0(k[l],!1,m)
h.$flags=3
k=h.length!==0}else k=i
else k=i
k=!k}else k=!0
if(k)continue
if(p.F()>=0.001)continue
k=g.Q
k===$&&A.r()
k.ak(l)
B.a.k(s,A.T(["t","show","s",l],r,q))
g.J(a,850)}}}
A.df.prototype={
$1(a){return!1},
$S:1}
A.de.prototype={
$1(a){var s,r
t.L.a(a)
s=this.a
r=s.Q
r===$&&A.r()
return s.e.v(a,r.z)},
$S:23}
A.dg.prototype={
$1(a){var s,r
A.D(a)
s=this.a
r=s.Q
r===$&&A.r()
return r.aD(a)&&!s.ax.S(0,a)},
$S:1}
A.dh.prototype={
$1(a){return J.P(t.f.a(a).j(0,"s"),this.a)},
$S:24}
A.di.prototype={
$2(a,b){var s,r
A.D(a)
t.Q.a(b)
s=this.a
r=s.j(0,a)
if(r==null){r=A.e([],t.O)
s.i(0,a,r)
s=r}else s=r
return J.h1(s,b)},
$S:25}
A.aM.prototype={
a1(){return"ManilhaMode."+this.b}}
A.dL.prototype={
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
v(a,b){var s
switch(this.c.a){case 0:if(b!=null&&a.a===B.C[(b.a.a+1)%10])return 10+a.b.a
break
case 1:s=B.a.aH(B.ad,a)
if(s>=0)return 10+s
break}return a.a.a}}
A.bc.prototype={
P(){var s,r=A.k(t.N,t.X)
r.i(0,"s",this.a)
s=this.b
if(s!=null)r.i(0,"c",s.gah())
if(this.c)r.i(0,"x",!0)
return r}}
A.cT.prototype={
P(){var s,r,q,p=A.k(t.N,t.X),o=A.e([],t.d)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.C)(s),++q)o.push(s[q].P())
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
if(s!=null)g.i(0,"vira",s.gah())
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
for(q=i.ax,p=q.length,o=0;o<q.length;q.length===p||(0,A.C)(q),++o)r.push(q[o].P())
g.i(0,"rounds",r)
s=A.e([],s)
for(r=i.ay,q=r.length,o=0;o<r.length;r.length===q||(0,A.C)(r),++o)s.push(r[o].P())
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
if(r.gu(r)){q=A.k(h,t.a)
for(r=r.gM(),r=r.gq(r);r.n();){p=r.gp()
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
if(s.gu(s)){r=A.k(h,h)
for(s=s.gM(),s=s.gq(s);s.n();){q=s.gp()
r.i(0,""+q.a,q.b)}g.i(0,"signals",r)}s=i.p2
if(s.gu(s)){h=A.k(h,h)
for(s=s.gM(),s=s.gq(s);s.n();){r=s.gp()
h.i(0,""+r.a,r.b)}g.i(0,"speech",h)}h=i.p3
if(h!=null)g.i(0,"toast",h)
if(i.p4)g.i(0,"showLast",!0)
h=i.R8
if(h>0)g.i(0,"delay",h)
h=i.RG
if(h!=null)g.i(0,"draw",h.P())
return g}}
A.dx.prototype={
$1(a){var s,r=a.a,q=a.c,p=!1
if(q){s=this.a
if(r!==s)p=r!==B.d.B(s+2,4)||!this.b.b.x}return new A.bc(r,p?null:a.b,q)},
$S:26}
A.dc.prototype={
P(){var s,r,q,p,o=this,n=t.N,m=A.k(n,t.X)
m.i(0,"n",o.a)
s=A.k(n,t.S)
for(r=o.b.gM(),r=r.gq(r);r.n();){q=r.gp()
s.i(0,""+q.a,q.b)}m.i(0,"p",s)
s=o.c
if(s.gu(s)){n=A.k(n,n)
for(s=s.gM(),s=s.gq(s);s.n();){r=s.gp()
q=r.a
r=r.b
p=r.b.b
if(0>=p.length)return A.b(p,0)
n.i(0,""+q,r.a.c+p[0])}m.i(0,"c",n)}n=o.d
if(n!=null)m.i(0,"d",n)
if(o.e)m.i(0,"to",!0)
if(o.f)m.i(0,"can",!0)
return m}}
A.bY.prototype={
a3(a){var s,r,q,p,o,n,m=this
t.e6.a(a)
m.e=!1
for(s=a.$ti,r=new A.ac(a,a.gm(0),s.h("ac<G.E>")),s=s.h("G.E"),q=m.r,p=m.a;r.n();){o=r.d
if(o==null)o=s.a(o)
if(o instanceof A.b6){p.H(0)
m.b=null
m.d=!1
m.c=o.f
continue}if(o instanceof A.b1){m.c=m.e=m.d=!1
continue}if(o instanceof A.be){p.i(0,o.a,o.c+"!")
continue}if(o instanceof A.bS){p.i(0,o.a,"Cai dentro!")
continue}if(o instanceof A.b5){o=o.a
p.i(0,o,"Corro.")
continue}if(o instanceof A.b3){n=o.a
p.i(0,n,o.b?"Vamos jogar!":"Corro.")
continue}if(o instanceof A.bg){m.e=m.d=!0
continue}if(o instanceof A.au){n=o.a
m.b=new A.ce(o.b,n)
continue}if(o instanceof A.aJ){o=o.a
n=q.j(0,o)
n.toString
q.i(0,o,n+1)
continue}if(o instanceof A.aI){m.b=null
m.d=!1
continue}if(o instanceof A.b2)continue}},
ck(a){var s,r=this.b
if(r!=null){s=r.b
if(s==null)return"Embuchou tudo, ningu\xe9m marca."
s=s===a?"N\xf3s":"Eles"
return s+" +"+r.a}if(this.c)return"M\xe3o de ferro! Ningu\xe9m v\xea as cartas."
return null}}
A.as.prototype={
a1(){return"GamePhase."+this.b}}
A.a7.prototype={}
A.J.prototype={
l(a){var s=this.b.l(0),r=this.c?", covered":""
return"PlayCard("+this.a+", "+s+r+")"}}
A.N.prototype={
l(a){return"Raise("+this.a+")"}}
A.I.prototype={
l(a){return"Accept("+this.a+")"}}
A.Q.prototype={
l(a){return"Fold("+this.a+")"}}
A.M.prototype={}
A.b6.prototype={}
A.b3.prototype={}
A.b1.prototype={}
A.be.prototype={}
A.bS.prototype={}
A.b5.prototype={}
A.bg.prototype={}
A.au.prototype={}
A.aJ.prototype={}
A.b2.prototype={}
A.aI.prototype={}
A.a2.prototype={}
A.bU.prototype={}
A.dv.prototype={}
A.cx.prototype={
l(a){return"GameRuleError: "+this.a}}
A.dG.prototype={
gaf(){var s,r,q=this
if(q.db!=null)return q.b.f
s=q.b.d
r=q.ay
if(!(r<5))return A.b(s,r)
return s[r]},
ga0(){var s,r,q,p,o=this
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
aS(a){return a.c?-1:this.b.v(a.b,this.z)},
am(){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.w!==B.k)throw A.d(A.V("hand still in progress"));++i.r
i.f=B.d.B(i.f+1,4)
s=$.ei()
r=t.L
s=A.aj(s,r)
B.a.al(s,i.c)
q=s
s=t.aa
p=A.e([],s)
for(o=0;o<4;++o){n=o*3
p.push(B.a.br(q,n,n+3))}i.x=p
s=A.e([],s)
for(p=i.x,n=p.length,m=0;m<p.length;p.length===n||(0,A.C)(p),++m){l=A.a0(p[m],!1,r)
l.$flags=3
s.push(l)}i.y=s
s=i.b
if(s.c===B.D){if(12>=q.length)return A.b(q,12)
r=q[12]}else r=null
i.z=r
B.a.H(i.Q)
B.a.H(i.as)
m=i.ay=0
i.ch=null
i.cx=i.CW=!1
i.cy=null
r=i.fx=!1
i.fy.H(0)
i.ax=i.at=B.d.B(i.f+1,4)
p=A.e([],t.c)
for(n=i.d,k=s.e;m<2;++m){j=B.a8[m]
if(n.j(0,j)===k)p.push(j)}n=p.length
k=n===2
i.dy=k
i.dx=k?s.y:r
s=n===1?B.a.ga7(p):null
i.db=s
i.w=s!=null?B.i:B.e
r=i.z
p=i.dx
B.a.k(i.e,new A.b6(i.y,r,s,p))},
bk(a){var s,r,q,p,o=this,n=(a&1)===0?B.b:B.c
switch(o.w.a){case 0:if(n!==o.db)return B.u
return A.e([new A.I(a),new A.Q(a)],t.u)
case 2:if(a!==o.ga0())return B.u
s=A.e([new A.I(a),new A.Q(a)],t.u)
if(o.cy.b+1<5)s.push(new A.N(a))
return s
case 1:if(a!==o.at)return B.u
s=A.e([],t.u)
r=o.x
if(!(a>=0&&a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.C)(r),++p)s.push(new A.J(r[p],!1,a))
if(o.gae()){r=o.x
if(!(a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.C)(r),++p)s.push(new A.J(r[p],!0,a))}if(o.bc(a))s.push(new A.N(a))
return s
case 3:case 4:return B.u}},
gae(){return this.b.w&&!this.dx&&this.Q.length!==0},
bc(a){var s=this,r=!1
if(s.w===B.e)if(a===s.at)if(s.db==null)if(!s.dy){r=s.ch
r=r!==((a&1)===0?B.b:B.c)&&s.ay+1<5}return r},
a3(a){var s=this,r=a.a
if(!B.a.R(s.bk(r),new A.dK(a)))throw A.d(A.V("illegal "+a.l(0)+" in "+s.w.l(0)))
A:{if(a instanceof A.J){s.bO(a)
break A}if(a instanceof A.N){s.bQ(r)
break A}if(a instanceof A.I){s.bu(r)
break A}if(a instanceof A.Q)s.bL(r)}},
bQ(a){var s,r,q,p,o,n=this
n.fx=!0
s=n.cy
r=s==null
q=r?null:s.b
if(q==null)q=n.ay
if(!r){n.ay=s.b
n.ch=(s.a&1)===0?B.b:B.c
n.cx=n.CW}p=q+1
s=B.a.R(n.as,new A.dJ())
if(p>=2){r=(a&1)===0?B.b:B.c
r=n.d.j(0,r)
r.toString
o=r>=9}else o=!1
n.CW=!s&&!o
n.cy=new A.dv(a,p)
n.w=B.j
r=n.b.d
if(!(p<5))return A.b(r,p)
B.a.k(n.e,new A.be(a,r[p],B.A[p-1]))},
bu(a){var s,r,q=this
if(q.w===B.i){B.a.k(q.e,new A.b3(a,!0))
q.w=B.e
return}s=q.cy
r=s.b
q.ay=r
q.ch=(s.a&1)===0?B.b:B.c
q.cx=q.CW
q.cy=null
q.w=B.e
if(!(r<5))return A.b(q.b.d,r)
B.a.k(q.e,new A.bS(a))},
bL(a){var s,r,q,p=this
if(p.w===B.i){B.a.k(p.e,new A.b3(a,!1))
s=((a&1)===0?B.b:B.c)===B.b?B.c:B.b
p.ap(s,B.a.gI(p.b.d))
return}B.a.k(p.e,new A.b5(a))
s=(p.cy.a&1)===0?B.b:B.c
r=p.b.d
q=p.ay
if(!(q<5))return A.b(r,q)
p.ap(s,r[q])},
bO(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e={}
t.D.a(a)
s=f.x
r=a.a
if(!(r>=0&&r<s.length))return A.b(s,r)
q=a.b
B.a.cf(s[r],q)
s=f.as
p=a.c
B.a.k(s,new A.a2(r,q,p))
o=f.e
B.a.k(o,new A.b1(r,q,p))
r=s.length
if(r<4){f.at=B.d.B(f.at+1,4)
return}q=e.a=-2
for(p=f.b,n=0;n<s.length;s.length===r||(0,A.C)(s),++n,q=k){m=s[n]
l=m.c?-1:p.v(m.b,f.z)
k=Math.max(q,l)
e.a=k}r=A.x(s)
q=r.h("ae<1>")
j=A.aj(new A.ae(s,r.h("n(1)").a(new A.dH(e,f)),q),q.h("c.E"))
r=A.x(j)
i=new A.a1(j,r.h("B(1)").a(new A.dI()),r.h("a1<1,B>")).aO(0)
h=i.a===1?i.ga7(0):null
r=A.l(s,t.n)
q=B.a.gI(j).a
p=f.Q
B.a.k(p,new A.bU(r,h,q))
B.a.H(s)
B.a.k(o,new A.bg(p.length))
g=A.iL(p)
if(g!=null){s=g.a
if(s==null)s=f.bx()
f.ap(s,f.gaf())}else f.ax=f.at=h==null?f.ax:q},
bx(){var s,r,q=this,p=q.ch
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
o.w=B.m
B.a.k(s,new A.aJ(a))
return}}o.w=B.k},
ab(a){var s,r,q=this
if(q.w===B.m)return
s=a===B.b?B.c:B.b
q.cy=null
q.go=a
q.d.i(0,s,q.b.r)
q.fr=s
q.w=B.m
r=q.e
B.a.k(r,new A.aI())
B.a.k(r,new A.aJ(s))},
gaN(){if(this.w===B.k)var s=this.fx||this.db!=null
else s=!1
return s},
aD(a){var s=!1
if(this.gaN())if(!this.fy.K(a)){s=this.x
if(!(a>=0&&a<s.length))return A.b(s,a)
s=A.l(s[a],t.L).length!==0}return s},
ak(a){var s,r,q=this
if(!q.aD(a))throw A.d(A.V("nothing to show"))
s=q.x
if(!(a>=0&&a<s.length))return A.b(s,a)
r=t.L
q.fy.i(0,a,A.l(A.l(s[a],r),r))
B.a.k(q.e,new A.b2())}}
A.dK.prototype={
$1(a){return A.hx(t.M.a(a),this.a)},
$S:0}
A.dJ.prototype={
$1(a){return!t.n.a(a).c},
$S:9}
A.dH.prototype={
$1(a){return this.b.aS(t.n.a(a))===this.a.a},
$S:9}
A.dI.prototype={
$1(a){return(t.n.a(a).a&1)===0?B.b:B.c},
$S:27}
A.bd.prototype={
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
if(s!==((r&1)===0?B.b:B.c))q=s!=null&&k.Q||this.gbl()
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
gbl(){var s=this.a,r=!1
if(s.b.z)if(!s.dy)if(s.w===B.j){s=(s.cy.a&1)===0?B.b:B.c
s=s!==((this.b&1)===0?B.b:B.c)}else s=r
else s=r
else s=r
return s},
gcc(){var s,r,q,p,o,n,m=A.hr(this.gT(),t.L),l=this.a,k=l.z
if(k!=null)m.k(0,k)
k=this.gaM()
if(k!=null)m.V(0,k)
for(k=A.l(l.Q,t.F),s=k.length,r=0;r<s;++r)for(q=k[r].a,p=q.length,o=0;o<p;++o){n=q[o]
if(!n.c)m.k(0,n.b)}for(l=A.l(l.as,t.n),k=l.length,r=0;r<k;++r){n=l[r]
if(!n.c)m.k(0,n.b)}return m}}
A.B.prototype={
a1(){return"Team."+this.b}}
A.ed.prototype={
$1(a){return A.iX(A.Y(a))},
$S:28};(function aliases(){var s=J.aw.prototype
s.bs=s.l})();(function installTearOffs(){var s=hunkHelpers._instance_1u,r=hunkHelpers._static_1,q=hunkHelpers.installStaticTearOff
s(A.a8.prototype,"gc0","K",10)
r(A,"iE","i2",2)
q(A,"iV",2,null,["$1$2","$2"],["fK",function(a,b){return A.fK(a,b,t.o)}],29,0)
s(A.cy.prototype,"gbi","ca",1)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.o,null)
q(A.o,[A.ep,J.cB,A.bV,J.aF,A.c,A.bs,A.q,A.U,A.z,A.dw,A.ac,A.bK,A.c4,A.aR,A.w,A.af,A.b9,A.bt,A.aT,A.ax,A.dM,A.du,A.dq,A.aK,A.bJ,A.bI,A.ad,A.d0,A.d5,A.cg,A.d4,A.c7,A.v,A.c9,A.cl,A.ct,A.cv,A.dS,A.cZ,A.bW,A.dO,A.dd,A.H,A.bP,A.bi,A.d1,A.aW,A.cq,A.bZ,A.y,A.cy,A.dL,A.bc,A.cT,A.az,A.dc,A.bY,A.a7,A.M,A.a2,A.bU,A.dv,A.cx,A.dG,A.bd])
q(J.cB,[J.cD,J.bA,J.bD,J.bC,J.bE,J.bB,J.b8])
q(J.bD,[J.aw,J.j,A.ba,A.bN])
q(J.aw,[J.cR,J.c1,J.av])
r(J.cC,A.bV)
r(J.dj,J.j)
q(J.bB,[J.bz,J.cE])
q(A.c,[A.bj,A.f,A.aN,A.ae,A.c5,A.aS,A.bl])
r(A.aG,A.bj)
r(A.c6,A.aG)
q(A.q,[A.aH,A.a8,A.d2])
q(A.U,[A.cs,A.da,A.cA,A.cr,A.cW,A.dl,A.e9,A.eb,A.ds,A.dQ,A.dE,A.dy,A.dB,A.dD,A.dz,A.dF,A.dZ,A.e_,A.e0,A.ef,A.eg,A.d8,A.d9,A.e3,A.e4,A.df,A.de,A.dg,A.dh,A.dx,A.dK,A.dJ,A.dH,A.dI,A.ed])
q(A.cs,[A.db,A.dk,A.ea,A.dr,A.dt,A.dT,A.dC,A.dA,A.e5,A.di])
q(A.z,[A.bH,A.c0,A.cF,A.cY,A.cU,A.d_,A.bG,A.co,A.am,A.c2,A.cX,A.bh,A.cu])
q(A.f,[A.G,A.ab,A.aL,A.aa,A.c8])
q(A.G,[A.bX,A.a1,A.bT,A.d3])
r(A.bx,A.aN)
q(A.af,[A.bk,A.aX])
r(A.ap,A.bk)
q(A.aX,[A.ak,A.ce])
r(A.bn,A.b9)
r(A.aQ,A.bn)
r(A.bu,A.aQ)
r(A.L,A.bt)
q(A.ax,[A.bw,A.cf])
r(A.at,A.bw)
r(A.b7,A.cA)
r(A.bQ,A.c0)
q(A.cW,[A.cV,A.b0])
r(A.bF,A.a8)
q(A.bN,[A.cI,A.bb])
q(A.bb,[A.ca,A.cc])
r(A.cb,A.ca)
r(A.bL,A.cb)
r(A.cd,A.cc)
r(A.bM,A.cd)
q(A.bL,[A.cJ,A.cK])
q(A.bM,[A.cL,A.cM,A.cN,A.cO,A.cP,A.bO,A.cQ])
r(A.bm,A.d_)
r(A.aU,A.cf)
r(A.cG,A.bG)
r(A.dm,A.ct)
q(A.cv,[A.dp,A.dn])
r(A.dR,A.dS)
q(A.am,[A.bf,A.cz])
q(A.cZ,[A.ai,A.a3,A.S,A.aM,A.as,A.B])
q(A.cr,[A.e8,A.e7])
q(A.a7,[A.J,A.N,A.I,A.Q])
q(A.M,[A.b6,A.b3,A.b1,A.be,A.bS,A.b5,A.bg,A.au,A.aJ,A.b2,A.aI])
s(A.ca,A.v)
s(A.cb,A.w)
s(A.cc,A.v)
s(A.cd,A.w)
s(A.bn,A.cl)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",m:"double",ar:"num",p:"String",n:"bool",bP:"Null",h:"List",o:"Object",E:"Map",F:"JSObject"},mangledNames:{},types:["n(a7)","n(a)","@(@)","@(p)","~(o?,o?)","n(y)","n(+(a,a))","B(+(a,a))","a()","n(a2)","n(o?)","@(@,p)","~(@,@)","n(J)","a(a,a2)","a(y,y)","m(y)","h<a>(a)","m(h<+(a,a)>,a,h<B?>)","n(S)","n(a3)","n(M)","~(B,p)","a(y)","n(E<p,o?>)","~(a,h<az>)","bc(a2)","B(a2)","p(p)","0^(0^,0^)<ar>"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;winner":a=>b=>b instanceof A.ap&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.ak&&a.b(c.a)&&b.b(c.b),"2;points,winner":(a,b)=>c=>c instanceof A.ce&&a.b(c.a)&&b.b(c.b)}}
A.hT(v.typeUniverse,JSON.parse('{"av":"aw","cR":"aw","c1":"aw","j4":"ba","cD":{"n":[],"t":[]},"bA":{"t":[]},"bD":{"F":[]},"aw":{"F":[]},"j":{"h":["1"],"f":["1"],"F":[],"c":["1"]},"cC":{"bV":[]},"dj":{"j":["1"],"h":["1"],"f":["1"],"F":[],"c":["1"]},"aF":{"A":["1"]},"bB":{"m":[],"ar":[]},"bz":{"m":[],"a":[],"ar":[],"t":[]},"cE":{"m":[],"ar":[],"t":[]},"b8":{"p":[],"t":[]},"bj":{"c":["2"]},"bs":{"A":["2"]},"aG":{"bj":["1","2"],"c":["2"],"c.E":"2"},"c6":{"aG":["1","2"],"bj":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"aH":{"q":["3","4"],"E":["3","4"],"q.K":"3","q.V":"4"},"bH":{"z":[]},"f":{"c":["1"]},"G":{"f":["1"],"c":["1"]},"bX":{"G":["1"],"f":["1"],"c":["1"],"G.E":"1","c.E":"1"},"ac":{"A":["1"]},"aN":{"c":["2"],"c.E":"2"},"bx":{"aN":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"bK":{"A":["2"]},"a1":{"G":["2"],"f":["2"],"c":["2"],"G.E":"2","c.E":"2"},"ae":{"c":["1"],"c.E":"1"},"c4":{"A":["1"]},"c5":{"c":["1"],"c.E":"1"},"aR":{"A":["1"]},"bT":{"G":["1"],"f":["1"],"c":["1"],"G.E":"1","c.E":"1"},"ap":{"bk":[],"af":[]},"ak":{"aX":[],"af":[]},"ce":{"aX":[],"af":[]},"bu":{"aQ":["1","2"],"bn":["1","2"],"b9":["1","2"],"cl":["1","2"],"E":["1","2"]},"bt":{"E":["1","2"]},"L":{"bt":["1","2"],"E":["1","2"]},"aS":{"c":["1"],"c.E":"1"},"aT":{"A":["1"]},"bw":{"ax":["1"],"aP":["1"],"f":["1"],"c":["1"]},"at":{"bw":["1"],"ax":["1"],"aP":["1"],"f":["1"],"c":["1"]},"cA":{"U":[],"an":[]},"b7":{"U":[],"an":[]},"bQ":{"z":[]},"cF":{"z":[]},"cY":{"z":[]},"U":{"an":[]},"cr":{"U":[],"an":[]},"cs":{"U":[],"an":[]},"cW":{"U":[],"an":[]},"cV":{"U":[],"an":[]},"b0":{"U":[],"an":[]},"cU":{"z":[]},"a8":{"q":["1","2"],"er":["1","2"],"E":["1","2"],"q.K":"1","q.V":"2"},"ab":{"f":["1"],"c":["1"],"c.E":"1"},"aK":{"A":["1"]},"aL":{"f":["1"],"c":["1"],"c.E":"1"},"bJ":{"A":["1"]},"aa":{"f":["H<1,2>"],"c":["H<1,2>"],"c.E":"H<1,2>"},"bI":{"A":["H<1,2>"]},"bF":{"a8":["1","2"],"q":["1","2"],"er":["1","2"],"E":["1","2"],"q.K":"1","q.V":"2"},"aX":{"af":[]},"bk":{"af":[]},"ba":{"F":[],"t":[]},"bN":{"F":[]},"cI":{"F":[],"t":[]},"bb":{"a_":["1"],"F":[]},"bL":{"v":["m"],"h":["m"],"a_":["m"],"f":["m"],"F":[],"c":["m"],"w":["m"]},"bM":{"v":["a"],"h":["a"],"a_":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"]},"cJ":{"v":["m"],"h":["m"],"a_":["m"],"f":["m"],"F":[],"c":["m"],"w":["m"],"t":[],"v.E":"m","w.E":"m"},"cK":{"v":["m"],"h":["m"],"a_":["m"],"f":["m"],"F":[],"c":["m"],"w":["m"],"t":[],"v.E":"m","w.E":"m"},"cL":{"v":["a"],"h":["a"],"a_":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"t":[],"v.E":"a","w.E":"a"},"cM":{"v":["a"],"h":["a"],"a_":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"t":[],"v.E":"a","w.E":"a"},"cN":{"v":["a"],"h":["a"],"a_":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"t":[],"v.E":"a","w.E":"a"},"cO":{"v":["a"],"h":["a"],"a_":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"t":[],"v.E":"a","w.E":"a"},"cP":{"v":["a"],"h":["a"],"a_":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"t":[],"v.E":"a","w.E":"a"},"bO":{"v":["a"],"h":["a"],"a_":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"t":[],"v.E":"a","w.E":"a"},"cQ":{"v":["a"],"h":["a"],"a_":["a"],"f":["a"],"F":[],"c":["a"],"w":["a"],"t":[],"v.E":"a","w.E":"a"},"d_":{"z":[]},"bm":{"z":[]},"cg":{"A":["1"]},"bl":{"c":["1"],"c.E":"1"},"aU":{"ax":["1"],"aP":["1"],"f":["1"],"c":["1"]},"c7":{"A":["1"]},"q":{"E":["1","2"]},"c8":{"f":["2"],"c":["2"],"c.E":"2"},"c9":{"A":["2"]},"b9":{"E":["1","2"]},"aQ":{"bn":["1","2"],"b9":["1","2"],"cl":["1","2"],"E":["1","2"]},"ax":{"aP":["1"],"f":["1"],"c":["1"]},"cf":{"ax":["1"],"aP":["1"],"f":["1"],"c":["1"]},"d2":{"q":["p","@"],"E":["p","@"],"q.K":"p","q.V":"@"},"d3":{"G":["p"],"f":["p"],"c":["p"],"G.E":"p","c.E":"p"},"bG":{"z":[]},"cG":{"z":[]},"m":{"ar":[]},"a":{"ar":[]},"h":{"f":["1"],"c":["1"]},"aP":{"f":["1"],"c":["1"]},"cZ":{"b4":[]},"co":{"z":[]},"c0":{"z":[]},"am":{"z":[]},"bf":{"z":[]},"cz":{"z":[]},"c2":{"z":[]},"cX":{"z":[]},"bh":{"z":[]},"cu":{"z":[]},"bW":{"z":[]},"bi":{"hv":[]},"d1":{"ew":[]},"aW":{"ew":[]},"ai":{"b4":[]},"a3":{"b4":[]},"S":{"b4":[]},"aM":{"b4":[]},"J":{"a7":[]},"au":{"M":[]},"as":{"b4":[]},"N":{"a7":[]},"I":{"a7":[]},"Q":{"a7":[]},"b6":{"M":[]},"b3":{"M":[]},"b1":{"M":[]},"be":{"M":[]},"bS":{"M":[]},"b5":{"M":[]},"bg":{"M":[]},"aJ":{"M":[]},"b2":{"M":[]},"aI":{"M":[]},"B":{"b4":[]},"hm":{"h":["a"],"f":["a"],"c":["a"]},"hB":{"h":["a"],"f":["a"],"c":["a"]},"hA":{"h":["a"],"f":["a"],"c":["a"]},"hk":{"h":["a"],"f":["a"],"c":["a"]},"hy":{"h":["a"],"f":["a"],"c":["a"]},"hl":{"h":["a"],"f":["a"],"c":["a"]},"hz":{"h":["a"],"f":["a"],"c":["a"]},"hi":{"h":["m"],"f":["m"],"c":["m"]},"hj":{"h":["m"],"f":["m"],"c":["m"]}}'))
A.hS(v.typeUniverse,JSON.parse('{"bb":1,"cf":1,"ct":2,"cv":2}'))
var u={c:"max must be in range 0 < max \u2264 2^32, was "}
var t=(function rtii(){var s=A.a5
return{q:s("I"),r:s("ai"),L:s("y"),J:s("L<p,o?>"),V:s("f<@>"),C:s("z"),A:s("Q"),Z:s("an"),M:s("a7"),E:s("M"),I:s("at<a3>"),B:s("au"),e6:s("c<M>"),hf:s("c<@>"),Y:s("j<y>"),u:s("j<a7>"),aL:s("j<M>"),aa:s("j<h<y>>"),ez:s("j<E<p,o>>"),d:s("j<E<p,o?>>"),cE:s("j<a2>"),fG:s("j<bc>"),v:s("j<+(a,a)>"),eF:s("j<bU>"),fd:s("j<cT>"),s:s("j<p>"),O:s("j<az>"),c:s("j<B>"),eQ:s("j<m>"),b:s("j<@>"),t:s("j<a>"),bj:s("j<ai?>"),w:s("j<B?>"),e:s("j<a?>"),T:s("bA"),m:s("F"),h:s("av"),aU:s("a_<@>"),x:s("h<y>"),U:s("h<a7>"),gD:s("h<+(a,a)>"),a:s("h<p>"),Q:s("h<az>"),j:s("h<@>"),bW:s("h<a>"),W:s("h<o?>"),gP:s("h<B?>"),d1:s("aM"),G:s("E<@,@>"),a2:s("E<a,p>"),f:s("E<p,o?>"),p:s("E<a,h<az>>"),P:s("bP"),K:s("o"),n:s("a2"),D:s("J"),bA:s("N"),gs:s("S"),gT:s("j5"),bQ:s("+()"),R:s("+(a,a)"),F:s("bU"),cq:s("aP<p>"),N:s("p"),_:s("a3"),H:s("B"),dm:s("t"),ak:s("c1"),hc:s("c5<J>"),ay:s("aR<au>"),y:s("n"),i:s("m"),z:s("@"),S:s("a"),gU:s("ai?"),eH:s("f0<bP>?"),an:s("F?"),k:s("h<@>?"),fF:s("E<@,@>?"),X:s("o?"),dk:s("p?"),l:s("B?"),g:s("d4?"),fQ:s("n?"),cD:s("m?"),h6:s("a?"),cg:s("ar?"),o:s("ar"),cA:s("~(p,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a1=J.cB.prototype
B.a=J.j.prototype
B.d=J.bz.prototype
B.l=J.bB.prototype
B.p=J.b8.prototype
B.a2=J.av.prototype
B.a3=J.bD.prototype
B.N=J.cR.prototype
B.G=J.c1.prototype
B.n=new A.ai(0,"easy")
B.H=new A.ai(1,"medium")
B.o=new A.ai(2,"hard")
B.R=new A.b7(A.iV(),A.a5("b7<a>"))
B.z=new A.cq()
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

B.K=new A.dm()
B.h=new A.dw()
B.Y=new A.d1()
B.O=new A.S("A",7,"ace")
B.w=new A.a3(1,"espadas")
B.L=new A.y(B.O,B.w)
B.i=new A.as(0,"decision")
B.e=new A.as(1,"playing")
B.j=new A.as(2,"raisePending")
B.k=new A.as(3,"handOver")
B.m=new A.as(4,"gameOver")
B.a4=new A.dn(null)
B.a5=new A.dp(null)
B.v=new A.a3(0,"ouros")
B.x=new A.a3(2,"copas")
B.y=new A.a3(3,"paus")
B.r=s([B.v,B.w,B.x,B.y],A.a5("j<a3>"))
B.D=new A.aM(0,"vira")
B.ae=new A.aM(1,"fixed")
B.a6=s([B.D,B.ae],A.a5("j<aM>"))
B.a7=s([B.n,B.H,B.o],A.a5("j<ai>"))
B.b=new A.B(0,"a")
B.c=new A.B(1,"b")
B.a8=s([B.b,B.c],t.c)
B.A=s(["Truco","Seis","Nove","Doze"],t.s)
B.a9=s(["accept","fold","raise"],t.s)
B.B=s([],A.a5("j<cq>"))
B.t=s([],t.Y)
B.u=s([],t.u)
B.aL=s([],t.d)
B.aa=s([],t.b)
B.ab=s([],t.v)
B.ac=s([1,3,6,9,12],t.t)
B.Q=new A.S("4",0,"four")
B.aq=new A.S("5",1,"five")
B.P=new A.S("6",2,"six")
B.F=new A.S("7",3,"seven")
B.ar=new A.S("Q",4,"queen")
B.ao=new A.S("J",5,"jack")
B.ap=new A.S("K",6,"king")
B.as=new A.S("2",8,"two")
B.an=new A.S("3",9,"three")
B.C=s([B.Q,B.aq,B.P,B.F,B.ar,B.ao,B.ap,B.O,B.as,B.an],A.a5("j<S>"))
B.Z=new A.y(B.F,B.v)
B.a_=new A.y(B.F,B.x)
B.a0=new A.y(B.Q,B.y)
B.ad=s([B.Z,B.L,B.a_,B.a0],t.Y)
B.am={game_casal_maior:0,game_casal_menor:1,game_casal_preto:2,game_casal_vermelho:3}
B.aw=new A.at([B.y,B.x],t.I)
B.av=new A.at([B.v,B.w],t.I)
B.ax=new A.at([B.w,B.y],t.I)
B.ay=new A.at([B.v,B.x],t.I)
B.af=new A.L(B.am,[B.aw,B.av,B.ax,B.ay],A.a5("L<p,aP<a3>>"))
B.E={}
B.ag=new A.L(B.E,[],A.a5("L<a,y>"))
B.M=new A.L(B.E,[],A.a5("L<a,h<o?>>"))
B.f=new A.L(B.E,[],A.a5("L<a,p>"))
B.q={t:0}
B.ah=new A.L(B.q,["draw-end"],t.J)
B.ai=new A.L(B.q,["reveal-end"],t.J)
B.aj=new A.L(B.q,["bots-reveal"],t.J)
B.ak=new A.L(B.q,["next"],t.J)
B.al=new A.L(B.q,["draw"],t.J)
B.at=new A.ap(B.b)
B.au=new A.ap(B.c)
B.az=A.ag("j0")
B.aA=A.ag("j1")
B.aB=A.ag("hi")
B.aC=A.ag("hj")
B.aD=A.ag("hk")
B.aE=A.ag("hl")
B.aF=A.ag("hm")
B.aG=A.ag("o")
B.aH=A.ag("hy")
B.aI=A.ag("hz")
B.aJ=A.ag("hA")
B.aK=A.ag("hB")})();(function staticFields(){$.dP=null
$.a4=A.e([],A.a5("j<o>"))
$.f8=null
$.eX=null
$.eW=null
$.fI=null
$.fH=null
$.fM=null
$.e2=null
$.ec=null
$.eP=null
$.dU=A.e([],A.a5("j<h<o>?>"))})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"j3","fP",()=>A.e6("_$dart_dartClosure"))
s($,"j2","eU",()=>A.e6("_$dart_dartClosure_dartJSInterop"))
s($,"jh","h_",()=>A.e([new J.cC()],A.a5("j<bV>")))
s($,"j6","fQ",()=>A.ao(A.dN({
toString:function(){return"$receiver$"}})))
s($,"j7","fR",()=>A.ao(A.dN({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"j8","fS",()=>A.ao(A.dN(null)))
s($,"j9","fT",()=>A.ao(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"jc","fW",()=>A.ao(A.dN(void 0)))
s($,"jd","fX",()=>A.ao(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"jb","fV",()=>A.ao(A.fg(null)))
s($,"ja","fU",()=>A.ao(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"jf","fZ",()=>A.ao(A.fg(void 0)))
s($,"je","fY",()=>A.ao(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"jg","eh",()=>A.eS(B.aG))
s($,"ji","ei",()=>{var r,q,p,o=[]
for(r=0;r<10;++r){q=B.C[r]
for(p=0;p<4;++p)o.push(A.h8(q,B.r[p]))}return A.l(o,t.L)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.ba,SharedArrayBuffer:A.ba,ArrayBufferView:A.bN,DataView:A.cI,Float32Array:A.cJ,Float64Array:A.cK,Int16Array:A.cL,Int32Array:A.cM,Int8Array:A.cN,Uint16Array:A.cO,Uint32Array:A.cP,Uint8ClampedArray:A.bO,CanvasPixelArray:A.bO,Uint8Array:A.cQ})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bb.$nativeSuperclassTag="ArrayBufferView"
A.ca.$nativeSuperclassTag="ArrayBufferView"
A.cb.$nativeSuperclassTag="ArrayBufferView"
A.bL.$nativeSuperclassTag="ArrayBufferView"
A.cc.$nativeSuperclassTag="ArrayBufferView"
A.cd.$nativeSuperclassTag="ArrayBufferView"
A.bM.$nativeSuperclassTag="ArrayBufferView"})()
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