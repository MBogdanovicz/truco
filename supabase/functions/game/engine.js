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
if(a[b]!==s){A.iS(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.eE(b)
return new s(c,this)}:function(){if(s===null)s=A.eE(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.eE(a).prototype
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
eL(a,b,c,d){return{i:a,p:b,e:c,x:d}},
eG(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.eJ==null){A.iH()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.d(A.fd("Return interceptor for "+A.v(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.dM
if(o==null)o=$.dM=A.e3(n)
p=q[o]}if(p!=null)return p
p=A.iM(a)
if(p!=null)return p
if(typeof a=="function")return B.a1
s=Object.getPrototypeOf(a)
if(s==null)return B.N
if(s===Object.prototype)return B.N
if(typeof q=="function"){o=$.dM
if(o==null)o=$.dM=A.e3(n)
Object.defineProperty(q,o,{value:B.H,enumerable:false,writable:true,configurable:true})
return B.H}return B.H},
eX(a,b){if(a<0||a>4294967295)throw A.d(A.aL(a,0,4294967295,"length",null))
return J.hj(new Array(a),b)},
el(a,b){if(a<0)throw A.d(A.d5("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
ek(a,b){if(a<0)throw A.d(A.d5("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("j<0>"))},
hj(a,b){var s=A.e(a,b.h("j<0>"))
s.$flags=1
return s},
ay(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bx.prototype
return J.cD.prototype}if(typeof a=="string")return J.b8.prototype
if(a==null)return J.by.prototype
if(typeof a=="boolean")return J.cC.prototype
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.as.prototype
if(typeof a=="symbol")return J.bC.prototype
if(typeof a=="bigint")return J.bA.prototype
return a}if(a instanceof A.o)return a
return J.eG(a)},
d4(a){if(typeof a=="string")return J.b8.prototype
if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.as.prototype
if(typeof a=="symbol")return J.bC.prototype
if(typeof a=="bigint")return J.bA.prototype
return a}if(a instanceof A.o)return a
return J.eG(a)},
cm(a){if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(typeof a!="object"){if(typeof a=="function")return J.as.prototype
if(typeof a=="symbol")return J.bC.prototype
if(typeof a=="bigint")return J.bA.prototype
return a}if(a instanceof A.o)return a
return J.eG(a)},
O(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ay(a).C(a,b)},
ag(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.iK(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.d4(a).j(a,b)},
fW(a,b,c){return J.cm(a).i(a,b,c)},
eg(a,b){return J.cm(a).k(a,b)},
fX(a,b){return J.cm(a).W(a,b)},
eh(a,b){return J.cm(a).M(a,b)},
aj(a){return J.ay(a).gB(a)},
fY(a){return J.d4(a).gt(a)},
fZ(a){return J.cm(a).gv(a)},
aA(a){return J.cm(a).gq(a)},
b0(a){return J.d4(a).gm(a)},
h_(a){return J.ay(a).gF(a)},
cn(a){return J.ay(a).l(a)},
cA:function cA(){},
cC:function cC(){},
by:function by(){},
bB:function bB(){},
at:function at(){},
cP:function cP(){},
c0:function c0(){},
as:function as(){},
bA:function bA(){},
bC:function bC(){},
j:function j(a){this.$ti=a},
cB:function cB(){},
dg:function dg(a){this.$ti=a},
aB:function aB(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bz:function bz(){},
bx:function bx(){},
cD:function cD(){},
b8:function b8(){}},A={em:function em(){},
eT(a,b,c){if(t.V.b(a))return new A.c5(a,b.h("@<0>").D(c).h("c5<1,2>"))
return new A.aC(a,b.h("@<0>").D(c).h("aC<1,2>"))},
hk(a){return new A.bF("Field '"+a+"' has not been initialized.")},
av(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
ew(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
iu(a,b,c){return a},
eK(a){var s,r
for(s=$.a2.length,r=0;r<s;++r)if(a===$.a2[r])return!0
return!1},
ev(a,b,c,d){A.et(b,"start")
if(c!=null){A.et(c,"end")
if(b>c)A.W(A.aL(b,0,c,"start",null))}return new A.bW(a,b,c,d.h("bW<0>"))},
f2(a,b,c,d){if(t.V.b(a))return new A.bv(a,b,c.h("@<0>").D(d).h("bv<1,2>"))
return new A.aK(a,b,c.h("@<0>").D(d).h("aK<1,2>"))},
bw(){return new A.bh("No element")},
eW(){return new A.bh("Too many elements")},
bj:function bj(){},
bq:function bq(a,b){this.a=a
this.$ti=b},
aC:function aC(a,b){this.a=a
this.$ti=b},
c5:function c5(a,b){this.a=a
this.$ti=b},
aD:function aD(a,b){this.a=a
this.$ti=b},
d9:function d9(a,b){this.a=a
this.b=b},
d8:function d8(a){this.a=a},
bF:function bF(a){this.a=a},
dt:function dt(){},
f:function f(){},
J:function J(){},
bW:function bW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
a9:function a9(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aK:function aK(a,b,c){this.a=a
this.b=b
this.$ti=c},
bv:function bv(a,b,c){this.a=a
this.b=b
this.$ti=c},
bJ:function bJ(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
ab:function ab(a,b,c){this.a=a
this.b=b
this.$ti=c},
ad:function ad(a,b,c){this.a=a
this.b=b
this.$ti=c},
c3:function c3(a,b,c){this.a=a
this.b=b
this.$ti=c},
c4:function c4(a,b){this.a=a
this.$ti=b},
aO:function aO(a,b){this.a=a
this.$ti=b},
w:function w(){},
bS:function bS(a,b){this.a=a
this.$ti=b},
bt(a,b,c){var s,r,q,p,o,n,m,l=A.Z(a.gH(),!0,b),k=l.length,j=0
for(;;){if(!(j<k)){s=!0
break}r=l[j]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++j}if(s){q={}
for(p=0,j=0;j<l.length;l.length===k||(0,A.C)(l),++j,p=o){r=l[j]
c.a(a.j(0,r))
o=p+1
q[r]=p}n=A.Z(a.ga0(),!0,c)
m=new A.I(q,n,b.h("@<0>").D(c).h("I<1,2>"))
m.$keys=l
return m}return new A.bs(A.hl(a,b,c),b.h("@<0>").D(c).h("bs<1,2>"))},
ha(){throw A.d(A.c2("Cannot modify constant Set"))},
fJ(a){var s=A.fI(a)
if(s!=null)return s
return"minified:"+a},
iK(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
v(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cn(a)
return s},
bQ(a){var s,r=$.f4
if(r==null)r=$.f4=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
cQ(a){var s,r,q,p
if(a instanceof A.o)return A.a1(A.an(a),null)
s=J.ay(a)
if(s===B.a0||s===B.a2||t.ak.b(a)){r=B.I(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.a1(A.an(a),null)},
f5(a){var s,r,q
if(a==null||typeof a=="number"||A.eB(a))return J.cn(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ao)return a.l(0)
if(a instanceof A.ae)return a.be(!0)
s=$.fV()
for(r=0;r<1;++r){q=s[r].co(a)
if(q!=null)return q}return"Instance of '"+A.cQ(a)+"'"},
R(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.d.bd(s,10)|55296)>>>0,s&1023|56320)}throw A.d(A.aL(a,0,1114111,null,null))},
b(a,b){if(a==null)J.b0(a)
throw A.d(A.eF(a,b))},
eF(a,b){var s,r="index"
if(!A.eC(b))return new A.ak(!0,b,r,null)
s=J.b0(a)
if(b<0||b>=s)return A.ei(b,s,a,r)
return A.es(b,r)},
ir(a){return new A.ak(!0,a,null,null)},
d(a){return A.Q(a,new Error())},
Q(a,b){var s
if(a==null)a=new A.c_()
b.dartException=a
s=A.iT
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
iT(){return J.cn(this.dartException)},
W(a,b){throw A.Q(a,b==null?new Error():b)},
az(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.W(A.hY(a,b,c),s)},
hY(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.c1("'"+s+"': Cannot "+o+" "+l+k+n)},
C(a){throw A.d(A.X(a))},
al(a){var s,r,q,p,o,n
a=A.iP(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.e([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.dJ(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
dK(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
fc(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
en(a,b){var s=b==null,r=s?null:b.method
return new A.cE(a,r,s?null:b.receiver)},
eN(a){if(a==null)return new A.dr(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.b_(a,a.dartException)
return A.iq(a)},
b_(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
iq(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.d.bd(r,16)&8191)===10)switch(q){case 438:return A.b_(a,A.en(A.v(s)+" (Error "+q+")",null))
case 445:case 5007:A.v(s)
return A.b_(a,new A.bP())}}if(a instanceof TypeError){p=$.fL()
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
if(g!=null)return A.b_(a,A.en(A.V(s),g))
else{g=o.U(s)
if(g!=null){g.method="call"
return A.b_(a,A.en(A.V(s),g))}else if(n.U(s)!=null||m.U(s)!=null||l.U(s)!=null||k.U(s)!=null||j.U(s)!=null||m.U(s)!=null||i.U(s)!=null||h.U(s)!=null){A.V(s)
return A.b_(a,new A.bP())}}return A.b_(a,new A.cW(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bV()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.b_(a,new A.ak(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bV()
return a},
eM(a){if(a==null)return J.aj(a)
if(typeof a=="object")return A.bQ(a)
return J.aj(a)},
iv(a){if(typeof a=="number")return B.k.gB(a)
if(a instanceof A.d3)return A.bQ(a)
if(a instanceof A.ae)return a.gB(a)
return A.eM(a)},
iB(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
i5(a,b,c,d,e,f){t.Z.a(a)
switch(A.y(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.dL("Unsupported number of arguments for wrapped closure"))},
iw(a,b){var s=a.$identity
if(!!s)return s
s=A.ix(a,b)
a.$identity=s
return s},
ix(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.i5)},
h9(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cT().constructor.prototype):Object.create(new A.b1(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.eU(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.h5(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.eU(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
h5(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.h1)}throw A.d("Error in functionType of tearoff")},
h6(a,b,c,d){var s=A.eS
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
eU(a,b,c,d){if(c)return A.h8(a,b,d)
return A.h6(b.length,d,a,b)},
h7(a,b,c,d){var s=A.eS,r=A.h2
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
h8(a,b,c){var s,r
if($.eQ==null)$.eQ=A.eP("interceptor")
if($.eR==null)$.eR=A.eP("receiver")
s=b.length
r=A.h7(s,c,a,b)
return r},
eE(a){return A.h9(a)},
h1(a,b){return A.ck(v.typeUniverse,A.an(a.a),b)},
eS(a){return a.a},
h2(a){return a.b},
eP(a){var s,r,q,p=new A.b1("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.d(A.d5("Field name "+a+" not found."))},
e3(a){return v.getIsolateTag(a)},
iM(a){var s,r,q,p,o,n=A.V($.fF.$1(a)),m=$.e_[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.e9[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fu($.fD.$2(a,n))
if(q!=null){m=$.e_[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.e9[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.eb(s)
$.e_[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.e9[n]=s
return s}if(p==="-"){o=A.eb(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.fG(a,s)
if(p==="*")throw A.d(A.fd(n))
if(v.leafTags[n]===true){o=A.eb(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.fG(a,s)},
fG(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.eL(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
eb(a){return J.eL(a,!1,null,!!a.$iY)},
iO(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.eb(s)
else return J.eL(s,c,null,null)},
iH(){if(!0===$.eJ)return
$.eJ=!0
A.iI()},
iI(){var s,r,q,p,o,n,m,l
$.e_=Object.create(null)
$.e9=Object.create(null)
A.iG()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.fH.$1(o)
if(n!=null){m=A.iO(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
iG(){var s,r,q,p,o,n,m=B.R()
m=A.bo(B.S,A.bo(B.T,A.bo(B.J,A.bo(B.J,A.bo(B.U,A.bo(B.V,A.bo(B.W(B.I),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.fF=new A.e6(p)
$.fD=new A.e7(o)
$.fH=new A.e8(n)},
bo(a,b){return a(b)||b},
iz(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iP(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
am:function am(a){this.a=a},
ai:function ai(a,b){this.a=a
this.b=b},
cd:function cd(a,b){this.a=a
this.b=b},
bs:function bs(a,b){this.a=a
this.$ti=b},
br:function br(){},
I:function I(a,b,c){this.a=a
this.b=b
this.$ti=c},
aP:function aP(a,b){this.a=a
this.$ti=b},
aQ:function aQ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bu:function bu(){},
aq:function aq(a,b){this.a=a
this.$ti=b},
bU:function bU(){},
dJ:function dJ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bP:function bP(){},
cE:function cE(a,b,c){this.a=a
this.b=b
this.c=c},
cW:function cW(a){this.a=a},
dr:function dr(a){this.a=a},
ao:function ao(){},
cr:function cr(){},
cs:function cs(){},
cU:function cU(){},
cT:function cT(){},
b1:function b1(a,b){this.a=a
this.b=b},
cS:function cS(a){this.a=a},
a4:function a4(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
di:function di(a,b){this.a=a
this.b=b},
dh:function dh(a){this.a=a},
dm:function dm(a,b){this.a=a
this.b=b
this.c=null},
a8:function a8(a,b){this.a=a
this.$ti=b},
aH:function aH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aI:function aI(a,b){this.a=a
this.$ti=b},
bH:function bH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a7:function a7(a,b){this.a=a
this.$ti=b},
bG:function bG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bD:function bD(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
e6:function e6(a){this.a=a},
e7:function e7(a){this.a=a},
e8:function e8(a){this.a=a},
ae:function ae(){},
aU:function aU(){},
bk:function bk(){},
ba:function ba(){},
bM:function bM(){},
cG:function cG(){},
bb:function bb(){},
bK:function bK(){},
bL:function bL(){},
cH:function cH(){},
cI:function cI(){},
cJ:function cJ(){},
cK:function cK(){},
cL:function cL(){},
cM:function cM(){},
cN:function cN(){},
bN:function bN(){},
cO:function cO(){},
c9:function c9(){},
ca:function ca(){},
cb:function cb(){},
cc:function cc(){},
eu(a,b){var s=b.c
return s==null?b.c=A.ci(a,"eV",[b.x]):s},
f7(a){var s=a.w
if(s===6||s===7)return A.f7(a.x)
return s===11||s===12},
hp(a){return a.as},
a6(a){return A.dS(v.typeUniverse,a,!1)},
aW(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.aW(a1,s,a3,a4)
if(r===s)return a2
return A.fl(a1,r,!0)
case 7:s=a2.x
r=A.aW(a1,s,a3,a4)
if(r===s)return a2
return A.fk(a1,r,!0)
case 8:q=a2.y
p=A.bn(a1,q,a3,a4)
if(p===q)return a2
return A.ci(a1,a2.x,p)
case 9:o=a2.x
n=A.aW(a1,o,a3,a4)
m=a2.y
l=A.bn(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.ey(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bn(a1,j,a3,a4)
if(i===j)return a2
return A.fm(a1,k,i)
case 11:h=a2.x
g=A.aW(a1,h,a3,a4)
f=a2.y
e=A.im(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.fj(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bn(a1,d,a3,a4)
o=a2.x
n=A.aW(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.ez(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.d(A.cp("Attempted to substitute unexpected RTI kind "+a0))}},
bn(a,b,c,d){var s,r,q,p,o=b.length,n=A.dT(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aW(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
io(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.dT(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aW(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
im(a,b,c,d){var s,r=b.a,q=A.bn(a,r,c,d),p=b.b,o=A.bn(a,p,c,d),n=b.c,m=A.io(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.cZ()
s.a=q
s.b=o
s.c=m
return s},
e(a,b){a[v.arrayRti]=b
return a},
fE(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.iE(s)
return a.$S()}return null},
iJ(a,b){var s
if(A.f7(b))if(a instanceof A.ao){s=A.fE(a)
if(s!=null)return s}return A.an(a)},
an(a){if(a instanceof A.o)return A.i(a)
if(Array.isArray(a))return A.x(a)
return A.eA(J.ay(a))},
x(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
i(a){var s=a.$ti
return s!=null?s:A.eA(a)},
eA(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.i4(a,s)},
i4(a,b){var s=a instanceof A.ao?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.hO(v.typeUniverse,s.name)
b.$ccache=r
return r},
iE(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.dS(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
iD(a){return A.aX(A.i(a))},
eD(a){var s
if(a instanceof A.ae)return A.iA(a.$r,a.aw())
s=a instanceof A.ao?A.fE(a):null
if(s!=null)return s
if(t.dm.b(a))return J.h_(a).a
if(Array.isArray(a))return A.x(a)
return A.an(a)},
aX(a){var s=a.r
return s==null?a.r=new A.d3(a):s},
iA(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.b(q,0)
s=A.ck(v.typeUniverse,A.eD(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.b(q,r)
s=A.fo(v.typeUniverse,s,A.eD(q[r]))}return A.ck(v.typeUniverse,s,a)},
af(a){return A.aX(A.dS(v.typeUniverse,a,!1))},
i3(a){var s=this
s.b=A.il(s)
return s.b(a)},
il(a){var s,r,q,p,o
if(a===t.K)return A.ib
if(A.aY(a))return A.ig
s=a.w
if(s===6)return A.i1
if(s===1)return A.fz
if(s===7)return A.i6
r=A.ik(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aY)){a.f="$i"+q
if(q==="h")return A.i9
if(a===t.m)return A.i8
return A.ie}}else if(s===10){p=A.iz(a.x,a.y)
o=p==null?A.fz:p
return o==null?A.ft(o):o}return A.i_},
ik(a){if(a.w===8){if(a===t.S)return A.eC
if(a===t.i||a===t.o)return A.ia
if(a===t.N)return A.id
if(a===t.y)return A.eB}return null},
i2(a){var s=this,r=A.hZ
if(A.aY(s))r=A.hV
else if(s===t.K)r=A.ft
else if(A.bp(s)){r=A.i0
if(s===t.h6)r=A.fr
else if(s===t.dk)r=A.fu
else if(s===t.fQ)r=A.aV
else if(s===t.cg)r=A.dU
else if(s===t.cD)r=A.hS
else if(s===t.an)r=A.hU}else if(s===t.S)r=A.y
else if(s===t.N)r=A.V
else if(s===t.y)r=A.hQ
else if(s===t.o)r=A.fs
else if(s===t.i)r=A.hR
else if(s===t.m)r=A.hT
s.a=r
return s.a(a)},
i_(a){var s=this
if(a==null)return A.bp(s)
return A.iL(v.typeUniverse,A.iJ(a,s),s)},
i1(a){if(a==null)return!0
return this.x.b(a)},
ie(a){var s,r=this
if(a==null)return A.bp(r)
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.ay(a)[s]},
i9(a){var s,r=this
if(a==null)return A.bp(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.ay(a)[s]},
i8(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
fy(a){if(typeof a=="object"){if(a instanceof A.o)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hZ(a){var s=this
if(a==null){if(A.bp(s))return a}else if(s.b(a))return a
throw A.Q(A.fv(a,s),new Error())},
i0(a){var s=this
if(a==null||s.b(a))return a
throw A.Q(A.fv(a,s),new Error())},
fv(a,b){return new A.cg("TypeError: "+A.fe(a,A.a1(b,null)))},
fe(a,b){return A.cw(a)+": type '"+A.a1(A.eD(a),null)+"' is not a subtype of type '"+b+"'"},
a5(a,b){return new A.cg("TypeError: "+A.fe(a,b))},
i6(a){var s=this
return s.x.b(a)||A.eu(v.typeUniverse,s).b(a)},
ib(a){return a!=null},
ft(a){if(a!=null)return a
throw A.Q(A.a5(a,"Object"),new Error())},
ig(a){return!0},
hV(a){return a},
fz(a){return!1},
eB(a){return!0===a||!1===a},
hQ(a){if(!0===a)return!0
if(!1===a)return!1
throw A.Q(A.a5(a,"bool"),new Error())},
aV(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.Q(A.a5(a,"bool?"),new Error())},
hR(a){if(typeof a=="number")return a
throw A.Q(A.a5(a,"double"),new Error())},
hS(a){if(typeof a=="number")return a
if(a==null)return a
throw A.Q(A.a5(a,"double?"),new Error())},
eC(a){return typeof a=="number"&&Math.floor(a)===a},
y(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.Q(A.a5(a,"int"),new Error())},
fr(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.Q(A.a5(a,"int?"),new Error())},
ia(a){return typeof a=="number"},
fs(a){if(typeof a=="number")return a
throw A.Q(A.a5(a,"num"),new Error())},
dU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.Q(A.a5(a,"num?"),new Error())},
id(a){return typeof a=="string"},
V(a){if(typeof a=="string")return a
throw A.Q(A.a5(a,"String"),new Error())},
fu(a){if(typeof a=="string")return a
if(a==null)return a
throw A.Q(A.a5(a,"String?"),new Error())},
hT(a){if(A.fy(a))return a
throw A.Q(A.a5(a,"JSObject"),new Error())},
hU(a){if(a==null)return a
if(A.fy(a))return a
throw A.Q(A.a5(a,"JSObject?"),new Error())},
fA(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.a1(a[q],b)
return s},
ij(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.fA(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.a1(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
fw(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.a1(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.a1(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.a1(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.a1(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.a1(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
a1(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.a1(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.a1(a.x,b)+">"
if(l===8){p=A.ip(a.x)
o=a.y
return o.length>0?p+("<"+A.fA(o,b)+">"):p}if(l===10)return A.ij(a,b)
if(l===11)return A.fw(a,b,null)
if(l===12)return A.fw(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.b(b,n)
return b[n]}return"?"},
ip(a){var s=A.fI(a)
if(s!=null)return s
return"minified:"+a},
hP(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
hO(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.dS(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cj(a,5,"#")
q=A.dT(s)
for(p=0;p<s;++p)q[p]=r
o=A.ci(a,b,q)
n[b]=o
return o}else return m},
hN(a,b){return A.fp(a.tR,b)},
hM(a,b){return A.fp(a.eT,b)},
dS(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.fn(a,null,b,!1)
r.set(b,s)
return s},
ck(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.fn(a,b,c,!0)
q.set(c,r)
return r},
fo(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.ey(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
fn(a,b,c,d){return A.hF(A.hz(a,b,c,d))},
ax(a,b){b.a=A.i2
b.b=A.i3
return b},
cj(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ac(null,null)
s.w=b
s.as=c
r=A.ax(a,s)
a.eC.set(c,r)
return r},
fl(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.hK(a,b,r,c)
a.eC.set(r,s)
return s},
hK(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aY(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.bp(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.ac(null,null)
q.w=6
q.x=b
q.as=c
return A.ax(a,q)},
fk(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.hI(a,b,r,c)
a.eC.set(r,s)
return s},
hI(a,b,c,d){var s,r
if(d){s=b.w
if(A.aY(b)||b===t.K)return b
else if(s===1)return A.ci(a,"eV",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.ac(null,null)
r.w=7
r.x=b
r.as=c
return A.ax(a,r)},
hL(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ac(null,null)
s.w=13
s.x=b
s.as=q
r=A.ax(a,s)
a.eC.set(q,r)
return r},
ch(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
hH(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
ci(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.ch(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ac(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.ax(a,r)
a.eC.set(p,q)
return q},
ey(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.ch(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ac(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.ax(a,o)
a.eC.set(q,n)
return n},
fm(a,b,c){var s,r,q="+"+(b+"("+A.ch(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ac(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.ax(a,s)
a.eC.set(q,r)
return r},
fj(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.ch(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.ch(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.hH(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ac(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.ax(a,p)
a.eC.set(r,o)
return o},
ez(a,b,c,d){var s,r=b.as+("<"+A.ch(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.hJ(a,b,c,r,d)
a.eC.set(r,s)
return s},
hJ(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.dT(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aW(a,b,r,0)
m=A.bn(a,c,r,0)
return A.ez(a,n,m,c!==m)}}l=new A.ac(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.ax(a,l)},
hz(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
hF(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.hB(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.fg(a,r,l,k,!1)
else if(q===46)r=A.fg(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.aS(a.u,a.e,k.pop()))
break
case 94:k.push(A.hL(a.u,k.pop()))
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
case 62:A.hD(a,k)
break
case 38:A.hC(a,k)
break
case 63:p=a.u
k.push(A.fl(p,A.aS(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.fk(p,A.aS(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.hA(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.fh(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.hG(a.u,a.e,o)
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
return A.aS(a.u,a.e,m)},
hB(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
fg(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.hP(s,o.x)[p]
if(n==null)A.W('No "'+p+'" in "'+A.hp(o)+'"')
d.push(A.ck(s,o,n))}else d.push(p)
return m},
hD(a,b){var s,r=a.u,q=A.ff(a,b),p=b.pop()
if(typeof p=="string")b.push(A.ci(r,p,q))
else{s=A.aS(r,a.e,p)
switch(s.w){case 11:b.push(A.ez(r,s,q,a.n))
break
default:b.push(A.ey(r,s,q))
break}}},
hA(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.ff(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.aS(p,a.e,o)
q=new A.cZ()
q.a=s
q.b=n
q.c=m
b.push(A.fj(p,r,q))
return
case-4:b.push(A.fm(p,b.pop(),s))
return
default:throw A.d(A.cp("Unexpected state under `()`: "+A.v(o)))}},
hC(a,b){var s=b.pop()
if(0===s){b.push(A.cj(a.u,1,"0&"))
return}if(1===s){b.push(A.cj(a.u,4,"1&"))
return}throw A.d(A.cp("Unexpected extended operation "+A.v(s)))},
ff(a,b){var s=b.splice(a.p)
A.fh(a.u,a.e,s)
a.p=b.pop()
return s},
aS(a,b,c){if(typeof c=="string")return A.ci(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.hE(a,b,c)}else return c},
fh(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.aS(a,b,c[s])},
hG(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.aS(a,b,c[s])},
hE(a,b,c){var s,r,q=b.w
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
iL(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.M(a,b,null,c,null)
r.set(c,s)}return s},
M(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aY(d))return!0
s=b.w
if(s===4)return!0
if(A.aY(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.M(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.M(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.M(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.M(a,b.x,c,d,e))return!1
return A.M(a,A.eu(a,b),c,d,e)}if(s===6)return A.M(a,p,c,d,e)&&A.M(a,b.x,c,d,e)
if(q===7){if(A.M(a,b,c,d.x,e))return!0
return A.M(a,b,c,A.eu(a,d),e)}if(q===6)return A.M(a,b,c,p,e)||A.M(a,b,c,d.x,e)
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
if(!A.M(a,j,c,i,e)||!A.M(a,i,e,j,c))return!1}return A.fx(a,b.x,c,d.x,e)}if(q===11){if(b===t.h)return!0
if(p)return!1
return A.fx(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.i7(a,b,c,d,e)}if(o&&q===10)return A.ic(a,b,c,d,e)
return!1},
fx(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.M(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.M(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.M(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.M(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.M(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
i7(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.ck(a,b,r[o])
return A.fq(a,p,null,c,d.y,e)}return A.fq(a,b.y,null,c,d.y,e)},
fq(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.M(a,b[s],d,e[s],f))return!1
return!0},
ic(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.M(a,r[s],c,q[s],e))return!1
return!0},
bp(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aY(a))if(s!==6)r=s===7&&A.bp(a.x)
return r},
aY(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
fp(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
dT(a){return a>0?new Array(a):v.typeUniverse.sEA},
ac:function ac(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cZ:function cZ(){this.c=this.b=this.a=null},
d3:function d3(a){this.a=a},
cY:function cY(){},
cg:function cg(a){this.a=a},
fi(a,b,c){return 0},
cf:function cf(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bl:function bl(a,b){this.a=a
this.$ti=b},
eZ(a,b){return new A.a4(a.h("@<0>").D(b).h("a4<1,2>"))},
T(a,b,c){return b.h("@<0>").D(c).h("eo<1,2>").a(A.iB(a,new A.a4(b.h("@<0>").D(c).h("a4<1,2>"))))},
k(a,b){return new A.a4(a.h("@<0>").D(b).h("a4<1,2>"))},
f_(a){return new A.aR(a.h("aR<0>"))},
bI(a){return new A.aR(a.h("aR<0>"))},
ex(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
hl(a,b,c){var s=A.eZ(b,c)
a.N(0,new A.dn(s,b,c))
return s},
ep(a,b,c){var s=A.eZ(b,c)
s.W(0,a)
return s},
hm(a,b){var s=A.f_(b)
s.W(0,a)
return s},
eq(a){var s,r
if(A.eK(a))return"{...}"
s=new A.bi("")
try{r={}
B.a.k($.a2,a)
s.a+="{"
r.a=!0
a.N(0,new A.dq(r,s))
s.a+="}"}finally{if(0>=$.a2.length)return A.b($.a2,-1)
$.a2.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
aR:function aR(a){var _=this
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
dn:function dn(a,b,c){this.a=a
this.b=b
this.c=c},
u:function u(){},
q:function q(){},
dp:function dp(a){this.a=a},
dq:function dq(a,b){this.a=a
this.b=b},
c7:function c7(a,b){this.a=a
this.$ti=b},
c8:function c8(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cl:function cl(){},
b9:function b9(){},
aN:function aN(a,b){this.a=a
this.$ti=b},
au:function au(){},
ce:function ce(){},
bm:function bm(){},
ii(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.eN(r)
q=String(s)
throw A.d(new A.db(q))}q=A.dV(p)
return q},
dV(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.d0(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.dV(a[s])
return a},
eY(a,b,c){return new A.bE(a,b)},
hX(a){return a.R()},
hx(a,b){return new A.dO(a,[],A.iy())},
hy(a,b,c){var s,r=new A.bi(""),q=A.hx(r,b)
q.ak(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
d0:function d0(a,b){this.a=a
this.b=b
this.c=null},
dN:function dN(a){this.a=a},
d1:function d1(a){this.a=a},
ct:function ct(){},
cv:function cv(){},
bE:function bE(a,b){this.a=a
this.b=b},
cF:function cF(a,b){this.a=a
this.b=b},
dj:function dj(){},
dl:function dl(a){this.b=a},
dk:function dk(a){this.a=a},
dP:function dP(){},
dQ:function dQ(a,b){this.a=a
this.b=b},
dO:function dO(a,b,c){this.c=a
this.a=b
this.b=c},
f0(a,b,c,d){var s,r=c?J.el(a,d):J.eX(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
Z(a,b,c){var s,r=A.e([],c.h("j<0>"))
for(s=J.aA(a);s.n();)B.a.k(r,c.a(s.gp()))
if(b)return r
r.$flags=1
return r},
aa(a,b){var s,r
if(Array.isArray(a))return A.e(a.slice(0),b.h("j<0>"))
s=A.e([],b.h("j<0>"))
for(r=J.aA(a);r.n();)B.a.k(s,r.gp())
return s},
hn(a,b,c){var s,r=J.el(a,c)
for(s=0;s<a;++s)B.a.i(r,s,b.$1(s))
return r},
l(a,b){var s=A.Z(a,!1,b)
s.$flags=3
return s},
f9(a,b,c){var s=J.aA(b)
if(!s.n())return a
if(c.length===0){do a+=A.v(s.gp())
while(s.n())}else{a+=A.v(s.gp())
while(s.n())a=a+c+A.v(s.gp())}return a},
hc(a,b,c){var s,r
for(s=0;s<3;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.h0(b,"name","No enum value with that name"))},
hb(a,b){var s,r,q=A.k(t.N,b)
for(s=0;s<2;++s){r=a[s]
q.i(0,r.b,r)}return q},
cw(a){if(typeof a=="number"||A.eB(a)||a==null)return J.cn(a)
if(typeof a=="string")return JSON.stringify(a)
return A.f5(a)},
cp(a){return new A.co(a)},
d5(a){return new A.ak(!1,null,null,a)},
h0(a,b,c){return new A.ak(!0,a,b,c)},
f6(a){var s=null
return new A.bf(s,s,!1,s,s,a)},
es(a,b){return new A.bf(null,null,!0,a,b,"Value not in range")},
aL(a,b,c,d,e){return new A.bf(b,c,!0,a,d,"Invalid value")},
ho(a,b,c){if(0>a||a>c)throw A.d(A.aL(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.aL(b,a,c,"end",null))
return b}return c},
et(a,b){if(a<0)throw A.d(A.aL(a,0,null,b,null))
return a},
ei(a,b,c,d){return new A.cz(b,!0,a,d,"Index out of range")},
c2(a){return new A.c1(a)},
fd(a){return new A.cV(a)},
f8(a){return new A.bh(a)},
X(a){return new A.cu(a)},
hi(a,b,c){var s,r
if(A.eK(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.e([],t.s)
B.a.k($.a2,a)
try{A.ih(a,s)}finally{if(0>=$.a2.length)return A.b($.a2,-1)
$.a2.pop()}r=A.f9(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ej(a,b,c){var s,r
if(A.eK(a))return b+"..."+c
s=new A.bi(b)
B.a.k($.a2,a)
try{r=s
r.a=A.f9(r.a,a,", ")}finally{if(0>=$.a2.length)return A.b($.a2,-1)
$.a2.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
ih(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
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
f1(a,b,c,d,e){return new A.aD(a,b.h("@<0>").D(c).D(d).D(e).h("aD<1,2,3,4>"))},
f3(a,b,c,d){var s
if(B.p===c){s=B.d.gB(a)
b=J.aj(b)
return A.ew(A.av(A.av($.ee(),s),b))}if(B.p===d){s=B.d.gB(a)
b=J.aj(b)
c=J.aj(c)
return A.ew(A.av(A.av(A.av($.ee(),s),b),c))}s=B.d.gB(a)
b=J.aj(b)
c=J.aj(c)
d=J.aj(d)
d=A.ew(A.av(A.av(A.av(A.av($.ee(),s),b),c),d))
return d},
cX:function cX(){},
z:function z(){},
co:function co(a){this.a=a},
c_:function c_(){},
ak:function ak(a,b,c,d){var _=this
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
c1:function c1(a){this.a=a},
cV:function cV(a){this.a=a},
bh:function bh(a){this.a=a},
cu:function cu(a){this.a=a},
bV:function bV(){},
dL:function dL(a){this.a=a},
db:function db(a){this.a=a},
c:function c(){},
H:function H(a,b,c){this.a=a
this.b=b
this.$ti=c},
bO:function bO(){},
o:function o(){},
bi:function bi(a){this.a=a},
d_:function d_(){},
aT:function aT(){this.b=this.a=0},
fb(a){var s=a.a
return s.db==null&&!s.dy&&s.ay+1<5},
is(a,b,c,d,e,f){return new A.dW(e,c,b,a,d).$3(a,f,d)},
iR(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.aa(a1,t.l),c=A.aa(a,t.R)
for(s=A.x(c),r=s.h("n(1)"),s=s.h("ad<1>"),q=s.h("c.E"),p=b,o=a2;;){n={}
m=A.eH(d)
if(m!=null)return m.a
while(l=c.length,l<4){if(!(o>=0&&o<4))return A.b(a0,o)
k=a0[o]
if(p!=null&&p.a===o){j=B.a.aJ(k,p.b)
p=null}else j=A.eI(k,c,d,o)
B.a.k(c,new A.ai(o,B.a.bp(k,j)))
o=B.d.u(o+1,4)}i=n.a=-2
for(h=0;h<l;++h,i=g){g=Math.max(i,c[h].b)
n.a=g}f=A.aa(new A.ad(c,r.a(new A.ec(n)),s),q)
l=A.x(f)
e=new A.ab(f,l.h("B(1)").a(new A.ed()),l.h("ab<1,B>")).aR(0)
B.a.k(d,e.a===1?e.ga8(0):null)
o=B.a.gG(f).a
B.a.J(c)}},
eI(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=new A.e5(a),c=new A.e4(a)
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
cq:function cq(){},
bY:function bY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.f=_.e=null
_.r=!1},
dB:function dB(){},
dv:function dv(){},
dy:function dy(){},
dz:function dz(a){this.a=a},
dA:function dA(a){this.a=a},
dx:function dx(a){this.a=a},
dw:function dw(a,b,c){this.a=a
this.b=b
this.c=c},
dC:function dC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dW:function dW(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dX:function dX(a){this.a=a},
dY:function dY(){},
ec:function ec(a){this.a=a},
ed:function ed(){},
e5:function e5(a){this.a=a},
e4:function e4(a){this.a=a},
h3(a,b){return new A.D(a,b)},
h4(a){return new A.D(B.a.bk(B.D,new A.d6(a)),B.a.bk(B.t,new A.d7(a)))},
a0:function a0(a,b){this.a=a
this.b=b},
S:function S(a,b,c){this.c=a
this.a=b
this.b=c},
D:function D(a,b){this.a=a
this.b=b},
d6:function d6(a){this.a=a},
d7:function d7(a){this.a=a},
iC(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=t.S,a6=A.k(a5,t.cq)
for(s=t.N,r=0;r<4;++r)a6.i(0,r,A.bI(s))
if(B.a.S(a7,new A.e0()))return a6
q=new A.e2(a6)
p=A.bI(t.H)
o=A.k(a5,t.L)
for(a5=a7.length,s=t._,n=!1,m=null,l=1,k=0,j=!1,i=!1,h=0;h<a7.length;a7.length===a5||(0,A.C)(a7),++h){g=a7[h]
A:{if(g instanceof A.b7){o.J(0)
m=g
l=1
k=0
j=!1
i=!1
break A}if(g instanceof A.be){k=g.b
break A}if(g instanceof A.b6){p.k(0,(g.a&1)===0?B.b:B.c)
i=k===6
j=!0
break A}if(g instanceof A.b2){if(l===3&&!g.c)o.i(0,g.a,g.b)
break A}if(g instanceof A.bg){l=g.a+1
break A}if(g instanceof A.ar){f=g.a
e=m!=null
if(e&&m.e==null&&g.b>1)n=!0
if(!e||f==null)continue
if(i)q.$2(f,"game_seis_burro")
e=!j
if(e&&g.b===12)q.$2(f,"game_truco_12")
if(m.f)q.$2(f,"game_iron_hand")
for(d=m.d,c=m.b,r=0;r<4;++r){if(((r&1)===0?B.b:B.c)!==f)continue
if(e&&J.O(o.j(0,r),B.L))a6.j(0,r).k(0,"game_ace_river")
b=c.length
if(b!==4)continue
if(!(r<b))return A.b(c,r)
a=c[r]
if(a.length===3&&B.a.bj(a,new A.e1()))a6.j(0,r).k(0,"game_666")
b=A.bI(s)
for(a0=a.length,a1=0;a1<a.length;a.length===a0||(0,A.C)(a),++a1){a2=a[a1]
if(a8.A(a2,d)>=10){a3=a8.A(a2,d)-10
if(!(a3>=0&&a3<4))return A.b(B.t,a3)
b.k(0,B.t[a3])}}for(a0=B.ae.gL(),a0=a0.gq(a0);a0.n();){a3=a0.gp()
a4=a3.a
if(b.c2(a3.b))a6.j(0,r).k(0,a4)}}break A}if(g instanceof A.aE||g instanceof A.b3)break A
if(g instanceof A.aG){if(!n)q.$2(g.a,"game_comadre")
e=g.a
if(p.O(0,e))q.$2(e,"game_ran_won")
break A}}}return a6},
e0:function e0(){},
e2:function e2(a){this.a=a},
e1:function e1(){},
fC(a){var s
A:{if(a instanceof A.K){s=A.k(t.N,t.X)
s.i(0,"t","play")
s.i(0,"s",a.a)
s.i(0,"c",a.b.gah())
if(a.c)s.i(0,"x",!0)
break A}if(a instanceof A.L){s=A.T(["t","raise","s",a.a],t.N,t.X)
break A}if(a instanceof A.F){s=A.T(["t","accept","s",a.a],t.N,t.X)
break A}if(a instanceof A.P){s=A.T(["t","fold","s",a.a],t.N,t.X)
break A}s=null}return s},
fB(a){var s,r,q=a.j(0,"s")
q.toString
A.y(q)
s=a.j(0,"t")
A:{if("play"===s){r=a.j(0,"c")
r.toString
q=new A.K(A.h4(A.V(r)),J.O(a.j(0,"x"),!0),q)
break A}if("raise"===s){q=new A.L(q)
break A}if("accept"===s){q=new A.F(q)
break A}if("fold"===s){q=new A.P(q)
break A}q=A.W(A.U("unknown action "+A.v(a.j(0,"t"))))}return q},
it(a,b,c){var s,r,q,p=A.aa(a,t.S)
B.a.aU(p,new A.dZ())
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
cy:function cy(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dc:function dc(){},
dd:function dd(a){this.a=a},
de:function de(a){this.a=a},
df:function df(a){this.a=a},
dZ:function dZ(){},
aJ:function aJ(a,b){this.a=a
this.b=b},
dI:function dI(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
fa(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=new A.bd(b9,c0),b6=new A.du(c0,b9),b7=(c0&1)===0?B.b:B.c,b8=b9.w
A:{if(B.h===b8){s=b9.ga_()===c0&&c6.$1(c0)
break A}if(B.i===b8){s=b9.db===b7&&c6.$1(c0)
break A}s=!1
break A}r=b9.w
q=b9.at
p=b9.f
o=B.d.u(b9.ax+3,4)
n=b9.r
m=b9.z
l=b9.gaf()
k=b9.ay
j=b9.cy
i=b9.db
h=b9.dx
g=t.S
f=A.bt(b9.d,t.H,g)
e=A.e([],t.fd)
for(d=A.l(b9.Q,t.F),c=d.length,b=t.fG,a=0;a<c;++a){a0=d[a]
a1=A.e([],b)
for(a2=a0.a,a3=a2.length,a4=0;a4<a3;++a4)a1.push(b6.$1(a2[a4]))
e.push(new A.cR(a1,a0.b,a0.c))}d=A.e([],b)
for(c=A.l(b9.as,t.n),b=c.length,a=0;a<b;++a)d.push(b6.$1(c[a]))
c=b5.gT()
b=A.e([],t.t)
for(a1=t.L,a5=0;a5<4;++a5){a2=b9.x
if(!(a5<a2.length))return A.b(a2,a5)
a6=A.Z(a2[a5],!1,a1)
a6.$flags=3
b.push(a6.length)}a1=b5.gaP()
a2=b5.gbo()
a3=b9.gae()
a7=b9.bf(c0)
a8=b9.w===B.f&&b9.at===c0
a9=b9.fr
b0=b9.go
b1=A.bt(b9.fy,g,t.x)
b2=t.N
b3=A.bt(d0,g,b2)
b4=t.z
b4=A.ep(d2.a,b4,b4)
b4.W(0,d1)
return new A.aw(c0,b9.b,r,q,p,o,n,m,l,k,j,i,h,f,e,d,c,b,a1,a2,a3,a7,s,a8,a9,b0,b1,c9,c1,c3,c2,c7,c8,b3,A.bt(b4,g,b2),d2.cn(b7),d2.d,c4,c5)},
hr(){var s=t.S
return new A.bX(A.k(s,t.N),A.T([B.b,0,B.c,0],t.H,s))},
bc:function bc(a,b,c){this.a=a
this.b=b
this.c=c},
cR:function cR(a,b,c){this.a=a
this.b=b
this.c=c},
aw:function aw(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9){var _=this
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
du:function du(a,b){this.a=a
this.b=b},
da:function da(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bX:function bX(a,b){var _=this
_.a=a
_.b=null
_.e=_.d=_.c=!1
_.r=b},
U(a){return new A.cx(a)},
bZ(a,b,c){var s,r,q,p,o,n=t.S,m=A.T([B.b,0,B.c,0],t.H,n),l=A.e([],t.aL),k=t.x,j=J.ek(4,k)
for(s=t.Y,r=0;r<4;++r)j[r]=A.e([],s)
q=J.ek(4,k)
for(r=0;r<4;++r)q[r]=A.e([],s)
s=A.e([],t.eF)
p=A.e([],t.cE)
o=new A.aT()
o.ad(c)
n=new A.dD(b,o,m,l,B.d.u(a+3,4),B.j,j,q,s,p,A.k(n,k))
n.an()
return n},
hs(a,b){var s,r,q,p,o=null
A:{s=a instanceof A.K
r=!1
if(s){r=b instanceof A.K
q=a
p=b}else{q=o
p=q}if(r){r=s?p:b
t.D.a(r)
r=q.b.C(0,r.b)&&q.c===r.c&&q.a===r.a
break A}r=!1
if(a instanceof A.L){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.L
q=a}else q=o
if(r){r=s?p:b
t.bA.a(r)
r=q.a===r.a
break A}r=!1
if(a instanceof A.F){if(s)r=p
else{r=b
p=r
s=!0}r=r instanceof A.F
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
iF(a){var s,r,q=A.e([],t.w)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.C)(a),++r)q.push(a[r].b)
return A.eH(q)},
eH(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=0,q=0,p=0;p<s;++p){o=a[p]
if(o===B.b)++r
if(o===B.c)++q}if(r>=2)return B.at
if(q>=2)return B.au
if(s>=2){n=a[0]
m=a[1]
l=n==null
if(!l&&m==null)return new A.am(n)
if(l&&m!=null)return new A.am(m)}if(s===3){if(2>=s)return A.b(a,2)
s=a[2]
return new A.am(s==null?a[0]:s)}return null},
ap:function ap(a,b){this.a=a
this.b=b},
a3:function a3(){},
K:function K(a,b,c){this.b=a
this.c=b
this.a=c},
L:function L(a){this.a=a},
F:function F(a){this.a=a},
P:function P(a){this.a=a},
N:function N(){},
b7:function b7(a,b,c,d){var _=this
_.b=a
_.d=b
_.e=c
_.f=d},
b4:function b4(a,b){this.a=a
this.b=b},
b2:function b2(a,b,c){this.a=a
this.b=b
this.c=c},
be:function be(a,b,c){this.a=a
this.b=b
this.c=c},
bR:function bR(a){this.a=a},
b6:function b6(a){this.a=a},
bg:function bg(a){this.a=a},
ar:function ar(a,b){this.a=a
this.b=b},
aG:function aG(a){this.a=a},
b3:function b3(){},
aE:function aE(){},
a_:function a_(a,b,c){this.a=a
this.b=b
this.c=c},
bT:function bT(a,b,c){this.a=a
this.b=b
this.c=c},
ds:function ds(a,b){this.a=a
this.b=b},
cx:function cx(a){this.a=a},
dD:function dD(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
dH:function dH(a){this.a=a},
dG:function dG(){},
dE:function dE(a,b){this.a=a
this.b=b},
dF:function dF(){},
bd:function bd(a,b){this.a=a
this.b=b},
B:function B(a,b){this.a=a
this.b=b},
iQ(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="forfeit",b1=t.G,b2=t.N,b3=t.X,b4=b1.a(B.K.c5(b6,a9)).P(0,b2,b3),b5=J.ag(b4,"rules")
b5.toString
b5=b1.a(b5).P(0,b2,b3)
h=A.hb(B.a5,t.d1).j(0,b5.j(0,"manilhas"))
g=A.aV(b5.j(0,"coberta"))
f=A.aV(b5.j(0,"cobertaParceiro"))
e=A.aV(b5.j(0,"ferro"))
d=A.aV(b5.j(0,"verNoTruco"))
c=A.aV(b5.j(0,"verNaMaoDeOnze"))
b=A.aV(b5.j(0,"terceiraCarta"))
a=A.aV(b5.j(0,"primeiraCarta"))
a0=A.dU(b5.j(0,"tempo"))
a0=a0==null?a9:B.k.bq(a0)
b5=A.dU(b5.j(0,"lento"))
b5=b5==null?a9:B.k.bq(b5)
if(h==null)h=B.E
if(a0==null)a0=20
if(b5==null)b5=0
b5=new A.dI("paulista","Truco",h,B.ab,11,3,12,g!==!1,f!==!1,e!==!1,d!==!1,c!==!1,b!==!1,a!==!1,a0,b5)
a0=J.ag(b4,"seed")
a0.toString
A.y(a0)
a=J.ag(b4,"firstDealer")
a.toString
A.y(a)
b=J.O(J.ag(b4,"drawDealer"),!0)
c=A.e([],t.bj)
h=J.ag(b4,"bots")
h.toString
t.j.a(h)
g=h.length
f=t.r
a1=0
for(;a1<h.length;h.length===g||(0,A.C)(h),++a1){a2=h[a1]
c.push(a2==null?a9:A.hc(B.a6,A.V(a2),f))}h=t.d
g=A.e([],h)
f=t.k.a(J.ag(b4,"log"))
if(f==null)f=B.a9
e=f.length
a1=0
for(;a1<f.length;f.length===e||(0,A.C)(f),++a1)g.push(b1.a(f[a1]).P(0,b2,b3))
f=t.S
e=A.hr()
d=t.a2
a3=A.l(c,t.gU)
if(!b)a4=g.length!==0&&J.O(B.a.gG(g).j(0,"t"),"draw")
else a4=!0
a5=new A.cy(a4,B.u,A.k(f,f),b5,a0,a,a3,A.e([],h),B.X,e,A.bI(f),A.k(b2,d),A.k(b2,d),A.bI(b2))
a5.bv(c,b,a,g,a9,b5,a0,B.C)
s=a5
r=null
q=null
a0=t.fF.a(J.ag(b4,"act"))
p=a0==null?a9:a0.P(0,b2,b3)
try{if(A.eC(J.ag(b4,b0))){b1=J.ag(b4,b0)
b1.toString
a6=s.ac(A.y(b1))}else if(J.O(J.ag(b4,"timeout"),!0)){b1=s.ck(A.fr(J.ag(b4,"missLimit")))
a6=b1}else{if(p==null){b1=s
a7=A.k(f,t.Q)
b1.V(a7)
if(a7.a===0)b1.I(a7,0)
b1=a7}else{b5=p.j(0,"seat")
b5.toString
A.y(b5)
h=p.j(0,"action")
h.toString
b3=s.c1(b5,b1.a(h).P(0,b2,b3))
b1=b3}a6=b1}o=a6
n=A.k(f,t.W)
for(b1=o,b1=new A.a7(b1,A.i(b1).h("a7<1,2>")).gq(0);b1.n();){b3=b1.d
b3.toString
m=b3
b3=m.a
l=[]
for(b5=m.b,h=b5.length,a1=0;a1<b5.length;b5.length===h||(0,A.C)(b5),++a1){k=b5[a1]
J.eg(l,k.R())}J.fW(n,b3,l)}r=n}catch(a8){n=A.eN(a8)
if(n instanceof A.cx){j=n
q=j.a
r=B.M}else{i=n
q=A.v(i)
r=B.M}}n=s.Q
n===$&&A.r()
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
b3=s.gaj()
if(b3!=null)b1.i(0,"waitingFor",b3)
if(s.ga6())b1.i(0,"reveal",!0)
if(s.gaO())b1.i(0,"opine",!0)
if(s.b)b1.i(0,"draw",!0)
b3=A.e([],t.ez)
for(b5=n.e,h=B.a.gq(b5),g=new A.aO(h,t.ay),f=t.B;g.n();){e=f.a(h.gp())
d=A.k(b2,l)
c=e.a
if(c!=null)d.i(0,"w",c.b)
d.i(0,"p",e.b)
b3.push(d)}b1.i(0,"hands",b3)
if(n.w===B.m){l=A.k(b2,t.a)
for(b2=A.iC(b5,n.b),b2=new A.a7(b2,A.i(b2).h("a7<1,2>")).gq(0);b2.n();){m=b2.d
b3=m.b
if(b3.gv(b3)){b5=m.a
b3=A.aa(b3,A.i(b3).c)
l.i(0,""+b5,b3)}}b1.i(0,"feats",l)}n=n.go
if(n!=null)b1.i(0,b0,n.b)
n=q
if(n!=null)b1.i(0,"error",n)
return B.K.c7(b1,a9)},
iN(){var s,r=v.G.globalThis,q=new A.ea()
if(typeof q=="function")A.W(A.d5("Attempting to rewrap a JS function."))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.hW,q)
s[$.eO()]=q
r.trucoEngine=s},
ea:function ea(){},
fI(a){return v.mangledGlobalNames[a]},
iS(a){throw A.Q(new A.bF("Field '"+a+"' has been assigned during initialization."),new Error())},
r(){throw A.Q(A.hk(""),new Error())},
hW(a,b,c){t.Z.a(a)
if(A.y(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.em.prototype={}
J.cA.prototype={
C(a,b){return a===b},
gB(a){return A.bQ(a)},
l(a){return"Instance of '"+A.cQ(a)+"'"},
gF(a){return A.aX(A.eA(this))}}
J.cC.prototype={
l(a){return String(a)},
gB(a){return a?519018:218159},
gF(a){return A.aX(t.y)},
$it:1,
$in:1}
J.by.prototype={
C(a,b){return null==b},
l(a){return"null"},
gB(a){return 0},
$it:1}
J.bB.prototype={$iG:1}
J.at.prototype={
gB(a){return 0},
l(a){return String(a)}}
J.cP.prototype={}
J.c0.prototype={}
J.as.prototype={
l(a){var s=a[$.fK()]
if(s==null)s=a[$.eO()]
if(s==null)return this.bu(a)
return"JavaScript function for "+J.cn(s)},
$iaF:1}
J.bA.prototype={
gB(a){return 0},
l(a){return String(a)}}
J.bC.prototype={
gB(a){return 0},
l(a){return String(a)}}
J.j.prototype={
k(a,b){A.x(a).c.a(b)
a.$flags&1&&A.az(a,29)
a.push(b)},
bp(a,b){a.$flags&1&&A.az(a,"removeAt",1)
if(b<0||b>=a.length)throw A.d(A.es(b,null))
return a.splice(b,1)[0]},
cj(a,b){var s
a.$flags&1&&A.az(a,"remove",1)
for(s=0;s<a.length;++s)if(J.O(a[s],b)){a.splice(s,1)
return!0}return!1},
W(a,b){var s,r
A.x(a).h("c<1>").a(b)
a.$flags&1&&A.az(a,"addAll",2)
if(Array.isArray(b)){this.by(a,b)
return}for(s=b.length,r=0;r<b.length;b.length===s||(0,A.C)(b),++r)a.push(b[r])},
by(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.d(A.X(a))
for(r=0;r<s;++r)a.push(b[r])},
J(a){a.$flags&1&&A.az(a,"clear","clear")
a.length=0},
ca(a,b,c,d){var s,r,q
d.a(b)
A.x(a).D(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.d(A.X(a))}return r},
bk(a,b){var s,r,q
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.d(A.X(a))}throw A.d(A.bw())},
M(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
bt(a,b,c){var s=a.length
if(b>s)throw A.d(A.aL(b,0,s,"start",null))
if(c<b||c>s)throw A.d(A.aL(c,b,s,"end",null))
if(b===c)return A.e([],A.x(a))
return A.e(a.slice(b,c),A.x(a))},
gG(a){if(a.length>0)return a[0]
throw A.d(A.bw())},
gbm(a){var s=a.length
if(s>0)return a[s-1]
throw A.d(A.bw())},
ga8(a){var s=a.length
if(s===1){if(0>=s)return A.b(a,0)
return a[0]}if(s===0)throw A.d(A.bw())
throw A.d(A.eW())},
S(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.d(A.X(a))}return!1},
bj(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.d(A.X(a))}return!0},
aU(a,b){var s,r,q,p,o,n=A.x(a)
n.h("a(1,1)?").a(b)
a.$flags&2&&A.az(a,"sort")
s=a.length
if(s<2)return
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.cu()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.iw(b,2))
if(p>0)this.bT(a,p)},
bT(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
am(a,b){var s,r,q,p
a.$flags&2&&A.az(a,"shuffle")
s=a.length
while(s>1){r=b.a2(s);--s
q=a.length
if(!(s<q))return A.b(a,s)
p=a[s]
if(!(r>=0&&r<q))return A.b(a,r)
a[s]=a[r]
a[r]=p}},
aJ(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.b(a,s)
if(J.O(a[s],b))return s}return-1},
O(a,b){var s
for(s=0;s<a.length;++s)if(J.O(a[s],b))return!0
return!1},
gt(a){return a.length===0},
gv(a){return a.length!==0},
l(a){return A.ej(a,"[","]")},
gq(a){return new J.aB(a,a.length,A.x(a).h("aB<1>"))},
gB(a){return A.bQ(a)},
gm(a){return a.length},
j(a,b){if(!(b>=0&&b<a.length))throw A.d(A.eF(a,b))
return a[b]},
i(a,b,c){A.x(a).c.a(c)
a.$flags&2&&A.az(a)
if(!(b>=0&&b<a.length))throw A.d(A.eF(a,b))
a[b]=c},
cg(a,b){var s,r
A.x(a).h("n(1)").a(b)
s=a.length-1
if(s<0)return-1
for(r=s;r>=0;--r){if(!(r<a.length))return A.b(a,r)
if(b.$1(a[r]))return r}return-1},
$if:1,
$ic:1,
$ih:1}
J.cB.prototype={
co(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cQ(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.dg.prototype={}
J.aB.prototype={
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
J.bz.prototype={
a1(a,b){var s
A.fs(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaM(b)
if(this.gaM(a)===s)return 0
if(this.gaM(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaM(a){return a===0?1/a<0:a<0},
bq(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.d(A.c2(""+a+".toInt()"))},
aH(a,b,c){if(this.a1(b,c)>0)throw A.d(A.ir(b))
if(this.a1(a,b)<0)return b
if(this.a1(a,c)>0)return c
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
Z(a,b){return(a|0)===a?a/b|0:this.c_(a,b)},
c_(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.d(A.c2("Result of truncating division is "+A.v(s)+": "+A.v(a)+" ~/ "+b))},
bd(a,b){var s
if(a>0)s=this.bV(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bV(a,b){return b>31?0:a>>>b},
gF(a){return A.aX(t.o)},
$im:1,
$iaZ:1}
J.bx.prototype={
gaT(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
gF(a){return A.aX(t.S)},
$it:1,
$ia:1}
J.cD.prototype={
gF(a){return A.aX(t.i)},
$it:1}
J.b8.prototype={
a9(a,b,c){return a.substring(b,A.ho(b,c,a.length))},
l(a){return a},
gB(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gF(a){return A.aX(t.N)},
gm(a){return a.length},
$it:1,
$ip:1}
A.bj.prototype={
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
$iA:1}
A.aC.prototype={}
A.c5.prototype={$if:1}
A.aD.prototype={
P(a,b,c){return new A.aD(this.a,this.$ti.h("@<1,2>").D(b).D(c).h("aD<1,2,3,4>"))},
j(a,b){return this.$ti.h("4?").a(this.a.j(0,b))},
N(a,b){this.a.N(0,new A.d9(this,this.$ti.h("~(3,4)").a(b)))},
gH(){var s=this.$ti
return A.eT(this.a.gH(),s.c,s.y[2])},
ga0(){var s=this.$ti
return A.eT(this.a.ga0(),s.y[1],s.y[3])},
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gv(a){var s=this.a
return s.gv(s)},
gL(){return this.a.gL().aN(0,new A.d8(this),this.$ti.h("H<3,4>"))}}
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
A.bF.prototype={
l(a){return"LateInitializationError: "+this.a}}
A.dt.prototype={}
A.f.prototype={}
A.J.prototype={
gq(a){var s=this
return new A.a9(s,s.gm(s),A.i(s).h("a9<J.E>"))},
gt(a){return this.gm(this)===0},
aN(a,b,c){var s=A.i(this)
return new A.ab(this,s.D(c).h("1(J.E)").a(b),s.h("@<J.E>").D(c).h("ab<1,2>"))},
aR(a){var s,r=this,q=A.f_(A.i(r).h("J.E"))
for(s=0;s<r.gm(r);++s)q.k(0,r.M(0,s))
return q}}
A.bW.prototype={
gbL(){var s=J.b0(this.a),r=this.c
if(r==null||r>s)return s
return r},
gbW(){var s=J.b0(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.b0(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
M(a,b){var s=this,r=s.gbW()+b
if(b<0||r>=s.gbL())throw A.d(A.ei(b,s.gm(0),s,"index"))
return J.eh(s.a,r)},
cm(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.d4(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.el(0,n):J.eX(0,n)}r=A.f0(s,m.M(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.i(r,q,m.M(n,o+q))
if(m.gm(n)<l)throw A.d(A.X(p))}return r},
cl(a){return this.cm(0,!0)}}
A.a9.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=J.d4(q),o=p.gm(q)
if(r.b!==o)throw A.d(A.X(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.M(q,s);++r.c
return!0},
$iA:1}
A.aK.prototype={
gq(a){return new A.bJ(J.aA(this.a),this.b,A.i(this).h("bJ<1,2>"))},
gm(a){return J.b0(this.a)},
gt(a){return J.fY(this.a)}}
A.bv.prototype={$if:1}
A.bJ.prototype={
n(){var s=this,r=s.b
if(r.n()){s.a=s.c.$1(r.gp())
return!0}s.a=null
return!1},
gp(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iA:1}
A.ab.prototype={
gm(a){return J.b0(this.a)},
M(a,b){return this.b.$1(J.eh(this.a,b))}}
A.ad.prototype={
gq(a){return new A.c3(J.aA(this.a),this.b,this.$ti.h("c3<1>"))}}
A.c3.prototype={
n(){var s,r
for(s=this.a,r=this.b;s.n();)if(r.$1(s.gp()))return!0
return!1},
gp(){return this.a.gp()},
$iA:1}
A.c4.prototype={
gq(a){return new A.aO(J.aA(this.a),this.$ti.h("aO<1>"))}}
A.aO.prototype={
n(){var s,r
for(s=this.a,r=this.$ti.c;s.n();)if(r.b(s.gp()))return!0
return!1},
gp(){return this.$ti.c.a(this.a.gp())},
$iA:1}
A.w.prototype={
sm(a,b){throw A.d(A.c2("Cannot change the length of a fixed-length list"))},
k(a,b){A.an(a).h("w.E").a(b)
throw A.d(A.c2("Cannot add to a fixed-length list"))},
W(a,b){A.an(a).h("c<w.E>").a(b)
throw A.d(A.c2("Cannot add to a fixed-length list"))}}
A.bS.prototype={
gm(a){return this.a.length},
M(a,b){var s=this.a
return J.eh(s,s.length-1-b)}}
A.am.prototype={$r:"+winner(1)",$s:1}
A.ai.prototype={$r:"+(1,2)",$s:2}
A.cd.prototype={$r:"+points,winner(1,2)",$s:3}
A.bs.prototype={}
A.br.prototype={
P(a,b,c){var s=A.i(this)
return A.f1(this,s.c,s.y[1],b,c)},
gt(a){return this.gm(this)===0},
gv(a){return this.gm(this)!==0},
l(a){return A.eq(this)},
gL(){return new A.bl(this.c9(),A.i(this).h("bl<H<1,2>>"))},
c9(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gL(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gH(),o=o.gq(o),n=A.i(s),m=n.y[1],n=n.h("H<1,2>")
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
A.I.prototype={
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
gH(){return new A.aP(this.gb9(),this.$ti.h("aP<1>"))},
ga0(){return new A.aP(this.b,this.$ti.h("aP<2>"))}}
A.aP.prototype={
gm(a){return this.a.length},
gt(a){return 0===this.a.length},
gv(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.aQ(s,s.length,this.$ti.h("aQ<1>"))}}
A.aQ.prototype={
gp(){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iA:1}
A.bu.prototype={
k(a,b){A.i(this).c.a(b)
A.ha()}}
A.aq.prototype={
gm(a){return this.a.length},
gt(a){return this.a.length===0},
gv(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.aQ(s,s.length,this.$ti.h("aQ<1>"))},
bO(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.bD(o.$ti.h("bD<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.C)(s),++q){p=s[q]
n.i(0,p,p)}o.$map=n}return n},
O(a,b){return this.bO().K(b)}}
A.bU.prototype={}
A.dJ.prototype={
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
A.bP.prototype={
l(a){return"Null check operator used on a null value"}}
A.cE.prototype={
l(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cW.prototype={
l(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.dr.prototype={
l(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ao.prototype={
l(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.fJ(r==null?"unknown":r)+"'"},
$iaF:1,
gct(){return this},
$C:"$1",
$R:1,
$D:null}
A.cr.prototype={$C:"$0",$R:0}
A.cs.prototype={$C:"$2",$R:2}
A.cU.prototype={}
A.cT.prototype={
l(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.fJ(s)+"'"}}
A.b1.prototype={
C(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.b1))return!1
return this.$_target===b.$_target&&this.a===b.a},
gB(a){return(A.eM(this.a)^A.bQ(this.$_target))>>>0},
l(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cQ(this.a)+"'")}}
A.cS.prototype={
l(a){return"RuntimeError: "+this.a}}
A.a4.prototype={
gm(a){return this.a},
gt(a){return this.a===0},
gv(a){return this.a!==0},
gH(){return new A.a8(this,A.i(this).h("a8<1>"))},
ga0(){return new A.aI(this,A.i(this).h("aI<2>"))},
gL(){return new A.a7(this,A.i(this).h("a7<1,2>"))},
K(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.cb(a)},
cb(a){var s=this.d
if(s==null)return!1
return this.ai(this.b8(s,a),a)>=0},
aI(a){return new A.a8(this,A.i(this).h("a8<1>")).S(0,new A.di(this,a))},
W(a,b){A.i(this).h("E<1,2>").a(b).N(0,new A.dh(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.cc(b)},
cc(a){var s,r,q=this.d
if(q==null)return null
s=this.b8(q,a)
r=this.ai(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.i(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.aW(s==null?q.b=q.aB():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.aW(r==null?q.c=q.aB():r,b,c)}else q.cd(b,c)},
cd(a,b){var s,r,q,p,o=this,n=A.i(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aB()
r=o.aK(a)
q=s[r]
if(q==null)s[r]=[o.ao(a,b)]
else{p=o.ai(q,a)
if(p>=0)q[p].b=b
else q.push(o.ao(a,b))}},
J(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.ba()}},
N(a,b){var s,r,q=this
A.i(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.d(A.X(q))
s=s.c}},
aW(a,b,c){var s,r=A.i(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.ao(b,c)
else s.b=c},
ba(){this.r=this.r+1&1073741823},
ao(a,b){var s=this,r=A.i(s),q=new A.dm(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.ba()
return q},
aK(a){return J.aj(a)&1073741823},
b8(a,b){return a[this.aK(b)]},
ai(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.O(a[r].a,b))return r
return-1},
l(a){return A.eq(this)},
aB(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ieo:1}
A.di.prototype={
$1(a){var s=this.a
return J.O(s.j(0,A.i(s).c.a(a)),this.b)},
$S(){return A.i(this.a).h("n(1)")}}
A.dh.prototype={
$2(a,b){var s=this.a,r=A.i(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.i(this.a).h("~(1,2)")}}
A.dm.prototype={}
A.a8.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aH(s,s.r,s.e,this.$ti.h("aH<1>"))}}
A.aH.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.X(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iA:1}
A.aI.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bH(s,s.r,s.e,this.$ti.h("bH<1>"))}}
A.bH.prototype={
gp(){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.X(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iA:1}
A.a7.prototype={
gm(a){return this.a.a},
gt(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bG(s,s.r,s.e,this.$ti.h("bG<1,2>"))}}
A.bG.prototype={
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
A.bD.prototype={
aK(a){return A.iv(a)&1073741823},
ai(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.O(a[r].a,b))return r
return-1}}
A.e6.prototype={
$1(a){return this.a(a)},
$S:2}
A.e7.prototype={
$2(a,b){return this.a(a,b)},
$S:11}
A.e8.prototype={
$1(a){return this.a(A.V(a))},
$S:3}
A.ae.prototype={
l(a){return this.be(!1)},
be(a){var s,r,q,p,o,n=this.bM(),m=this.aw(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.b(m,q)
o=m[q]
l=a?l+A.f5(o):l+A.v(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
bM(){var s,r=this.$s
while($.dR.length<=r)B.a.k($.dR,null)
s=$.dR[r]
if(s==null){s=this.bH()
B.a.i($.dR,r,s)}return s},
bH(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.ek(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.i(j,q,r[s])}}return A.l(j,k)}}
A.aU.prototype={
aw(){return[this.a,this.b]},
C(a,b){if(b==null)return!1
return b instanceof A.aU&&this.$s===b.$s&&J.O(this.a,b.a)&&J.O(this.b,b.b)},
gB(a){return A.f3(this.$s,this.a,this.b,B.p)}}
A.bk.prototype={
aw(){return[this.a]},
C(a,b){if(b==null)return!1
return b instanceof A.bk&&this.$s===b.$s&&J.O(this.a,b.a)},
gB(a){return A.f3(this.$s,this.a,B.p,B.p)}}
A.ba.prototype={
gF(a){return B.az},
$it:1}
A.bM.prototype={}
A.cG.prototype={
gF(a){return B.aA},
$it:1}
A.bb.prototype={
gm(a){return a.length},
$iY:1}
A.bK.prototype={$if:1,$ic:1,$ih:1}
A.bL.prototype={$if:1,$ic:1,$ih:1}
A.cH.prototype={
gF(a){return B.aB},
$it:1}
A.cI.prototype={
gF(a){return B.aC},
$it:1}
A.cJ.prototype={
gF(a){return B.aD},
$it:1}
A.cK.prototype={
gF(a){return B.aE},
$it:1}
A.cL.prototype={
gF(a){return B.aF},
$it:1}
A.cM.prototype={
gF(a){return B.aH},
$it:1}
A.cN.prototype={
gF(a){return B.aI},
$it:1}
A.bN.prototype={
gF(a){return B.aJ},
gm(a){return a.length},
$it:1}
A.cO.prototype={
gF(a){return B.aK},
gm(a){return a.length},
$it:1}
A.c9.prototype={}
A.ca.prototype={}
A.cb.prototype={}
A.cc.prototype={}
A.ac.prototype={
h(a){return A.ck(v.typeUniverse,this,a)},
D(a){return A.fo(v.typeUniverse,this,a)}}
A.cZ.prototype={}
A.d3.prototype={
l(a){return A.a1(this.a,null)}}
A.cY.prototype={
l(a){return this.a}}
A.cg.prototype={}
A.cf.prototype={
gp(){var s=this.b
return s==null?this.$ti.c.a(s):s},
bU(a,b){var s,r,q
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
o.d=null}q=o.bU(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.fi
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
o.a=A.fi
throw n
return!1}if(0>=p.length)return A.b(p,-1)
o.a=p.pop()
m=1
continue}throw A.d(A.f8("sync*"))}return!1},
cv(a){var s,r,q=this
if(a instanceof A.bl){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.k(r,q.a)
q.a=s
return 2}else{q.d=J.aA(a)
return 2}},
$iA:1}
A.bl.prototype={
gq(a){return new A.cf(this.a(),this.$ti.h("cf<1>"))}}
A.aR.prototype={
gq(a){var s=this,r=new A.c6(s,s.r,A.i(s).h("c6<1>"))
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
return t.g.a(r[b])!=null}else return this.bI(b)},
bI(a){var s=this.d
if(s==null)return!1
return this.b6(s[this.b2(a)],a)>=0},
k(a,b){var s,r,q=this
A.i(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.aX(s==null?q.b=A.ex():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.aX(r==null?q.c=A.ex():r,b)}else return q.bx(b)},
bx(a){var s,r,q,p=this
A.i(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.ex()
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
aC(a){var s,r=this,q=new A.d2(A.i(r).c.a(a))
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
for(r=0;r<s;++r)if(J.O(a[r].a,b))return r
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
$iA:1}
A.dn.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:12}
A.u.prototype={
gq(a){return new A.a9(a,a.length,A.an(a).h("a9<u.E>"))},
M(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gt(a){return a.length===0},
gv(a){return a.length!==0},
k(a,b){var s
A.an(a).h("u.E").a(b)
s=a.length
this.sm(a,s+1)
if(!(s<a.length))return A.b(a,s)
a[s]=b},
W(a,b){var s,r,q
A.an(a).h("c<u.E>").a(b)
s=a.length
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.C)(b),++q){this.k(a,b[q]);++s}},
l(a){return A.ej(a,"[","]")}}
A.q.prototype={
P(a,b,c){var s=A.i(this)
return A.f1(this,s.h("q.K"),s.h("q.V"),b,c)},
N(a,b){var s,r,q,p=A.i(this)
p.h("~(q.K,q.V)").a(b)
for(s=this.gH(),s=s.gq(s),p=p.h("q.V");s.n();){r=s.gp()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
gL(){return this.gH().aN(0,new A.dp(this),A.i(this).h("H<q.K,q.V>"))},
gm(a){var s=this.gH()
return s.gm(s)},
gt(a){var s=this.gH()
return s.gt(s)},
gv(a){var s=this.gH()
return s.gv(s)},
ga0(){return new A.c7(this,A.i(this).h("c7<q.K,q.V>"))},
l(a){return A.eq(this)},
$iE:1}
A.dp.prototype={
$1(a){var s=this.a,r=A.i(s)
r.h("q.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("q.V").a(s)
return new A.H(a,s,r.h("H<q.K,q.V>"))},
$S(){return A.i(this.a).h("H<q.K,q.V>(q.K)")}}
A.dq.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.v(a)
r.a=(r.a+=s)+": "
s=A.v(b)
r.a+=s},
$S:4}
A.c7.prototype={
gm(a){var s=this.a
return s.gm(s)},
gt(a){var s=this.a
return s.gt(s)},
gv(a){var s=this.a
return s.gv(s)},
gq(a){var s=this.a,r=s.gH()
return new A.c8(r.gq(r),s,this.$ti.h("c8<1,2>"))}}
A.c8.prototype={
n(){var s=this,r=s.a
if(r.n()){s.c=s.b.j(0,r.gp())
return!0}s.c=null
return!1},
gp(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iA:1}
A.cl.prototype={}
A.b9.prototype={
P(a,b,c){return this.a.P(0,b,c)},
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
A.aN.prototype={
P(a,b,c){return new A.aN(this.a.P(0,b,c),b.h("@<0>").D(c).h("aN<1,2>"))}}
A.au.prototype={
gt(a){return this.gm(this)===0},
gv(a){return this.gm(this)!==0},
W(a,b){var s
for(s=J.aA(A.i(this).h("c<1>").a(b));s.n();)this.k(0,s.gp())},
c2(a){var s
for(s=a.gq(a);s.n();)if(!this.O(0,s.gp()))return!1
return!0},
ga8(a){var s,r=this
if(r.gm(r)>1)throw A.d(A.eW())
s=r.gq(r)
if(!s.n())throw A.d(A.bw())
return s.gp()},
l(a){return A.ej(this,"{","}")},
$if:1,
$ic:1,
$iaM:1}
A.ce.prototype={}
A.bm.prototype={}
A.d0.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.bR(b):s}},
gm(a){return this.b==null?this.c.a:this.aa().length},
gt(a){return this.gm(0)===0},
gv(a){return this.gm(0)>0},
gH(){if(this.b==null){var s=this.c
return new A.a8(s,A.i(s).h("a8<1>"))}return new A.d1(this)},
ga0(){var s,r=this
if(r.b==null){s=r.c
return new A.aI(s,A.i(s).h("aI<2>"))}return A.f2(r.aa(),new A.dN(r),t.N,t.z)},
N(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.N(0,b)
s=o.aa()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.dV(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.d(A.X(o))}},
aa(){var s=t.k.a(this.c)
if(s==null)s=this.c=A.e(Object.keys(this.a),t.s)
return s},
bR(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.dV(this.a[a])
return this.b[a]=s}}
A.dN.prototype={
$1(a){return this.a.j(0,A.V(a))},
$S:3}
A.d1.prototype={
gm(a){return this.a.gm(0)},
M(a,b){var s=this.a
if(s.b==null)s=s.gH().M(0,b)
else{s=s.aa()
if(!(b>=0&&b<s.length))return A.b(s,b)
s=s[b]}return s},
gq(a){var s=this.a
if(s.b==null){s=s.gH()
s=s.gq(s)}else{s=s.aa()
s=new J.aB(s,s.length,A.x(s).h("aB<1>"))}return s}}
A.ct.prototype={}
A.cv.prototype={}
A.bE.prototype={
l(a){var s=A.cw(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.cF.prototype={
l(a){return"Cyclic error in JSON stringify"}}
A.dj.prototype={
c5(a,b){var s=A.ii(a,this.gc6().a)
return s},
c7(a,b){var s=A.hy(a,this.gc8().b,null)
return s},
gc8(){return B.a4},
gc6(){return B.a3}}
A.dl.prototype={}
A.dk.prototype={}
A.dP.prototype={
bs(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.q.a9(a,r,q)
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
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.q.a9(a,r,q)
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
break}}else if(p===34||p===92){if(q>r)s.a+=B.q.a9(a,r,q)
r=q+1
o=A.R(92)
s.a+=o
o=A.R(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.q.a9(a,r,m)},
aq(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.d(new A.cF(a,null))}B.a.k(s,a)},
ak(a){var s,r,q,p,o=this
if(o.br(a))return
o.aq(a)
try{s=o.b.$1(a)
if(!o.br(s)){q=A.eY(a,null,o.gbb())
throw A.d(q)}q=o.a
if(0>=q.length)return A.b(q,-1)
q.pop()}catch(p){r=A.eN(p)
q=A.eY(a,r,o.gbb())
throw A.d(q)}},
br(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.k.l(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bs(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.aq(a)
q.cq(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return!0}else if(t.G.b(a)){q.aq(a)
r=q.cr(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return r}else return!1},
cq(a){var s,r=this.c
r.a+="["
if(J.fZ(a)){if(0>=a.length)return A.b(a,0)
this.ak(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.ak(a[s])}}r.a+="]"},
cr(a){var s,r,q,p,o,n,m=this,l={}
if(a.gt(a)){m.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.f0(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.N(0,new A.dQ(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bs(A.V(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.b(r,n)
m.ak(r[n])}p.a+="}"
return!0}}
A.dQ.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.i(s,r.a++,a)
B.a.i(s,r.a++,b)},
$S:4}
A.dO.prototype={
gbb(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.cX.prototype={
l(a){return this.a3()},
$ib5:1}
A.z.prototype={}
A.co.prototype={
l(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cw(s)
return"Assertion failed"}}
A.c_.prototype={}
A.ak.prototype={
gav(){return"Invalid argument"+(!this.a?"(s)":"")},
gau(){return""},
l(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.v(p),n=s.gav()+q+o
if(!s.a)return n
return n+s.gau()+": "+A.cw(s.gaL())},
gaL(){return this.b}}
A.bf.prototype={
gaL(){return A.dU(this.b)},
gav(){return"RangeError"},
gau(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.v(q):""
else if(q==null)s=": Not greater than or equal to "+A.v(r)
else if(q>r)s=": Not in inclusive range "+A.v(r)+".."+A.v(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.v(r)
return s}}
A.cz.prototype={
gaL(){return A.y(this.b)},
gav(){return"RangeError"},
gau(){if(A.y(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.c1.prototype={
l(a){return"Unsupported operation: "+this.a}}
A.cV.prototype={
l(a){return"UnimplementedError: "+this.a}}
A.bh.prototype={
l(a){return"Bad state: "+this.a}}
A.cu.prototype={
l(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cw(s)+"."}}
A.bV.prototype={
l(a){return"Stack Overflow"},
$iz:1}
A.dL.prototype={
l(a){return"Exception: "+this.a}}
A.db.prototype={
l(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException"
return r}}
A.c.prototype={
aN(a,b,c){var s=A.i(this)
return A.f2(this,s.D(c).h("1(c.E)").a(b),s.h("c.E"),c)},
S(a,b){var s
A.i(this).h("n(c.E)").a(b)
for(s=this.gq(this);s.n();)if(b.$1(s.gp()))return!0
return!1},
gm(a){var s,r=this.gq(this)
for(s=0;r.n();)++s
return s},
gt(a){return!this.gq(this).n()},
gv(a){return!this.gt(this)},
gG(a){var s=this.gq(this)
if(!s.n())throw A.d(A.bw())
return s.gp()},
M(a,b){var s,r
A.et(b,"index")
s=this.gq(this)
for(r=b;s.n();){if(r===0)return s.gp();--r}throw A.d(A.ei(b,b-r,this,"index"))},
l(a){return A.hi(this,"(",")")}}
A.H.prototype={
l(a){return"MapEntry("+A.v(this.a)+": "+A.v(this.b)+")"}}
A.bO.prototype={
gB(a){return A.o.prototype.gB.call(this,0)},
l(a){return"null"}}
A.o.prototype={$io:1,
C(a,b){return this===b},
gB(a){return A.bQ(this)},
l(a){return"Instance of '"+A.cQ(this)+"'"},
gF(a){return A.iD(this)},
toString(){return this.l(this)}}
A.bi.prototype={
gm(a){return this.a.length},
l(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ihq:1}
A.d_.prototype={
a2(a){if(a<=0||a>4294967296)throw A.d(A.f6(u.c+a))
return Math.random()*a>>>0},
E(){return Math.random()},
$ier:1}
A.aT.prototype={
ad(a){var s,r,q,p,o,n,m,l=this,k=4294967296,j=a<0?-1:0
do{s=a>>>0
a=B.d.Z(a-s,k)
r=a>>>0
a=B.d.Z(a-r,k)
q=(~s>>>0)+(s<<21>>>0)
p=q>>>0
r=(~r>>>0)+((r<<21|s>>>11)>>>0)+B.d.Z(q-p,k)>>>0
q=((p^(p>>>24|r<<8))>>>0)*265
s=q>>>0
r=((r^r>>>24)>>>0)*265+B.d.Z(q-s,k)>>>0
q=((s^(s>>>14|r<<18))>>>0)*21
s=q>>>0
r=((r^r>>>14)>>>0)*21+B.d.Z(q-s,k)>>>0
s=(s^(s>>>28|r<<4))>>>0
r=(r^r>>>28)>>>0
q=(s<<31>>>0)+s
p=q>>>0
o=B.d.Z(q-p,k)
q=l.a*1037
n=l.a=q>>>0
m=l.b*1037+B.d.Z(q-n,k)>>>0
l.b=m
n=(n^p)>>>0
l.a=n
o=(m^r+((r<<31|s>>>1)>>>0)+o>>>0)>>>0
l.b=o}while(a!==j)
if(o===0&&n===0)l.a=23063
l.X()
l.X()
l.X()
l.X()},
X(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.d.Z(o-n+(q-p)+(m-r),4294967296)>>>0},
a2(a){var s,r,q,p=this
if(a<=0||a>4294967296)throw A.d(A.f6(u.c+a))
s=a-1
if((a&s)>>>0===0){p.X()
return(p.a&s)>>>0}do{p.X()
r=p.a
q=r%a}while(r-q+a>=4294967296)
return q},
E(){var s,r=this
r.X()
s=r.a
r.X()
return((s&67108863)*134217728+(r.a&134217727))/9007199254740992},
$ier:1}
A.ah.prototype={
a3(){return"AiLevel."+this.b}}
A.cq.prototype={}
A.bY.prototype={
bi(a,b,c,d){var s,r,q,p,o,n=this
n.e=d
n.f=c
n.r=b
s=a.a
r=a.b
q=s.bn(r)
if(q.length===0)throw A.d(A.f8("no legal action for "+r))
if(s.dx){s=t.hc
p=new A.ad(new A.c4(q,s),s.h("n(c.E)").a(new A.dB()),s.h("ad<c.E>"))
return p.M(0,n.c.a2(p.gm(0)))}o=s.w
A:{if(B.i===o){s=n.bJ(a)
break A}if(B.h===o){s=n.aY(a,q)
break A}s=n.bP(a,q)
break A}return s},
c4(a){return this.bi(a,!1,null,null)},
gab(){switch(this.b.a){case 0:var s=0
break
case 1:s=40
break
case 2:s=220
break
default:s=null}return s},
bJ(a){var s,r,q,p,o,n,m=this,l=m.b
if(l===B.l){l=a.b
return m.c.E()<0.6?new A.F(l):new A.P(l)}s=m.a7(a,m.gab())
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
if(n+p>=r.r)return new A.F(o)
return s>(q-p)/(2*q)+m.a4(0.08)?new A.F(o):new A.P(o)},
aY(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=B.a.S(t.U.a(b),new A.dv()),e=g.b
if(e===B.l){s=g.aE(a)
if(s===!1)return new A.P(a.b)
if(s===!0)return new A.F(a.b)
r=g.f
if(r!=null&&g.c.E()<0.75){A:{if("raise"===r&&f){e=new A.L(a.b)
break A}if("fold"===r){e=new A.P(a.b)
break A}e=new A.F(a.b)
break A}return e}q=g.c.E()
if(f&&q<0.05)return new A.L(a.b)
e=a.b
return q<B.k.aH(0.65,0.1,0.95)?new A.F(e):new A.P(e)}p=a.a
o=p.cy
o.toString
n=p.b
m=n.d
l=p.ay
if(!(l<5))return A.b(m,l)
k=m[l]
o=o.b
if(!(o<5))return A.b(m,o)
j=m[o]
m=g.a7(a,g.gab())
e=e===B.o
if(e)o=o>=2?0.12:0
else o=0.08
i=m-o+g.bz(a)
o=a.b
m=((o&1)===0?B.b:B.c)===B.b?B.c:B.b
m=p.d.j(0,m)
m.toString
if(m+k>=n.r)return f&&i>0.7?new A.L(o):new A.F(o)
if(f&&i>0.78+g.a4(0.05))return new A.L(o)
h=e&&i>0.2&&g.c.E()<0.06
return(2*i-1)*j>-k+g.a4(0.3)||h?new A.F(o):new A.P(o)},
bz(a){var s,r,q=this.f
if(q==null||this.aE(a)!=null)return 0
s=this.r?1.25:1
A:{if("raise"===q){r=0.14
break A}if("accept"===q){r=0.07
break A}r=-0.12
break A}return s*r},
aE(a){var s=this.a7(a,40)
if(s<=0.001)return!1
if(s>=0.999)return!0
return null},
bP(a,b){t.U.a(b)
if(B.a.S(b,new A.dy())&&this.c0(a))return new A.L(a.b)
return this.bG(a,b)},
c0(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=a.b,f=(g&1)===0?B.b:B.c,e=a.a
f=e.d.j(0,f)
f.toString
s=e.b
if(f+e.gaf()>=s.r)return!1
f=e.as
r=t.n
q=A.l(f,r).length===0
p=e.Q
o=t.F
n=A.l(p,o).length===0?null:B.a.gbm(A.l(p,o))
m=q&&n!=null&&n.b!=null&&n.c===g
switch(h.b.a){case 0:if(h.aE(a)===!1)return!1
return h.c.E()<B.k.aH(0.08,0.01,0.5)
case 1:if(m)return h.c.E()<0.01
return h.a7(a,h.gab())>0.72+h.a4(0.06)||h.c.E()<0.03
case 2:if(m)return h.c.E()<0.01
l=B.a.ca(A.l(f,r),-2,new A.dz(a),t.S)
g=A.e([],t.Y)
if(!q){for(f=a.gT(),r=f.length,k=0;k<r;++k){j=f[k]
if(s.A(j,e.z)>l)g.push(j)}q=!1}i=h.a7(a,h.gab())
if(g.length!==0&&a.gT().length>1)for(f=g.length,k=0;k<g.length;g.length===f||(0,A.C)(g),++k)i=Math.max(i,h.cp(a,g[k],h.gab()))
if(i>0.9&&a.gT().length>1)if(!(g.length!==0&&a.gT().length===2)&&h.c.E()<0.8)return!1
if(A.l(p,o).length===0&&q){if(i>0.85+h.a4(0.03))return h.c.E()<0.35
if(B.a.bj(a.gT(),new A.dA(a)))return h.c.E()<0.3
return!1}if(i>0.62+h.a4(0.03))return!0
return A.l(p,o).length!==0&&i<0.3&&h.c.E()<0.04}},
a4(a){return(this.c.E()*2-1)*a},
bG(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
t.U.a(b)
s=a.gT()
r=e.b
q=r===B.l
if(q&&e.c.E()<0.55){r=s.length
q=e.c.a2(r)
if(!(q>=0&&q<r))return A.b(s,q)
return new A.K(s[q],!1,a.b)}p=e.e
if(p!=null&&s.length>1&&!q){r=A.aa(s,t.L)
B.a.aU(r,new A.dx(a))
r=p==="help"?B.a.gbm(r):B.a.gG(r)
return new A.K(r,!1,a.b)}r=r===B.o
if(r&&s.length>1)o=e.bB(a)
else{q=A.e([],t.t)
for(n=s.length,m=a.a,l=m.b,k=0;k<n;++k)q.push(l.A(s[k],m.z))
j=A.e([],t.v)
for(i=A.l(m.as,t.n),h=i.length,k=0;k<h;++k){g=i[k]
f=g.c?-1:l.A(g.b,m.z)
j.push(new A.ai(g.a,f))}l=A.e([],t.w)
for(m=A.l(m.Q,t.F),i=m.length,k=0;k<i;++k)l.push(m[k].b)
q=A.eI(q,j,l,a.b)
if(!(q>=0&&q<n))return A.b(s,q)
o=s[q]}if(r&&a.a.gae()&&s.length>1&&A.fb(a)&&e.bF(a,o)&&e.c.E()<0.5)return new A.K(o,!0,a.b)
q=!1
if(r){r=a.a
if(r.gae())if(A.l(r.as,t.n).length===0){n=r.Q
m=t.F
if(A.l(n,m).length===1){q=B.a.gG(A.l(n,m))
n=(a.b&1)===0?B.b:B.c
r=q.b===n&&s.length>1&&A.fb(a)&&r.b.A(o,r.z)<10&&e.a7(a,120)>0.9}else r=q}else r=q
else r=q}else r=q
if(r)return new A.K(o,!0,a.b)
return new A.K(o,!1,a.b)},
bF(a,b){var s,r,q,p,o,n,m,l=a.a,k=l.as,j=t.n
if(A.l(k,j).length===0)return!1
for(k=A.l(k,j),j=k.length,s=a.b,r=-1,q=-1,p=0;p<j;++p){o=k[p]
n=o.c?-1:l.b.A(o.b,l.z)
m=(o.a&1)===0?B.b:B.c
if(m===((s&1)===0?B.b:B.c))r=Math.max(r,n)
else q=Math.max(q,n)}return B.d.gaT(B.d.a1(Math.max(r,l.b.A(b,l.z)),q))===B.d.gaT(B.d.a1(r,q))},
bB(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a6.gT(),a5=A.e([],t.t)
for(s=a4.length,r=a6.a,q=r.b,p=0;p<s;++p)a5.push(q.A(a4[p],r.z))
o=A.e([],t.v)
for(n=r.as,m=t.n,l=A.l(n,m),k=l.length,p=0;p<k;++p){j=l[p]
i=j.c?-1:q.A(j.b,r.z)
o.push(new A.ai(j.a,i))}l=a6.b
k=A.e([],t.w)
for(i=r.Q,h=t.F,g=A.l(i,h),f=g.length,p=0;p<f;++p)k.push(g[p].b)
a5=A.eI(a5,o,k,l)
if(!(a5>=0&&a5<s))return A.b(a4,a5)
e=a4[a5]
d=new A.dw(this,a6,this.c.a2(1073741824))
c=A.l(i,h).length===0?null:B.a.gG(A.l(i,h))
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
if(typeof a5!=="number")return a5.cs()
a=a5+o
for(a0=e,p=0;p<s;++p){a1=a4[p]
if(a1.C(0,e))continue
a2=d.$1(a1)
if(!(a2>a+1e-9))a3=b&&Math.abs(a2-a)<1e-9&&q.A(a1,r.z)>q.A(a0,r.z)
else a3=!0
if(a3){a=a2
a0=a1}}return a0},
aS(c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null
if(c6<=0)return 0.5
s=c5==null?this.c:c5
r=c3.gcf()
q=A.e([],t.Y)
for(p=$.ef(),o=p.length,n=0;n<o;++n){m=p[n]
if(!r.O(0,m))q.push(m)}p=c3.b
l=B.d.u(p+2,4)
k=c3.gaP()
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
B.a.am(q,s)
a9.a=0
b0=A.hn(4,new A.dC(a9,c3,l,k,q),a3)
b1=1
if(g)for(b2=[B.d.u(a4,4),B.d.u(a5,4)],n=0;n<2;++n){b3=b2[n]
if(!(b3>=0&&b3<4))return A.b(b0,b3)
b4=b0[b3]
b5=b4.length
b6=0
for(;b6<b5;++b6)if(b4[b6]>=8)b1*=d}b2=A.e([],a2)
b7=A.Z(a0,!1,a1)
b7.$flags=3
b4=b7
b5=b4.length
n=0
for(;n<b5;++n){b8=b4[n]
b9=b8.c?-1:j.A(b8.b,o.z)
b2.push(new A.ai(b8.a,b9))}b4=A.e([],a)
b7=A.Z(c,!1,b)
b7.$flags=3
b5=b7
b9=b5.length
n=0
for(;n<b9;++n)b4.push(b5[n].b)
c0=h?c2:new A.ai(p,j.A(c4,o.z))
a7+=b1
if(i){b5=o.at
a6+=b1*A.is(b2,c0,b0,b4,f?B.b:B.c,b5)
continue}c1=A.iR(b2,c0,b0,b4,o.at)
if(c1===(f?B.b:B.c))a6+=b1
else if(c1==null)a6+=b1/2}return a6/a7},
a7(a,b){return this.aS(a,null,null,b)},
cp(a,b,c){return this.aS(a,b,null,c)}}
A.dB.prototype={
$1(a){return!t.D.a(a).c},
$S:13}
A.dv.prototype={
$1(a){return t.M.a(a) instanceof A.L},
$S:0}
A.dy.prototype={
$1(a){return t.M.a(a) instanceof A.L},
$S:0}
A.dz.prototype={
$2(a,b){return Math.max(A.y(a),this.a.a.aV(t.n.a(b)))},
$S:14}
A.dA.prototype={
$1(a){var s=this.a.a
return s.b.A(t.L.a(a),s.z)<=3},
$S:5}
A.dx.prototype={
$2(a,b){var s,r=t.L
r.a(a)
r.a(b)
r=this.a.a
s=r.b
return B.d.a1(s.A(a,r.z),s.A(b,r.z))},
$S:15}
A.dw.prototype={
$1(a){var s=new A.aT()
s.ad(this.c)
return this.a.aS(this.b,a,s,160)},
$S:16}
A.dC.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(a===i.b){s=A.e([],t.t)
for(r=i.gT(),q=r.length,i=i.a,p=i.b,o=0;o<q;++o)s.push(p.A(r[o],i.z))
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
A.dW.prototype={
$3(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
t.gD.a(a4)
t.gP.a(a6)
s=A.eH(a6)
if(s!=null){r=s.a
if(r==null)r=0.5
else r=r===a3.a?1:0
return r}r=a4.length
if(r===4){q={}
p=q.a=-2
for(o=0;o<r;++o,p=n){n=Math.max(p,a4[o].b)
q.a=n}r=A.x(a4)
p=r.h("ad<1>")
m=A.aa(new A.ad(a4,r.h("n(1)").a(new A.dX(q)),p),p.h("c.E"))
r=A.x(m)
l=new A.ab(m,r.h("B(1)").a(new A.dY()),r.h("ab<1,B>")).aR(0)
r=B.a.gG(m)
p=A.aa(a6,t.l)
p.push(l.a===1?l.ga8(0):null)
return a3.$3(B.aa,r.a,p)}r=a3.b
if(!(a5>=0&&a5<4))return A.b(r,a5)
k=r[a5]
if(k.length===0)return 0.5
r=(a5&1)===0?B.b:B.c
j=r===a3.a
i=A.bI(t.S)
for(r=a5+1,p=A.x(k).c,h=t.R,g=a3.c,f=g!=null,e=a3.d,d=a3.e,c=k.$flags|0,b=null,a=0;a<k.length;++a){a0=k[a]
if(!i.k(0,a0))continue
if(f&&a4.length===e.length&&a6.length===d.length&&a5===g.a&&a0!==g.b)continue
B.a.bp(k,a)
a1=A.aa(a4,h)
a1.push(new A.ai(a5,a0))
a2=a3.$3(a1,B.d.u(r,4),a6)
p.a(a0)
c&1&&A.az(k,"insert",2)
a1=k.length
if(a>a1)A.W(A.es(a,null))
k.splice(a,0,a0)
if(b!=null)a1=j?a2>b:a2<b
else a1=!0
if(a1)b=a2
if(j?b===1:b===0)break}return b==null?0.5:b},
$S:18}
A.dX.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.dY.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.ec.prototype={
$1(a){return t.R.a(a).b===this.a.a},
$S:6}
A.ed.prototype={
$1(a){return(t.R.a(a).a&1)===0?B.b:B.c},
$S:7}
A.e5.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o<s[q])q=p}return q},
$S:8}
A.e4.prototype={
$0(){var s,r,q,p,o
for(s=this.a,r=s.length,q=0,p=1;p<r;++p){o=s[p]
if(!(q>=0&&q<r))return A.b(s,q)
if(o>s[q])q=p}return q},
$S:8}
A.a0.prototype={
a3(){return"Suit."+this.b}}
A.S.prototype={
a3(){return"Rank."+this.b}}
A.D.prototype={
gah(){var s=this.b.b
if(0>=s.length)return A.b(s,0)
return this.a.c+s[0]},
C(a,b){if(b==null)return!1
return b instanceof A.D&&b.a===this.a&&b.b===this.b},
gB(a){return this.a.a*4+this.b.a},
l(a){return this.gah()}}
A.d6.prototype={
$1(a){var s=this.a
return t.gs.a(a).c===B.q.a9(s,0,s.length-1)},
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
A.e0.prototype={
$1(a){return t.E.a(a) instanceof A.aE},
$S:21}
A.e2.prototype={
$2(a,b){var s,r
t.H.a(a)
for(s=this.a,r=0;r<4;++r)if(((r&1)===0?B.b:B.c)===a)s.j(0,r).k(0,b)},
$S:22}
A.e1.prototype={
$1(a){return t.L.a(a).a===B.P},
$S:5}
A.cy.prototype={
bv(a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="s"
if(a5.a){if(b0.length===0)B.a.k(a5.y,B.al)
a5.b=!0
s=A.aa($.ef(),t.L)
r=a5.f
q=new A.aT()
q.ad((r^625341585)>>>0)
B.a.am(s,q)
a5.c=A.ev(s,0,A.iu(20,"count",t.S),A.x(s).c).cl(0)
s=a5.e
a5.Q=A.bZ(3,s,(r^1540483477)>>>0)
p=r
r=s
s=p}else{s=a5.e
r=a5.f
a5.Q=A.bZ(a5.r,s,r)
p=r
r=s
s=p}for(q=b0.length,o=a5.y,n=t.f,m=a5.r,l=a5.as,k=l.a,j=a5.cx,i=a5.ch,h=t.F,g=t.S,f=t.N,e=a5.ax,d=a5.d,c=0;c<b0.length;b0.length===q||(0,A.C)(b0),++c){b=n.a(b0[c])
a=b.j(0,"t")
a0=J.ay(a)
if(!a0.C(a,"draw"))if(a0.C(a,"pick")){a0=b.j(0,a6)
a0.toString
A.y(a0)
a1=b.j(0,"i")
a1.toString
d.i(0,a0,A.y(a1))
if(d.a===4){a0=a5.az()
a5.b=!1
a5.Q=A.bZ(a0,r,s)
k.J(0)
l.b=null
l.d=l.c=!1
a5.at=0}}else if(a0.C(a,"draw-end")){a0=a5.b0()
if(a0==null)a0=m
a5.b=!1
a5.Q=A.bZ(a0,r,s)
k.J(0)
l.b=null
l.d=l.c=!1
a5.at=0}else if(a0.C(a,"next")){a0=a5.Q
a0===$&&A.r()
a0.an()
e.J(0)
a5.cy=a5.ay=!1}else if(a0.C(a,"show")){a0=a5.Q
a0===$&&A.r()
a1=b.j(0,a6)
a1.toString
a0.al(A.y(a1))}else if(a0.C(a,"ready")){a0=b.j(0,a6)
a0.toString
e.k(0,A.y(a0))}else if(a0.C(a,"reveal-end"))a5.ay=!0
else if(a0.C(a,"bots-reveal"))a5.cy=!0
else if(a0.C(a,"signal")){a0=a5.Q
a0===$&&A.r()
a1=a0.r
a2=A.Z(a0.Q,!1,h)
a2.$flags=3
a1=""+a1+"-"+a2.length
a0=i.j(0,a1)
if(a0==null){a0=A.k(g,f)
i.i(0,a1,a0)}a1=b.j(0,a6)
a1.toString
A.y(a1)
a3=b.j(0,"k")
a3.toString
a0.i(0,a1,A.V(a3))}else if(a0.C(a,"opine-end")){a4=a5.gY()
if(a4!=null)j.k(0,a4)}else if(a0.C(a,"suggest")){a0=b.j(0,a6)
a0.toString
A.y(a0)
a1=b.j(0,"a")
a1.toString
a5.aD(a0,A.V(a1))}else if(J.O(b.j(0,"t"),"forfeit")){if(a5.b){a5.b=!1
a5.Q=A.bZ(m,r,s)
k.J(0)
l.b=null
l.d=l.c=!1
a5.at=0}a0=a5.Q
a0===$&&A.r()
a1=b.j(0,a6)
a1.toString
a0.ac((A.y(a1)&1)===0?B.b:B.c)}else{a0=a5.Q
a0===$&&A.r()
a0.a5(A.fB(b))}B.a.k(o,b)}if(!a5.b){s=a5.Q
s===$&&A.r()
s=s.e
l.a5(A.ev(s,a5.at,null,A.x(s).c))}s=a5.Q
s===$&&A.r()
a5.at=s.e.length},
az(){var s,r,q,p,o=this.d,n=A.i(o),m=new A.a8(o,n.h("a8<1>")).gG(0)
for(n=new A.aH(o,o.r,o.e,n.h("aH<1>"));n.n();){s=n.d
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
b5(a,b,c){var s,r,q,p,o,n=this,m=n.c.length,l=n.d,k=t.S,j=A.bt(l,k,k),i=b==null
if(i||c)k=B.af
else{k=A.k(k,t.L)
for(s=new A.a7(l,A.i(l).h("a7<1,2>")).gq(0);s.n();){r=s.d
q=r.a
p=n.c
o=r.b
if(!(o>=0&&o<p.length))return A.b(p,o)
k.i(0,q,p[o])}}s=!1
if(n.b)if(i){i=n.w
if(!(a>=0&&a<i.length))return A.b(i,a)
l=i[a]==null&&!l.K(a)}else l=s
else l=s
return new A.da(m,j,k,b,c,l)},
bK(a){return this.b5(a,null,!1)},
b4(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i
t.p.a(a)
for(s=this.gag(),r=s.length,q=t.S,p=t.N,o=t.H,n=t.O,m=0;m<s.length;s.length===r||(0,A.C)(s),++m){l=s[m]
k=a.j(0,l)
if(k==null){k=A.e([],n)
a.i(0,l,k)}j=this.Q
j===$&&A.r()
i=A.T([B.b,0,B.c,0],o,q)
J.eg(k,A.fa(j,l,!1,!1,!1,b,this.b5(l,c,d),new A.dc(),null,null,!1,B.e,B.e,new A.bX(A.k(q,p),i)))}},
b3(a,b){return this.b4(a,b,null,!1)},
aZ(a){var s,r=this
r.b=!1
r.Q=A.bZ(a,r.e,r.f)
s=r.as
s.a.J(0)
s.b=null
s.d=s.c=!1
r.at=0},
b0(){var s,r,q,p,o,n,m=this,l=m.d
if(!B.a.S(m.gag(),l.gc3()))return null
s=new A.aT()
s.ad(m.f)
for(r=t.t,q=0;q<4;++q){if(l.K(q))continue
p=A.e([],r)
for(o=0;o<m.c.length;++o)if(!l.aI(o))p.push(o)
n=s.a2(p.length)
if(!(n>=0&&n<p.length))return A.b(p,n)
l.i(0,q,p[n])}return m.az()},
bX(a){var s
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
ce(a){var s
A.y(a)
s=this.w
if(!(a>=0&&a<s.length))return A.b(s,a)
return s[a]==null},
gag(){var s,r,q,p=A.e([],t.t)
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
bC(a){var s,r,q,p,o,n,m,l,k,j=this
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
k=A.it(q,s,o)
if(k==null||o.E()<0.25)return
s=j.ch
q=j.Q
q=""+q.r+"-"+A.l(q.Q,t.F).length
o=s.j(0,q)
if(o==null){o=A.k(t.S,t.N)
s.i(0,q,o)
s=o}else s=o
s.i(0,p,k)
B.a.k(j.y,A.T(["t","signal","s",p,"k",k],t.N,t.X))
j.I(a,0)},
gY(){var s,r=this.Q
r===$&&A.r()
s=r.cy
if(r.w!==B.h||s==null)return null
return""+r.r+"-"+s.b},
gbZ(){var s=this.CW.j(0,this.gY())
return s==null?B.e:s},
bh(a){var s,r,q,p=this,o=p.gY(),n=p.Q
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
bY(a){var s=this.Q
s===$&&A.r()
s=s.cy
s.toString
A:{if("accept"===a){s="Joga!"
break A}if("fold"===a){s="Corre!"
break A}s=s.b
if(!(s<4))return A.b(B.B,s)
s=B.B[s]+"!"
break A}return s},
aD(a,b){var s,r=this.CW,q=this.gY()
q.toString
s=r.j(0,q)
if(s==null){s=A.k(t.S,t.N)
r.i(0,q,s)
r=s}else r=s
r.i(0,a,this.bY(b))},
gaO(){var s,r,q,p=this,o=p.gY(),n=p.Q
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
ap(a){var s,r=this.gbZ().j(0,B.d.u(a+2,4))
if(r==null)return null
A:{if("Joga!"===r){s="accept"
break A}if("Corre!"===r){s="fold"
break A}s="raise"
break A}return s},
b_(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.p.a(a)
s=h.gY()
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
n=h.bX(o)
m=h.gbc()
l=h.Q
k=l.cy
k.toString
j=A.e([new A.F(o),new A.P(o)],t.u)
if(k.b+1<5)j.push(new A.L(o))
i=new A.bY(m,r,h.z,n).aY(new A.bd(l,o),j)
A:{if(i instanceof A.F){r="accept"
break A}if(i instanceof A.L){r="raise"
break A}r="fold"
break A}h.aD(o,r)
B.a.k(h.y,A.T(["t","suggest","s",o,"a",r],t.N,t.X))
h.I(a,850)},
ga6(){var s=this,r=!1
if(!s.b)if(s.e.ay<=0)if(!s.ay){r=s.Q
r===$&&A.r()
r=r.gaQ()&&B.a.S(s.gag(),new A.dd(s))}return r},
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
B.a.k(r.y,A.fC(b))
s=A.k(t.S,t.Q)
r.I(s,0)
r.V(s)
return s},
gaj(){var s,r,q,p,o,n,m=this,l=null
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
ck(a){var s,r,q,p,o,n=this
if(n.b){B.a.k(n.y,B.ag)
s=A.k(t.S,t.Q)
n.b7(s,n.b0())
n.V(s)
return s}if(n.gaj()==null&&n.gaO()){r=n.gY()
r.toString
n.cx.k(0,r)
B.a.k(n.y,B.aj)
s=A.k(t.S,t.Q)
n.V(s)
if(s.a===0)n.I(s,0)
return s}if(n.gaj()==null&&n.ga6()){n.ay=!0
B.a.k(n.y,B.ah)
s=A.k(t.S,t.Q)
n.V(s)
if(s.a===0)n.I(s,0)
return s}q=n.gaj()
if(q==null)throw A.d(A.U("nobody to wait for"))
r=n.Q
r===$&&A.r()
s=n.aF(q,new A.bY(null,B.r,n.z,B.A).c4(new A.bd(r,q)))
r=n.y
p=B.a.cg(r,new A.de(q))
if(!(p>=0&&p<r.length))return A.b(r,p)
o=A.ep(r[p],t.N,t.X)
o.i(0,"to",!0)
B.a.i(r,p,o)
if(a!=null&&n.Q.w!==B.m&&n.ci(q)>=a)n.ac(q).N(0,new A.df(s))
return s},
ci(a){var s,r,q,p
for(s=this.y,r=A.x(s).h("bS<1>"),s=new A.bS(s,r),s=new A.a9(s,s.gm(0),r.h("a9<J.E>")),r=r.h("J.E"),q=0;s.n();){p=s.d
if(p==null)p=r.a(p)
if(!J.O(p.j(0,"s"),a))continue
if(!J.O(p.j(0,"to"),!0))break;++q}return q},
ac(a){var s,r,q=this
if(q.b)q.aZ(q.r)
s=q.Q
s===$&&A.r()
s.ac((a&1)===0?B.b:B.c)
B.a.k(q.y,A.T(["t","forfeit","s",a],t.N,t.X))
r=A.k(t.S,t.Q)
q.I(r,0)
return r},
c1(a,b){var s,r,q,p,o,n,m,l=this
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
if(r<0||r>=p.length)A.W(A.U("no card "+r))
if(!(r>=0&&r<p.length))return A.b(p,r)
r=l.aF(a,new A.K(p[r],!1,a))
break A}if("pick"===s){r=b.j(0,"i")
r.toString
A.y(r)
q=!0
if(l.b){o=l.w
if(!(a>=0&&a<o.length))return A.b(o,a)
if(o[a]==null){q=l.d
q=q.K(a)||r<0||r>=l.c.length||q.aI(r)}}if(q)A.W(A.U("cannot draw "+r))
l.d.i(0,a,r)
B.a.k(l.y,A.T(["t","pick","s",a,"i",r],t.N,t.X))
n=A.k(t.S,t.Q)
l.b3(n,0)
l.V(n)
r=n
break A}if("show"===s){if(!l.bg(a))A.W(A.U("nothing to show"))
r=l.Q
r===$&&A.r()
r.al(a)
B.a.k(l.y,A.T(["t","show","s",a],t.N,t.X))
n=A.k(t.S,t.Q)
l.I(n,0)
l.V(n)
r=n
break A}if("ready"===s){if(!l.bg(a))A.W(A.U("nothing to pass"))
l.ax.k(0,a)
B.a.k(l.y,A.T(["t","ready","s",a],t.N,t.X))
n=A.k(t.S,t.Q)
l.I(n,0)
l.V(n)
r=n
break A}if("suggest"===s){r=b.j(0,"a")
r.toString
A.V(r)
if(!l.bh(a))A.W(A.U("nothing to suggest"))
if(!B.a.O(B.a8,r))A.W(A.U("bad suggestion"))
if(r==="raise"){q=l.Q
q===$&&A.r()
q=q.cy.b+1>=5}else q=!1
if(q)A.W(A.U("no higher raise"))
l.aD(a,r)
B.a.k(l.y,A.T(["t","suggest","s",a,"a",r],t.N,t.X))
n=A.k(t.S,t.Q)
l.I(n,0)
l.V(n)
r=n
break A}if("signal"===s){r=b.j(0,"k")
r.toString
A.V(r)
q=l.w
if(!(a>=0&&a<q.length))return A.b(q,a)
if(!(q[a]==null&&l.aA(a)))A.W(A.U("no signal now"))
if(r!=="call"&&r!=="help")A.W(A.U("bad signal"))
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
l.I(n,0)
r=n
break A}r=A.ep(b,t.N,t.X)
r.i(0,"s",a)
r=l.aF(a,A.fB(r))
break A}return r},
b7(a,b){var s,r,q=this
t.p.a(a)
s=b==null
r=s?q.r:b
q.b4(a,s?0:850,r,s)
q.aZ(r)
q.I(a,s?1800:2800)},
V(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
t.p.a(a5)
if(a4.b){for(s=a4.d,r=a4.z,q=a4.y,p=t.N,o=t.X,n=t.t,m=a4.w,l=m.length,k=0;k<4;++k){if(!(k<l))return A.b(m,k)
if(m[k]==null||s.K(k))continue
j=A.e([],n)
for(i=0;i<a4.c.length;++i)if(!s.aI(i))j.push(i)
h=r.a2(j.length)
if(!(h>=0&&h<j.length))return A.b(j,h)
s.i(0,k,j[h])
B.a.k(q,A.T(["t","pick","s",k,"i",s.j(0,k)],p,o))
a4.b3(a5,600)}if(s.a<4)return
a4.b7(a5,a4.az())}for(s=a4.w,r=s.length,q=a4.y,p=a4.z,o=a4.as,n=a4.ch,m=t.F,l=a4.ax,j=t.S,h=t.x;;){g=a4.Q
g===$&&A.r()
f=g.w
if(f===B.m)return
if(f===B.j){a4.bE(a5)
if(a4.ga6())return
g=A.bt(a4.Q.fy,j,h)
e=g.gt(g)?2200:3500
a4.Q.an()
l.J(0)
a4.cy=a4.ay=!1
B.a.k(q,B.ak)
a4.I(a5,e)
continue}d=a4.bD()
if(d==null){a4.b_(a5)
a4.bC(a5)
return}if(a4.Q.w===B.h){g=B.d.u(d+2,4)
if(!(g<r))return A.b(s,g)
g=s[g]!=null&&a4.ap(d)==null}else g=!1
if(g)a4.b_(a5)
if(o.e)e=1400
else e=a4.Q.w===B.h&&a4.ap(d)!=null?1500:850
if(d>>>0!==d||d>=r)return A.b(s,d)
g=s[d]
g.toString
c=a4.gbc()
b=a4.Q
if(b.w===B.f){a=b.r
a0=A.Z(b.Q,!1,m)
a0.$flags=3
a=n.j(0,""+a+"-"+a0.length)
if(a==null)a=B.e}else a=B.e
a1=B.d.u(d+2,4)
a=a.j(0,a1)
a2=a4.Q.w===B.h?a4.ap(d):null
if(!(a1<r))return A.b(s,a1)
a3=new A.bY(c,g,p,B.A).bi(new A.bd(b,d),s[a1]==null,a2,a)
a4.Q.a5(a3)
B.a.k(q,A.fC(a3))
a4.I(a5,e)}},
bD(){var s,r,q,p,o=this,n=null,m=o.Q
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
if(B.a.S(m,o.gbl()))return n
return o.Q.ga_()
case 3:case 4:return n}},
I(b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this
t.p.a(b2)
s=b1.as
r=b1.Q
r===$&&A.r()
r=r.e
s.a5(A.ev(r,b1.at,null,A.x(r).c))
b1.at=b1.Q.e.length
for(r=b1.gag(),q=r.length,p=b1.w,o=p.length,n=b1.CW,m=b1.gbl(),l=t.O,k=t.S,j=t.N,i=t.H,h=t.L,g=b1.ax,f=b1.ch,e=t.F,d=0;d<r.length;r.length===q||(0,A.C)(r),++d){c=r[d]
b=b2.j(0,c)
if(b==null){b=A.e([],l)
b2.i(0,c,b)}a=b1.Q
a0=b1.b?new A.bX(A.k(k,j),A.T([B.b,0,B.c,0],i,k)):s
a1=b1.ga6()
if(!(c<o))return A.b(p,c)
a2=!1
if(p[c]==null)if(b1.ga6()){a2=b1.Q
if(a2.w===B.j)a3=a2.fx||a2.db!=null
else a3=!1
a4=!1
if(a3)if(!a2.fy.K(c)){a2=a2.x
if(!(c<a2.length))return A.b(a2,c)
a5=A.Z(a2[c],!1,h)
a5.$flags=3
a2=a5.length!==0}else a2=a4
else a2=a4
a2=a2&&!g.O(0,c)}a3=b1.bh(c)
a4=n.j(0,b1.gY())
if(a4==null)a4=B.e
a6=p[c]==null&&b1.aA(c)
a7=b1.Q
if(a7.w===B.f){a8=a7.r
a5=A.Z(a7.Q,!1,e)
a5.$flags=3
a8=f.j(0,""+a8+"-"+a5.length)
a7=a8==null?B.e:a8}else a7=B.e
a7=a7.j(0,c)
a8=b1.Q
if(a8.w===B.f){a9=a8.r
a5=A.Z(a8.Q,!1,e)
a5.$flags=3
a9=f.j(0,""+a9+"-"+a5.length)
a8=a9==null?B.e:a9}else a8=B.e
a8=a8.j(0,(c+2)%4)
a9=b1.Q
if(a9.w===B.f){b0=a9.r
a5=A.Z(a9.Q,!1,e)
a5.$flags=3
b0=f.j(0,""+b0+"-"+a5.length)
a9=b0==null?B.e:b0}else a9=B.e
J.eg(b,A.fa(a,c,a2,a6,a3,b3,b1.b?b1.bK(c):null,m,a7,a8,a1,a9,a4,a0))}},
bE(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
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
h=A.Z(k[l],!1,m)
h.$flags=3
k=h.length!==0}else k=i
else k=i
k=!k}else k=!0
if(k)continue
if(p.E()>=0.001)continue
k=g.Q
k===$&&A.r()
k.al(l)
B.a.k(s,A.T(["t","show","s",l],r,q))
g.I(a,850)}}}
A.dc.prototype={
$1(a){return!1},
$S:1}
A.dd.prototype={
$1(a){var s,r
A.y(a)
s=this.a
r=s.Q
r===$&&A.r()
return r.aG(a)&&!s.ax.O(0,a)},
$S:1}
A.de.prototype={
$1(a){return J.O(t.f.a(a).j(0,"s"),this.a)},
$S:23}
A.df.prototype={
$2(a,b){var s,r
A.y(a)
t.Q.a(b)
s=this.a
r=s.j(0,a)
if(r==null){r=A.e([],t.O)
s.i(0,a,r)
s=r}else s=r
return J.fX(s,b)},
$S:24}
A.dZ.prototype={
$2(a,b){A.y(a)
return B.d.a1(A.y(b),a)},
$S:25}
A.aJ.prototype={
a3(){return"ManilhaMode."+this.b}}
A.dI.prototype={
R(){var s,r=this,q=A.k(t.N,t.X)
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
A.bc.prototype={
R(){var s,r=A.k(t.N,t.X)
r.i(0,"s",this.a)
s=this.b
if(s!=null)r.i(0,"c",s.gah())
if(this.c)r.i(0,"x",!0)
return r}}
A.cR.prototype={
R(){var s,r,q,p=A.k(t.N,t.X),o=A.e([],t.d)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.C)(s),++q)o.push(s[q].R())
p.i(0,"p",o)
o=this.b
if(o!=null)p.i(0,"w",o.b)
p.i(0,"t",this.c)
return p}}
A.aw.prototype={
R(){var s,r,q,p,o,n,m,l,k,j,i=this,h=t.N,g=A.k(h,t.X)
g.i(0,"me",i.a)
g.i(0,"rules",i.b.R())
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
for(q=i.ax,p=q.length,o=0;o<q.length;q.length===p||(0,A.C)(q),++o)r.push(q[o].R())
g.i(0,"rounds",r)
s=A.e([],s)
for(r=i.ay,q=r.length,o=0;o<r.length;r.length===q||(0,A.C)(r),++o)s.push(r[o].R())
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
if(r.gv(r)){q=A.k(h,t.a)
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
if(s.gv(s)){r=A.k(h,h)
for(s=s.gL(),s=s.gq(s);s.n();){q=s.gp()
r.i(0,""+q.a,q.b)}g.i(0,"signals",r)}s=i.p2
if(s.gv(s)){h=A.k(h,h)
for(s=s.gL(),s=s.gq(s);s.n();){r=s.gp()
h.i(0,""+r.a,r.b)}g.i(0,"speech",h)}h=i.p3
if(h!=null)g.i(0,"toast",h)
if(i.p4)g.i(0,"showLast",!0)
h=i.R8
if(h>0)g.i(0,"delay",h)
h=i.RG
if(h!=null)g.i(0,"draw",h.R())
return g}}
A.du.prototype={
$1(a){var s,r=a.a,q=a.c,p=!1
if(q){s=this.a
if(r!==s)p=r!==B.d.u(s+2,4)||!this.b.b.x}return new A.bc(r,p?null:a.b,q)},
$S:26}
A.da.prototype={
R(){var s,r,q,p,o=this,n=t.N,m=A.k(n,t.X)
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
A.bX.prototype={
a5(a){var s,r,q,p,o,n,m=this
t.e6.a(a)
m.e=!1
for(s=a.$ti,r=new A.a9(a,a.gm(0),s.h("a9<J.E>")),s=s.h("J.E"),q=m.r,p=m.a;r.n();){o=r.d
if(o==null)o=s.a(o)
if(o instanceof A.b7){p.J(0)
m.b=null
m.d=!1
m.c=o.f
continue}if(o instanceof A.b2){m.c=m.e=m.d=!1
continue}if(o instanceof A.be){p.i(0,o.a,o.c+"!")
continue}if(o instanceof A.bR){p.i(0,o.a,"Cai dentro!")
continue}if(o instanceof A.b6){o=o.a
p.i(0,o,"Corro.")
continue}if(o instanceof A.b4){n=o.a
p.i(0,n,o.b?"Vamos jogar!":"Corro.")
continue}if(o instanceof A.bg){m.e=m.d=!0
continue}if(o instanceof A.ar){n=o.a
m.b=new A.cd(o.b,n)
continue}if(o instanceof A.aG){o=o.a
n=q.j(0,o)
n.toString
q.i(0,o,n+1)
continue}if(o instanceof A.aE){m.b=null
m.d=!1
continue}if(o instanceof A.b3)continue}},
cn(a){var s,r=this.b
if(r!=null){s=r.b
if(s==null)return"Embuchou tudo, ningu\xe9m marca."
s=s===a?"N\xf3s":"Eles"
return s+" +"+r.a}if(this.c)return"M\xe3o de ferro! Ningu\xe9m v\xea as cartas."
return null}}
A.ap.prototype={
a3(){return"GamePhase."+this.b}}
A.a3.prototype={}
A.K.prototype={
l(a){var s=this.b.l(0),r=this.c?", covered":""
return"PlayCard("+this.a+", "+s+r+")"}}
A.L.prototype={
l(a){return"Raise("+this.a+")"}}
A.F.prototype={
l(a){return"Accept("+this.a+")"}}
A.P.prototype={
l(a){return"Fold("+this.a+")"}}
A.N.prototype={}
A.b7.prototype={}
A.b4.prototype={}
A.b2.prototype={}
A.be.prototype={}
A.bR.prototype={}
A.b6.prototype={}
A.bg.prototype={}
A.ar.prototype={}
A.aG.prototype={}
A.b3.prototype={}
A.aE.prototype={}
A.a_.prototype={}
A.bT.prototype={}
A.ds.prototype={}
A.cx.prototype={
l(a){return"GameRuleError: "+this.a}}
A.dD.prototype={
gaf(){var s,r,q=this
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
an(){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.w!==B.j)throw A.d(A.U("hand still in progress"));++i.r
i.f=B.d.u(i.f+1,4)
s=$.ef()
r=t.L
s=A.aa(s,r)
B.a.am(s,i.c)
q=s
s=t.aa
p=A.e([],s)
for(o=0;o<4;++o){n=o*3
p.push(B.a.bt(q,n,n+3))}i.x=p
s=A.e([],s)
for(p=i.x,n=p.length,m=0;m<p.length;p.length===n||(0,A.C)(p),++m){l=A.Z(p[m],!1,r)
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
s=n===1?B.a.ga8(p):null
i.db=s
i.w=s!=null?B.i:B.f
r=i.z
p=i.dx
B.a.k(i.e,new A.b7(i.y,r,s,p))},
bn(a){var s,r,q,p,o=this,n=(a&1)===0?B.b:B.c
switch(o.w.a){case 0:if(n!==o.db)return B.v
return A.e([new A.F(a),new A.P(a)],t.u)
case 2:if(a!==o.ga_())return B.v
s=A.e([new A.F(a),new A.P(a)],t.u)
if(o.cy.b+1<5)s.push(new A.L(a))
return s
case 1:if(a!==o.at)return B.v
s=A.e([],t.u)
r=o.x
if(!(a>=0&&a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.C)(r),++p)s.push(new A.K(r[p],!1,a))
if(o.gae()){r=o.x
if(!(a<r.length))return A.b(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.C)(r),++p)s.push(new A.K(r[p],!0,a))}if(o.bf(a))s.push(new A.L(a))
return s
case 3:case 4:return B.v}},
gae(){return this.b.w&&!this.dx&&this.Q.length!==0},
bf(a){var s=this,r=!1
if(s.w===B.f)if(a===s.at)if(s.db==null)if(!s.dy){r=s.ch
r=r!==((a&1)===0?B.b:B.c)&&s.ay+1<5}return r},
a5(a){var s=this,r=a.a
if(!B.a.S(s.bn(r),new A.dH(a)))throw A.d(A.U("illegal "+a.l(0)+" in "+s.w.l(0)))
A:{if(a instanceof A.K){s.bQ(a)
break A}if(a instanceof A.L){s.bS(r)
break A}if(a instanceof A.F){s.bw(r)
break A}if(a instanceof A.P)s.bN(r)}},
bS(a){var s,r,q,p,o,n=this
n.fx=!0
s=n.cy
r=s==null
q=r?null:s.b
if(q==null)q=n.ay
if(!r){n.ay=s.b
n.ch=(s.a&1)===0?B.b:B.c
n.cx=n.CW}p=q+1
s=B.a.S(n.as,new A.dG())
if(p>=2){r=(a&1)===0?B.b:B.c
r=n.d.j(0,r)
r.toString
o=r>=9}else o=!1
n.CW=!s&&!o
n.cy=new A.ds(a,p)
n.w=B.h
r=n.b.d
if(!(p<5))return A.b(r,p)
B.a.k(n.e,new A.be(a,r[p],B.B[p-1]))},
bw(a){var s,r,q=this
if(q.w===B.i){B.a.k(q.e,new A.b4(a,!0))
q.w=B.f
return}s=q.cy
r=s.b
q.ay=r
q.ch=(s.a&1)===0?B.b:B.c
q.cx=q.CW
q.cy=null
q.w=B.f
if(!(r<5))return A.b(q.b.d,r)
B.a.k(q.e,new A.bR(a))},
bN(a){var s,r,q,p=this
if(p.w===B.i){B.a.k(p.e,new A.b4(a,!1))
s=((a&1)===0?B.b:B.c)===B.b?B.c:B.b
p.ar(s,B.a.gG(p.b.d))
return}B.a.k(p.e,new A.b6(a))
s=(p.cy.a&1)===0?B.b:B.c
r=p.b.d
q=p.ay
if(!(q<5))return A.b(r,q)
p.ar(s,r[q])},
bQ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e={}
t.D.a(a)
s=f.x
r=a.a
if(!(r>=0&&r<s.length))return A.b(s,r)
q=a.b
B.a.cj(s[r],q)
s=f.as
p=a.c
B.a.k(s,new A.a_(r,q,p))
o=f.e
B.a.k(o,new A.b2(r,q,p))
r=s.length
if(r<4){f.at=B.d.u(f.at+1,4)
return}q=e.a=-2
for(p=f.b,n=0;n<s.length;s.length===r||(0,A.C)(s),++n,q=k){m=s[n]
l=m.c?-1:p.A(m.b,f.z)
k=Math.max(q,l)
e.a=k}r=A.x(s)
q=r.h("ad<1>")
j=A.aa(new A.ad(s,r.h("n(1)").a(new A.dE(e,f)),q),q.h("c.E"))
r=A.x(j)
i=new A.ab(j,r.h("B(1)").a(new A.dF()),r.h("ab<1,B>")).aR(0)
h=i.a===1?i.ga8(0):null
r=A.l(s,t.n)
q=B.a.gG(j).a
p=f.Q
B.a.k(p,new A.bT(r,h,q))
B.a.J(s)
B.a.k(o,new A.bg(p.length))
g=A.iF(p)
if(g!=null){s=g.a
if(s==null)s=f.bA()
f.ar(s,f.gaf())}else f.ax=f.at=h==null?f.ax:q},
bA(){var s,r,q=this,p=q.ch
if(q.ay>0&&p!=null){if(q.cx)s=p
else s=p===B.b?B.c:B.b
return s}r=q.db
if(r!=null&&!q.dx)return r===B.b?B.c:B.b
return null},
ar(a,b){var s,r,q,p,o=this
o.cy=null
s=o.e
r=a==null
B.a.k(s,new A.ar(a,r?0:b))
if(!r){r=o.d
q=o.b.r
p=r.j(0,a)
p.toString
r.i(0,a,Math.min(q,p+b))
r=r.j(0,a)
r.toString
if(r>=q){o.fr=a
o.w=B.m
B.a.k(s,new A.aG(a))
return}}o.w=B.j},
ac(a){var s,r,q=this
if(q.w===B.m)return
s=a===B.b?B.c:B.b
q.cy=null
q.go=a
q.d.i(0,s,q.b.r)
q.fr=s
q.w=B.m
r=q.e
B.a.k(r,new A.aE())
B.a.k(r,new A.aG(s))},
gaQ(){if(this.w===B.j)var s=this.fx||this.db!=null
else s=!1
return s},
aG(a){var s=!1
if(this.gaQ())if(!this.fy.K(a)){s=this.x
if(!(a>=0&&a<s.length))return A.b(s,a)
s=A.l(s[a],t.L).length!==0}return s},
al(a){var s,r,q=this
if(!q.aG(a))throw A.d(A.U("nothing to show"))
s=q.x
if(!(a>=0&&a<s.length))return A.b(s,a)
r=t.L
q.fy.i(0,a,A.l(A.l(s[a],r),r))
B.a.k(q.e,new A.b3())}}
A.dH.prototype={
$1(a){return A.hs(t.M.a(a),this.a)},
$S:0}
A.dG.prototype={
$1(a){return!t.n.a(a).c},
$S:9}
A.dE.prototype={
$1(a){return this.b.aV(t.n.a(a))===this.a.a},
$S:9}
A.dF.prototype={
$1(a){return(t.n.a(a).a&1)===0?B.b:B.c},
$S:27}
A.bd.prototype={
gT(){var s,r=this.a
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
gcf(){var s,r,q,p,o,n,m=A.hm(this.gT(),t.L),l=this.a,k=l.z
if(k!=null)m.k(0,k)
k=this.gaP()
if(k!=null)m.W(0,k)
for(k=A.l(l.Q,t.F),s=k.length,r=0;r<s;++r)for(q=k[r].a,p=q.length,o=0;o<p;++o){n=q[o]
if(!n.c)m.k(0,n.b)}for(l=A.l(l.as,t.n),k=l.length,r=0;r<k;++r){n=l[r]
if(!n.c)m.k(0,n.b)}return m}}
A.B.prototype={
a3(){return"Team."+this.b}}
A.ea.prototype={
$1(a){return A.iQ(A.V(a))},
$S:28};(function aliases(){var s=J.at.prototype
s.bu=s.l})();(function installTearOffs(){var s=hunkHelpers._instance_1u,r=hunkHelpers._static_1
s(A.a4.prototype,"gc3","K",10)
r(A,"iy","hX",2)
s(A.cy.prototype,"gbl","ce",1)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.o,null)
q(A.o,[A.em,J.cA,A.bU,J.aB,A.c,A.bq,A.q,A.ao,A.z,A.dt,A.a9,A.bJ,A.c3,A.aO,A.w,A.ae,A.b9,A.br,A.aQ,A.au,A.dJ,A.dr,A.dm,A.aH,A.bH,A.bG,A.ac,A.cZ,A.d3,A.cf,A.d2,A.c6,A.u,A.c8,A.cl,A.ct,A.cv,A.dP,A.cX,A.bV,A.dL,A.db,A.H,A.bO,A.bi,A.d_,A.aT,A.cq,A.bY,A.D,A.cy,A.dI,A.bc,A.cR,A.aw,A.da,A.bX,A.a3,A.N,A.a_,A.bT,A.ds,A.cx,A.dD,A.bd])
q(J.cA,[J.cC,J.by,J.bB,J.bA,J.bC,J.bz,J.b8])
q(J.bB,[J.at,J.j,A.ba,A.bM])
q(J.at,[J.cP,J.c0,J.as])
r(J.cB,A.bU)
r(J.dg,J.j)
q(J.bz,[J.bx,J.cD])
q(A.c,[A.bj,A.f,A.aK,A.ad,A.c4,A.aP,A.bl])
r(A.aC,A.bj)
r(A.c5,A.aC)
q(A.q,[A.aD,A.a4,A.d0])
q(A.ao,[A.cs,A.d8,A.cr,A.cU,A.di,A.e6,A.e8,A.dp,A.dN,A.dB,A.dv,A.dy,A.dA,A.dw,A.dC,A.dW,A.dX,A.dY,A.ec,A.ed,A.d6,A.d7,A.e0,A.e1,A.dc,A.dd,A.de,A.du,A.dH,A.dG,A.dE,A.dF,A.ea])
q(A.cs,[A.d9,A.dh,A.e7,A.dn,A.dq,A.dQ,A.dz,A.dx,A.e2,A.df,A.dZ])
q(A.z,[A.bF,A.c_,A.cE,A.cW,A.cS,A.cY,A.bE,A.co,A.ak,A.c1,A.cV,A.bh,A.cu])
q(A.f,[A.J,A.a8,A.aI,A.a7,A.c7])
q(A.J,[A.bW,A.ab,A.bS,A.d1])
r(A.bv,A.aK)
q(A.ae,[A.bk,A.aU])
r(A.am,A.bk)
q(A.aU,[A.ai,A.cd])
r(A.bm,A.b9)
r(A.aN,A.bm)
r(A.bs,A.aN)
r(A.I,A.br)
q(A.au,[A.bu,A.ce])
r(A.aq,A.bu)
r(A.bP,A.c_)
q(A.cU,[A.cT,A.b1])
r(A.bD,A.a4)
q(A.bM,[A.cG,A.bb])
q(A.bb,[A.c9,A.cb])
r(A.ca,A.c9)
r(A.bK,A.ca)
r(A.cc,A.cb)
r(A.bL,A.cc)
q(A.bK,[A.cH,A.cI])
q(A.bL,[A.cJ,A.cK,A.cL,A.cM,A.cN,A.bN,A.cO])
r(A.cg,A.cY)
r(A.aR,A.ce)
r(A.cF,A.bE)
r(A.dj,A.ct)
q(A.cv,[A.dl,A.dk])
r(A.dO,A.dP)
q(A.ak,[A.bf,A.cz])
q(A.cX,[A.ah,A.a0,A.S,A.aJ,A.ap,A.B])
q(A.cr,[A.e5,A.e4])
q(A.a3,[A.K,A.L,A.F,A.P])
q(A.N,[A.b7,A.b4,A.b2,A.be,A.bR,A.b6,A.bg,A.ar,A.aG,A.b3,A.aE])
s(A.c9,A.u)
s(A.ca,A.w)
s(A.cb,A.u)
s(A.cc,A.w)
s(A.bm,A.cl)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",m:"double",aZ:"num",p:"String",n:"bool",bO:"Null",h:"List",o:"Object",E:"Map",G:"JSObject"},mangledNames:{},types:["n(a3)","n(a)","@(@)","@(p)","~(o?,o?)","n(D)","n(+(a,a))","B(+(a,a))","a()","n(a_)","n(o?)","@(@,p)","~(@,@)","n(K)","a(a,a_)","a(D,D)","m(D)","h<a>(a)","m(h<+(a,a)>,a,h<B?>)","n(S)","n(a0)","n(N)","~(B,p)","n(E<p,o?>)","~(a,h<aw>)","a(a,a)","bc(a_)","B(a_)","p(p)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;winner":a=>b=>b instanceof A.am&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.ai&&a.b(c.a)&&b.b(c.b),"2;points,winner":(a,b)=>c=>c instanceof A.cd&&a.b(c.a)&&b.b(c.b)}}
A.hN(v.typeUniverse,JSON.parse('{"as":"at","cP":"at","c0":"at","iY":"ba","cC":{"n":[],"t":[]},"by":{"t":[]},"bB":{"G":[]},"at":{"G":[]},"j":{"h":["1"],"f":["1"],"G":[],"c":["1"]},"cB":{"bU":[]},"dg":{"j":["1"],"h":["1"],"f":["1"],"G":[],"c":["1"]},"aB":{"A":["1"]},"bz":{"m":[],"aZ":[]},"bx":{"m":[],"a":[],"aZ":[],"t":[]},"cD":{"m":[],"aZ":[],"t":[]},"b8":{"p":[],"t":[]},"bj":{"c":["2"]},"bq":{"A":["2"]},"aC":{"bj":["1","2"],"c":["2"],"c.E":"2"},"c5":{"aC":["1","2"],"bj":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"aD":{"q":["3","4"],"E":["3","4"],"q.K":"3","q.V":"4"},"bF":{"z":[]},"f":{"c":["1"]},"J":{"f":["1"],"c":["1"]},"bW":{"J":["1"],"f":["1"],"c":["1"],"J.E":"1","c.E":"1"},"a9":{"A":["1"]},"aK":{"c":["2"],"c.E":"2"},"bv":{"aK":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"bJ":{"A":["2"]},"ab":{"J":["2"],"f":["2"],"c":["2"],"J.E":"2","c.E":"2"},"ad":{"c":["1"],"c.E":"1"},"c3":{"A":["1"]},"c4":{"c":["1"],"c.E":"1"},"aO":{"A":["1"]},"bS":{"J":["1"],"f":["1"],"c":["1"],"J.E":"1","c.E":"1"},"am":{"bk":[],"ae":[]},"ai":{"aU":[],"ae":[]},"cd":{"aU":[],"ae":[]},"bs":{"aN":["1","2"],"bm":["1","2"],"b9":["1","2"],"cl":["1","2"],"E":["1","2"]},"br":{"E":["1","2"]},"I":{"br":["1","2"],"E":["1","2"]},"aP":{"c":["1"],"c.E":"1"},"aQ":{"A":["1"]},"bu":{"au":["1"],"aM":["1"],"f":["1"],"c":["1"]},"aq":{"bu":["1"],"au":["1"],"aM":["1"],"f":["1"],"c":["1"]},"bP":{"z":[]},"cE":{"z":[]},"cW":{"z":[]},"ao":{"aF":[]},"cr":{"aF":[]},"cs":{"aF":[]},"cU":{"aF":[]},"cT":{"aF":[]},"b1":{"aF":[]},"cS":{"z":[]},"a4":{"q":["1","2"],"eo":["1","2"],"E":["1","2"],"q.K":"1","q.V":"2"},"a8":{"f":["1"],"c":["1"],"c.E":"1"},"aH":{"A":["1"]},"aI":{"f":["1"],"c":["1"],"c.E":"1"},"bH":{"A":["1"]},"a7":{"f":["H<1,2>"],"c":["H<1,2>"],"c.E":"H<1,2>"},"bG":{"A":["H<1,2>"]},"bD":{"a4":["1","2"],"q":["1","2"],"eo":["1","2"],"E":["1","2"],"q.K":"1","q.V":"2"},"aU":{"ae":[]},"bk":{"ae":[]},"ba":{"G":[],"t":[]},"bM":{"G":[]},"cG":{"G":[],"t":[]},"bb":{"Y":["1"],"G":[]},"bK":{"u":["m"],"h":["m"],"Y":["m"],"f":["m"],"G":[],"c":["m"],"w":["m"]},"bL":{"u":["a"],"h":["a"],"Y":["a"],"f":["a"],"G":[],"c":["a"],"w":["a"]},"cH":{"u":["m"],"h":["m"],"Y":["m"],"f":["m"],"G":[],"c":["m"],"w":["m"],"t":[],"u.E":"m","w.E":"m"},"cI":{"u":["m"],"h":["m"],"Y":["m"],"f":["m"],"G":[],"c":["m"],"w":["m"],"t":[],"u.E":"m","w.E":"m"},"cJ":{"u":["a"],"h":["a"],"Y":["a"],"f":["a"],"G":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cK":{"u":["a"],"h":["a"],"Y":["a"],"f":["a"],"G":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cL":{"u":["a"],"h":["a"],"Y":["a"],"f":["a"],"G":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cM":{"u":["a"],"h":["a"],"Y":["a"],"f":["a"],"G":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cN":{"u":["a"],"h":["a"],"Y":["a"],"f":["a"],"G":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"bN":{"u":["a"],"h":["a"],"Y":["a"],"f":["a"],"G":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cO":{"u":["a"],"h":["a"],"Y":["a"],"f":["a"],"G":[],"c":["a"],"w":["a"],"t":[],"u.E":"a","w.E":"a"},"cY":{"z":[]},"cg":{"z":[]},"cf":{"A":["1"]},"bl":{"c":["1"],"c.E":"1"},"aR":{"au":["1"],"aM":["1"],"f":["1"],"c":["1"]},"c6":{"A":["1"]},"q":{"E":["1","2"]},"c7":{"f":["2"],"c":["2"],"c.E":"2"},"c8":{"A":["2"]},"b9":{"E":["1","2"]},"aN":{"bm":["1","2"],"b9":["1","2"],"cl":["1","2"],"E":["1","2"]},"au":{"aM":["1"],"f":["1"],"c":["1"]},"ce":{"au":["1"],"aM":["1"],"f":["1"],"c":["1"]},"d0":{"q":["p","@"],"E":["p","@"],"q.K":"p","q.V":"@"},"d1":{"J":["p"],"f":["p"],"c":["p"],"J.E":"p","c.E":"p"},"bE":{"z":[]},"cF":{"z":[]},"m":{"aZ":[]},"a":{"aZ":[]},"h":{"f":["1"],"c":["1"]},"aM":{"f":["1"],"c":["1"]},"cX":{"b5":[]},"co":{"z":[]},"c_":{"z":[]},"ak":{"z":[]},"bf":{"z":[]},"cz":{"z":[]},"c1":{"z":[]},"cV":{"z":[]},"bh":{"z":[]},"cu":{"z":[]},"bV":{"z":[]},"bi":{"hq":[]},"d_":{"er":[]},"aT":{"er":[]},"ah":{"b5":[]},"a0":{"b5":[]},"S":{"b5":[]},"aJ":{"b5":[]},"K":{"a3":[]},"ar":{"N":[]},"ap":{"b5":[]},"L":{"a3":[]},"F":{"a3":[]},"P":{"a3":[]},"b7":{"N":[]},"b4":{"N":[]},"b2":{"N":[]},"be":{"N":[]},"bR":{"N":[]},"b6":{"N":[]},"bg":{"N":[]},"aG":{"N":[]},"b3":{"N":[]},"aE":{"N":[]},"B":{"b5":[]},"hh":{"h":["a"],"f":["a"],"c":["a"]},"hw":{"h":["a"],"f":["a"],"c":["a"]},"hv":{"h":["a"],"f":["a"],"c":["a"]},"hf":{"h":["a"],"f":["a"],"c":["a"]},"ht":{"h":["a"],"f":["a"],"c":["a"]},"hg":{"h":["a"],"f":["a"],"c":["a"]},"hu":{"h":["a"],"f":["a"],"c":["a"]},"hd":{"h":["m"],"f":["m"],"c":["m"]},"he":{"h":["m"],"f":["m"],"c":["m"]}}'))
A.hM(v.typeUniverse,JSON.parse('{"bb":1,"ce":1,"ct":2,"cv":2}'))
var u={c:"max must be in range 0 < max \u2264 2^32, was "}
var t=(function rtii(){var s=A.a6
return{q:s("F"),r:s("ah"),L:s("D"),J:s("I<p,o?>"),V:s("f<@>"),C:s("z"),A:s("P"),Z:s("aF"),M:s("a3"),E:s("N"),I:s("aq<a0>"),B:s("ar"),e6:s("c<N>"),hf:s("c<@>"),Y:s("j<D>"),u:s("j<a3>"),aL:s("j<N>"),aa:s("j<h<D>>"),ez:s("j<E<p,o>>"),d:s("j<E<p,o?>>"),cE:s("j<a_>"),fG:s("j<bc>"),v:s("j<+(a,a)>"),eF:s("j<bT>"),fd:s("j<cR>"),s:s("j<p>"),O:s("j<aw>"),c:s("j<B>"),eQ:s("j<m>"),b:s("j<@>"),t:s("j<a>"),bj:s("j<ah?>"),w:s("j<B?>"),e:s("j<a?>"),T:s("by"),m:s("G"),h:s("as"),aU:s("Y<@>"),x:s("h<D>"),U:s("h<a3>"),gD:s("h<+(a,a)>"),a:s("h<p>"),Q:s("h<aw>"),j:s("h<@>"),bW:s("h<a>"),W:s("h<o?>"),gP:s("h<B?>"),d1:s("aJ"),G:s("E<@,@>"),a2:s("E<a,p>"),f:s("E<p,o?>"),p:s("E<a,h<aw>>"),P:s("bO"),K:s("o"),n:s("a_"),D:s("K"),bA:s("L"),gs:s("S"),gT:s("iZ"),bQ:s("+()"),R:s("+(a,a)"),F:s("bT"),cq:s("aM<p>"),N:s("p"),_:s("a0"),H:s("B"),dm:s("t"),ak:s("c0"),hc:s("c4<K>"),ay:s("aO<ar>"),y:s("n"),i:s("m"),z:s("@"),S:s("a"),gU:s("ah?"),eH:s("eV<bO>?"),an:s("G?"),k:s("h<@>?"),fF:s("E<@,@>?"),X:s("o?"),dk:s("p?"),l:s("B?"),g:s("d2?"),fQ:s("n?"),cD:s("m?"),h6:s("a?"),cg:s("aZ?"),o:s("aZ"),cA:s("~(p,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a0=J.cA.prototype
B.a=J.j.prototype
B.d=J.bx.prototype
B.k=J.bz.prototype
B.q=J.b8.prototype
B.a1=J.as.prototype
B.a2=J.bB.prototype
B.N=J.cP.prototype
B.H=J.c0.prototype
B.l=new A.ah(0,"easy")
B.r=new A.ah(1,"medium")
B.o=new A.ah(2,"hard")
B.A=new A.cq()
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

B.K=new A.dj()
B.p=new A.dt()
B.X=new A.d_()
B.O=new A.S("A",7,"ace")
B.x=new A.a0(1,"espadas")
B.L=new A.D(B.O,B.x)
B.i=new A.ap(0,"decision")
B.f=new A.ap(1,"playing")
B.h=new A.ap(2,"raisePending")
B.j=new A.ap(3,"handOver")
B.m=new A.ap(4,"gameOver")
B.a3=new A.dk(null)
B.a4=new A.dl(null)
B.w=new A.a0(0,"ouros")
B.y=new A.a0(2,"copas")
B.z=new A.a0(3,"paus")
B.t=s([B.w,B.x,B.y,B.z],A.a6("j<a0>"))
B.E=new A.aJ(0,"vira")
B.ad=new A.aJ(1,"fixed")
B.a5=s([B.E,B.ad],A.a6("j<aJ>"))
B.a6=s([B.l,B.r,B.o],A.a6("j<ah>"))
B.b=new A.B(0,"a")
B.c=new A.B(1,"b")
B.a7=s([B.b,B.c],t.c)
B.B=s(["Truco","Seis","Nove","Doze"],t.s)
B.a8=s(["accept","fold","raise"],t.s)
B.C=s([],A.a6("j<cq>"))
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
B.D=s([B.Q,B.aq,B.P,B.G,B.ar,B.ao,B.ap,B.O,B.as,B.an],A.a6("j<S>"))
B.Y=new A.D(B.G,B.w)
B.Z=new A.D(B.G,B.y)
B.a_=new A.D(B.Q,B.z)
B.ac=s([B.Y,B.L,B.Z,B.a_],t.Y)
B.am={game_casal_maior:0,game_casal_menor:1,game_casal_preto:2,game_casal_vermelho:3}
B.aw=new A.aq([B.z,B.y],t.I)
B.av=new A.aq([B.w,B.x],t.I)
B.ax=new A.aq([B.x,B.z],t.I)
B.ay=new A.aq([B.w,B.y],t.I)
B.ae=new A.I(B.am,[B.aw,B.av,B.ax,B.ay],A.a6("I<p,aM<a0>>"))
B.F={}
B.af=new A.I(B.F,[],A.a6("I<a,D>"))
B.M=new A.I(B.F,[],A.a6("I<a,h<o?>>"))
B.e=new A.I(B.F,[],A.a6("I<a,p>"))
B.n={t:0}
B.ag=new A.I(B.n,["draw-end"],t.J)
B.ah=new A.I(B.n,["reveal-end"],t.J)
B.ai=new A.I(B.n,["bots-reveal"],t.J)
B.aj=new A.I(B.n,["opine-end"],t.J)
B.ak=new A.I(B.n,["next"],t.J)
B.al=new A.I(B.n,["draw"],t.J)
B.at=new A.am(B.b)
B.au=new A.am(B.c)
B.az=A.af("iU")
B.aA=A.af("iV")
B.aB=A.af("hd")
B.aC=A.af("he")
B.aD=A.af("hf")
B.aE=A.af("hg")
B.aF=A.af("hh")
B.aG=A.af("o")
B.aH=A.af("ht")
B.aI=A.af("hu")
B.aJ=A.af("hv")
B.aK=A.af("hw")})();(function staticFields(){$.dM=null
$.a2=A.e([],A.a6("j<o>"))
$.f4=null
$.eR=null
$.eQ=null
$.fF=null
$.fD=null
$.fH=null
$.e_=null
$.e9=null
$.eJ=null
$.dR=A.e([],A.a6("j<h<o>?>"))})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"iX","fK",()=>A.e3("_$dart_dartClosure"))
s($,"iW","eO",()=>A.e3("_$dart_dartClosure_dartJSInterop"))
s($,"ja","fV",()=>A.e([new J.cB()],A.a6("j<bU>")))
s($,"j_","fL",()=>A.al(A.dK({
toString:function(){return"$receiver$"}})))
s($,"j0","fM",()=>A.al(A.dK({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"j1","fN",()=>A.al(A.dK(null)))
s($,"j2","fO",()=>A.al(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"j5","fR",()=>A.al(A.dK(void 0)))
s($,"j6","fS",()=>A.al(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"j4","fQ",()=>A.al(A.fc(null)))
s($,"j3","fP",()=>A.al(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"j8","fU",()=>A.al(A.fc(void 0)))
s($,"j7","fT",()=>A.al(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"j9","ee",()=>A.eM(B.aG))
s($,"jb","ef",()=>{var r,q,p,o=[]
for(r=0;r<10;++r){q=B.D[r]
for(p=0;p<4;++p)o.push(A.h3(q,B.t[p]))}return A.l(o,t.L)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.ba,SharedArrayBuffer:A.ba,ArrayBufferView:A.bM,DataView:A.cG,Float32Array:A.cH,Float64Array:A.cI,Int16Array:A.cJ,Int32Array:A.cK,Int8Array:A.cL,Uint16Array:A.cM,Uint32Array:A.cN,Uint8ClampedArray:A.bN,CanvasPixelArray:A.bN,Uint8Array:A.cO})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bb.$nativeSuperclassTag="ArrayBufferView"
A.c9.$nativeSuperclassTag="ArrayBufferView"
A.ca.$nativeSuperclassTag="ArrayBufferView"
A.bK.$nativeSuperclassTag="ArrayBufferView"
A.cb.$nativeSuperclassTag="ArrayBufferView"
A.cc.$nativeSuperclassTag="ArrayBufferView"
A.bL.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.iN
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()