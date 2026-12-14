/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
(()=>{var kh=0,ml=1,Vh=2;var na=1,Gh=2,xi=3,Ri=0,Mn=1,It=2,gi=0,ps=1,xl=2,gl=3,_l=4,Hh=5,Ji=100,Wh=101,Xh=102,qh=103,Yh=104,Zh=200,$h=201,Jh=202,Kh=203,Ka=204,ja=205,jh=206,Qh=207,eu=208,tu=209,nu=210,iu=211,su=212,ru=213,au=214,yo=0,bo=1,Mo=2,ms=3,So=4,wo=5,To=6,Ao=7,Eo=0,ou=1,cu=2,Fi=0,lu=1,hu=2,uu=3,fu=4,du=5,pu=6,mu=7;var vl=300,ys=301,bs=302,lr=303,Co=304,ia=306,js=1e3,di=1001,Qa=1002,En=1003,xu=1004;var sa=1005;var en=1006,Ro=1007;var _i=1008;var Fn=1009,yl=1010,bl=1011,hr=1012,Io=1013,vi=1014,ii=1015,si=1016,Po=1017,Do=1018,ur=1020,Ml=35902,Sl=35899,wl=1021,Tl=1022,Rn=1023,Qs=1026,fr=1027,Lo=1028,Uo=1029,No=1030,Fo=1031;var Oo=1033,ra=33776,aa=33777,oa=33778,ca=33779,Bo=35840,zo=35841,ko=35842,Vo=35843,Go=36196,Ho=37492,Wo=37496,Xo=37808,qo=37809,Yo=37810,Zo=37811,$o=37812,Jo=37813,Ko=37814,jo=37815,Qo=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,ac=36494,oc=36495,cc=36283,lc=36284,hc=36285,uc=36286;var Dr=2300,eo=2301,Ja=2302,sl=2400,rl=2401,al=2402;var gu=3200,_u=3201;var fc=0,vu=1,Xn="",hn="srgb",Ii="srgb-linear",Lr="linear",wt="srgb";var ds=7680;var ol=519,yu=512,bu=513,Mu=514,Al=515,Su=516,wu=517,Tu=518,Au=519,cl=35044,El=35048;var Cl="300 es",ti=2e3,Ur=2001;function Rl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){let i=Nr("canvas");return i.style.display="block",i}var mh={},er=null;function Il(...i){let e="THREE."+i.shift();er?er("log",e,...i):console.log(e,...i)}function it(...i){let e="THREE."+i.shift();er?er("warn",e,...i):console.warn(e,...i)}function dt(...i){let e="THREE."+i.shift();er?er("error",e,...i):console.error(e,...i)}function tr(...i){let e=i.join(" ");e in mh||(mh[e]=!0,it(...i))}function Cu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,Ir=Math.PI/180,nr=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Pl(i,e){return(i%e+e)%e}function Vf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gf(i,e,t){return i!==e?(t-i)/(e-i):0}function Pr(i,e,t){return(1-t)*i+t*e}function Hf(i,e,t,n){return Pr(i,e,1-Math.exp(-t*n))}function Wf(i,e=1){return e-Math.abs(Pl(i,e*2)-e)}function Xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zf(i,e){return i+Math.random()*(e-i)}function $f(i){return i*(.5-Math.random())}function Jf(i){i!==void 0&&(xh=i);let e=xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kf(i){return i*Ir}function jf(i){return i*nr}function Qf(i){return(i&i-1)===0&&i!==0}function ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var la={DEG2RAD:Ir,RAD2DEG:nr,generateUUID:dr,clamp:pt,euclideanModulo:Pl,mapLinear:Vf,inverseLerp:Gf,lerp:Pr,damp:Hf,pingpong:Wf,smoothstep:Xf,smootherstep:qf,randInt:Yf,randFloat:Zf,randFloatSpread:$f,seededRandom:Jf,degToRad:Kf,radToDeg:jf,isPowerOfTwo:Qf,ceilPowerOfTwo:ed,floorPowerOfTwo:td,setQuaternionFromProperEuler:nd,normalize:bn,denormalize:Js},ot=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Di=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o>=1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(f!==g||c!==u||l!==d||h!==p){let x=c*u+l*d+h*p+f*g;x<0&&(u=-u,d=-d,p=-p,g=-g,x=-x);let m=1-o;if(x<.9995){let y=Math.acos(x),_=Math.sin(y);m=Math.sin(m*y)/_,o=Math.sin(o*y)/_,c=c*m+u*o,l=l*m+d*o,h=h*m+p*o,f=f*m+g*o}else{c=c*m+u*o,l=l*m+d*o,h=h*m+p*o,f=f*m+g*o;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-o*d,e[t+2]=l*p+h*d+o*u-c*f,e[t+3]=h*p-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new $,gh=new Di,ct=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],g=s[0],x=s[3],m=s[6],y=s[1],_=s[4],v=s[7],A=s[2],w=s[5],P=s[8];return r[0]=a*g+o*y+c*A,r[3]=a*x+o*_+c*w,r[6]=a*m+o*v+c*P,r[1]=l*g+h*y+f*A,r[4]=l*x+h*_+f*w,r[7]=l*m+h*v+f*P,r[2]=u*g+d*y+p*A,r[5]=u*x+d*_+p*w,r[8]=u*m+d*v+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(s*l-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=u*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Oc.makeScale(e,t)),this}rotate(e){return this.premultiply(Oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new ct,_h=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function id(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var gt=id();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,to=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=Nr("canvas")),Os.width=e.width,Os.height=e.height;let s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sd=0,ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bc(s[a].image)):r.push(Bc(s[a]))}else r=Bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var rd=0,zc=new $,an=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=en,a=_i,o=Rn,c=Fn,l=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=dr(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=vl;an.DEFAULT_ANISOTROPY=1;var Nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],g=c[2],x=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,A=(m+1)/2,w=(h+u)/4,P=(f+g)/4,L=(p+x)/4;return _>v&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=P/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=L/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-p)*(x-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(f-g)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new an(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends no{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fr=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),Ia.subVectors(this.max,Sr),Bs.subVectors(e.a,Sr),zs.subVectors(e.b,Sr),ks.subVectors(e.c,Sr),Hi.subVectors(zs,Bs),Wi.subVectors(ks,zs),ls.subVectors(Bs,ks);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-ls.z,ls.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,ls.z,0,-ls.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-ls.y,ls.x,0];return!kc(t,Bs,zs,ks,Ia)||(t=[1,0,0,0,1,0,0,0,1],!kc(t,Bs,zs,ks,Ia))?!1:(Pa.crossVectors(Hi,Wi),t=[Pa.x,Pa.y,Pa.z],kc(t,Bs,zs,ks,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new $,new $,new $,new $,new $,new $,new $,new $],jn=new $,Ra=new pi,Bs=new $,zs=new $,ks=new $,Hi=new $,Wi=new $,ls=new $,Sr=new $,Ia=new $,Pa=new $,hs=new $;function kc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ad=new pi,wr=new $,Vc=new $,Ki=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ad.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Vc)),this.expandByPoint(wr.copy(e.center).sub(Vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Si=new $,Gc=new $,Da=new $,Xi=new $,Hc=new $,La=new $,Wc=new $,so=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gc.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Da),o=Xi.dot(this.direction),c=-Xi.dot(Da),l=Xi.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gc).addScaledVector(Da,u),d}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){Hc.subVectors(t,e),La.subVectors(n,e),Wc.crossVectors(Hc,La);let a=this.direction.dot(Wc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,e);let c=o*this.direction.dot(La.crossVectors(Xi,La));if(c<0)return null;let l=o*this.direction.dot(Hc.cross(Xi));if(l<0||c+l>a)return null;let h=-o*Xi.dot(Wc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class i{constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,p,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,p,g,x)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,p,g,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,g=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,g=l*f;t[0]=u+g*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=g+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,g=l*f;t[0]=u-g*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,g=o*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+g,t[1]=c*f,t[5]=g*l+u,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,p=o*c,g=o*l;t[0]=c*h,t[4]=g-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-g*f}else if(e.order==="XZY"){let u=a*c,d=a*l,p=o*c,g=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+g,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(od,e,cd)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),qi.crossVectors(n,Pn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),qi.crossVectors(n,Pn)),qi.normalize(),Ua.crossVectors(Pn,qi),s[0]=qi.x,s[4]=Ua.x,s[8]=Pn.x,s[1]=qi.y,s[5]=Ua.y,s[9]=Pn.y,s[2]=qi.z,s[6]=Ua.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],g=n[6],x=n[10],m=n[14],y=n[3],_=n[7],v=n[11],A=n[15],w=s[0],P=s[4],L=s[8],b=s[12],S=s[1],I=s[5],U=s[9],D=s[13],V=s[2],O=s[6],W=s[10],Q=s[14],B=s[3],se=s[7],re=s[11],Le=s[15];return r[0]=a*w+o*S+c*V+l*B,r[4]=a*P+o*I+c*O+l*se,r[8]=a*L+o*U+c*W+l*re,r[12]=a*b+o*D+c*Q+l*Le,r[1]=h*w+f*S+u*V+d*B,r[5]=h*P+f*I+u*O+d*se,r[9]=h*L+f*U+u*W+d*re,r[13]=h*b+f*D+u*Q+d*Le,r[2]=p*w+g*S+x*V+m*B,r[6]=p*P+g*I+x*O+m*se,r[10]=p*L+g*U+x*W+m*re,r[14]=p*b+g*D+x*Q+m*Le,r[3]=y*w+_*S+v*V+A*B,r[7]=y*P+_*I+v*O+A*se,r[11]=y*L+_*U+v*W+A*re,r[15]=y*b+_*D+v*Q+A*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],g=e[7],x=e[11],m=e[15];return p*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*d-n*c*d)+g*(+t*c*d-t*l*u+r*a*u-s*a*d+s*l*h-r*c*h)+x*(+t*l*f-t*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+m*(-s*o*h-t*c*f+t*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],g=e[13],x=e[14],m=e[15],y=f*x*l-g*u*l+g*c*d-o*x*d-f*c*m+o*u*m,_=p*u*l-h*x*l-p*c*d+a*x*d+h*c*m-a*u*m,v=h*g*l-p*f*l+p*o*d-a*g*d-h*o*m+a*f*m,A=p*f*c-h*g*c-p*o*u+a*g*u+h*o*x-a*f*x,w=t*y+n*_+s*v+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=y*P,e[1]=(g*u*r-f*x*r-g*s*d+n*x*d+f*s*m-n*u*m)*P,e[2]=(o*x*r-g*c*r+g*s*l-n*x*l-o*s*m+n*c*m)*P,e[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*d-n*c*d)*P,e[4]=_*P,e[5]=(h*x*r-p*u*r+p*s*d-t*x*d-h*s*m+t*u*m)*P,e[6]=(p*c*r-a*x*r-p*s*l+t*x*l+a*s*m-t*c*m)*P,e[7]=(a*u*r-h*c*r+h*s*l-t*u*l-a*s*d+t*c*d)*P,e[8]=v*P,e[9]=(p*f*r-h*g*r-p*n*d+t*g*d+h*n*m-t*f*m)*P,e[10]=(a*g*r-p*o*r+p*n*l-t*g*l-a*n*m+t*o*m)*P,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*d-t*o*d)*P,e[12]=A*P,e[13]=(h*g*s-p*f*s+p*n*u-t*g*u-h*n*x+t*f*x)*P,e[14]=(p*o*s-a*g*s-p*n*c+t*g*c+a*n*x-t*o*x)*P,e[15]=(a*f*s-h*o*s+h*n*c-t*f*c-a*n*u+t*o*u)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,p=r*f,g=a*h,x=a*f,m=o*f,y=c*l,_=c*h,v=c*f,A=n.x,w=n.y,P=n.z;return s[0]=(1-(g+m))*A,s[1]=(d+v)*A,s[2]=(p-_)*A,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(u+m))*w,s[6]=(x+y)*w,s[7]=0,s[8]=(p+_)*P,s[9]=(x-y)*P,s[10]=(1-(u+g))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let l=1/r,h=1/a,f=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,t.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(c)p=r/(a-r),g=a*r/(a-r);else if(o===ti)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,g;if(c)p=1/(a-r),g=a/(a-r);else if(o===ti)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ur)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new $,Qn=new Tt,od=new $(0,0,0),cd=new $(1,1,1),qi=new $,Ua=new $,Pn=new $,yh=new Tt,bh=new Di,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ld=0,Mh=new $,Gs=new Di,wi=new Tt,Na=new $,Tr=new $,hd=new $,ud=new Di,Sh=new $(1,0,0),wh=new $(0,1,0),Th=new $(0,0,1),Ah={type:"added"},fd={type:"removed"},Hs={type:"childadded",child:null},Xc={type:"childremoved",child:null},zt=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Wn,n=new Di,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ct}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Sh,e)}rotateY(e){return this.rotateOnAxis(wh,e)}rotateZ(e){return this.rotateOnAxis(Th,e)}translateOnAxis(e,t){return Mh.copy(e).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sh,e)}translateY(e){return this.translateOnAxis(wh,e)}translateZ(e){return this.translateOnAxis(Th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Tr,Na,this.up):wi.lookAt(Na,Tr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(wi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fd),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new $(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new $,Ti=new $,qc=new $,Ai=new $,Ws=new $,Xs=new $,Eh=new $,Yc=new $,Zc=new $,$c=new $,Jc=new Nt,Kc=new Nt,jc=new Nt,$i=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ti.subVectors(n,t),qc.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Ti),c=ei.dot(qc),l=Ti.dot(Ti),h=Ti.dot(qc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(a,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jc.setScalar(0),Kc.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector(Kc,r.y),a.addScaledVector(jc,r.z),a}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ti.subVectors(e,t),ei.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),Xs.subVectors(r,n),Yc.subVectors(e,n);let c=Ws.dot(Yc),l=Xs.dot(Yc);if(c<=0&&l<=0)return t.copy(n);Zc.subVectors(e,s);let h=Ws.dot(Zc),f=Xs.dot(Zc);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ws,a);$c.subVectors(e,r);let d=Ws.dot($c),p=Xs.dot($c);if(p>=0&&d<=p)return t.copy(r);let g=d*l-c*p;if(g<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Xs,o);let x=h*p-d*f;if(x<=0&&f-h>=0&&d-p>=0)return Eh.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Eh,o);let m=1/(x+g+u);return a=g*m,o=u*m,t.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Pl(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qc(a,r,e+1/3),this.g=Qc(a,r,e),this.b=Qc(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return gt.workingToColorSpace(pn.copy(this),e),Math.round(pt(pn.r*255,0,255))*65536+Math.round(pt(pn.g*255,0,255))*256+Math.round(pt(pn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=hn){gt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Fa);let n=Pr(Yi.h,Fa.h,t),s=Pr(Yi.s,Fa.s,t),r=Pr(Yi.l,Fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new tt;tt.NAMES=Ru;var dd=0,Li=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=ps,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=ja,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Br=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ei=pd();function pd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function md(i){Math.abs(i)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),Ei.floatView[0]=i;let e=Ei.uint32View[0],t=e>>23&511;return Ei.baseTable[t]+((e&8388607)>>Ei.shiftTable[t])}function xd(i){let e=i>>10;return Ei.uint32View[0]=Ei.mantissaTable[Ei.offsetTable[e]+(i&1023)]+Ei.exponentTable[e],Ei.floatView[0]}var zr=class{static toHalfFloat(e){return md(e)}static fromHalfFloat(e){return xd(e)}},Zt=new $,Oa=new ot,gd=0,An=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Js(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}};var kr=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vr=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $t=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=0,Hn=new Tt,el=new zt,qs=new $,Dn=new pi,Ar=new pi,rn=new $,Un=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rl(e)?Vr:kr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Dn.min,Ar.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,Ar.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(Ar.min),Dn.expandByPoint(Ar.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)rn.fromBufferAttribute(o,l),c&&(qs.fromBufferAttribute(e,l),rn.add(qs)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new $,c[L]=new $;let l=new $,h=new $,f=new $,u=new ot,d=new ot,p=new ot,g=new $,x=new $;function m(L,b,S){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,S),h.sub(l),f.sub(l),d.sub(u),p.sub(u);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(I),x.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),o[L].add(g),o[b].add(g),o[S].add(g),c[L].add(x),c[b].add(x),c[S].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,b=y.length;L<b;++L){let S=y[L],I=S.start,U=S.count;for(let D=I,V=I+U;D<V;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new $,v=new $,A=new $,w=new $;function P(L){A.fromBufferAttribute(s,L),w.copy(A);let b=o[L];_.copy(b),_.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(w,b);let I=v.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,I)}for(let L=0,b=y.length;L<b;++L){let S=y[L],I=S.start,U=S.count;for(let D=I,V=I+U;D<V;D+=3)P(e.getX(D+0)),P(e.getX(D+1)),P(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,l=new $,h=new $,f=new $;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),g=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let g=0,x=c.length;g<x;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*h;for(let m=0;m<h;m++)u[p++]=l[d++]}return new An(u,h,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new Tt,us=new so,Ba=new Ki,Rh=new $,za=new $,ka=new $,Va=new $,tl=new $,Ga=new $,Ih=new $,Ha=new $,Jt=class extends zt{constructor(e=new Un,t=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(tl.fromBufferAttribute(f,e),a?Ga.addScaledVector(tl,h):Ga.addScaledVector(tl.sub(t),h))}t.add(Ga)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(Ba.containsPoint(us.origin)===!1&&(us.intersectSphere(Ba,Rh)===null||us.origin.distanceToSquared(Rh)>(e.far-e.near)**2))&&(Ch.copy(r).invert(),us.copy(e.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=a[x.materialIndex],y=Math.max(x.start,d.start),_=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=y,A=_;v<A;v+=3){let w=o.getX(v),P=o.getX(v+1),L=o.getX(v+2);s=Wa(this,m,e,n,l,h,f,w,P,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let y=o.getX(x),_=o.getX(x+1),v=o.getX(x+2);s=Wa(this,a,e,n,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=a[x.materialIndex],y=Math.max(x.start,d.start),_=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let v=y,A=_;v<A;v+=3){let w=v,P=v+1,L=v+2;s=Wa(this,m,e,n,l,h,f,w,P,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let y=x,_=x+1,v=x+2;s=Wa(this,a,e,n,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function vd(i,e,t,n,s,r,a,o){let c;if(e.side===Mn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ri,o),c===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ha);return l<t.near||l>t.far?null:{distance:l,point:Ha.clone(),object:i}}function Wa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,za),i.getVertexPosition(c,ka),i.getVertexPosition(l,Va);let h=vd(i,e,t,n,za,ka,Va,Ih);if(h){let f=new $;$i.getBarycoord(Ih,za,ka,Va,f),s&&(h.uv=$i.getInterpolatedAttribute(s,o,c,l,f,new ot)),r&&(h.uv1=$i.getInterpolatedAttribute(r,o,c,l,f,new ot)),a&&(h.normal=$i.getInterpolatedAttribute(a,o,c,l,f,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new $,materialIndex:0};$i.getNormal(za,ka,Va,u.normal),h.face=u,h.barycoord=f}return h}var sr=class i extends Un{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function p(g,x,m,y,_,v,A,w,P,L,b){let S=v/P,I=A/L,U=v/2,D=A/2,V=w/2,O=P+1,W=L+1,Q=0,B=0,se=new $;for(let re=0;re<W;re++){let Le=re*I-D;for(let Ne=0;Ne<O;Ne++){let et=Ne*S-U;se[g]=et*y,se[x]=Le*_,se[m]=V,l.push(se.x,se.y,se.z),se[g]=0,se[x]=0,se[m]=w>0?1:-1,h.push(se.x,se.y,se.z),f.push(Ne/P),f.push(1-re/L),Q+=1}}for(let re=0;re<L;re++)for(let Le=0;Le<P;Le++){let Ne=u+Le+O*re,et=u+Le+O*(re+1),nt=u+(Le+1)+O*(re+1),at=u+(Le+1)+O*re;c.push(Ne,et,at),c.push(et,nt,at),B+=6}o.addGroup(d,B,b),d+=B,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function yd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Iu={clone:Ms,merge:gn},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new $,Ph=new ot,Dh=new ot,mn=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Dh),t.subVectors(Dh,Ph)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,ro=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new mn(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let a=new mn(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let o=new mn(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let c=new mn(Ys,Zs,e,t);c.layers=this.layers,this.add(c);let l=new mn(Ys,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Hr=class extends an{constructor(e=[],t=ys,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ao=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new sr(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:gi});r.uniforms.tEquirect.value=t;let a=new Jt(s,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=en),new ro(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},xn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),m=this._getHandJoint(l,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Wr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xr=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ui=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,c,l=En,h=En,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends An{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new Tt,Lh=new Tt,Xa=[],Uh=new pi,wd=new Tt,Er=new Jt,Cr=new Ki,Ni=class extends Jt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Uh.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(Uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Cr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),e.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Lh.multiplyMatrices(n,$s),Er.matrixWorld=Lh,Er.raycast(e,Xa);for(let a=0,o=Xa.length;a<o;a++){let c=Xa[a];c.instanceId=r,c.object=this,t.push(c)}Xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(s*this.count),s,this.count,Lo,ii));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nl=new $,Td=new $,Ad=new ct,fi=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nl.subVectors(n,t).cross(Td.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ad.getNormalMatrix(e),s=this.coplanarPoint(nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Ki,Ed=new ot(.5,.5),qa=new $,ar=class{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],g=r[9],x=r[10],m=r[11],y=r[12],_=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,m-p,A-y).normalize(),s[1].setComponents(l+a,d+h,m+p,A+y).normalize(),s[2].setComponents(l+o,d+f,m+g,A+_).normalize(),s[3].setComponents(l-o,d-f,m-g,A-_).normalize(),n)s[4].setComponents(c,u,x,v).normalize(),s[5].setComponents(l-c,d-u,m-x,A-v).normalize();else if(s[4].setComponents(l-c,d-u,m-x,A-v).normalize(),t===ti)s[5].setComponents(l+c,d+u,m+x,A+v).normalize();else if(t===Ur)s[5].setComponents(c,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Ed.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ni=class extends an{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xs=class extends an{constructor(e,t,n=vi,s,r,a,o=En,c=En,l,h=Qs,f=1){if(h!==Qs&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yr=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};function Cd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Ld(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,f=c;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Zr(r,a,t,o,c,l,0),a}function Pu(i,e,t,n,s){let r;if(s===Wd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nh(a/n|0,i[a],i[a+1],r);return r&&or(r,r.next)&&(Jr(r),r=r.next),r}function gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(or(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Bd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Id(i,n,s,r):Rd(i)){e.push(c.i,i.i,l.i),Jr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Pd(gs(i),e),Zr(i,e,t,n,s,r,2)):a===2&&Dd(i,e,t,n,s,r):Zr(gs(i),e,t,n,s,r,1);break}}}function Rd(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Rr(s,o,r,c,a,l,p.x,p.y)&&Ut(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Id(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),p=Math.min(h,f,u),g=Math.max(o,c,l),x=Math.max(h,f,u),m=ll(d,p,e,t,n),y=ll(g,x,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=x&&_!==s&&_!==a&&Rr(o,h,c,f,l,u,_.x,_.y)&&Ut(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=g&&v.y>=p&&v.y<=x&&v!==s&&v!==a&&Rr(o,h,c,f,l,u,v.x,v.y)&&Ut(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=x&&_!==s&&_!==a&&Rr(o,h,c,f,l,u,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=g&&v.y>=p&&v.y<=x&&v!==s&&v!==a&&Rr(o,h,c,f,l,u,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Pd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!or(n,s)&&Lu(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),Jr(t),Jr(t.next),t=i=s),t=t.next}while(t!==i);return gs(t)}function Dd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vd(a,o)){let c=Uu(a,o);a=gs(a,a.next),c=gs(c,c.next),Zr(a,e,t,n,s,r,0),Zr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ld(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Pu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(kd(l))}s.sort(Ud);for(let r=0;r<s.length;r++)t=Nd(s[r],t);return t}function Ud(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Nd(i,e){let t=Fd(i,e);if(!t)return e;let n=Uu(t,i);return gs(n,n.next),gs(t,t.next)}function Fd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(or(i,t))return t;do{if(or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Du(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Od(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Od(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function Bd(i,e,t,n){let s=i;do s.z===0&&(s.z=ll(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zd(s)}function zd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ll(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Du(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Rr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Du(i,e,t,n,s,r,a,o)}function Vd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gd(i,e)&&($r(i,e)&&$r(e,i)&&Hd(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||or(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function or(i,e){return i.x===e.x&&i.y===e.y}function Lu(i,e,t,n){let s=Za(Ut(i,e,t)),r=Za(Ut(i,e,n)),a=Za(Ut(t,n,i)),o=Za(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&Ya(i,t,e)||r===0&&Ya(i,n,e)||a===0&&Ya(t,i,n)||o===0&&Ya(t,e,n))}function Ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Za(i){return i>0?1:i<0?-1:0}function Gd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function Hd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uu(i,e){let t=hl(i.i,i.x,i.y),n=hl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nh(i,e,t,n){let s=hl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ul=class{static triangulate(e,t,n=2){return Cd(e,t,n)}},cr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fh(e),Oh(n,e);let a=e.length;t.forEach(Fh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Oh(n,t[c]);let o=ul.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Fh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Oh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var mi=class i extends Un{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let y=m*u-a;for(let _=0;_<l;_++){let v=_*f-r;p.push(v,-y,0),g.push(0,0,1),x.push(_/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let _=y+l*m,v=y+l*(m+1),A=y+1+l*(m+1),w=y+1+l*m;d.push(_,v,w),d.push(v,A,w)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _s=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var un=class extends Li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oo=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $a(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lo=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rl:r=e,o=2*t-n;break;case al:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rl:a=e,c=2*n-t;break;case al:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),g=p*p,x=g*p,m=-u*x+2*u*g-u*p,y=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*p+1,_=(-1-d)*x+(1.5+d)*g+.5*p,v=d*x-d*g;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[l+A]+_*a[c+A]+v*a[f+A];return r}},ho=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},uo=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){dt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Xd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[u+p]||g!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=eo;var ji=class extends Nn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Dr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};fo.prototype.ValueTypeName="color";var po=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};po.prototype.ValueTypeName="number";var mo=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Di.slerpFlat(r,0,a,l-o,a,l,c);return r}},Kr=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Dr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="vector";var go=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nu=new go,_o=class{constructor(e){this.manager=e!==void 0?e:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qr=class extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},il=new Tt,Bh=new $,zh=new $,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bh),zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zh),t.updateMatrixWorld(),il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ea=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dl=class extends fl{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new dl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vo=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ll="\\[\\]\\.:\\/",qd=new RegExp("["+Ll+"]","g"),Ul="[^"+Ll+"]",Yd="[^"+Ll.replace("\\.","")+"]",Zd=/((?:WC+[\/:])*)/.source.replace("WC",Ul),$d=/(WCOD+)?/.source.replace("WCOD",Yd),Jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),Kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),jd=new RegExp("^"+Zd+$d+Jd+Kd+"$"),Qd=["material","materials","bones","map"],pl=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qd,"")}static parseTrackName(e){let t=jd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=pl;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);function Nl(i,e,t,n){let s=ep(n);switch(t){case wl:return i*e;case Lo:return i*e/s.components*s.byteLength;case Uo:return i*e/s.components*s.byteLength;case No:return i*e*2/s.components*s.byteLength;case Fo:return i*e*2/s.components*s.byteLength;case Tl:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case Oo:return i*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:case Vo:return Math.max(i,16)*Math.max(e,8)/4;case Bo:case ko:return Math.max(i,8)*Math.max(e,8)/2;case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case ac:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ep(i){switch(i){case Fn:case yl:return{byteLength:1,components:1};case hr:case bl:case si:return{byteLength:2,components:1};case Po:case Do:return{byteLength:2,components:4};case vi:case Io:case ii:return{byteLength:4,components:1};case Ml:case Sl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function rf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function np(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,xp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ap=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$p=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,t0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,n0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,f0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,V0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,um=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Em=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Um=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:ap,alphatest_fragment:op,alphatest_pars_fragment:cp,aomap_fragment:lp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:xp,bumpmap_pars_fragment:gp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:bp,color_fragment:Mp,color_pars_fragment:Sp,color_pars_vertex:wp,color_vertex:Tp,common:Ap,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Rp,displacementmap_vertex:Ip,emissivemap_fragment:Pp,emissivemap_pars_fragment:Dp,colorspace_fragment:Lp,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Op,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:$p,envmap_vertex:zp,fog_vertex:kp,fog_pars_vertex:Vp,fog_fragment:Gp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Yp,lights_pars_begin:Zp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:e0,lights_physical_pars_fragment:t0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:c0,map_fragment:l0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:x0,morphnormal_vertex:g0,morphtarget_pars_vertex:_0,morphtarget_vertex:v0,normal_fragment_begin:y0,normal_fragment_maps:b0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:w0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:R0,opaque_fragment:I0,packing:P0,premultiplied_alpha_fragment:D0,project_vertex:L0,dithering_fragment:U0,dithering_pars_fragment:N0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:k0,shadowmask_pars_fragment:V0,skinbase_vertex:G0,skinning_pars_vertex:H0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:$0,transmission_fragment:J0,transmission_pars_fragment:K0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:em,worldpos_vertex:tm,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:am,cube_frag:om,depth_vert:cm,depth_frag:lm,distanceRGBA_vert:hm,distanceRGBA_frag:um,equirect_vert:fm,equirect_frag:dm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:xm,meshbasic_frag:gm,meshlambert_vert:_m,meshlambert_frag:vm,meshmatcap_vert:ym,meshmatcap_frag:bm,meshnormal_vert:Mm,meshnormal_frag:Sm,meshphong_vert:wm,meshphong_frag:Tm,meshphysical_vert:Am,meshphysical_frag:Em,meshtoon_vert:Cm,meshtoon_frag:Rm,points_vert:Im,points_frag:Pm,shadow_vert:Dm,shadow_frag:Lm,sprite_vert:Um,sprite_frag:Nm},be={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},yi={basic:{uniforms:gn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new tt(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new tt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([be.points,be.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([be.common,be.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([be.sprite,be.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:gn([be.common,be.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:gn([be.lights,be.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};yi.physical={uniforms:gn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var dc={r:0,b:0,g:0},Ss=new Wn,Fm=new Tt;function Om(i,e,t,n,s,r,a){let o=new tt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function g(_){let v=!1,A=p(_);A===null?m(o,c):A&&A.isColor&&(m(A,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let A=p(v);A&&(A.isCubeTexture||A.mapping===ia)?(h===void 0&&(h=new Jt(new sr(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Ms(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ss.copy(v.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(Ss)),h.material.toneMapped=gt.getTransfer(A.colorSpace)!==wt,(f!==A||u!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,u=A.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Jt(new mi(2,2),new Cn({name:"BackgroundMaterial",uniforms:Ms(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=gt.getTransfer(A.colorSpace)!==wt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||u!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,u=A.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(dc,Dl(i)),n.buffers.color.setClear(dc.r,dc.g,dc.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),c=v,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(o,c)},render:g,addToRenderList:x,dispose:y}}function Bm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(S,I,U,D,V){let O=!1,W=f(D,U,I);r!==W&&(r=W,l(r.object)),O=d(S,D,U,V),O&&p(S,D,U,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(S,I,U,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function f(S,I,U){let D=U.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let O=V[I.id];O===void 0&&(O={},V[I.id]=O);let W=O[D];return W===void 0&&(W=u(c()),O[D]=W),W}function u(S){let I=[],U=[],D=[];for(let V=0;V<t;V++)I[V]=0,U[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:D,object:S,attributes:{},index:null}}function d(S,I,U,D){let V=r.attributes,O=I.attributes,W=0,Q=U.getAttributes();for(let B in Q)if(Q[B].location>=0){let re=V[B],Le=O[B];if(Le===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(Le=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(Le=S.instanceColor)),re===void 0||re.attribute!==Le||Le&&re.data!==Le.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function p(S,I,U,D){let V={},O=I.attributes,W=0,Q=U.getAttributes();for(let B in Q)if(Q[B].location>=0){let re=O[B];re===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(re=S.instanceColor));let Le={};Le.attribute=re,re&&re.data&&(Le.data=re.data),V[B]=Le,W++}r.attributes=V,r.attributesNum=W,r.index=D}function g(){let S=r.newAttributes;for(let I=0,U=S.length;I<U;I++)S[I]=0}function x(S){m(S,0)}function m(S,I){let U=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;U[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),V[S]!==I&&(i.vertexAttribDivisor(S,I),V[S]=I)}function y(){let S=r.newAttributes,I=r.enabledAttributes;for(let U=0,D=I.length;U<D;U++)I[U]!==S[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function _(S,I,U,D,V,O,W){W===!0?i.vertexAttribIPointer(S,I,U,V,O):i.vertexAttribPointer(S,I,U,D,V,O)}function v(S,I,U,D){g();let V=D.attributes,O=U.getAttributes(),W=I.defaultAttributeValues;for(let Q in O){let B=O[Q];if(B.location>=0){let se=V[Q];if(se===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),se!==void 0){let re=se.normalized,Le=se.itemSize,Ne=e.get(se);if(Ne===void 0)continue;let et=Ne.buffer,nt=Ne.type,at=Ne.bytesPerElement,X=nt===i.INT||nt===i.UNSIGNED_INT||se.gpuType===Io;if(se.isInterleavedBufferAttribute){let ne=se.data,xe=ne.stride,Fe=se.offset;if(ne.isInstancedInterleavedBuffer){for(let De=0;De<B.locationSize;De++)m(B.location+De,ne.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let De=0;De<B.locationSize;De++)x(B.location+De);i.bindBuffer(i.ARRAY_BUFFER,et);for(let De=0;De<B.locationSize;De++)_(B.location+De,Le/B.locationSize,nt,re,xe*at,(Fe+Le/B.locationSize*De)*at,X)}else{if(se.isInstancedBufferAttribute){for(let ne=0;ne<B.locationSize;ne++)m(B.location+ne,se.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ne=0;ne<B.locationSize;ne++)x(B.location+ne);i.bindBuffer(i.ARRAY_BUFFER,et);for(let ne=0;ne<B.locationSize;ne++)_(B.location+ne,Le/B.locationSize,nt,re,Le*at,Le/B.locationSize*ne*at,X)}}else if(W!==void 0){let re=W[Q];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(B.location,re);break;case 3:i.vertexAttrib3fv(B.location,re);break;case 4:i.vertexAttrib4fv(B.location,re);break;default:i.vertexAttrib1fv(B.location,re)}}}}y()}function A(){L();for(let S in n){let I=n[S];for(let U in I){let D=I[U];for(let V in D)h(D[V].object),delete D[V];delete I[U]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let U in I){let D=I[U];for(let V in D)h(D[V].object),delete D[V];delete I[U]}delete n[S.id]}function P(S){for(let I in n){let U=n[I];if(U[S.id]===void 0)continue;let D=U[S.id];for(let V in D)h(D[V].object),delete D[V];delete U[S.id]}}function L(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function zm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g]*u[g];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function km(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Rn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let L=P===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Fn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ii&&!L)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(it("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function Vm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fi,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{let y=r?0:n,_=y*4,v=m.clippingState||null;c.value=v,v=h(p,u,_,d);for(let A=0;A!==_;++A)v[A]=t[A];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=c.value,p!==!0||x===null){let m=d+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let _=0,v=d;_!==g;++_,v+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(x,v),x[v+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function Gm(i){let e=new WeakMap;function t(a,o){return o===lr?a.mapping=ys:o===Co&&(a.mapping=bs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===lr||o===Co)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ao(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var es=4,Fu=[.125,.215,.35,.446,.526,.582],Ts=20,Hm=256,ha=new ea,Ou=new tt,Fl=null,Ol=0,Bl=0,zl=!1,Wm=new $,mc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wm}=r;Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Ol,Bl),this._renderer.xr.enabled=zl,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:si,format:Rn,colorSpace:Ii,depthBuffer:!1},s=Bu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Xm(r)),this._blurMaterial=Ym(r,e,t),this._ggxMaterial=qm(r,e,t)}return s}_compileMaterial(e){let t=new Jt(new Un,e);this._renderer.compile(t,ha)}_sceneToCubeUV(e,t,n,s,r){let c=new mn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Ou),f.toneMapping=Fi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Jt(new sr,new Br({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,x=g.material,m=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,m=!0):(x.color.copy(Ou),m=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;pr(s,v*A,_>2?A:0,A,A),f.setRenderTarget(s),m&&f.render(g,c),f.render(e,c)}f.toneMapping=d,f.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ys||e.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;pr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ha)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=.05+l*.95,d=f*u,{_lodMax:p}=this,g=this._sizeLods[n],x=3*g*(n>p-es?n-p+es:0),m=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=p-t,pr(r,x,m,3*g,2*g),s.setRenderTarget(r),s.render(o,ha),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,pr(e,x,m,3*g,2*g),s.setRenderTarget(e),s.render(o,ha)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&dt("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=l;let u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ts-1),g=r/p,x=isFinite(r)?1+Math.floor(h*g):Ts;x>Ts&&it(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ts}`);let m=[],y=0;for(let P=0;P<Ts;++P){let L=P/g,b=Math.exp(-L*L/2);m.push(b),P===0?y+=b:P<x&&(y+=2*b)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let v=this._sizeLods[s],A=3*v*(s>_-es?s-_+es:0),w=4*(this._cubeSize-v);pr(t,A,w,3*v,2*v),c.setRenderTarget(t),c.render(f,ha)}};function Xm(i){let e=[],t=[],n=[],s=i,r=i-es+1+Fu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-es?c=Fu[a-i+es-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,g=3,x=2,m=1,y=new Float32Array(g*p*d),_=new Float32Array(x*p*d),v=new Float32Array(m*p*d);for(let w=0;w<d;w++){let P=w%3*2/3-1,L=w>2?0:-1,b=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];y.set(b,g*p*w),_.set(u,x*p*w);let S=[w,w,w,w,w,w];v.set(S,m*p*w)}let A=new Un;A.setAttribute("position",new An(y,g)),A.setAttribute("uv",new An(_,x)),A.setAttribute("faceIndex",new An(v,m)),n.push(new Jt(A,null)),s>es&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Bu(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qm(i,e,t){return new Cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Hm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:gc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Ym(i,e,t){let n=new Float32Array(Ts),s=new $(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zu(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ku(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function gc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===lr||c===Co,h=c===ys||c===bs;if(l||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new mc(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new mc(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function $m(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&tr("WebGLRenderer: "+n+" extension not supported."),s}}}function Jm(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,p=f.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let _=0,v=y.length;_<v;_+=3){let A=y[_+0],w=y[_+1],P=y[_+2];u.push(A,w,w,P,P,A)}}else if(p!==void 0){let y=p.array;g=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let A=_+0,w=_+1,P=_+2;u.push(A,w,w,P,P,A)}}else return;let x=new(Rl(u)?Vr:kr)(u,1);x.version=g;let m=r.get(f);m&&e.remove(m),r.set(f,x)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Km(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];t.update(x,n,1)}function f(u,d,p,g){if(p===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<u.length;m++)l(u[m]/a,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*g[y];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function jm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qm(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let b=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),g===!0&&(_=3);let v=o.attributes.position.count*_,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*A*4*f),P=new Fr(w,v,A,f);P.type=ii,P.needsUpdate=!0;let L=_*4;for(let S=0;S<f;S++){let I=x[S],U=m[S],D=y[S],V=v*A*4*S;for(let O=0;O<I.count;O++){let W=O*L;d===!0&&(s.fromBufferAttribute(I,O),w[V+W+0]=s.x,w[V+W+1]=s.y,w[V+W+2]=s.z,w[V+W+3]=0),p===!0&&(s.fromBufferAttribute(U,O),w[V+W+4]=s.x,w[V+W+5]=s.y,w[V+W+6]=s.z,w[V+W+7]=0),g===!0&&(s.fromBufferAttribute(D,O),w[V+W+8]=s.x,w[V+W+9]=s.y,w[V+W+10]=s.z,w[V+W+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new ot(v,A)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ex(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var af=new an,Vu=new xs(1,1),of=new Fr,cf=new io,lf=new Hr,Gu=[],Hu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=Hu[e];t===void 0&&(t=new Int32Array(e),Hu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),nn(t,n)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),nn(t,n)}}function ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),nn(t,n)}}function cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vu.compareFunction=Al,r=Vu):r=af,t.setTexture2D(e||r,s)}function gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cf,s)}function _x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||lf,s)}function vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||of,s)}function yx(i){switch(i){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return cx;case 35667:case 35671:return lx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return vx}}function bx(i,e){i.uniform1fv(this.addr,e)}function Mx(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Sx(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function wx(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Tx(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ax(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ex(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cx(i,e){i.uniform1iv(this.addr,e)}function Rx(i,e){i.uniform2iv(this.addr,e)}function Ix(i,e){i.uniform3iv(this.addr,e)}function Px(i,e){i.uniform4iv(this.addr,e)}function Dx(i,e){i.uniform1uiv(this.addr,e)}function Lx(i,e){i.uniform2uiv(this.addr,e)}function Ux(i,e){i.uniform3uiv(this.addr,e)}function Nx(i,e){i.uniform4uiv(this.addr,e)}function Fx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||af,r[a])}function Ox(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cf,r[a])}function Bx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||lf,r[a])}function zx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||of,r[a])}function kx(i){switch(i){case 5126:return bx;case 35664:return Mx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Dx;case 36294:return Lx;case 36295:return Ux;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yx(t.type)}},Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kx(t.type)}},Hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Yu(i,e){i.seq.push(e),i.map[e.id]=e}function Vx(i,e,t){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Yu(t,l===void 0?new Vl(o,i,e):new Gl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Hl(o),Yu(t,f)),t=f}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Vx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gx=37297,Hx=0;function Wx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $u=new ct;function Xx(i){gt._getMatrix($u,gt.workingColorSpace,i);let e=`mat3( ${$u.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wx(i.getShaderSource(e),o)}else return r}function qx(i,e){let t=Xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yx(i,e){let t;switch(e){case lu:t="Linear";break;case hu:t="Reinhard";break;case uu:t="Cineon";break;case fu:t="ACESFilmic";break;case pu:t="AgX";break;case mu:t="Neutral";break;case du:t="Custom";break;default:it("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new $;function Zx(){gt.getLuminanceCoefficients(pc);let i=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function Jx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ua(i){return i!==""}function Ku(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ju(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(jx,eg)}var Qx=new Map;function eg(i,e){let t=rt[e];if(t===void 0){let n=Qx.get(e);if(n!==void 0)t=rt[n],it('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wl(t)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(tg,ng)}function ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ig(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===na?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function sg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case bs:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bs&&(e="ENVMAP_MODE_REFRACTION"),e}function ag(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eo:e="ENVMAP_BLENDING_MULTIPLY";break;case ou:e="ENVMAP_BLENDING_MIX";break;case cu:e="ENVMAP_BLENDING_ADD";break}return e}function og(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ig(t),l=sg(t),h=rg(t),f=ag(t),u=og(t),d=$x(t),p=Jx(r),g=s.createProgram(),x,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ua).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(x=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Zx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),a=Wl(a),a=Ku(a,t),a=ju(a,t),o=Wl(o),o=Ku(o,t),o=ju(o,t),a=Qu(a),o=Qu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+x+a,v=y+m+o,A=Zu(s,s.VERTEX_SHADER,_),w=Zu(s,s.FRAGMENT_SHADER,v);s.attachShader(g,A),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(A)||"",V=s.getShaderInfoLog(w)||"",O=U.trim(),W=D.trim(),Q=V.trim(),B=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,w);else{let re=Ju(s,A,"vertex"),Le=Ju(s,w,"fragment");dt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+re+`
`+Le)}else O!==""?it("WebGLProgram: Program Info Log:",O):(W===""||Q==="")&&(se=!1);se&&(I.diagnostics={runnable:B,programLog:O,vertexShader:{log:W,prefix:x},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(A),s.deleteShader(w),L=new mr(s,g),b=Kx(s,g)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Gx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}var lg=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ql(e),t.set(e,n)),n}},ql=class{constructor(e){this.id=lg++,this.code=e,this.usedTimes=0}};function hg(i,e,t,n,s,r,a){let o=new Or,c=new Xl,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function x(b,S,I,U,D){let V=U.fog,O=D.geometry,W=b.isMeshStandardMaterial?U.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),B=Q&&Q.mapping===ia?Q.image.height:null,se=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&it("WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Le=re!==void 0?re.length:0,Ne=0;O.morphAttributes.position!==void 0&&(Ne=1),O.morphAttributes.normal!==void 0&&(Ne=2),O.morphAttributes.color!==void 0&&(Ne=3);let et,nt,at,X;if(se){let mt=yi[se];et=mt.vertexShader,nt=mt.fragmentShader}else et=b.vertexShader,nt=b.fragmentShader,c.update(b),at=c.getVertexShaderID(b),X=c.getFragmentShaderID(b);let ne=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Fe=D.isInstancedMesh===!0,De=D.isBatchedMesh===!0,ze=!!b.map,Se=!!b.matcap,we=!!Q,Ge=!!b.aoMap,R=!!b.lightMap,Ce=!!b.bumpMap,Ae=!!b.normalMap,le=!!b.displacementMap,ee=!!b.emissiveMap,Ue=!!b.metalnessMap,he=!!b.roughnessMap,We=b.anisotropy>0,C=b.clearcoat>0,M=b.dispersion>0,k=b.iridescence>0,J=b.sheen>0,K=b.transmission>0,H=We&&!!b.anisotropyMap,ue=C&&!!b.clearcoatMap,te=C&&!!b.clearcoatNormalMap,ve=C&&!!b.clearcoatRoughnessMap,Re=k&&!!b.iridescenceMap,ae=k&&!!b.iridescenceThicknessMap,ce=J&&!!b.sheenColorMap,Xe=J&&!!b.sheenRoughnessMap,He=!!b.specularMap,oe=!!b.specularColorMap,je=!!b.specularIntensityMap,N=K&&!!b.transmissionMap,_e=K&&!!b.thicknessMap,fe=!!b.gradientMap,me=!!b.alphaMap,de=b.alphaTest>0,ie=!!b.alphaHash,Be=!!b.extensions,ke=Fi;b.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ke=i.toneMapping);let bt={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:nt,defines:b.defines,customVertexShaderID:at,customFragmentShaderID:X,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:De,batchingColor:De&&D._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&D.instanceColor!==null,instancingMorph:Fe&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ii,alphaToCoverage:!!b.alphaToCoverage,map:ze,matcap:Se,envMap:we,envMapMode:we&&Q.mapping,envMapCubeUVHeight:B,aoMap:Ge,lightMap:R,bumpMap:Ce,normalMap:Ae,displacementMap:u&&le,emissiveMap:ee,normalMapObjectSpace:Ae&&b.normalMapType===vu,normalMapTangentSpace:Ae&&b.normalMapType===fc,metalnessMap:Ue,roughnessMap:he,anisotropy:We,anisotropyMap:H,clearcoat:C,clearcoatMap:ue,clearcoatNormalMap:te,clearcoatRoughnessMap:ve,dispersion:M,iridescence:k,iridescenceMap:Re,iridescenceThicknessMap:ae,sheen:J,sheenColorMap:ce,sheenRoughnessMap:Xe,specularMap:He,specularColorMap:oe,specularIntensityMap:je,transmission:K,transmissionMap:N,thicknessMap:_e,gradientMap:fe,opaque:b.transparent===!1&&b.blending===ps&&b.alphaToCoverage===!1,alphaMap:me,alphaTest:de,alphaHash:ie,combine:b.combine,mapUv:ze&&g(b.map.channel),aoMapUv:Ge&&g(b.aoMap.channel),lightMapUv:R&&g(b.lightMap.channel),bumpMapUv:Ce&&g(b.bumpMap.channel),normalMapUv:Ae&&g(b.normalMap.channel),displacementMapUv:le&&g(b.displacementMap.channel),emissiveMapUv:ee&&g(b.emissiveMap.channel),metalnessMapUv:Ue&&g(b.metalnessMap.channel),roughnessMapUv:he&&g(b.roughnessMap.channel),anisotropyMapUv:H&&g(b.anisotropyMap.channel),clearcoatMapUv:ue&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:te&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&g(b.sheenRoughnessMap.channel),specularMapUv:He&&g(b.specularMap.channel),specularColorMapUv:oe&&g(b.specularColorMap.channel),specularIntensityMapUv:je&&g(b.specularIntensityMap.channel),transmissionMapUv:N&&g(b.transmissionMap.channel),thicknessMapUv:_e&&g(b.thicknessMap.channel),alphaMapUv:me&&g(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ae||We),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(ze||me),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Ne,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:ze&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===wt,decodeVideoTextureEmissive:ee&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===It,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function m(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(S,b),_(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let S=p[b.type],I;if(S){let U=yi[S];I=Iu.clone(U.uniforms)}else I=b.uniforms;return I}function A(b,S){let I;for(let U=0,D=h.length;U<D;U++){let V=h[U];if(V.cacheKey===S){I=V,++I.usedTimes;break}}return I===void 0&&(I=new cg(i,S,b,r),h.push(I)),I}function w(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function P(b){c.remove(b)}function L(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:P,programs:h,dispose:L}}function ug(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,d,p,g,x){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:g,group:x},i[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=g,m.group=x),e++,m}function o(f,u,d,p,g,x){let m=a(f,u,d,p,g,x);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(f,u,d,p,g,x){let m=a(f,u,d,p,g,x);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(f,u){t.length>1&&t.sort(f||fg),n.length>1&&n.sort(u||tf),s.length>1&&s.sort(u||tf)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function dg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nf,i.set(n,[a])):s>=r.length?(a=new nf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new tt};break;case"SpotLight":t={position:new $,direction:new $,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xg=0;function gg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){let e=new pg,t=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new $);let s=new $,r=new Tt,a=new Tt;function o(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,y=0,_=0,v=0,A=0,w=0,P=0;l.sort(gg);for(let b=0,S=l.length;b<S;b++){let I=l[b],U=I.color,D=I.intensity,V=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*D,f+=U.g*D,u+=U.b*D;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],D);P++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,B=t.get(I);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=W,d++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(U).multiplyScalar(D),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[g]=W;let Q=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,Q.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[g]=Q.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=O,v++}g++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(U).multiplyScalar(D),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=W,x++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let Q=I.shadow,B=t.get(I);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,B.shadowCameraNear=Q.camera.near,B.shadowCameraFar=Q.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=I.shadow.matrix,_++}n.point[p]=W,p++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(D),W.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[m]=W,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==d||L.pointLength!==p||L.spotLength!==g||L.rectAreaLength!==x||L.hemiLength!==m||L.numDirectionalShadows!==y||L.numPointShadows!==_||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,L.directionalLength=d,L.pointLength=p,L.spotLength=g,L.rectAreaLength=x,L.hemiLength=m,L.numDirectionalShadows=y,L.numPointShadows=_,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=P,n.version=xg++)}function c(l,h){let f=0,u=0,d=0,p=0,g=0,x=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let _=l[m];if(_.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),f++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:n}}function sf(i){let e=new _g(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function vg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sf(i),e.set(s,[o])):r>=a.length?(o=new sf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Mg(i,e,t){let n=new ar,s=new ot,r=new ot,a=new Nt,o=new oo({depthPacking:_u}),c=new co,l={},h=t.maxTextureSize,f={[Ri]:Mn,[Mn]:Ri,[It]:It},u=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:yg,fragmentShader:bg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Un;p.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Jt(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let m=this.type;this.render=function(w,P,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(gi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=m!==xi&&this.type===xi,V=m===xi&&this.type!==xi;for(let O=0,W=w.length;O<W;O++){let Q=w[O],B=Q.shadow;if(B===void 0){it("WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let se=B.getFrameExtents();if(s.multiply(se),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,B.mapSize.y=r.y)),B.map===null||D===!0||V===!0){let Le=this.type!==xi?{minFilter:En,magFilter:En}:{};B.map!==null&&B.map.dispose(),B.map=new Ln(s.x,s.y,Le),B.map.texture.name=Q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let re=B.getViewportCount();for(let Le=0;Le<re;Le++){let Ne=B.getViewport(Le);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),U.viewport(a),B.updateMatrices(Q,Le),n=B.getFrustum(),v(P,L,B.camera,Q,this.type)}B.isPointLightShadow!==!0&&this.type===xi&&y(B,L),B.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(b,S,I)};function y(w,P){let L=e.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,L,u,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,L,d,g,null)}function _(w,P,L,b){let S=null,I=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)S=I;else if(S=L.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let U=S.uuid,D=P.uuid,V=l[U];V===void 0&&(V={},l[U]=V);let O=V[D];O===void 0&&(O=S.clone(),V[D]=O,P.addEventListener("dispose",A)),S=O}if(S.visible=P.visible,S.wireframe=P.wireframe,b===xi?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:f[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=L}return S}function v(w,P,L,b,S){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===xi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let D=e.update(w),V=w.material;if(Array.isArray(V)){let O=D.groups;for(let W=0,Q=O.length;W<Q;W++){let B=O[W],se=V[B.materialIndex];if(se&&se.visible){let re=_(w,se,b,S);w.onBeforeShadow(i,w,P,L,D,re,B),i.renderBufferDirect(L,null,D,re,w,B),w.onAfterShadow(i,w,P,L,D,re,B)}}}else if(V.visible){let O=_(w,V,b,S);w.onBeforeShadow(i,w,P,L,D,O,null),i.renderBufferDirect(L,null,D,O,w,null),w.onAfterShadow(i,w,P,L,D,O,null)}}let U=w.children;for(let D=0,V=U.length;D<V;D++)v(U[D],P,L,b,S)}function A(w){w.target.removeEventListener("dispose",A);for(let L in l){let b=l[L],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var Sg={[yo]:bo,[Mo]:To,[So]:Ao,[ms]:wo,[bo]:yo,[To]:Mo,[Ao]:So,[wo]:ms};function wg(i,e){function t(){let N=!1,_e=new Nt,fe=null,me=new Nt(0,0,0,0);return{setMask:function(de){fe!==de&&!N&&(i.colorMask(de,de,de,de),fe=de)},setLocked:function(de){N=de},setClear:function(de,ie,Be,ke,bt){bt===!0&&(de*=ke,ie*=ke,Be*=ke),_e.set(de,ie,Be,ke),me.equals(_e)===!1&&(i.clearColor(de,ie,Be,ke),me.copy(_e))},reset:function(){N=!1,fe=null,me.set(-1,0,0,0)}}}function n(){let N=!1,_e=!1,fe=null,me=null,de=null;return{setReversed:function(ie){if(_e!==ie){let Be=e.get("EXT_clip_control");ie?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),_e=ie;let ke=de;de=null,this.setClear(ke)}},getReversed:function(){return _e},setTest:function(ie){ie?ne(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(ie){fe!==ie&&!N&&(i.depthMask(ie),fe=ie)},setFunc:function(ie){if(_e&&(ie=Sg[ie]),me!==ie){switch(ie){case yo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=ie}},setLocked:function(ie){N=ie},setClear:function(ie){de!==ie&&(_e&&(ie=1-ie),i.clearDepth(ie),de=ie)},reset:function(){N=!1,fe=null,me=null,de=null,_e=!1}}}function s(){let N=!1,_e=null,fe=null,me=null,de=null,ie=null,Be=null,ke=null,bt=null;return{setTest:function(mt){N||(mt?ne(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(mt){_e!==mt&&!N&&(i.stencilMask(mt),_e=mt)},setFunc:function(mt,Sn,wn){(fe!==mt||me!==Sn||de!==wn)&&(i.stencilFunc(mt,Sn,wn),fe=mt,me=Sn,de=wn)},setOp:function(mt,Sn,wn){(ie!==mt||Be!==Sn||ke!==wn)&&(i.stencilOp(mt,Sn,wn),ie=mt,Be=Sn,ke=wn)},setLocked:function(mt){N=mt},setClear:function(mt){bt!==mt&&(i.clearStencil(mt),bt=mt)},reset:function(){N=!1,_e=null,fe=null,me=null,de=null,ie=null,Be=null,ke=null,bt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,g=!1,x=null,m=null,y=null,_=null,v=null,A=null,w=null,P=new tt(0,0,0),L=0,b=!1,S=null,I=null,U=null,D=null,V=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=Q>=1):B.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=Q>=2);let se=null,re={},Le=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),et=new Nt().fromArray(Le),nt=new Nt().fromArray(Ne);function at(N,_e,fe,me){let de=new Uint8Array(4),ie=i.createTexture();i.bindTexture(N,ie),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<fe;Be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(_e+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ie}let X={};X[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(ms),Ce(!1),Ae(ml),ne(i.CULL_FACE),Ge(gi);function ne(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function xe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Fe(N,_e){return f[N]!==_e?(i.bindFramebuffer(N,_e),f[N]=_e,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_e),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function De(N,_e){let fe=d,me=!1;if(N){fe=u.get(_e),fe===void 0&&(fe=[],u.set(_e,fe));let de=N.textures;if(fe.length!==de.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Be=de.length;ie<Be;ie++)fe[ie]=i.COLOR_ATTACHMENT0+ie;fe.length=de.length,me=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,me=!0);me&&i.drawBuffers(fe)}function ze(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let Se={[Ji]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};Se[qh]=i.MIN,Se[Yh]=i.MAX;let we={[Zh]:i.ZERO,[$h]:i.ONE,[Jh]:i.SRC_COLOR,[Ka]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[au]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,_e,fe,me,de,ie,Be,ke,bt,mt){if(N===gi){g===!0&&(xe(i.BLEND),g=!1);return}if(g===!1&&(ne(i.BLEND),g=!0),N!==Hh){if(N!==x||mt!==b){if((m!==Ji||v!==Ji)&&(i.blendEquation(i.FUNC_ADD),m=Ji,v=Ji),mt)switch(N){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.ONE,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",N);break}else switch(N){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gl:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",N);break}y=null,_=null,A=null,w=null,P.set(0,0,0),L=0,x=N,b=mt}return}de=de||_e,ie=ie||fe,Be=Be||me,(_e!==m||de!==v)&&(i.blendEquationSeparate(Se[_e],Se[de]),m=_e,v=de),(fe!==y||me!==_||ie!==A||Be!==w)&&(i.blendFuncSeparate(we[fe],we[me],we[ie],we[Be]),y=fe,_=me,A=ie,w=Be),(ke.equals(P)===!1||bt!==L)&&(i.blendColor(ke.r,ke.g,ke.b,bt),P.copy(ke),L=bt),x=N,b=!1}function R(N,_e){N.side===It?xe(i.CULL_FACE):ne(i.CULL_FACE);let fe=N.side===Mn;_e&&(fe=!fe),Ce(fe),N.blending===ps&&N.transparent===!1?Ge(gi):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ee(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function Ae(N){N!==kh?(ne(i.CULL_FACE),N!==I&&(N===ml?i.cullFace(i.BACK):N===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),I=N}function le(N){N!==U&&(W&&i.lineWidth(N),U=N)}function ee(N,_e,fe){N?(ne(i.POLYGON_OFFSET_FILL),(D!==_e||V!==fe)&&(i.polygonOffset(_e,fe),D=_e,V=fe)):xe(i.POLYGON_OFFSET_FILL)}function Ue(N){N?ne(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function he(N){N===void 0&&(N=i.TEXTURE0+O-1),se!==N&&(i.activeTexture(N),se=N)}function We(N,_e,fe){fe===void 0&&(se===null?fe=i.TEXTURE0+O-1:fe=se);let me=re[fe];me===void 0&&(me={type:void 0,texture:void 0},re[fe]=me),(me.type!==N||me.texture!==_e)&&(se!==fe&&(i.activeTexture(fe),se=fe),i.bindTexture(N,_e||X[N]),me.type=N,me.texture=_e)}function C(){let N=re[se];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function J(){try{i.texSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function K(){try{i.texSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function te(){try{i.texStorage2D(...arguments)}catch(N){N("WebGLState:",N)}}function ve(){try{i.texStorage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Re(){try{i.texImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function ae(){try{i.texImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ce(N){et.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),et.copy(N))}function Xe(N){nt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),nt.copy(N))}function He(N,_e){let fe=l.get(_e);fe===void 0&&(fe=new WeakMap,l.set(_e,fe));let me=fe.get(N);me===void 0&&(me=i.getUniformBlockIndex(_e,N.name),fe.set(N,me))}function oe(N,_e){let me=l.get(_e).get(N);c.get(_e)!==me&&(i.uniformBlockBinding(_e,me,N.__bindingPointIndex),c.set(_e,me))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,re={},f={},u=new WeakMap,d=[],p=null,g=!1,x=null,m=null,y=null,_=null,v=null,A=null,w=null,P=new tt(0,0,0),L=0,b=!1,S=null,I=null,U=null,D=null,V=null,et.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:xe,bindFramebuffer:Fe,drawBuffers:De,useProgram:ze,setBlending:Ge,setMaterial:R,setFlipSided:Ce,setCullFace:Ae,setLineWidth:le,setPolygonOffset:ee,setScissorTest:Ue,activeTexture:he,bindTexture:We,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Re,texImage3D:ae,updateUBOMapping:He,uniformBlockBinding:oe,texStorage2D:te,texStorage3D:ve,texSubImage2D:J,texSubImage3D:K,compressedTexSubImage2D:H,compressedTexSubImage3D:ue,scissor:ce,viewport:Xe,reset:je}}function Tg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return d?new OffscreenCanvas(C,M):Nr("canvas")}function g(C,M,k){let J=1,K=We(C);if((K.width>k||K.height>k)&&(J=k/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let H=Math.floor(J*K.width),ue=Math.floor(J*K.height);f===void 0&&(f=p(H,ue));let te=M?p(H,ue):f;return te.width=H,te.height=ue,te.getContext("2d").drawImage(C,0,0,H,ue),it("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+H+"x"+ue+")."),te}else return"data"in C&&it("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function x(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,M,k,J,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let H=M;if(M===i.RED&&(k===i.FLOAT&&(H=i.R32F),k===i.HALF_FLOAT&&(H=i.R16F),k===i.UNSIGNED_BYTE&&(H=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(H=i.R8UI),k===i.UNSIGNED_SHORT&&(H=i.R16UI),k===i.UNSIGNED_INT&&(H=i.R32UI),k===i.BYTE&&(H=i.R8I),k===i.SHORT&&(H=i.R16I),k===i.INT&&(H=i.R32I)),M===i.RG&&(k===i.FLOAT&&(H=i.RG32F),k===i.HALF_FLOAT&&(H=i.RG16F),k===i.UNSIGNED_BYTE&&(H=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(H=i.RG8UI),k===i.UNSIGNED_SHORT&&(H=i.RG16UI),k===i.UNSIGNED_INT&&(H=i.RG32UI),k===i.BYTE&&(H=i.RG8I),k===i.SHORT&&(H=i.RG16I),k===i.INT&&(H=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(H=i.RGB8UI),k===i.UNSIGNED_SHORT&&(H=i.RGB16UI),k===i.UNSIGNED_INT&&(H=i.RGB32UI),k===i.BYTE&&(H=i.RGB8I),k===i.SHORT&&(H=i.RGB16I),k===i.INT&&(H=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),k===i.UNSIGNED_INT&&(H=i.RGBA32UI),k===i.BYTE&&(H=i.RGBA8I),k===i.SHORT&&(H=i.RGBA16I),k===i.INT&&(H=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),M===i.RGBA){let ue=K?Lr:gt.getTransfer(J);k===i.FLOAT&&(H=i.RGBA32F),k===i.HALF_FLOAT&&(H=i.RGBA16F),k===i.UNSIGNED_BYTE&&(H=ue===wt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function v(C,M){let k;return C?M===null||M===vi||M===ur?k=i.DEPTH24_STENCIL8:M===ii?k=i.DEPTH32F_STENCIL8:M===hr&&(k=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vi||M===ur?k=i.DEPTH_COMPONENT24:M===ii?k=i.DEPTH_COMPONENT32F:M===hr&&(k=i.DEPTH_COMPONENT16),k}function A(C,M){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==En&&C.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){let M=C.target;M.removeEventListener("dispose",w),L(M),M.isVideoTexture&&h.delete(M)}function P(C){let M=C.target;M.removeEventListener("dispose",P),S(M)}function L(C){let M=n.get(C);if(M.__webglInit===void 0)return;let k=C.source,J=u.get(k);if(J){let K=J[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(C),Object.keys(J).length===0&&u.delete(k)}n.remove(C)}function b(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let k=C.source,J=u.get(k);delete J[M.__cacheKey],a.memory.textures--}function S(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let K=0;K<M.__webglFramebuffer[J].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[J][K]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=C.textures;for(let J=0,K=k.length;J<K;J++){let H=n.get(k[J]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(C)}let I=0;function U(){I=0}function D(){let C=I;return C>=s.maxTextures&&it("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function V(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function O(C,M){let k=n.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let J=C.image;if(J===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,C,M);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function W(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){X(k,C,M);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Q(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){X(k,C,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function B(C,M){let k=n.get(C);if(C.version>0&&k.__version!==C.version){ne(k,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let se={[js]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},re={[En]:i.NEAREST,[xu]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Ro]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Le={[yu]:i.NEVER,[Au]:i.ALWAYS,[bu]:i.LESS,[Al]:i.LEQUAL,[Mu]:i.EQUAL,[Tu]:i.GEQUAL,[Su]:i.GREATER,[wu]:i.NOTEQUAL};function Ne(C,M){if(M.type===ii&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===Ro||M.magFilter===sa||M.magFilter===_i||M.minFilter===en||M.minFilter===Ro||M.minFilter===sa||M.minFilter===_i)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,se[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,se[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,se[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,re[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,re[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Le[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===En||M.minFilter!==sa&&M.minFilter!==_i||M.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function et(C,M){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));let J=M.source,K=u.get(J);K===void 0&&(K={},u.set(J,K));let H=V(M);if(H!==C.__cacheKey){K[H]===void 0&&(K[H]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[H].usedTimes++;let ue=K[C.__cacheKey];ue!==void 0&&(K[C.__cacheKey].usedTimes--,ue.usedTimes===0&&b(M)),C.__cacheKey=H,C.__webglTexture=K[H].texture}return k}function nt(C,M,k){return Math.floor(Math.floor(C/k)/M)}function at(C,M,k,J){let H=C.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,J,M.data);else{H.sort((ae,ce)=>ae.start-ce.start);let ue=0;for(let ae=1;ae<H.length;ae++){let ce=H[ue],Xe=H[ae],He=ce.start+ce.count,oe=nt(Xe.start,M.width,4),je=nt(ce.start,M.width,4);Xe.start<=He+1&&oe===je&&nt(Xe.start+Xe.count-1,M.width,4)===oe?ce.count=Math.max(ce.count,Xe.start+Xe.count-ce.start):(++ue,H[ue]=Xe)}H.length=ue+1;let te=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ae=0,ce=H.length;ae<ce;ae++){let Xe=H[ae],He=Math.floor(Xe.start/4),oe=Math.ceil(Xe.count/4),je=He%M.width,N=Math.floor(He/M.width),_e=oe,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,je,N,_e,fe,k,J,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,te),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function X(C,M,k){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let K=et(C,M),H=M.source;t.bindTexture(J,C.__webglTexture,i.TEXTURE0+k);let ue=n.get(H);if(H.version!==ue.__version||K===!0){t.activeTexture(i.TEXTURE0+k);let te=gt.getPrimaries(gt.workingColorSpace),ve=M.colorSpace===Xn?null:gt.getPrimaries(M.colorSpace),Re=M.colorSpace===Xn||te===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ae=g(M.image,!1,s.maxTextureSize);ae=he(M,ae);let ce=r.convert(M.format,M.colorSpace),Xe=r.convert(M.type),He=_(M.internalFormat,ce,Xe,M.colorSpace,M.isVideoTexture);Ne(J,M);let oe,je=M.mipmaps,N=M.isVideoTexture!==!0,_e=ue.__version===void 0||K===!0,fe=H.dataReady,me=A(M,ae);if(M.isDepthTexture)He=v(M.format===fr,M.type),_e&&(N?t.texStorage2D(i.TEXTURE_2D,1,He,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,He,ae.width,ae.height,0,ce,Xe,null));else if(M.isDataTexture)if(je.length>0){N&&_e&&t.texStorage2D(i.TEXTURE_2D,me,He,je[0].width,je[0].height);for(let de=0,ie=je.length;de<ie;de++)oe=je[de],N?fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,oe.width,oe.height,ce,Xe,oe.data):t.texImage2D(i.TEXTURE_2D,de,He,oe.width,oe.height,0,ce,Xe,oe.data);M.generateMipmaps=!1}else N?(_e&&t.texStorage2D(i.TEXTURE_2D,me,He,ae.width,ae.height),fe&&at(M,ae,ce,Xe)):t.texImage2D(i.TEXTURE_2D,0,He,ae.width,ae.height,0,ce,Xe,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,He,je[0].width,je[0].height,ae.depth);for(let de=0,ie=je.length;de<ie;de++)if(oe=je[de],M.format!==Rn)if(ce!==null)if(N){if(fe)if(M.layerUpdates.size>0){let Be=Nl(oe.width,oe.height,M.format,M.type);for(let ke of M.layerUpdates){let bt=oe.data.subarray(ke*Be/oe.data.BYTES_PER_ELEMENT,(ke+1)*Be/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,ke,oe.width,oe.height,1,ce,bt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,oe.width,oe.height,ae.depth,ce,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,He,oe.width,oe.height,ae.depth,0,oe.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,oe.width,oe.height,ae.depth,ce,Xe,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,He,oe.width,oe.height,ae.depth,0,ce,Xe,oe.data)}else{N&&_e&&t.texStorage2D(i.TEXTURE_2D,me,He,je[0].width,je[0].height);for(let de=0,ie=je.length;de<ie;de++)oe=je[de],M.format!==Rn?ce!==null?N?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,oe.width,oe.height,ce,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,de,He,oe.width,oe.height,0,oe.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,oe.width,oe.height,ce,Xe,oe.data):t.texImage2D(i.TEXTURE_2D,de,He,oe.width,oe.height,0,ce,Xe,oe.data)}else if(M.isDataArrayTexture)if(N){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,He,ae.width,ae.height,ae.depth),fe)if(M.layerUpdates.size>0){let de=Nl(ae.width,ae.height,M.format,M.type);for(let ie of M.layerUpdates){let Be=ae.data.subarray(ie*de/ae.data.BYTES_PER_ELEMENT,(ie+1)*de/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ae.width,ae.height,1,ce,Xe,Be)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ce,Xe,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,ae.width,ae.height,ae.depth,0,ce,Xe,ae.data);else if(M.isData3DTexture)N?(_e&&t.texStorage3D(i.TEXTURE_3D,me,He,ae.width,ae.height,ae.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ce,Xe,ae.data)):t.texImage3D(i.TEXTURE_3D,0,He,ae.width,ae.height,ae.depth,0,ce,Xe,ae.data);else if(M.isFramebufferTexture){if(_e)if(N)t.texStorage2D(i.TEXTURE_2D,me,He,ae.width,ae.height);else{let de=ae.width,ie=ae.height;for(let Be=0;Be<me;Be++)t.texImage2D(i.TEXTURE_2D,Be,He,de,ie,0,ce,Xe,null),de>>=1,ie>>=1}}else if(je.length>0){if(N&&_e){let de=We(je[0]);t.texStorage2D(i.TEXTURE_2D,me,He,de.width,de.height)}for(let de=0,ie=je.length;de<ie;de++)oe=je[de],N?fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ce,Xe,oe):t.texImage2D(i.TEXTURE_2D,de,He,ce,Xe,oe);M.generateMipmaps=!1}else if(N){if(_e){let de=We(ae);t.texStorage2D(i.TEXTURE_2D,me,He,de.width,de.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Xe,ae)}else t.texImage2D(i.TEXTURE_2D,0,He,ce,Xe,ae);x(M)&&m(J),ue.__version=H.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ne(C,M,k){if(M.image.length!==6)return;let J=et(C,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let H=n.get(K);if(K.version!==H.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let ue=gt.getPrimaries(gt.workingColorSpace),te=M.colorSpace===Xn?null:gt.getPrimaries(M.colorSpace),ve=M.colorSpace===Xn||ue===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Re=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,ce=[];for(let ie=0;ie<6;ie++)!Re&&!ae?ce[ie]=g(M.image[ie],!0,s.maxCubemapSize):ce[ie]=ae?M.image[ie].image:M.image[ie],ce[ie]=he(M,ce[ie]);let Xe=ce[0],He=r.convert(M.format,M.colorSpace),oe=r.convert(M.type),je=_(M.internalFormat,He,oe,M.colorSpace),N=M.isVideoTexture!==!0,_e=H.__version===void 0||J===!0,fe=K.dataReady,me=A(M,Xe);Ne(i.TEXTURE_CUBE_MAP,M);let de;if(Re){N&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,je,Xe.width,Xe.height);for(let ie=0;ie<6;ie++){de=ce[ie].mipmaps;for(let Be=0;Be<de.length;Be++){let ke=de[Be];M.format!==Rn?He!==null?N?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,0,0,ke.width,ke.height,He,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,je,ke.width,ke.height,0,ke.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,0,0,ke.width,ke.height,He,oe,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be,je,ke.width,ke.height,0,He,oe,ke.data)}}}else{if(de=M.mipmaps,N&&_e){de.length>0&&me++;let ie=We(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,je,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ae){N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ce[ie].width,ce[ie].height,He,oe,ce[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,je,ce[ie].width,ce[ie].height,0,He,oe,ce[ie].data);for(let Be=0;Be<de.length;Be++){let bt=de[Be].image[ie].image;N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,0,0,bt.width,bt.height,He,oe,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,je,bt.width,bt.height,0,He,oe,bt.data)}}else{N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,He,oe,ce[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,je,He,oe,ce[ie]);for(let Be=0;Be<de.length;Be++){let ke=de[Be];N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,0,0,He,oe,ke.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be+1,je,He,oe,ke.image[ie])}}}x(M)&&m(i.TEXTURE_CUBE_MAP),H.__version=K.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function xe(C,M,k,J,K,H){let ue=r.convert(k.format,k.colorSpace),te=r.convert(k.type),ve=_(k.internalFormat,ue,te,k.colorSpace),Re=n.get(M),ae=n.get(k);if(ae.__renderTarget=M,!Re.__hasExternalTextures){let ce=Math.max(1,M.width>>H),Xe=Math.max(1,M.height>>H);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,H,ve,ce,Xe,M.depth,0,ue,te,null):t.texImage2D(K,H,ve,ce,Xe,0,ue,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ee(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,K,ae.__webglTexture,0,le(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,K,ae.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(C,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let J=M.depthTexture,K=J&&J.isDepthTexture?J.type:null,H=v(M.stencilBuffer,K),ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=le(M);ee(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,H,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,H,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,H,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{let J=M.textures;for(let K=0;K<J.length;K++){let H=J[K],ue=r.convert(H.format,H.colorSpace),te=r.convert(H.type),ve=_(H.internalFormat,ue,te,H.colorSpace),Re=le(M);k&&ee(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ve,M.width,M.height):ee(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,ve,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ve,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O(M.depthTexture,0);let K=J.__webglTexture,H=le(M);if(M.depthTexture.format===Qs)ee(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===fr)ee(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ze(C){let M=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",K)};J.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=J}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?De(M.__webglFramebuffer[0],C):De(M.__webglFramebuffer,C)}else if(k){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),Fe(M.__webglDepthbuffer[J],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,H)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Fe(M.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(C,M,k){let J=n.get(C);M!==void 0&&xe(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ze(C)}function we(C){let M=C.texture,k=n.get(C),J=n.get(M);C.addEventListener("dispose",P);let K=C.textures,H=C.isWebGLCubeRenderTarget===!0,ue=K.length>1;if(ue||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,a.memory.textures++),H){k.__webglFramebuffer=[];for(let te=0;te<6;te++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[te]=[];for(let ve=0;ve<M.mipmaps.length;ve++)k.__webglFramebuffer[te][ve]=i.createFramebuffer()}else k.__webglFramebuffer[te]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let te=0;te<M.mipmaps.length;te++)k.__webglFramebuffer[te]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ue)for(let te=0,ve=K.length;te<ve;te++){let Re=n.get(K[te]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ee(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let te=0;te<K.length;te++){let ve=K[te];k.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[te]);let Re=r.convert(ve.format,ve.colorSpace),ae=r.convert(ve.type),ce=_(ve.internalFormat,Re,ae,ve.colorSpace,C.isXRRenderTarget===!0),Xe=le(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,k.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,M);for(let te=0;te<6;te++)if(M.mipmaps&&M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)xe(k.__webglFramebuffer[te][ve],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve);else xe(k.__webglFramebuffer[te],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);x(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let te=0,ve=K.length;te<ve;te++){let Re=K[te],ae=n.get(Re),ce=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ae.__webglTexture),Ne(ce,Re),xe(k.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+te,ce,0),x(Re)&&m(ce)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,J.__webglTexture),Ne(te,M),M.mipmaps&&M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)xe(k.__webglFramebuffer[ve],C,M,i.COLOR_ATTACHMENT0,te,ve);else xe(k.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,te,0);x(M)&&m(te),t.unbindTexture()}C.depthBuffer&&ze(C)}function Ge(C){let M=C.textures;for(let k=0,J=M.length;k<J;k++){let K=M[k];if(x(K)){let H=y(C),ue=n.get(K).__webglTexture;t.bindTexture(H,ue),m(H),t.unbindTexture()}}}let R=[],Ce=[];function Ae(C){if(C.samples>0){if(ee(C)===!1){let M=C.textures,k=C.width,J=C.height,K=i.COLOR_BUFFER_BIT,H=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),te=M.length>1;if(te)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let ve=C.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Re]);let ae=n.get(M[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,K,i.NEAREST),c===!0&&(R.length=0,Ce.length=0,R.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.resolveDepthBuffer===!1&&(R.push(H),Ce.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Re]);let ae=n.get(M[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function le(C){return Math.min(s.maxSamples,C.samples)}function ee(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ue(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function he(C,M){let k=C.colorSpace,J=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Ii&&k!==Xn&&(gt.getTransfer(k)===wt?(J!==Rn||K!==Fn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",k)),M}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=B,this.rebindTextures=Se,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ee}function Ag(i,e){function t(n,s=Xn){let r,a=gt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yl)return i.BYTE;if(n===bl)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===Tl)return i.RGB;if(n===Rn)return i.RGBA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===Uo)return i.RED_INTEGER;if(n===No)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===Oo)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===ca)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===zo||n===ko||n===Vo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Ho||n===Wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Ho)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===jo||n===Qo||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===ac||n===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===lc||n===hc||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:Eg,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",x=new Yl,m={},y=t.getContextAttributes(),_=null,v=null,A=[],w=[],P=new ot,L=null,b=new mn;b.viewport=new Nt;let S=new mn;S.viewport=new Nt;let I=[b,S],U=new vo,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=A[X];return ne===void 0&&(ne=new rr,A[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=A[X];return ne===void 0&&(ne=new rr,A[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=A[X];return ne===void 0&&(ne=new rr,A[X]=ne),ne.getHandSpace()};function O(X){let ne=w.indexOf(X.inputSource);if(ne===-1)return;let xe=A[ne];xe!==void 0&&(xe.update(X.inputSource,X.frame,l||a),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<A.length;X++){let ne=w[X];ne!==null&&(w[X]=null,A[X].disconnect(ne))}D=null,V=null,x.reset();for(let X in m)delete m[X];e.setRenderTarget(_),d=null,u=null,f=null,s=null,v=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Fe=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=y.stencil?fr:Qs,Fe=y.stencil?ur:vi);let ze={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Ln(u.textureWidth,u.textureHeight,{format:Rn,type:Fn,depthTexture:new xs(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ln(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(X){for(let ne=0;ne<X.removed.length;ne++){let xe=X.removed[ne],Fe=w.indexOf(xe);Fe>=0&&(w[Fe]=null,A[Fe].disconnect(xe))}for(let ne=0;ne<X.added.length;ne++){let xe=X.added[ne],Fe=w.indexOf(xe);if(Fe===-1){for(let ze=0;ze<A.length;ze++)if(ze>=w.length){w.push(xe),Fe=ze;break}else if(w[ze]===null){w[ze]=xe,Fe=ze;break}if(Fe===-1)break}let De=A[Fe];De&&De.connect(xe)}}let B=new $,se=new $;function re(X,ne,xe){B.setFromMatrixPosition(ne.matrixWorld),se.setFromMatrixPosition(xe.matrixWorld);let Fe=B.distanceTo(se),De=ne.projectionMatrix.elements,ze=xe.projectionMatrix.elements,Se=De[14]/(De[10]-1),we=De[14]/(De[10]+1),Ge=(De[9]+1)/De[5],R=(De[9]-1)/De[5],Ce=(De[8]-1)/De[0],Ae=(ze[8]+1)/ze[0],le=Se*Ce,ee=Se*Ae,Ue=Fe/(-Ce+Ae),he=Ue*-Ce;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(he),X.translateZ(Ue),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),De[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let We=Se+Ue,C=we+Ue,M=le-he,k=ee+(Fe-he),J=Ge*we/C*We,K=R*we/C*We;X.projectionMatrix.makePerspective(M,k,J,K,We,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Le(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ne=X.near,xe=X.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(xe=x.depthFar)),U.near=S.near=b.near=ne,U.far=S.far=b.far=xe,(D!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,V=U.far),U.layers.mask=X.layers.mask|6,b.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let Fe=X.parent,De=U.cameras;Le(U,Fe);for(let ze=0;ze<De.length;ze++)Le(De[ze],Fe);De.length===2?re(U,b,S):U.projectionMatrix.copy(b.projectionMatrix),Ne(X,U,Fe)};function Ne(X,ne,xe){xe===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)},this.getCameraTexture=function(X){return m[X]};let et=null;function nt(X,ne){if(h=ne.getViewerPose(l||a),p=ne,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Fe=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,Fe=!0);for(let we=0;we<xe.length;we++){let Ge=xe[we],R=null;if(d!==null)R=d.getViewport(Ge);else{let Ae=f.getViewSubImage(u,Ge);R=Ae.viewport,we===0&&(e.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(v))}let Ce=I[we];Ce===void 0&&(Ce=new mn,Ce.layers.enable(we),Ce.viewport=new Nt,I[we]=Ce),Ce.matrix.fromArray(Ge.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Ge.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(R.x,R.y,R.width,R.height),we===0&&(U.matrix.copy(Ce.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Fe===!0&&U.cameras.push(Ce)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let we=f.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&x.init(we,s.renderState)}if(De&&De.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let we=0;we<xe.length;we++){let Ge=xe[we].camera;if(Ge){let R=m[Ge];R||(R=new Yr,m[Ge]=R);let Ce=f.getCameraImage(Ge);R.sourceTexture=Ce}}}}for(let xe=0;xe<A.length;xe++){let Fe=w[xe],De=A[xe];Fe!==null&&De!==void 0&&De.update(Fe,ne,l||a)}et&&et(X,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let at=new rf;at.setAnimationLoop(nt),this.setAnimationLoop=function(X){et=X},this.dispose=function(){}}},ws=new Wn,Rg=new Tt;function Ig(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Dl(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&d(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,y,_):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Mn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Mn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,v=y.envMapRotation;_&&(x.envMap.value=_,ws.copy(v),ws.x*=-1,ws.y*=-1,ws.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),x.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(ws)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,y,_){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=_*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,y){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let y=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(p(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",x));let A=_.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function h(y){let _=f();y.__bindingPointIndex=_;let v=i.createBuffer(),A=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,P=v.length;w<P;w++){let L=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,S=L.length;b<S;b++){let I=L[b];if(d(I,w,b,A)===!0){let U=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],V=0;for(let O=0;O<D.length;O++){let W=D[O],Q=g(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,U+V,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,A){let w=y.value,P=_+"_"+v;if(A[P]===void 0)return typeof w=="number"||typeof w=="boolean"?A[P]=w:A[P]=w.clone(),!0;{let L=A[P];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return A[P]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function p(y){let _=y.uniforms,v=0,A=16;for(let P=0,L=_.length;P<L;P++){let b=Array.isArray(_[P])?_[P]:[_[P]];for(let S=0,I=b.length;S<I;S++){let U=b[S],D=Array.isArray(U.value)?U.value:[U.value];for(let V=0,O=D.length;V<O;V++){let W=D[V],Q=g(W),B=v%A,se=B%Q.boundary,re=B+se;v+=se,re!==0&&A-re<Q.storage&&(v+=A-re),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=Q.storage}}}let w=v%A;return w>0&&(v+=A-w),y.__size=v,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):it("WebGLRenderer: Unsupported uniform value type.",y),_}function x(y){let _=y.target;_.removeEventListener("dispose",x);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Dg=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Oi=null;function Lg(){return Oi===null&&(Oi=new Ui(Dg,32,32,No,si),Oi.minFilter=en,Oi.magFilter=en,Oi.wrapS=di,Oi.wrapT=di,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var xc=class{constructor(e={}){let{canvas:t=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Set([Oo,Fo,Uo]),g=new Set([Fn,vi,hr,ur,Po,Do]),x=new Uint32Array(4),m=new Int32Array(4),y=null,_=null,v=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1;this._outputColorSpace=hn;let L=0,b=0,S=null,I=-1,U=null,D=new Nt,V=new Nt,O=null,W=new tt(0),Q=0,B=t.width,se=t.height,re=1,Le=null,Ne=null,et=new Nt(0,0,B,se),nt=new Nt(0,0,B,se),at=!1,X=new ar,ne=!1,xe=!1,Fe=new Tt,De=new $,ze=new Nt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ge(){return S===null?re:1}let R=n;function Ce(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",ie,!1),t.addEventListener("webglcontextcreationerror",Be,!1),R===null){let z="webgl2";if(R=Ce(z,E),R===null)throw Ce(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw E("WebGLRenderer: "+E.message),E}let Ae,le,ee,Ue,he,We,C,M,k,J,K,H,ue,te,ve,Re,ae,ce,Xe,He,oe,je,N,_e;function fe(){Ae=new $m(R),Ae.init(),je=new Ag(R,Ae),le=new km(R,Ae,e,je),ee=new wg(R,Ae),le.reversedDepthBuffer&&u&&ee.buffers.depth.setReversed(!0),Ue=new jm(R),he=new ug,We=new Tg(R,Ae,ee,he,le,je,Ue),C=new Gm(w),M=new Zm(w),k=new np(R),N=new Bm(R,k),J=new Jm(R,k,Ue,N),K=new ex(R,J,k,Ue),Xe=new Qm(R,le,We),Re=new Vm(he),H=new hg(w,C,M,Ae,le,N,Re),ue=new Ig(w,he),te=new dg,ve=new vg(Ae),ce=new Om(w,C,M,ee,K,d,c),ae=new Mg(w,K,le),_e=new Pg(R,Ue,le,ee),He=new zm(R,Ae,Ue),oe=new Km(R,Ae,Ue),Ue.programs=H.programs,w.capabilities=le,w.extensions=Ae,w.properties=he,w.renderLists=te,w.shadowMap=ae,w.state=ee,w.info=Ue}fe();let me=new Zl(w,R);this.xr=me,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=Ae.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ae.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(E){E!==void 0&&(re=E,this.setSize(B,se,!1))},this.getSize=function(E){return E.set(B,se)},this.setSize=function(E,z,q=!0){if(me.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,se=z,t.width=Math.floor(E*re),t.height=Math.floor(z*re),q===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(B*re,se*re).floor()},this.setDrawingBufferSize=function(E,z,q){B=E,se=z,re=q,t.width=Math.floor(E*q),t.height=Math.floor(z*q),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(et)},this.setViewport=function(E,z,q,Z){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,z,q,Z),ee.viewport(D.copy(et).multiplyScalar(re).round())},this.getScissor=function(E){return E.copy(nt)},this.setScissor=function(E,z,q,Z){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,z,q,Z),ee.scissor(V.copy(nt).multiplyScalar(re).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(E){ee.setScissorTest(at=E)},this.setOpaqueSort=function(E){Le=E},this.setTransparentSort=function(E){Ne=E},this.getClearColor=function(E){return E.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,q=!0){let Z=0;if(E){let G=!1;if(S!==null){let pe=S.texture.format;G=p.has(pe)}if(G){let pe=S.texture.type,Te=g.has(pe),Oe=ce.getClearColor(),Ie=ce.getClearAlpha(),$e=Oe.r,Qe=Oe.g,qe=Oe.b;Te?(x[0]=$e,x[1]=Qe,x[2]=qe,x[3]=Ie,R.clearBufferuiv(R.COLOR,0,x)):(m[0]=$e,m[1]=Qe,m[2]=qe,m[3]=Ie,R.clearBufferiv(R.COLOR,0,m))}else Z|=R.COLOR_BUFFER_BIT}z&&(Z|=R.DEPTH_BUFFER_BIT),q&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",ie,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ce.dispose(),te.dispose(),ve.dispose(),he.dispose(),C.dispose(),M.dispose(),K.dispose(),N.dispose(),_e.dispose(),H.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ps),me.removeEventListener("sessionend",In),Zn.stop()};function de(E){E.preventDefault(),Il("WebGLRenderer: Context Lost."),P=!0}function ie(){Il("WebGLRenderer: Context Restored."),P=!1;let E=Ue.autoReset,z=ae.enabled,q=ae.autoUpdate,Z=ae.needsUpdate,G=ae.type;fe(),Ue.autoReset=E,ae.enabled=z,ae.autoUpdate=q,ae.needsUpdate=Z,ae.type=G}function Be(E){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ke(E){let z=E.target;z.removeEventListener("dispose",ke),bt(z)}function bt(E){mt(E),he.remove(E)}function mt(E){let z=he.get(E).programs;z!==void 0&&(z.forEach(function(q){H.releaseProgram(q)}),E.isShaderMaterial&&H.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,q,Z,G,pe){z===null&&(z=Se);let Te=G.isMesh&&G.matrixWorld.determinant()<0,Oe=Rc(E,z,q,Z,G);ee.setMaterial(Z,Te);let Ie=q.index,$e=1;if(Z.wireframe===!0){if(Ie=J.getWireframeAttribute(q),Ie===void 0)return;$e=2}let Qe=q.drawRange,qe=q.attributes.position,ut=Qe.start*$e,_t=(Qe.start+Qe.count)*$e;pe!==null&&(ut=Math.max(ut,pe.start*$e),_t=Math.min(_t,(pe.start+pe.count)*$e)),Ie!==null?(ut=Math.max(ut,0),_t=Math.min(_t,Ie.count)):qe!=null&&(ut=Math.max(ut,0),_t=Math.min(_t,qe.count));let Mt=_t-ut;if(Mt<0||Mt===1/0)return;N.setup(G,Z,Oe,q,Ie);let Lt,St=He;if(Ie!==null&&(Lt=k.get(Ie),St=oe,St.setIndex(Lt)),G.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*Ge()),St.setMode(R.LINES)):St.setMode(R.TRIANGLES);else if(G.isLine){let Ze=Z.linewidth;Ze===void 0&&(Ze=1),ee.setLineWidth(Ze*Ge()),G.isLineSegments?St.setMode(R.LINES):G.isLineLoop?St.setMode(R.LINE_LOOP):St.setMode(R.LINE_STRIP)}else G.isPoints?St.setMode(R.POINTS):G.isSprite&&St.setMode(R.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)tr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ze=G._multiDrawStarts,Et=G._multiDrawCounts,Je=G._multiDrawCount,Bt=Ie?k.get(Ie).bytesPerElement:1,kn=he.get(Z).currentProgram.getUniforms();for(let jt=0;jt<Je;jt++)kn.setValue(R,"_gl_DrawID",jt),St.render(Ze[jt]/Bt,Et[jt])}else if(G.isInstancedMesh)St.renderInstances(ut,Mt,G.count);else if(q.isInstancedBufferGeometry){let Ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,Ze);St.renderInstances(ut,Mt,Et)}else St.render(ut,Mt)};function Sn(E,z,q){E.transparent===!0&&E.side===It&&E.forceSinglePass===!1?(E.side=Mn,E.needsUpdate=!0,Us(E,z,q),E.side=Ri,E.needsUpdate=!0,Us(E,z,q),E.side=It):Us(E,z,q)}this.compile=function(E,z,q=null){q===null&&(q=E),_=ve.get(q),_.init(z),A.push(_),q.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),E!==q&&E.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights();let Z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pe=G.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){let Oe=pe[Te];Sn(Oe,q,G),Z.add(Oe)}else Sn(pe,q,G),Z.add(pe)}),_=A.pop(),Z},this.compileAsync=function(E,z,q=null){let Z=this.compile(E,z,q);return new Promise(G=>{function pe(){if(Z.forEach(function(Te){he.get(Te).currentProgram.isReady()&&Z.delete(Te)}),Z.size===0){G(E);return}setTimeout(pe,10)}Ae.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let wn=null;function Ma(E){wn&&wn(E)}function Ps(){Zn.stop()}function In(){Zn.start()}let Zn=new rf;Zn.setAnimationLoop(Ma),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(E){wn=E,me.setAnimationLoop(E),E===null?Zn.stop():Zn.start()},me.addEventListener("sessionstart",Ps),me.addEventListener("sessionend",In),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,z,S),_=ve.get(E,A.length),_.init(z),A.push(_),Fe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),X.setFromProjectionMatrix(Fe,ti,z.reversedDepth),xe=this.localClippingEnabled,ne=Re.init(this.clippingPlanes,xe),y=te.get(E,v.length),y.init(),v.push(y),me.enabled===!0&&me.isPresenting===!0){let pe=w.xr.getDepthSensingMesh();pe!==null&&br(pe,z,-1/0,w.sortObjects)}br(E,z,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(Le,Ne),we=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,we&&ce.addToRenderList(y,E),this.info.render.frame++,ne===!0&&Re.beginShadows();let q=_.state.shadowsArray;ae.render(q,E,z),ne===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=y.opaque,G=y.transmissive;if(_.setupLights(),z.isArrayCamera){let pe=z.cameras;if(G.length>0)for(let Te=0,Oe=pe.length;Te<Oe;Te++){let Ie=pe[Te];Ds(Z,G,E,Ie)}we&&ce.render(E);for(let Te=0,Oe=pe.length;Te<Oe;Te++){let Ie=pe[Te];bi(y,E,Ie,Ie.viewport)}}else G.length>0&&Ds(Z,G,E,z),we&&ce.render(E),bi(y,E,z);S!==null&&b===0&&(We.updateMultisampleRenderTarget(S),We.updateRenderTargetMipmap(S)),E.isScene===!0&&E.onAfterRender(w,E,z),N.resetDefaultState(),I=-1,U=null,A.pop(),A.length>0?(_=A[A.length-1],ne===!0&&Re.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?y=v[v.length-1]:y=null};function br(E,z,q,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){Z&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Fe);let Te=K.update(E),Oe=E.material;Oe.visible&&y.push(E,Te,Oe,q,ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){let Te=K.update(E),Oe=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ze.copy(Te.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(Fe)),Array.isArray(Oe)){let Ie=Te.groups;for(let $e=0,Qe=Ie.length;$e<Qe;$e++){let qe=Ie[$e],ut=Oe[qe.materialIndex];ut&&ut.visible&&y.push(E,Te,ut,q,ze.z,qe)}}else Oe.visible&&y.push(E,Te,Oe,q,ze.z,null)}}let pe=E.children;for(let Te=0,Oe=pe.length;Te<Oe;Te++)br(pe[Te],z,q,Z)}function bi(E,z,q,Z){let{opaque:G,transmissive:pe,transparent:Te}=E;_.setupLightsView(q),ne===!0&&Re.setGlobalState(w.clippingPlanes,q),Z&&ee.viewport(D.copy(Z)),G.length>0&&ki(G,z,q),pe.length>0&&ki(pe,z,q),Te.length>0&&ki(Te,z,q),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Ds(E,z,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[Z.id]===void 0&&(_.state.transmissionRenderTarget[Z.id]=new Ln(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?si:Fn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let pe=_.state.transmissionRenderTarget[Z.id],Te=Z.viewport||D;pe.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let Oe=w.getRenderTarget(),Ie=w.getActiveCubeFace(),$e=w.getActiveMipmapLevel();w.setRenderTarget(pe),w.getClearColor(W),Q=w.getClearAlpha(),Q<1&&w.setClearColor(16777215,.5),w.clear(),we&&ce.render(q);let Qe=w.toneMapping;w.toneMapping=Fi;let qe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),_.setupLightsView(Z),ne===!0&&Re.setGlobalState(w.clippingPlanes,Z),ki(E,q,Z),We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let _t=0,Mt=z.length;_t<Mt;_t++){let Lt=z[_t],{object:St,geometry:Ze,material:Et,group:Je}=Lt;if(Et.side===It&&St.layers.test(Z.layers)){let Bt=Et.side;Et.side=Mn,Et.needsUpdate=!0,Ls(St,q,Z,Ze,Et,Je),Et.side=Bt,Et.needsUpdate=!0,ut=!0}}ut===!0&&(We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe))}w.setRenderTarget(Oe,Ie,$e),w.setClearColor(W,Q),qe!==void 0&&(Z.viewport=qe),w.toneMapping=Qe}function ki(E,z,q){let Z=z.isScene===!0?z.overrideMaterial:null;for(let G=0,pe=E.length;G<pe;G++){let Te=E[G],{object:Oe,geometry:Ie,group:$e}=Te,Qe=Te.material;Qe.allowOverride===!0&&Z!==null&&(Qe=Z),Oe.layers.test(q.layers)&&Ls(Oe,z,q,Ie,Qe,$e)}}function Ls(E,z,q,Z,G,pe){E.onBeforeRender(w,z,q,Z,G,pe),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(w,z,q,Z,E,pe),G.transparent===!0&&G.side===It&&G.forceSinglePass===!1?(G.side=Mn,G.needsUpdate=!0,w.renderBufferDirect(q,z,Z,G,E,pe),G.side=Ri,G.needsUpdate=!0,w.renderBufferDirect(q,z,Z,G,E,pe),G.side=It):w.renderBufferDirect(q,z,Z,G,E,pe),E.onAfterRender(w,z,q,Z,G,pe)}function Us(E,z,q){z.isScene!==!0&&(z=Se);let Z=he.get(E),G=_.state.lights,pe=_.state.shadowsArray,Te=G.state.version,Oe=H.getParameters(E,G.state,pe,z,q),Ie=H.getProgramCacheKey(Oe),$e=Z.programs;Z.environment=E.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(E.isMeshStandardMaterial?M:C).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",ke),$e=new Map,Z.programs=$e);let Qe=$e.get(Ie);if(Qe!==void 0){if(Z.currentProgram===Qe&&Z.lightsStateVersion===Te)return Sa(E,Oe),Qe}else Oe.uniforms=H.getUniforms(E),E.onBeforeCompile(Oe,w),Qe=H.acquireProgram(Oe,Ie),$e.set(Ie,Qe),Z.uniforms=Oe.uniforms;let qe=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qe.clippingPlanes=Re.uniform),Sa(E,Oe),Z.needsLights=_n(E),Z.lightsStateVersion=Te,Z.needsLights&&(qe.ambientLightColor.value=G.state.ambient,qe.lightProbe.value=G.state.probe,qe.directionalLights.value=G.state.directional,qe.directionalLightShadows.value=G.state.directionalShadow,qe.spotLights.value=G.state.spot,qe.spotLightShadows.value=G.state.spotShadow,qe.rectAreaLights.value=G.state.rectArea,qe.ltc_1.value=G.state.rectAreaLTC1,qe.ltc_2.value=G.state.rectAreaLTC2,qe.pointLights.value=G.state.point,qe.pointLightShadows.value=G.state.pointShadow,qe.hemisphereLights.value=G.state.hemi,qe.directionalShadowMap.value=G.state.directionalShadowMap,qe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,qe.spotShadowMap.value=G.state.spotShadowMap,qe.spotLightMatrix.value=G.state.spotLightMatrix,qe.spotLightMap.value=G.state.spotLightMap,qe.pointShadowMap.value=G.state.pointShadowMap,qe.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Qe,Z.uniformsList=null,Qe}function Mr(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=mr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Sa(E,z){let q=he.get(E);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Rc(E,z,q,Z,G){z.isScene!==!0&&(z=Se),We.resetTextureUnits();let pe=z.fog,Te=Z.isMeshStandardMaterial?z.environment:null,Oe=S===null?w.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ii,Ie=(Z.isMeshStandardMaterial?M:C).get(Z.envMap||Te),$e=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qe=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),qe=!!q.morphAttributes.position,ut=!!q.morphAttributes.normal,_t=!!q.morphAttributes.color,Mt=Fi;Z.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Mt=w.toneMapping);let Lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=Lt!==void 0?Lt.length:0,Ze=he.get(Z),Et=_.state.lights;if(ne===!0&&(xe===!0||E!==U)){let cn=E===U&&Z.id===I;Re.setState(Z,E,cn)}let Je=!1;Z.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Et.state.version||Ze.outputColorSpace!==Oe||G.isBatchedMesh&&Ze.batching===!1||!G.isBatchedMesh&&Ze.batching===!0||G.isBatchedMesh&&Ze.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ze.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ze.instancing===!1||!G.isInstancedMesh&&Ze.instancing===!0||G.isSkinnedMesh&&Ze.skinning===!1||!G.isSkinnedMesh&&Ze.skinning===!0||G.isInstancedMesh&&Ze.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ze.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ze.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ze.instancingMorph===!1&&G.morphTexture!==null||Ze.envMap!==Ie||Z.fog===!0&&Ze.fog!==pe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Re.numPlanes||Ze.numIntersection!==Re.numIntersection)||Ze.vertexAlphas!==$e||Ze.vertexTangents!==Qe||Ze.morphTargets!==qe||Ze.morphNormals!==ut||Ze.morphColors!==_t||Ze.toneMapping!==Mt||Ze.morphTargetsCount!==St)&&(Je=!0):(Je=!0,Ze.__version=Z.version);let Bt=Ze.currentProgram;Je===!0&&(Bt=Us(Z,z,G));let kn=!1,jt=!1,$n=!1,vt=Bt.getUniforms(),Ht=Ze.uniforms;if(ee.useProgram(Bt.program)&&(kn=!0,jt=!0,$n=!0),Z.id!==I&&(I=Z.id,jt=!0),kn||U!==E){ee.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(R,"projectionMatrix",E.projectionMatrix),vt.setValue(R,"viewMatrix",E.matrixWorldInverse);let ln=vt.map.cameraPosition;ln!==void 0&&ln.setValue(R,De.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&vt.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&vt.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),U!==E&&(U=E,jt=!0,$n=!0)}if(G.isSkinnedMesh){vt.setOptional(R,G,"bindMatrix"),vt.setOptional(R,G,"bindMatrixInverse");let cn=G.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),vt.setValue(R,"boneTexture",cn.boneTexture,We))}G.isBatchedMesh&&(vt.setOptional(R,G,"batchingTexture"),vt.setValue(R,"batchingTexture",G._matricesTexture,We),vt.setOptional(R,G,"batchingIdTexture"),vt.setValue(R,"batchingIdTexture",G._indirectTexture,We),vt.setOptional(R,G,"batchingColorTexture"),G._colorsTexture!==null&&vt.setValue(R,"batchingColorTexture",G._colorsTexture,We));let yn=q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Xe.update(G,q,Bt),(jt||Ze.receiveShadow!==G.receiveShadow)&&(Ze.receiveShadow=G.receiveShadow,vt.setValue(R,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Ht.envMap.value=Ie,Ht.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(Ht.envMapIntensity.value=z.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=Lg()),jt&&(vt.setValue(R,"toneMappingExposure",w.toneMappingExposure),Ze.needsLights&&Kt(Ht,$n),pe&&Z.fog===!0&&ue.refreshFogUniforms(Ht,pe),ue.refreshMaterialUniforms(Ht,Z,re,se,_.state.transmissionRenderTarget[E.id]),mr.upload(R,Mr(Ze),Ht,We)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(mr.upload(R,Mr(Ze),Ht,We),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&vt.setValue(R,"center",G.center),vt.setValue(R,"modelViewMatrix",G.modelViewMatrix),vt.setValue(R,"normalMatrix",G.normalMatrix),vt.setValue(R,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let cn=Z.uniformsGroups;for(let ln=0,ss=cn.length;ln<ss;ln++){let li=cn[ln];_e.update(li,Bt),_e.bind(li,Bt)}}return Bt}function Kt(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function _n(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(E,z,q){let Z=he.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),he.get(E.texture).__webglTexture=z,he.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let q=he.get(E);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0};let zn=R.createFramebuffer();this.setRenderTarget=function(E,z=0,q=0){S=E,L=z,b=q;let Z=!0,G=null,pe=!1,Te=!1;if(E){let Ie=he.get(E);if(Ie.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(Ie.__webglFramebuffer===void 0)We.setupRenderTarget(E);else if(Ie.__hasExternalTextures)We.rebindTextures(E,he.get(E.texture).__webglTexture,he.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qe=E.depthTexture;if(Ie.__boundDepthTexture!==qe){if(qe!==null&&he.has(qe)&&(E.width!==qe.image.width||E.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(E)}}let $e=E.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Te=!0);let Qe=he.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qe[z])?G=Qe[z][q]:G=Qe[z],pe=!0):E.samples>0&&We.useMultisampledRTT(E)===!1?G=he.get(E).__webglMultisampledFramebuffer:Array.isArray(Qe)?G=Qe[q]:G=Qe,D.copy(E.viewport),V.copy(E.scissor),O=E.scissorTest}else D.copy(et).multiplyScalar(re).floor(),V.copy(nt).multiplyScalar(re).floor(),O=at;if(q!==0&&(G=zn),ee.bindFramebuffer(R.FRAMEBUFFER,G)&&Z&&ee.drawBuffers(E,G),ee.viewport(D),ee.scissor(V),ee.setScissorTest(O),pe){let Ie=he.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ie.__webglTexture,q)}else if(Te){let Ie=z;for(let $e=0;$e<E.textures.length;$e++){let Qe=he.get(E.textures[$e]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+$e,Qe.__webglTexture,q,Ie)}}else if(E!==null&&q!==0){let Ie=he.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ie.__webglTexture,q)}I=-1},this.readRenderTargetPixels=function(E,z,q,Z,G,pe,Te,Oe=0){if(!(E&&E.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=he.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie){ee.bindFramebuffer(R.FRAMEBUFFER,Ie);try{let $e=E.textures[Oe],Qe=$e.format,qe=$e.type;if(!le.textureFormatReadable(Qe)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(qe)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&q>=0&&q<=E.height-G&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Oe),R.readPixels(z,q,Z,G,je.convert(Qe),je.convert(qe),pe))}finally{let $e=S!==null?he.get(S).__webglFramebuffer:null;ee.bindFramebuffer(R.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(E,z,q,Z,G,pe,Te,Oe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=he.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie)if(z>=0&&z<=E.width-Z&&q>=0&&q<=E.height-G){ee.bindFramebuffer(R.FRAMEBUFFER,Ie);let $e=E.textures[Oe],Qe=$e.format,qe=$e.type;if(!le.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ut),R.bufferData(R.PIXEL_PACK_BUFFER,pe.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Oe),R.readPixels(z,q,Z,G,je.convert(Qe),je.convert(qe),0);let _t=S!==null?he.get(S).__webglFramebuffer:null;ee.bindFramebuffer(R.FRAMEBUFFER,_t);let Mt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Cu(R,Mt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pe),R.deleteBuffer(ut),R.deleteSync(Mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,q=0){let Z=Math.pow(2,-q),G=Math.floor(E.image.width*Z),pe=Math.floor(E.image.height*Z),Te=z!==null?z.x:0,Oe=z!==null?z.y:0;We.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,Te,Oe,G,pe),ee.unbindTexture()};let vn=R.createFramebuffer(),Ic=R.createFramebuffer();this.copyTextureToTexture=function(E,z,q=null,Z=null,G=0,pe=null){pe===null&&(G!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=G,G=0):pe=0);let Te,Oe,Ie,$e,Qe,qe,ut,_t,Mt,Lt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(q!==null)Te=q.max.x-q.min.x,Oe=q.max.y-q.min.y,Ie=q.isBox3?q.max.z-q.min.z:1,$e=q.min.x,Qe=q.min.y,qe=q.isBox3?q.min.z:0;else{let yn=Math.pow(2,-G);Te=Math.floor(Lt.width*yn),Oe=Math.floor(Lt.height*yn),E.isDataArrayTexture?Ie=Lt.depth:E.isData3DTexture?Ie=Math.floor(Lt.depth*yn):Ie=1,$e=0,Qe=0,qe=0}Z!==null?(ut=Z.x,_t=Z.y,Mt=Z.z):(ut=0,_t=0,Mt=0);let St=je.convert(z.format),Ze=je.convert(z.type),Et;z.isData3DTexture?(We.setTexture3D(z,0),Et=R.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(We.setTexture2DArray(z,0),Et=R.TEXTURE_2D_ARRAY):(We.setTexture2D(z,0),Et=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);let Je=R.getParameter(R.UNPACK_ROW_LENGTH),Bt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),kn=R.getParameter(R.UNPACK_SKIP_PIXELS),jt=R.getParameter(R.UNPACK_SKIP_ROWS),$n=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Lt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Lt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,$e),R.pixelStorei(R.UNPACK_SKIP_ROWS,Qe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,qe);let vt=E.isDataArrayTexture||E.isData3DTexture,Ht=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let yn=he.get(E),cn=he.get(z),ln=he.get(yn.__renderTarget),ss=he.get(cn.__renderTarget);ee.bindFramebuffer(R.READ_FRAMEBUFFER,ln.__webglFramebuffer),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,ss.__webglFramebuffer);for(let li=0;li<Ie;li++)vt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,he.get(E).__webglTexture,G,qe+li),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,he.get(z).__webglTexture,pe,Mt+li)),R.blitFramebuffer($e,Qe,Te,Oe,ut,_t,Te,Oe,R.DEPTH_BUFFER_BIT,R.NEAREST);ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||he.has(E)){let yn=he.get(E),cn=he.get(z);ee.bindFramebuffer(R.READ_FRAMEBUFFER,vn),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ic);for(let ln=0;ln<Ie;ln++)vt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yn.__webglTexture,G,qe+ln):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,yn.__webglTexture,G),Ht?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,cn.__webglTexture,pe,Mt+ln):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,cn.__webglTexture,pe),G!==0?R.blitFramebuffer($e,Qe,Te,Oe,ut,_t,Te,Oe,R.COLOR_BUFFER_BIT,R.NEAREST):Ht?R.copyTexSubImage3D(Et,pe,ut,_t,Mt+ln,$e,Qe,Te,Oe):R.copyTexSubImage2D(Et,pe,ut,_t,$e,Qe,Te,Oe);ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ht?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Et,pe,ut,_t,Mt,Te,Oe,Ie,St,Ze,Lt.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(Et,pe,ut,_t,Mt,Te,Oe,Ie,St,Lt.data):R.texSubImage3D(Et,pe,ut,_t,Mt,Te,Oe,Ie,St,Ze,Lt):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,pe,ut,_t,Te,Oe,St,Ze,Lt.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,pe,ut,_t,Lt.width,Lt.height,St,Lt.data):R.texSubImage2D(R.TEXTURE_2D,pe,ut,_t,Te,Oe,St,Ze,Lt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Je),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Bt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,kn),R.pixelStorei(R.UNPACK_SKIP_ROWS,jt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$n),pe===0&&z.generateMipmaps&&R.generateMipmap(Et),ee.unbindTexture()},this.initRenderTarget=function(E){he.get(E).__webglFramebuffer===void 0&&We.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?We.setTextureCube(E,0):E.isData3DTexture?We.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?We.setTexture2DArray(E,0):We.setTexture2D(E,0),ee.unbindTexture()},this.resetState=function(){L=0,b=0,S=null,ee.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var ai=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),ri=(i,e,t)=>i+(e-i)*t,Ot=Math.PI*2,fa=$,Gt=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296);function Bn(i,e){let t=Math.imul(i*97|0,1597334677)^Math.imul(e*89|0,3812015801);return t=Math.imul(t^t>>>16,569420461),(t^t>>>15)>>>0}var $l=new Map;function vc(i){if(typeof i!="number")return i;if(!$l.has(i)){let e=new tt(i);$l.set(i,[e.r,e.g,e.b])}return $l.get(i)}var kt=(i,e)=>vc(i).map(t=>t*e),yc=(i,e,t)=>{let n=vc(e);return vc(i).map((s,r)=>ri(s,n[r],t))};var As=[0,1,0],sn=(i,e,t=1)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],da=(i,e,t)=>[ri(i[0],e[0],t),ri(i[1],e[1],t),ri(i[2],e[2],t)];function ts(i,e,t){let n=e[0]-i[0],s=e[1]-i[1],r=e[2]-i[2],a=t[0]-i[0],o=t[1]-i[1],c=t[2]-i[2],l=s*c-r*o,h=r*a-n*c,f=n*o-s*a,u=Math.hypot(l,h,f)||1;return[l/u,h/u,f/u]}var Ft=class{constructor(){this.pos=[],this.uv=[],this.no=[],this.rgb=[],this.index=[]}vert(e,t,n,s){let r=this.pos.length/3;return this.pos.push(...e),this.uv.push(...t),this.no.push(...s),this.rgb.push(...vc(n)),r}face(e,t,n,s,r,a=[0,0,1,1],o=null,c=null){let l=o||ts(e,t,n),[h,f,u,d]=a,p=this.vert(e,[h,f],c?c[0]:r,l);this.vert(t,[u,f],c?c[1]:r,l),this.vert(n,[u,d],c?c[2]:r,l),this.index.push(p,p+1,p+2),s&&(this.vert(s,[h,d],c?c[3]:r,l),this.index.push(p,p+2,p+3))}box(e,t,n,s,r,a,o,c=1,l=0,h=!1,f=[0,0,1,1],u=null){let d=c*s*.5,p=l*s*.5,g=-l*a*.5,x=c*a*.5,m=[e-d-g,t,n-p-x],y=[e+d-g,t,n+p-x],_=[e+d+g,t,n+p+x],v=[e-d+g,t,n-p+x],A=[m[0],t+r,m[2]],w=[y[0],t+r,y[2]],P=[_[0],t+r,_[2]],L=[v[0],t+r,v[2]];this.face(y,m,A,w,o,f,[l,0,-c]),this.face(_,y,w,P,o,f,[c,0,l]),this.face(v,_,P,L,o,f,[-l,0,c]),this.face(m,v,L,A,o,f,[-c,0,-l]),this.face(A,L,P,w,u||o,f,As),h&&this.face(m,y,_,v,kt(o,.6),f,[0,-1,0])}beam(e,t,n,s,r,a=5,o=[0,0,1,1]){let c=new fa(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),l=new fa().crossVectors(c,Math.abs(c.z)<.93?new fa(0,0,1):new fa(1,0,0)).normalize(),h=new fa().crossVectors(c,l),f=(p,g,x)=>[g[0]+x*(l.x*Math.cos(p)+h.x*Math.sin(p)),g[1]+x*(l.y*Math.cos(p)+h.y*Math.sin(p)),g[2]+x*(l.z*Math.cos(p)+h.z*Math.sin(p))],u=f(0,e,n),d=f(0,t,s);for(let p=1;p<=a;p++){let g=Ot*p/a,x=f(g,e,n),m=f(g,t,s);this.face(u,x,m,d,r,o),u=x,d=m}}geometry(e=!0){let t=new Un;if(e)for(let n=0;n<this.pos.length;n+=3)this.pos[n]=this.pos[n]*.001-16.16,this.pos[n+1]*=.001,this.pos[n+2]=this.pos[n+2]*.001-16.16;return t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("normal",new $t(this.no,3)),t.setAttribute("uv",new $t(this.uv,2)),t.setAttribute("color",new $t(this.rgb,3)),t.setIndex(this.index),t}finish(e,t,n=!0,s=!0){if(!this.index.length)return;let r=new Jt(this.geometry(),t);return r.castShadow=n,r.receiveShadow=s,e.add(r),r}};function Es(i){i.removeFromParent(),i.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry&&!e.userData.shared&&e.geometry.dispose()})}var qn=320,gr,Yn=(i,e=.018,t=.018,n=.982,s=.982)=>[(i%4+e)*.25,(3-(i>>2)+t)*.25,(i%4+n)*.25,(3-(i>>2)+s)*.25];function Ug(){if(gr)return gr;let i=document.createElement("canvas");i.width=i.height=4*qn;let e=i.getContext("2d"),t=Gt(411),n=Array.from({length:256},(c,l)=>"rgb("+l+","+l+","+l+")"),s=c=>n[ai(c,0,255)|0],r=(c,l,h,f,u,d)=>{e.lineWidth=u,e.strokeStyle=s(d),e.beginPath(),e.moveTo(c,l),e.lineTo(h,f),e.stroke()},a=(c,l,h,f,u,d)=>{e.fillStyle=s(d),e.beginPath(),e.ellipse(c,l,h,f,u,0,Ot),e.fill()};function o(c,l){e.save(),e.translate(c%4*qn,(c>>2)*qn),e.beginPath(),e.rect(3,3,qn-6,qn-6),e.clip(),l(),e.restore()}for(let c of[0,1,2,3,4,8,9,10,12,15])o(c,()=>{let l=c===4,h=c===8,f=c===9,u=c>=10,d=l?70:u?47:h?30:35;e.translate(160,160);let p=[];for(let g=0;g<d;g++){let x=g*2.39996+t()*.8,m=Math.sqrt((g+t())/d),y=Math.cos(x)*m*(l?126:114),_=Math.sin(x)*m*119,v=.63*Math.sqrt(1-m*m)+.37*t(),A=(u?23:26)*(t()*.69+.68);p.push([y,_,A,v]);let w=y*.51+t()*30-15,P=(_+99)*.44;r(0,94,w,P,t()*2.6+1.17,95),r(w,P,y,_,1.6,134)}p.sort((g,x)=>g[3]-x[3]);for(let[g,x,m,y]of p){let _=141+67*y;h||a(g,x,m*.48,m*.41,0,_*.69);let v=l?50:u?32:h?41:65;for(let A=0;A<v;A++){let w=t()*Ot,P=Math.sqrt(t()),L=Math.cos(w)*P,b=Math.sin(w)*P,S=_+t()*110-26*P-42*b-18*L-28,I=(l?4.65:h?10:f?8.6:6.12)*(.52+t()*.95),U=I*(h?.219:f?.41:.26+t()*.34),D=h?1.29-L*.89+t()*.64:w+t()-.5,V=g+L*m,O=x+b*m;a(V,O,I,U,D,S),A%4===0&&a(V,O,I*.88,U*.29,D,S*1.28),c===12&&A%7===0&&y>.38&&(e.fillStyle=t()<.65?"#ff947b":"#ffcd6a",e.beginPath(),e.arc(V+2,O-3,4.6+t()*3.3,0,Ot),e.fill())}}});o(5,()=>{e.translate(160,0),r(0,320,0,7,8,171);for(let c=0;c<59;c++){let l=(c+t()*.47)/59;for(let h of[-1,1]){if(t()<.054)continue;let f=312-l*297+t()*2.45,u=h*(33+110*Math.pow(Math.sin(Math.PI*l),.62))*(.76+t()*.28),d=Math.min(f-7,21+39*l+t()*23),p=(t()-.6)*23,g=145+t()*111,x=u*(.84+t()*.15);e.beginPath(),e.moveTo(0,f+3.1),e.quadraticCurveTo(u*.66,f-d*.45+p,x,f-d),e.quadraticCurveTo(u*.56,f-d*.46+p-5.5,0,f-2.7),e.fillStyle=s(g),e.fill(),e.beginPath(),e.moveTo(0,f),e.quadraticCurveTo(u*.61,f-d*.46+p-3,x,f-d),e.strokeStyle=s(g*.63),e.lineWidth=1.3,e.stroke()}}r(0,320,0,16,3,238)}),o(6,()=>{e.translate(160,0),r(0,qn,0,4,8,110);for(let c=0;c<49;c++)for(let l of[-1,1]){let h=qn-22-c*5.8,f=l*(125-c*1.9)*(.72+t()*.38);r(0,h,f,h-23,4,130);for(let u=0;u<50;u++){let d=t();r(f*d,h-d*23,f*d+l*(3+t()*15),h-d*23-t()*17,2+t()*4,133+t()*118)}}}),o(13,()=>{r(160,319,160,168,10,184);for(let c=0;c<43;c++){let l=-1.62+c*.077,h=128+t()*20-13*Math.abs(l),f=(d,p)=>[160+Math.sin(d)*p,164-Math.cos(d)*p],u=f(l,h);e.fillStyle=s(134+t()*103),e.beginPath(),e.moveTo(160,178);for(let d of[f(l-.053,h*.74),u,f(l+.05,h*.64)])e.lineTo(...d);e.fill(),r(160,175,...u,1.73,241),t()<.38&&r(...u,u[0]+Math.sin(l)*6,u[1]+17+t()*21,1.8,158)}});for(let c of[7,14])o(c,()=>{e.fillStyle=s(212),e.fillRect(0,0,qn,qn);for(let l=0;l<2700;l++){let h=t()*qn,f=t()*qn;r(h,f,h+t()*9-4,f+4+t()*24,1+t()*5,161+t()*91)}if(c===14)for(let l=0;l<18;l++){let h=qn*l/18;for(let f=0;f<13;f++){let u=f*25,d=4*Math.sin(f*.41+l);r(u,h+d,u+26,h+d+2,4,111+t()*42),r(u,h+d+3,u+24,h+d+5,2,240)}}});return o(11,()=>{for(let c=0;c<157;c++){let l=(t()-.5)*2,h=160+l*(52+t()*92),f=19+l*l*144+t()*113,u=160+l*62,d=269-t()*104;if(e.beginPath(),e.moveTo(u,319),e.quadraticCurveTo(u,d,h,f),e.quadraticCurveTo(u+6+t()*4,d,u+4,319),e.fillStyle=s(117+t()*127),e.fill(),c%4===0)for(let p=0;p<8;p++)a(h-l*p*2.4,f+3*p,6,1.85,-1.57+l*.7+(p%2-.5)*.81,200+t()*54)}}),gr=new ni(i),gr.colorSpace=hn,gr.anisotropy=4,gr}function Jl(i,e=!1){let t=new un({map:Ug(),side:It,alphaTest:.32,alphaToCoverage:!0,vertexColors:!0});return t.shadowSide=It,t.customProgramCacheKey=()=>e?"understory":"canopy",t.onBeforeCompile=n=>{n.uniforms.gust=i,n.vertexShader=`uniform vec2 gust;
varying float blade;
`+n.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
            blade=float(!((uv.x>.75 && uv.y>.5 && uv.y<.75) || (uv.x>.5 && uv.x<.75 && uv.y<.25)));
            vColor.xyz=mix(color,vColor.xyz,blade);
        `).replace("#include <begin_vertex>",`#include <begin_vertex>
            float phase=instanceMatrix[3].x*143.+instanceMatrix[3].z*102.;
            float stiffness=position.y*position.y*${e?"3.27":"1.0"};
            transformed.x+=stiffness*(.018*gust.x+.009*sin(phase+gust.y*1.94));
            transformed.z+=stiffness*.009*cos(phase+gust.y*2.64);
            transformed.y+=stiffness*blade*.0028*sin(phase+position.z*7.+gust.y*3.9);
        `),n.fragmentShader=`varying float blade;
`+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            ${e?`float blossom=smoothstep(.23,.48,sampledDiffuseColor.r-sampledDiffuseColor.g);
            diffuseColor.rgb=mix(diffuseColor.rgb,sampledDiffuseColor.rgb*.81,blossom);`:""}
        `).replace("#include <normal_fragment_begin>",rt.normal_fragment_begin.replace("normal *= faceDirection;","")).replace("#include <lights_lambert_pars_fragment>",rt.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
                float trans=pow(max(0.,dot(-directLight.direction,geometryViewDir)),4.);
                float rim=max(0.,dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
                vec3 scattering=vec3(1.13,1.,.56)*(.091+.29*trans)*(1.-dotNL*.75);
                vec3 irradiance = directLight.color*(dotNL+blade*scattering);
                reflectedLight.directSpecular+=directLight.color*(.009*blade*pow(rim,21.)*dotNL);
            `)).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*blade*${e?".274":".087"};
            #include <opaque_fragment>`)},t}var Bi={value:new ot},Ng,Fg;function Kl(){return Fg??=Jl(Bi)}function hf(i){return Ng??=[jl(0,517,i),Kl()]}function jl(i,e,t){let n=new Ft,s=Gt(e),r=!t&&e%3===0,a=t?1.237:.854,o=t?.07:s()*.39+.095,c=p=>[o*p*(.23+.77*p),a*p,-.1*Math.sin(p*3.1)],l=[.39,.31,.238],h=Yn(14,.056,.06,.944,.94);if(t){let p=t.attributes.position;for(let g=0;g<504;g+=3){let x=[],m=[];for(let v=g;v<g+3;v++){let A=p.getY(v)/a,w=c(A),P=1.31+.62*(1-A)**6+.84*A**8;x.push([w[0]+p.getX(v)*P,w[1],w[2]+p.getZ(v)*P]);let L=Math.floor(g/84),b=Math.atan2(p.getZ(v),p.getX(v));m.push([.625+Math.sin(b*2+.4)*.105,.024+.201*ai(A*6-L)])}let y=ts(...x),_=n.pos.length/3;x.forEach((v,A)=>n.vert(v,m[A],l,y)),n.index.push(_,_+1,_+2)}}else{let p=[7,4,2,1][i],g=x=>(r?.045:.065)+.064*(1-x)**7+.019*x**6;for(let x=0;x<p;x++){let m=x/p,y=(x+1)/p;n.beam(c(x?m:-.03),c(y),g(m),g(y),l,i===0?8:5,h)}}let f=c(1);i<2&&(n.beam(c(.914),c(.967),.075,.123,[.184,.112,.053],8,h),n.beam(c(.967),f,.13,.084,[.224,.137,.076],8,h));let u=(r?[37,24,16,10]:[43,28,18,10])[i],d=[7,4,3,2][i];for(let p=0;p<u;p++){let g=(p+s()*.65)/u,x=p*2.39996+s()*.35,m=g>.808,y=(r?.76:1)*(.83+.33*s())*(m?.68:1),_=y*(t?.279:.215),v=(r?.264:.157)*(.78+.49*s())*(i>1?1.34:1),A=[-Math.sin(x),0,Math.cos(x)],w=1.35-g*2.07+.315*s(),P=(r?.69:1.38)*(.76+s()*.49+.23*g),L=s()-.5,b=m?[1.13,.618,.467]:g>.706?[.99,.945,.78]:[.83+s()*.28,1,.82+s()*.55],S=(1.13-.46*g)*(.68+.59*s());for(let I=0;I<=d;I++){let U=I/d,D=w-P*U,V=(Math.sin(w)-Math.sin(D))*y/P,O=(Math.cos(D)-Math.cos(w))*_/P,W=sn([f[0]+Math.cos(x)*V,f[1]+O-g*.025,f[2]+Math.sin(x)*V],A,L*U*U*.28),Q=kt(b,S*(.42+U*.86+.29*Math.sin(U*3)));for(let B of[-1,0,1]){let se=sn(W,A,v*B);se[1]-=Math.abs(B)*(.022+.012*U+B*.048*L*U);let re=sn([-Math.sin(D)*Math.cos(x),Math.cos(D)*1.88+.27,-Math.sin(D)*Math.sin(x)],A,.4*B+L*U),Le=Yn(r?13:5),Ne=ri(Le[0],Le[2],.5+.5*B),et=n.vert(se,[Ne,ri(Le[1],Le[3],U)],B?kt(Q,.82):Q,re);I&&B!==-1&&n.index.push(et-4,et-3,et,et-4,et,et-1)}}}return n.geometry(!1)}var ff,df;function uf(i,e,t,n,s,r,a,o){let c=document.createElement("canvas");c.width=e,c.height=t;let l=c.getContext("2d",{alpha:!1});l.scale(e/r,t/a),l.translate(-n,-s),l.lineCap=l.lineJoin="round";let h=new Path2D;for(let u of i){h.moveTo(...u[0]);for(let d of u)h.lineTo(...d);o&&(h.lineTo(u[u.length-1][0],s+a+1e4),h.lineTo(u[0][0],s+a+1e4),h.closePath(),l.fillStyle="white",l.fill(h))}if(o){l.clip(h);for(let u=18;u>0;u--)l.lineWidth=u*u*2.46,l.strokeStyle="rgb("+[128+Math.floor(127*u/18),0,0].join(",")+")",l.stroke(h)}else for(let u=27;u>=1;u--)l.lineWidth=u*2.5,l.strokeStyle="rgb("+[255-8*(u-1),0,0].join(",")+")",l.stroke(h);let f=new ni(c);return f.flipY=!1,f}function pf({coast:i,river:e}){ff=uf([i],2048,1024,-1e4,11e3,48e3,24e3,!0),df=uf(e,1024,4096,15400,9e3,3100,19300,!1)}function bc(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.channelMap={value:e?ff:df},s.uniforms.breeze=Bi,s.fragmentShader=`uniform sampler2D channelMap; uniform vec2 breeze;
`+s.fragmentShader},i.customProgramCacheKey=()=>n+"wet"+e,i}var ma=new Map,mf,xf=i=>[ma.get(i),mf[i]],Og=new _s({vertexColors:!0,roughness:.62,metalness:.075,side:It,envMapIntensity:.31}),Bg=new un({vertexColors:!0,side:It}),pa=new zt;function zg(){let i=new Ft;i.box(0,.037,0,1.53,.185,1.53,4338987);for(let e of[-1,1])i.box(0,.179,e*.764,1.61,.066,.078,6709850),i.box(e*.764,.179,0,.078,.066,1.45,6709850);for(let e=0;e<32;e++){let t=e*Ot/32,n=(e+1)*Ot/32,s=(a,o,c)=>[Math.cos(a)*o,c,Math.sin(a)*o],r=.728/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));for(let a of[.468,.664])i.face(s(t,a+.032,.24),s(t,a-.032,.24),s(n,a-.032,.24),s(n,a+.032,.24),5459527,void 0,[0,1,0]);i.face(s(t-.042,.48,.233),s(t+.042,.48,.233),s(t+.042,r,.233),s(t-.042,r,.233),7169111,void 0,[0,1,0])}return i.geometry(!1)}function gf(i){ma.set("Street grate",zg()),mf=i.growth,delete i.growth;let e=new tt;for(let[t,[n,s]]of Object.entries(i)){let r=new Un,a=[],o=[];for(let c=0;c<s.length;c+=4){e.setHex(s[c+3]);for(let l=0;l<3;l++){let h=s[c+l]*3,f=n[h+2]*.001;t==="Date crown"&&(c>=672?f=1.237+(f-1.237)*.285:f*=1.237/1.256),a.push(n[h]*.001,f,-n[h+1]*.001),t==="Date crown"&&c>=672?o.push(e.r*.63,e.g*.66,e.b*.86):o.push(e.r,e.g,e.b)}}r.setAttribute("position",new $t(a,3)),r.setAttribute("color",new $t(o,3)),r.computeVertexNormals(),ma.set(t,r)}}function on(i,e,t,n,s,r=0,a=1,o=a,c=a){let l=i.userData.placements??=new Map;l.has(e)||l.set(e,[]),l.get(e).push([t,n,s,r,a,o,c])}function _r(i){if(i.userData.placements){for(let[e,t]of i.userData.placements){let n=["Date crown","Wild oat","Agave"].includes(e),[s,r]=e==="Date crown"?hf(ma.get(e)):[ma.get(e),n?Bg:Og],a=new Ni(s,r,t.length);a.name=e;let o=0;for(let[c,l,h,f,u,d,p]of t)pa.position.set(c*.001-16.16,l*.001,h*.001-16.16),pa.rotation.set(0,f,0),pa.scale.set(u*.001,d*.001,p*.001),pa.updateMatrix(),e==="Date crown"&&a.setColorAt(o,new tt([8886114,8228196,7637588,8755049][Bn(c,h)%4])),a.setMatrixAt(o++,pa.matrix);a.castShadow=e!=="Wild oat",a.receiveShadow=!0,i.add(a)}delete i.userData.placements}}function _f(i,e){let t=new xn,n=(s,r,a,o=0,c=1,l=c,h=c,f=0)=>on(t,s,r,e(r,a)*1e3+f,a,o,c,l,h);n("Campanile",22197.7,8594.6,.074),n("PostHall",22207,8599,Math.PI+.074),n("Nave",17423.1,27133.5,.044,1,1,1,1.35),n("Basilica",17433.4,27151.1,.044);for(let s=0;s<34;s++)n("Arcade",22223+s*3.91,8564-s*.39,.099);for(let s=0;s<10;s++){let r=27182+s*9;for(let a of[-1,1])n("Date crown",17340+a*15,r,s,3.35,10+Math.sin(s*5+a)*1.8,3.35)}return _r(t),i.add(t),t}function vf(i,e,t){let n=(s,r,a,o,c,l=c,h=c,f=0)=>on(e,s,r,t(r,a)*1e3+f,a,o,c,l,h);for(let[s,r,a,o]of i.props)s===4&&n("Lantern",r,a,o,1,1,1,.14),s===5&&n("Slat bench",r,a,o,1,1,1,.12);for(let[s,r,a,o,c,l,h,f,u,d]of i.stripes){let p=Gt(Bn(s,r)),g=(m,y,_,v,A,w=A,P=A,L=0)=>n(m,s+y*a-_*o,r+y*o+_*a,v,A,w,P,L),x=-Math.atan2(o,a);if(h===1&&c>14)for(let m of[-1,1])g("Inlet",c*.61,m*(f*.5-.34),x+Math.PI/2,1,1,1,.074);if(h===3&&l===0&&c>5&&g("Trail board",4,f*.5+1.16,x+Math.PI/2,1),h===1&&c>13&&d&2){let m=r>26500,y=m||s>21200&&s<23200&&r<9100,_=p()>.5?1:-1;if(p()>.4&&g("Hydrant",c*.48,_*(f/2+.44),x,.9,1,.9,.15),y&&c>21)for(let v of[-1,1])for(let A=7;A<c-5;A+=13.9){if(p()<.21)continue;let w=v*(f/2+1.18);if(m&&d&32&&p()>.14){let P=3.17+p()*1.08;g("Date crown",A,w,p()*6.28,P,7.5+p()*5.5,P),g("Street grate",A,w,x,1)}else g("Planter",A,w,x,1.48,1.02,1.39,.21),g("Agave",A,w,p()*6.28,.67,.71,.71,.63)}}if(h===3||h===2)for(let m of[-1,1]){let y=f*.5+(h===3?1.1:.5);for(let _=p()*2;_<c;_+=.75+p()*2.55){let v=m*(y+p()**2*2.9),A=.28+p()*.54;g("Wild oat",_,v,p()*6.28,A,A*.9,A),p()<.091&&g("Agave",_,v+m*.85,p()*6.28,A*1.07)}}}_r(e)}var oi;function xa(){if(oi)return oi;let i=Gt(5248),e=512,t=new Uint8Array(e*e*4),n=new Float32Array(e*e);for(let s=0;s<4;s++){n.fill(0);let r=0;for(let a=[3,5,7,9][s];a<=9;a++){let o=1<<a,c=o/e,l=2**(-.52*a);r+=l;let h=new Float32Array(o*o);for(let f=0;f<h.length;f++)h[f]=i();for(let f=0;f<e;f++)for(let u=0;u<e;u++){let d=u*c|0,p=f*c|0,g=(d+1)%o,x=u*c-d,m=f*c-p,y=p*o,_=(p+1)%o*o;n[f*e+u]+=l*ri(ri(h[y+d],h[y+g],x),ri(h[_+d],h[_+g],x),m)}}for(let a=0;a<n.length;a++)t[a*4+s]=Math.round(n[a]/r*255)}return oi=new Ui(t,e,e),oi.wrapS=oi.wrapT=js,oi.generateMipmaps=!0,oi.minFilter=_i,oi.magFilter=en,oi.needsUpdate=!0,oi.anisotropy=4,oi}var kg=`
    varying vec2 local;
    varying vec3 globalPos;
    uniform sampler2D grain;
    float h21(vec2 p){
        vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        v+=dot(v,v.yzx+33.33);
        return fract((v.x+v.y)*v.z);
    }
    float rect(vec2 q, vec2 size, vec2 aa){
        vec2 f=1.-smoothstep(size-aa,size+aa,abs(q));
        return f.x*f.y;
    }
    float band(float q,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(q));}
    float seam(float q,float w,float aa){return band(fract(q+.5)-.5,w,aa);}
`;function vr(i,e,t,n="",s=!1){return i.customProgramCacheKey=()=>t+n+e,i.onBeforeCompile=r=>{r.uniforms.grain={value:xa()};let a="varying vec2 local; varying vec3 globalPos; "+(s?"varying vec4 data;":"")+`
`;r.vertexShader=(s?`attribute vec4 details;
`:"")+a+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=uv; globalPos=position; `+(s?"data=details;":"")+`
`),r.fragmentShader=kg+(s?`varying vec4 data;
`:"")+e+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t+`
`).replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)},i}var Ql=()=>new un({vertexColors:!0,side:It});function yf(){return vr(Ql(),"",`
        // Project material details in metres. x is bay index and y is floor.
        float style=data.x;
        float seed=data.y;
        vec2 cell=vec2(1./data.z,1./data.w);
        vec2 p=local*cell;
        vec2 st=fract(p);
        vec2 deriv=max(fwidth(p),vec2(.0001));
        vec2 aa=max(.46*deriv,vec2(.003));
        float vis=1.-smoothstep(.22,.84,max(deriv.x,deriv.y));
        float id=h21(floor(p)+seed);
        float col=h21(vec2(floor(p.x),seed));
        vec4 noise=texture2D(grain,local*.054+seed);
        vec4 streak=texture2D(grain,local*vec2(.108,.007)+seed*.684);
        float stucco=(.83+.16*noise.g+.118*noise.a+.045*streak.g);
        stucco*=1.-smoothstep(.48,.74,streak.r+.068*noise.b)*.162*(.48+.52*st.y);
        vec3 base=diffuseColor.rgb*stucco;
        float brick=1.-step(.45,abs(style-2.));
        float house=1.-step(.45,abs(style-1.));
        float rollup=1.-step(.45,abs(style-5.));
        float store=step(2.,style)*step(style,4.)*step(p.y,1.);
        float mission=1.-step(.45,abs(style-4.));
        float highrise=step(5.5,style);
        float weather=h21(vec2(floor(local.x/.42),seed));
        vec2 blocks=local/vec2(.39,.146);
        blocks.x+=mod(floor(blocks.y),2.)*.5;
        vec2 joints=abs(fract(blocks+.5)-.5);
        float joint=1.-smoothstep(.019,.069,max(0.,min(joints.x,joints.y)));
        base*=1.+brick*(.21*(h21(floor(blocks))-.5)+.23*joint)*(1.-smoothstep(.03,.26,deriv.y));
        base*=1.-.18*house*seam(local.y*4.5,.07,.05)*(1.-smoothstep(.03,.12,deriv.y));
        base*=mix(.44,1.,smoothstep(-.15,.78,local.y));
        base*=.96+.04*smoothstep(.02,.15,abs(st.y-.02));
        vec2 win=mix(vec2(.21+.058*col,.225),vec2(.401,.329),store);
        win=mix(win,vec2(.339,.288),highrise);
        win=mix(win,vec2(.353,.355),rollup);
        vec2 q=st-vec2(.5,.524-.046*store);
        float on=step(.06,p.y)*vis;
        if(rollup>.5)on*=step(.28,col);
        if(house>.5)on*=step(.13,col);
        float door=(1.-step(.19,abs(col-.53)))*step(p.y,1.)*step(0.,local.y);
        win.y+=door*.084;
        q.y+=door*.1;
        float radius=.245;
        if(mission>.5 && q.y>.075){
            float arc=sqrt(pow(q.x*.68,2.)+pow(q.y-.075,2.));
            q.y=max(q.y,arc+win.y-radius);
        }
        float hole=rect(q,win,aa)*on;
        float surround=rect(q,win+vec2(.037,.034),aa)*on;
        float recess=rect(q,win+.012,aa)*on;
        float under=rect(q+vec2(.013,.052),win+vec2(.037,.036),aa)*on;
        float sill=rect(q+vec2(0.,win.y+.027),vec2(win.x+.051,.022),aa)*on;
        vec3 stone=mix(vec3(.77,.704,.56),vec3(.255,.232,.205),step(.57,fract(seed*31.3)));
        base=mix(base,base*.56,under);
        base=mix(base,stone,surround);
        base=mix(base,vec3(.025,.03,.035),recess);
        base=mix(base,stone*1.04,sill);
        vec3 view=normalize(vViewPosition);
        float sheen=pow(1.-abs(dot(view,normalize(vNormal))),2.);
        float side=fract(.46+globalPos.x*15.+globalPos.z*13.+view.x*.17);
        float sky=smoothstep(.14,.92,q.y+side+view.y*.27);
        vec3 pane=mix(vec3(.012,.021,.026),vec3(.117,.2,.263),.55*sky+.12*id+.6*sheen);
        vec3 ray=reflect(-view,normalize(vNormal));
        vec3 worldReflection=ray*mat3(viewMatrix);
        vec2 ruv=(globalPos.xz+worldReflection.xz*.026)*51.;
        float reflectedTrees=texture2D(grain,ruv).g;
        float reflection=smoothstep(.197,.71,reflectedTrees-.35*worldReflection.y);
        // Project sky, trees and the opposite frontage onto the glass. Trace a
        // separate recessed room so the interior moves at the proper depth.
        float b=texture2D(grain,ruv*.138+worldReflection.xz*.37).r;
        float silhouette=smoothstep(.25,.61,b+.134*reflectedTrees+worldReflection.y*.87);
        vec3 canopy=mix(vec3(.012,.031,.024),vec3(.119,.134,.075),reflectedTrees);
        vec3 horizon=mix(canopy,vec3(.262,.37,.448),silhouette);
        vec3 sight=view*mat3(viewMatrix),wn=normalize(vNormal)*mat3(viewMatrix);
        vec2 parallax=vec2(dot(sight.xz,vec2(-wn.z,wn.x)),sight.y)/max(.22,abs(dot(wn,sight)));
        vec2 entry=(st-.5)/max(vec2(.15),win);
        vec2 back=entry-parallax*.87;
        float inRoom=rect(back,vec2(.92,.89),aa*2.);
        float shelf=band(back.y+.23,.063,aa.y*2.)*step(.41,col);
        float curtain=step(.45,id)*(.47+.36*cos(13.*back.x))*(1.-smoothstep(.04,.14,deriv.x));
        vec3 room=mix(vec3(.009,.012,.017),vec3(.052,.035,.022),id);
        room+=vec3(.15,.102,.053)*(shelf+.246*curtain);
        room=mix(vec3(.036,.027,.023)*(.41+.77*id),room,inRoom);
        float opening=step(.72,id)*rect(back+vec2(.25,-.25),vec2(.27,.37),aa*2.);
        room+=vec3(.129,.117,.079)*opening;
        pane=mix(room,horizon,.236+.29*sheen+.17*reflection);
        pane*=.84+.21*id;
        pane+=vec3(.71,.46,.29)*pow(max(dot(ray,normalize(directionalLights[0].direction)),0.),50.);
        float interior=step(.948,id)*step(.62,st.y)*step(st.y,.72);
        pane+=vec3(.49,.25,.115)*interior;
        float drape=(1.-store)*step(.73,id)*step(st.y,.7+.22*weather);
        pane=mix(pane,vec3(.26,.23,.19)*(.62+.26*weather),drape*(.52+.11*cos(local.y*21.)));
        pane*=.52+.48*smoothstep(-.01,.092,win.y-q.y);
        float mull=band(q.x,.012,aa.x);
        float rail=band(q.y-.09,.009,aa.y)*step(.42,id);
        float tall=seam(q.x*5.,.040,aa.x*3.)*store;
        pane=mix(pane,mix(stone,vec3(.024,.023,.018),step(.43,fract(seed*7.))),max(max(mull,rail),tall)*vis);
        vec3 slats=mix(vec3(.31,.305,.27),vec3(.065,.07,.074),.75*step(.37,col));
        slats*=.74+.24*cos(local.y*29.)*(1.-smoothstep(.04,.14,deriv.y));
        pane=mix(pane,slats,rollup);
        diffuseColor.rgb=mix(base,pane,hole);
        float glow=hole*(1.-rollup)*(.27+.38*sheen)*(1.-drape);
    `,"outgoingLight+=glow*pane;",!0)}function bf(){return vr(Ql(),"",`
        float materialID=data.x;
        float seed=data.y;
        vec2 p=local;
        vec2 aa=max(fwidth(p)*.5,vec2(.001));
        vec4 textureScale=texture2D(grain,p*.066+seed);
        vec4 stains=texture2D(grain,p*.014+seed*.393);
        float g=.817+.188*textureScale.r+.128*textureScale.a+.21*(stains.g-.5);
        float drain=smoothstep(.46,.59,stains.r+.045*textureScale.g);
        g*=1.-.096*drain;
        float vis=1.-smoothstep(.024,.153,max(aa.x,aa.y));
        float glint=0.;
        if(materialID<1.5){
            // Spanish S tiles. Alternate convex rolls with terracotta pans.
            vec2 u=p/vec2(.266,.382);
            float phi=6.28318*u.x;
            float ridge=sin(phi)*.15+cos(phi)*.22;
            g*=1.+(ridge+.22*(h21(floor(u)+seed)-.5)-.26*seam(u.y,.074,aa.y*1.8))*vis;
            g+=.13*(textureScale.g-.5);
            glint=pow(max(0.,cos(phi+.22)),6.)*vis*.055;
        }else if(materialID<2.5){
            vec2 u=p/vec2(.48,.246);
            u.x+=.5*mod(floor(u.y),2.);
            float shingle=h21(floor(u)+seed)-.5;
            g*=1.+vis*(.22*shingle-.21*seam(u.y,.057,aa.y*1.2)-.12*seam(u.x,.027,aa.x*1.2));
        }else if(materialID<3.5){
            float rib=seam(p.x/.52,.018,aa.x*1.3);
            g*=1.-.25*vis*rib;
            glint=.035+.07*vis*seam(p.x/.52-.05,.02,aa.x*1.3);
        }else{
            float joint=max(seam(p.x*.68,.016,aa.x*.53),seam(p.y*.138,.003,aa.y*.084));
            float pane=h21(floor(p*vec2(.68,.138))+seed);
            g*=.745+.077*pane+.197*textureScale.g-.155*joint*(1.-smoothstep(.026,.14,aa.x));
            vec2 patchUV=p*vec2(.412,.82);
            float wet=smoothstep(.48,.71,textureScale.r+stains.b*.17);
            float seal=rect(fract(patchUV)-.5,vec2(.485,.45),aa*.78);
            g*=1.-.172*step(.975,h21(floor(patchUV)))*seal-.158*wet;
            float stain=smoothstep(.384,.601,stains.b+.164*textureScale.g);
            g*=1.03-.129*stain-.06*smoothstep(.48,.54,textureScale.r);
            diffuseColor.rgb*=mix(vec3(1.),vec3(.95,.97,1.),stain);
        }
        diffuseColor.rgb*=g;
    `,`
        vec3 reflected=reflect(-normalize(vViewPosition),normal);
        vec3 key=normalize(directionalLights[0].direction);
        outgoingLight+=glint*pow(max(dot(reflected,key),0.),12.)*vec3(1.,.9,.72);
    `,!0)}var ns=()=>vr(Ql(),"",`
    vec4 noise=texture2D(grain,globalPos.xz*100.+vec2(globalPos.y*27.,-globalPos.y*70.));
    diffuseColor.rgb*=.91+.12*noise.g+.06*noise.a;
`);function Vg(i){let e=new Ft,t=Gt(20314+701*i),n=i===1,s=i===3,r=n?8:s?12:10;for(let a=0;a<r;a++){let o=a*2.39996+t()*.41,c=Math.sin(o),l=Math.cos(o),h=a/r,f=c*h*(n?.56:.66),u=l*h*(n?.56:.66),d=n?.47+.24*t():.54+.23*t(),p=(s?1.18:.97)+t()*(s?.09:.42)-h*(s?.12:.41),g=n?.37:.26,x=Yn(n?11:s&&a%4===1?12:i===2?10:t()*4|0),m=1.16+.54*t(),y=e.pos.length/3;for(let[_,v]of[[-1,0],[1,0],[1,1],[-1,1]]){let A=d*_*(v?.87:1),w=[f+l*A+c*g*v,v?p:-.18,u-c*A+l*g*v];e.vert(w,[_<0?x[0]:x[2],v?x[3]:x[1]],kt(16777215,v?m:.27),[w[0],v?1.59:.24,w[2]])}e.index.push(y,y+1,y+2,y,y+2,y+3)}for(let a=0;a<(n?6:4);a++){let o=a*2.4+t()*.73,c=Math.cos(o),l=Math.sin(o),h=.71+t()*.44,f=.18+t()*.29,u=(d,p)=>[c*h+l*d,p,l*h-c*d];e.face(u(-.21,-.11),u(.21,-.11),u(.31,f),u(-.31,f),kt(16777215,.93),Yn(11),[c,1.57,l])}return e.geometry(!1)}var Mf=[[7837508,7047752,9410891,7899471,6386754,9673056],[13941888,13545326,11377252,12034921,13806964,12560254],[9341014,6648149,8885864,7569475],[6781250,7438917,6191178,7440721,8683075,7831881]];function Sf({walls:i,beds:e},t,n,s){let r=new Map,a=new Set,o=[0,1,2,3].map(Vg),c=ns(),l=Jl(Bi,!0),h=(y,_)=>{let v=Math.floor(y/95),A=Math.floor(_/95),w=v*4096+A;return r.has(w)||r.set(w,{x:v*95+47.5,z:A*95+47.5,w:[],b:[]}),r.get(w)};for(let y of i)h(y[0],y[1]).w.push(y);for(let y=0;y<e.length;y+=4)h(e[y]*.1,e[y+1]*.1).b.push(y);let f=new zt,u=new tt;function d(y){let _=y.group=new xn,v=[0,0,0,0],A=[0,0,0,0];for(let L of y.b)v[e[L+3]]+=e[L+3]===3?1:3;let w=o.map((L,b)=>v[b]?new Ni(L,l,v[b]):null);for(let L of y.b){let b=e[L]*.1,S=e[L+1]*.1,I=e[L+3],U=e[L+2]*.1,D=Gt(Bn(b,S)),V=w[I],O=I===3?1:D()<.68?3:1;for(let W=0;W<O;W++){let Q=W?U*(.43+D()*.47):U,B=b+(W?D()*2.5-1.25:0),se=S+(W?D()*2.5-1.25:0),re=n(B,se),Le=I===3?1.12:I===1?.81:I===0?.91:1.01;if(f.position.set(B*.001-16.16,re,se*.001-16.16),f.scale.set(.001*Q*(I===3?1.21:1.04),.001*Q*Le*(.71+D()*.49),.001*Q*.93),f.rotation.y=D()*Ot,f.updateMatrix(),V.setMatrixAt(A[I],f.matrix),V.setColorAt(A[I]++,u.setHex(Mf[I][Math.floor(D()*Mf[I].length)]).multiplyScalar(.87+.49*D())),W===0&&D()<.107){let Ne=Q*.52;on(_,I===1?"Shale":"Agave",B+.49,re*1e3,se+.47,D()*Ot,Ne,I===1?.33*Ne:Ne*.91,Ne*.87)}}}w.forEach((L,b)=>{L&&(L.count=A[b],L.castShadow=!0,L.receiveShadow=!0,_.add(L))});let P=new Ft;for(let[L,b,S,I,U]of y.w){let D=Math.hypot(S-L,I-b),V=Math.ceil(D/2.31),O=(S-L)/D,W=(I-b)/D,Q=Gt(Bn(L,b)),B=U?.87:1.24,se=U?11969676:13351843;for(let re=0;re<V;re++){let Le=D*re/V,Ne=D*(re+1)/V,et=L+Le*O,nt=b+Le*W,at=n(et,nt)*1e3,X=L+Ne*O,ne=b+Ne*W,xe=n(X,ne)*1e3;if((re===0||re%3===0)&&P.box(et,at-.18,nt,.312,B+.27,.312,se,O,W),U)for(let Fe of[.36,.72])P.beam([et,at+Fe,nt],[X,xe+Fe,ne],.069,.069,8481361,4);else P.face([et,at-.31,nt],[X,xe-.31,ne],[X,xe+B,ne],[et,at+B,nt],se),P.beam([et,at+B,nt],[X,xe+B,ne],.114,.114,12888974,4);re===V-1&&P.box(X,xe-.18,ne,.312,B+.26,.312,se,O,W)}}P.finish(_,c),_r(_),t.add(_),a.add(y)}let p=0,g=0,x=0,m=!1;return(y,_)=>{let v=(y.x+16.16)*1e3,A=(y.z+16.16)*1e3;if(!m&&Math.hypot(v-p,A-g)<15&&Math.abs(x-_)<.06)return!1;p=v,g=A,x=_;let w=[];for(let P of r.values()){let L=Math.hypot(v-P.x,A-P.z),b=L<(s?173:225)&&_<.51;P.group?(P.group.visible=b,(L>334||_>1.45)&&a.size>28&&(Es(P.group),P.group=null,a.delete(P))):b&&w.push([L,P])}w.sort((P,L)=>P[0]-L[0]);for(let[,P]of w.slice(0,4))d(P);return m=w.length>4,w.length>0}}var Cs=new $(-.815,.423,.415).normalize(),is=768,Rs=384,Gg=`
@group(0) @binding(0) var<storage,read_write> field:array<vec4f>;
fn hash(v:vec3f)->f32 {
 var p=fract(v*vec3f(.1031,.1099,.0973));
 p+=vec3f(dot(p,p.zyx+vec3f(33.33)));
 return fract((p.x+p.y)*p.z);
}
fn noise(v:vec3f)->f32{
 let i=floor(v);
 let f=fract(v);
 let t=f*f*(vec3f(3.)-2.*f);
 let x=vec3f(1.,0.,0.);let y=x.zxy;let z=x.yzx;
 let a=mix(mix(hash(i),hash(i+x),t.x),mix(hash(i+y),hash(i+x+y),t.x),t.y);
 let b=mix(mix(hash(i+z),hash(i+x+z),t.x),mix(hash(i+y+z),hash(i+x+y+z),t.x),t.y);
 return mix(a,b,t.z);
}
@compute @workgroup_size(8,8)
fn main(@builtin(global_invocation_id) p:vec3u){
 let tau=6.283185307;
 let a=((f32(p.x)+.5)/768.-.5)*tau;
 let el=((f32(p.y)+.5)/384.-.5)*tau*.5;
 let ray=vec3f(cos(a)*cos(el),sin(el),sin(a)*cos(el));
 let key=normalize(vec3f(-.815,.423,.415));
 let mu=max(dot(ray,key),0.);
 let alt=max(ray.y,0.);
 let base=mix(vec3f(.657,.692,.691),vec3f(.052,.201,.47),1.-exp(-alt*15.4));
 var sky=base+vec3f(1.,.67,.365)*(.47*pow(mu,7.)+1.38*pow(mu,93.)+31.*pow(mu,4920.));
 if (ray.y>.003){
   var tr=1.;
   var scatter=vec3f(0.);
   for(var i=0;i<15;i++){
     let t=f32(i)/14.;
     let v=ray*((.74+.23*t)/(alt+.078))*vec3f(.78,4.6,.78);
     let n=noise(v)+.53*noise(v*2.19)+.245*noise(v*5.57)+.117*noise(v*12.46);
     let density=smoothstep(1.057,1.419,n)*sin(t*3.14159);
     let att=exp(-density*.42);
     let glow=mix(vec3f(.27,.378,.5),vec3f(1.29,1.019,.79),smoothstep(.03,.72,t+.32*mu));
     scatter+=tr*(1.-att)*glow;
     tr*=att;
   }
   sky=mix(sky,sky*tr+scatter,smoothstep(.003,.068,alt));
 }else{ sky=mix(base,vec3f(.16,.166,.122),smoothstep(.0,.28,-ray.y)); }
 field[p.y*768u+p.x]=vec4f(sky,1.);
}`;async function Hg(){if(!navigator.gpu)return null;let i=await navigator.gpu.requestAdapter({powerPreference:"low-power"});if(!i)return null;let e=await i.requestDevice();try{let t=is*Rs*16,n=e.createShaderModule({code:Gg}),s=await e.createComputePipelineAsync({layout:"auto",compute:{module:n,entryPoint:"main"}}),r=e.createBuffer({size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),a=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),o=e.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}}]}),c=e.createCommandEncoder(),l=c.beginComputePass();l.setPipeline(s),l.setBindGroup(0,o),l.dispatchWorkgroups(is/8,Rs/8),l.end(),c.copyBufferToBuffer(r,0,a,0,t),e.queue.submit([c.finish()]),await a.mapAsync(GPUMapMode.READ);let h=a.getMappedRange().slice(0);return a.unmap(),new Float32Array(h)}finally{e.destroy()}}function Wg(){let i=new Float32Array(is*Rs*4);for(let e=0;e<Rs;e++){let t=((e+.5)/Rs-.5)*Math.PI,n=Math.sin(t),s=Math.cos(t),r=1-Math.exp(-Math.max(0,n)*15.4);for(let a=0;a<is;a++){let o=((a+.5)/is-.5)*2*Math.PI,c=s*Math.cos(o),l=s*Math.sin(o),h=Math.max(c*Cs.x+n*Cs.y+l*Cs.z,0),f=.31*h**7+1.14*h**93+31*h**4920,u=4*(a+is*e),d=Math.min(1,Math.max(0,-n*4));i[u]=(.657-.605*r+f)*(1-d)+.16*d,i[u+1]=(.692-.491*r+.67*f)*(1-d)+.166*d,i[u+2]=(.691-.221*r+.365*f)*(1-d)+.122*d,i[u+3]=1}}return i}function wf(i,e,t){rt.fog_fragment=`
    #ifdef USE_FOG
       float d=max(0.,vFogDepth-fogNear);
       vec3 look=normalize(vec3(-vViewPosition)*mat3(viewMatrix));
       float warm=pow(max(0.,dot(look,vec3(-.815,.423,.415))),4.);
       float aero=1.-exp(-1.168*d/max(.01,fogFar-fogNear));
       float skyline=smoothstep(.0,.116,look.y);
       float skyband=smoothstep(.21,1.,d/max(.01,fogFar-fogNear));
       vec3 mist=mix(vec3(.204,.335,.482),vec3(.481,.6,.675),skyband+.28*warm*(1.-skyband));
       mist=mix(mist,vec3(.922,.668,.45),.53*warm);
       mist*=1.-.27*skyline;
       gl_FragColor.rgb=mix(gl_FragColor.rgb,mist,clamp((aero*(.873+.21*warm)+skyband*.14)*(1.-.08*skyline),0.,.973));
    #endif`,rt.tonemapping_fragment=`
      vec3 sceneEnergy=max(gl_FragColor.rgb,vec3(0.));
      float L=dot(sceneEnergy,vec3(.2126,.7152,.0722));
      sceneEnergy+=vec3(.002,.005,.009)*exp(-L*11.);
      vec3 over=max(vec3(0.),sceneEnergy-.59);
      gl_FragColor.rgb=min(sceneEnergy,vec3(.59))+over/(1.+over*2.35);
    `;let n,s=(r,a)=>{let o=new Uint16Array(is*Rs*4);for(let l=0;l<o.length;l++)o[l]=zr.toHalfFloat(r[l]);let c=new Ui(o,is,Rs,Rn,si);c.minFilter=c.magFilter=en,c.mapping=lr,c.needsUpdate=!0,c.colorSpace=Ii,i.background=i.environment=c,i.environmentIntensity=.27,i.userData.atmosphere=a?"WebGPU":"analytic",n?.dispose(),n=c,t()};s(Wg(),!1),Hg().then(r=>{r&&s(r,!0)}).catch(r=>{})}var Xg=`varying vec2 screenUV;
void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}`,Tf=`
 varying vec2 screenUV;
 uniform sampler2D sceneTex, depthBuffer, shadowBuffer, atmosphereBuffer;
 uniform mat4 unproject, toSun;
 uniform vec2 pixel;
 uniform vec3 sunlight;
 uniform float nearPlane,farPlane,detail;
 float depthAt(vec2 p){
   float f=texture2D(depthBuffer,p).r;
   return nearPlane*farPlane/(farPlane-f*(farPlane-nearPlane));
 }
 vec3 viewAt(vec2 uv,float d){
   vec4 v=unproject*vec4(2.*uv-1.,1.,1.);
   return v.xyz*d/(-v.z);
 }
 float interleave(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
`,qg=Tf+`
 #include <packing>
 void main(){
   vec2 uv=screenUV;
   float z=depthAt(uv);
   float noise=interleave(gl_FragCoord.xy);
   vec3 ray=viewAt(uv,1.);
   vec3 p=ray*z;
   vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
   if(normal.z<0.)normal=-normal;
   if(z>.95||detail<.5){gl_FragColor=vec4(1.,1.,1.,1.);return;}
   float radius=clamp(.026/z,.014,.25);
   float occ=0.;
   float count=0.;
   vec2 dir=vec2(cos(noise*6.283),sin(noise*6.283));
   for(int i=0;i<14;i++){
     float t=(float(i)+.8)*.071428;
     vec2 q=uv+dir*radius*(.033+.67*t*t)*vec2(pixel.x/pixel.y,1.);
     vec3 delta=viewAt(q,depthAt(q))-p;
     float d=length(delta);
     float factor=max(0.,dot(delta,normal)/max(.00001,d)-.13);
     occ+=factor*(1.-smoothstep(.00022,.009,d));
     count+=1.;
     dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
   }
   float ao=max(.34,1.-occ*2.35/count);
   float energy=0.;
   vec4 start=toSun*vec4(0.,0.,0.,1.);
   vec4 end=toSun*vec4(ray*min(z,.312),1.);
   for(int j=0;j<11;j++){
     vec3 pos=mix(start,end,(float(j)+noise)/11.).xyz;
     float dist=unpackRGBAToDepth(texture2D(shadowBuffer,pos.xy));
     float inside=step(max(abs(pos.x-.5),abs(pos.y-.5)),.498);
     energy+=mix(1.,step(pos.z-.000033,dist),inside);
   }
   gl_FragColor=vec4(ao,energy/11.,min(1.,z*2.),1.);
 }`,Yg=Tf+`
 uniform mat4 cameraFrame;
 uniform sampler2D cloudNoise;
 vec3 aces(vec3 c){
    return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
 }
 void main(){
    vec2 uv=screenUV;
    float z=depthAt(uv);
    vec3 color=texture2D(sceneTex,uv).rgb;
    vec3 dir=normalize(viewAt(uv,1.));
    float mu=clamp(dot(dir,sunlight),0.,1.);
    float grain=interleave(gl_FragCoord.xy);
    if(z>100.){
        vec3 world=mat3(cameraFrame)*dir;
        vec2 dome=world.xz/(max(world.y,.005)+.186);
        vec2 uv0=dome*vec2(.19,.28);
        vec4 curl=texture2D(cloudNoise,uv0);
        vec4 vapor=texture2D(cloudNoise,uv0*2.56+curl.r*.075);
        vec4 high=texture2D(cloudNoise,uv0*4.11+vapor.r*.071);
        float mass=.46*curl.r+.32*vapor.r+.16*high.r+.06*high.g;
        float veil=smoothstep(.41,.72,mass)*smoothstep(.002,.082,world.y);
        vec3 glimmer=vec3(.83,.865,.892)+vec3(.44,.23,.079)*mu;
        color=mix(color,glimmer,.42*veil);
        color*=.932+.128*mass+.051*(curl.g-.5);
    }
    vec2 light=vec2(0.);float weight=0.;
    vec3 scatter=vec3(0.);
    for(int i=0;i<9;i++){
        vec2 q=vec2(float(i%3)-1.,float(i/3)-1.);
        vec3 a=texture2D(atmosphereBuffer,uv+q*pixel*1.98).rgb;
        float confidence=1./(.043+abs(a.z-min(z*2.,1.))*27.);
        light+=confidence*a.xy;weight+=confidence;
        vec3 source=texture2D(sceneTex,uv+q*pixel*5.4).rgb;
        scatter+=max(source-.58,vec3(0.));
    }
    light/=weight;
    color*=light.x;
    color+=scatter*.015;
    vec3 sharp=(texture2D(sceneTex,uv+vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv-vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv+vec2(0.,pixel.y)).rgb+
       texture2D(sceneTex,uv-vec2(0.,pixel.y)).rgb)*.25;
    color+=clamp((texture2D(sceneTex,uv).rgb-sharp)*.29,vec3(-.012),vec3(.034));
    float path=min(.30,z)*detail;
    float haze=path*(.058+.375*pow(mu,4.));
    color*=1.-haze;
    color+=haze*mix(vec3(.159,.222,.327),vec3(1.,.69,.34),light.y);
    color+=vec3(1.,.59,.24)*(.035*pow(mu,7.)+.31*pow(mu,73.));
    vec2 q=uv-.5;
    color*=1.047-.55*dot(q,q);
    vec3 graded=aces(max(color,vec3(0.))*.934);
    float l=dot(graded,vec3(.2126,.7152,.0722));
    graded=mix(graded,vec3(l),.124);
    graded+=vec3(-.003,.004,.011)*(1.-smoothstep(.02,.61,l));
    graded*=mix(vec3(.981,1.0,1.019),vec3(1.016,1.007,.99),smoothstep(.12,.83,l));
    graded+=vec3(.002,.006,.012)*pow(1.-l,6.);
    gl_FragColor=vec4(graded,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(grain-.5)*.011;
 }`;function Af(i,e,t,n){let s=i.extensions.has("EXT_color_buffer_float"),r=matchMedia("(pointer:coarse)").matches,a=new Ln(1,1,{type:s&&!r?si:Fn,depthTexture:new xs(1,1,vi),samples:r?2:4}),o=new Ln(1,1,{depthBuffer:!1}),c=new ot,l=new Tt,h=new Tt,f=new $,u={cameraFrame:{value:t.matrixWorld},cloudNoise:{value:xa()},sceneTex:{value:a.texture},depthBuffer:{value:a.depthTexture},shadowBuffer:{value:null},atmosphereBuffer:{value:o.texture},pixel:{value:new ot},toSun:{value:l},unproject:{value:h},sunlight:{value:f},nearPlane:{value:t.near},farPlane:{value:t.far},detail:{value:1}},d=new mi(2,2),p=m=>{let y=new Jt(d,new Cn({uniforms:u,vertexShader:Xg,fragmentShader:m,depthTest:!1,depthWrite:!1}));return y.frustumCulled=!1,y},g=p(qg),x=p(Yg);return m=>{if(i.getDrawingBufferSize(c),a.setSize(c.x,c.y),o.setSize(Math.ceil(c.x/(r?3:2)),Math.ceil(c.y/(r?3:2))),u.pixel.value.set(1/c.x,1/c.y),u.detail.value=1-la.smoothstep(m,.43,1.5),i.setRenderTarget(a),i.render(e,t),!n.shadow.map){i.setRenderTarget(null),i.render(e,t);return}h.copy(t.projectionMatrix).invert(),l.multiplyMatrices(n.shadow.matrix,t.matrixWorld),f.copy(Cs).transformDirection(t.matrixWorldInverse),u.shadowBuffer.value=n.shadow.map.texture,u.atmosphereBuffer.value=null,i.setRenderTarget(o),i.render(g,t),u.atmosphereBuffer.value=o.texture,i.setRenderTarget(null),i.render(x,t)}}var zi=3423036,Mc=5000001,eh=10067609;function Zg(i,e,t){let[n,s,r,a]=e,o=Math.cos(a),c=Math.sin(a),l=(u,d,p=0)=>[s+o*u-c*p,t+d,r+c*u+o*p],h=(u,d,p,g,x,m,y)=>{let _=l(u,d,p);i.box(_[0],_[1],_[2],g,x,m,y,o,c,!0)},f=(u,d,p,g,x,m=6)=>i.beam(l(0,u),l(0,d),p,g,x,m);if(n===1||n===4){let u=n===1,d=u?7.58:4.18;f(-.14,.49,.245,.207,zi),f(.48,d,.118,.064,Mc),f(d-.41,d-.19,.102,.102,zi),u?(i.beam(l(0,d-.27),l(.88,d+.46),.071,.057,Mc,5),i.beam(l(.88,d+.46),l(2.07,d+.57),.057,.049,Mc,5),h(2.21,d+.421,0,.74,.15,.325,zi),h(2.21,d+.38,0,.63,.05,.272,15260609)):(f(d-.17,d+.072,.11,.253,Mc),f(d+.071,d+.56,.233,.286,15985879),f(d+.56,d+.781,.344,.052,zi))}else if(n===8){f(-.42,9.54,.164,.117,7954500),h(0,8.34,0,.127,.14,2.55,7954500);for(let d of[-1,1])h(0,8.46,d*1.07,.132,.173,.154,7173491)}else if(n===2){f(-.4,2.61,.053,.045,eh,4);let u=l(.069,2.48),d=(p,g)=>l(.07,2.48+Math.cos(p*Ot/8+.3927)*g,Math.sin(p*Ot/8+.3927)*g);for(let p=0;p<8;p++)i.face(d(p,.448),d(p+1,.448),d(p+1,.397),d(p,.397),15985888),i.face(d(p,.397),d(p+1,.397),u,null,11941415)}else if(n===3){f(-.21,.59,.241,.203,zi),f(.48,6.65,.164,.089,zi),i.beam(l(0,6.21),l(0,6.45,5.69),.098,.071,zi),i.beam(l(0,5.25),l(0,6.29,1.8),.048,.048,zi,4);for(let u of[0,4.94]){let d=u?5.08:3.24;h(0,d,u,.28,1.31,.435,2698281);for(let p=0;p<3;p++)h(.17,d+.18+.38*p,u,.124,.208,.208,[3560519,9004083,10368301][p])}h(0,5.78,2.73,.128,.46,1.72,1860177),h(.067,5.94,2.73,.01,.048,1.38,14670278)}else if(n===5){for(let u of[-.76,.76])h(u,0,.1,.098,.58,.073,zi);for(let u=0;u<4;u++)h(0,.46,-.21+u*.146,1.94,.053,.132,9463371);h(0,.686,.236,1.94,.189,.061,10581588)}}function Ef(i,e,t){let[n,s,r,a,o,c,l]=e,h=(d,p,g=0)=>{let x=s+a*d-o*g,m=r+o*d+a*g;return[x,t(x,m)*1e3+p,m]},f=Math.max(1,Math.ceil(c/(n===4?3.8:n===1?3.3:3.17))),u=9138519;for(let d=0;d<f;d++){let p=d/f*c,g=(d+1)/f*c;if(n===4){for(let x of[-.73,.73])i.beam(h(p,.145,x),h(g,.145,x),.093,.093,6118487,4);for(let x=p;x<g;x+=.8)i.beam(h(x,.073,-1.25),h(x,.073,1.25),.139,.139,7627863,4)}else if(n===1)i.face(h(p,-.11),h(p,1.44),h(g,1.44),h(g,-.11),12169118),i.face(h(p,1.44,-.144),h(p,1.44,.144),h(g,1.44,.144),h(g,1.44,-.144),13617075);else{let x=n===7,m=x?1.17:n===2?.903:1.39,y=x?u:n===2?eh:8024934,_=x?.106:.057;i.beam(h(p,-.11),h(p,m),_,_,y,4),d===f-1&&i.beam(h(g,-.11),h(g,m),_,_,y,4);for(let v of x?[.45,1.03]:n===2?[.772]:[.33,.91,1.32])n===2&&i.face(h(p,v-.16),h(p,v+.11),h(g,v+.11),h(g,v-.16),eh),i.beam(h(p,v),h(g,v),x?.087:.037,x?.087:.037,y,4)}}}function Cf(i){let e=ns();return(t,n)=>{let s=new Ft;for(let[r,a,o,c]of t.banks){let l=Gt(Bn(r,a)),h=Math.hypot(o,c);for(let f=l()*2;f<h;f+=1.05+l()*1.77){let u=r+o*f/h,d=a+c*f/h;for(let p=0;p<3;p++){let g=u+l()*7-3.5,x=d+l()*7-3.5,m=.28+l()**2*1.28,y=l()>.42;on(n,y?"Wild oat":"Shale",g,i(g,x)*1e3+.077,x,l()*Ot,m*1.3,m*(y?1.1:.44),m)}}}for(let r of t.props){let[a,o,c]=r;a!==6&&a!==4&&a!==5&&Zg(s,r,i(o,c)*1e3)}for(let r of t.fences)Ef(s,r,i);for(let[r,a,o,c,l,h,f,u,d,p]of t.stripes){let g=Bn(r,a),x=Gt(g),m=(y,_)=>[r+y*o-_*c,a+y*c+_*o];if(f===1&&p&2&&l>21&&(a>26350||a<8800&&r<23100)&&g%3){let y=(g%2?1:-1)*(u/2+.78),_=(v,A)=>{let[w,P]=m(l*A,y);on(n,v,w,i(w,P)*1e3+.182,P,-Math.atan2(c,o))};if(g%4===1)for(let v=0;v<3;v++)_("Cycle hoop",.31+v*1.344/l);else _("Litter bin",.28)}if(f===12&&p&64)for(let y of[-1,1]){let[_,v]=m(0,y*(u/2+.3));Ef(s,[2,_,v,o,c,l,0],i)}}for(let[r,a,o,c]of t.slots){if(!c)continue;let l=Math.cos(o),h=Math.sin(o),f=r+l*2.26,u=a+h*2.26;s.box(f,i(f,u)*1e3+.065,u,.192,.102,1.5,12170146,l,h)}s.finish(n,e),vf(t,n,i)}}var Is=new ot(-200,-200),ga=document.createElement("canvas");ga.width=ga.height=1024;var Sc=new ni(ga);Sc.generateMipmaps=!1;Sc.minFilter=en;var $g=`
 uniform sampler2D contactMap;
 uniform vec2 contactCenter;
 float ambientContact(vec2 pos){
   vec2 q=(pos-contactCenter)*vec2(1.,-1.)/.632;
   return mix(1.,texture2D(contactMap,.5+q).r,1.-smoothstep(.386,.499,max(abs(q.x),abs(q.y))));
 }
`;function wc(i,e="globalPos.xz"){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.contactMap={value:Sc},s.uniforms.contactCenter={value:Is},s.fragmentShader=$g+s.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=ambientContact("+e+`);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>n+"contact"+e,i}function Rf(i,e){let t=ga.getContext("2d",{alpha:!1}),n=new Map;function s(c,l){let h=Math.floor(c/160),f=Math.floor(l/160),u=h*1e3+f;return n.has(u)||n.set(u,{x:h*160+80,z:f*160+80,b:[],t:[]}),n.get(u)}for(let c of i)s(c[0],c[1]).t.push(c);for(let c of e)s(c[1],c[2]).b.push(c);let r=document.createElement("canvas");r.width=r.height=64;let a=r.getContext("2d"),o=a.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"#000000ad"),o.addColorStop(.33,"#0000006b"),o.addColorStop(.69,"#0000002a"),o.addColorStop(1,"#00000000"),a.fillStyle=o,a.fillRect(0,0,64,64),(c,l)=>{if(l>2.6){Is.set(-200,-200);return}if(Math.abs(c.x-Is.x)+Math.abs(c.z-Is.y)<.086)return;Is.set(c.x,c.z);let h=(Is.x+16.16)*1e3,f=(Is.y+16.16)*1e3,u=ga.width/632;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,1024,1024),t.setTransform(u,0,0,u,512-h*u,512-f*u);for(let d of n.values())if(!(Math.abs(d.x-h)>452||Math.abs(d.z-f)>452)){for(let[p,g,x,m,y,_]of d.t){let v=_===4?y*.57:y*1.37;t.drawImage(r,p-v,g-v,v*2,v*2)}t.beginPath();for(let p of d.b){t.moveTo(p[1],p[2]);for(let g=3;g<p.length;g+=2)t.lineTo(p[g],p[g+1]);t.closePath()}t.lineJoin="round",t.fillStyle="#3a3a3a",t.fill();for(let p=1;p<=5;p++)t.lineWidth=p*1.17,t.strokeStyle="rgba(0,0,0,"+(.232-p*.038)+")",t.stroke()}Sc.needsUpdate=!0}}function th(i,e=!1,t={}){let n=new un({map:i,...t});return n.onBeforeCompile=s=>{s.uniforms.grain={value:xa()},s.vertexShader=`varying vec3 surfacePosition;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
surfacePosition=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`varying vec3 surfacePosition;
uniform sampler2D grain;
`+s.fragmentShader.replace("#include <map_fragment>",`
            vec2 pos=(surfacePosition.xz+16.16)*1000.;
            vec4 rock=texture2D(grain,pos*.015);
            vec4 mid=texture2D(grain,pos*.070);
            vec4 micro=texture2D(grain,pos*.185);
            // Soil, chlorophyll, and built-cover weights from a filtered
            // ground sample. Repeated crowns and shadows are discarded.
            vec3 field=texture2D(map,vMapUv).rgb;
            float lightness=field.b;
            float grass=smoothstep(.071,.72,field.r+.086*(mid.r-.5)+.145*(rock.g-.5));
            float dust=field.g;
            float built=1.-smoothstep(.11,.61,field.g+field.r*.76);
            float lawn=smoothstep(.25,.75,lightness);
            float valley=1.-smoothstep(25000.,27300.,pos.y);
            float periphery=.3+.69*valley;
            grass=max(grass,(1.-smoothstep(.064,.315,lightness))*.46*periphery);
            vec3 dry=mix(vec3(.241,.158,.078),vec3(.549,.395,.204),rock.r*.51+mid.r*.23+lawn*.26);
            vec3 meadow=mix(vec3(.056,.091,.036),vec3(.225,.277,.090),grass*.18+rock.g*.34+lawn*.36+mid.r*.12);
            vec3 base=mix(dry,meadow,grass);
            vec3 gravel=mix(vec3(.166,.165,.147),vec3(.365,.341,.279),.24+rock.r*.45+lightness*.27);
            vec3 urban=mix(gravel,vec3(.12,.157,.063),smoothstep(.45,.76,rock.r)*.36*valley);
            vec3 cover=mix(base,urban,built*(1.-grass*.77));
            vec4 brush=texture2D(grain,pos*vec2(.021,.069));
            float mottle=smoothstep(.27,.704,brush.r+.3*(rock.r-.47)+.22*(mid.g-.5));
            float patches=(mid.r-.42)*.43+(rock.b-.5)*.24+(mid.a-.5)*.26;
            patches+=.275*(mottle-.63)+.292*(mid.b-.51);
            patches+=.178*(smoothstep(.445,.531,brush.g+mid.b*.158)-.75);
            cover*=mix(vec3(.893,.777,.67),vec3(.876,1.04,.91),mottle);
            float crop=smoothstep(24500.,26340.,pos.x)*(1.-smoothstep(8350.,8977.,pos.y));
            float planting=cos(pos.x*.927+rock.g*.24)*.5+.5;
            cover*=1.-.198*crop*planting;
            float tuft=smoothstep(.46,.685,mid.b+.18*rock.g);
            float fleck=step(.765,micro.b)*.16;
            cover*=.845+.215*micro.g+.091*micro.a+patches+grass*(.137*tuft-.06)+fleck;
            cover=mix(cover,mix(vec3(.401,.334,.205),vec3(.216,.142,.068),rock.r),.195*dust);
            float coarse=smoothstep(.56,2.9,length(vViewPosition));
            vec3 distanceSoil=mix(vec3(.315,.223,.132),vec3(.057,.102,.051),grass);
            distanceSoil=mix(distanceSoil,vec3(.205,.202,.182),built*.68);
            cover=mix(cover,distanceSoil*(.51+lightness*.89),coarse);
            vec2 shoreUV=(pos-vec2(-10000.,11000.))/vec2(48000.,24000.);
            float depth=texture2D(channelMap,shoreUV).r;
            float ocean=smoothstep(.152,.478,depth);
            float offshore=smoothstep(.52,.954,depth);
            float swell=sin(dot(pos,vec2(.074,.141))+rock.g*6.2+breeze.y*.33);
            vec3 pacific=mix(vec3(.028,.169,.196),vec3(.009,.068,.117),offshore);
            swell*=1.-smoothstep(.64,5.3,length(vViewPosition));
            pacific*=.87+.19*rock.g+.085*swell;
            diffuseColor.rgb*=mix(cover,pacific,ocean);
        `.replace("vFogDepth","length(vViewPosition)"))},n.customProgramCacheKey=()=>e?"closeLand":"regionLand",bc(wc(n,"surfacePosition.xz"),!0)}async function va(i="streets"){let e;{let t=await fetch("course-"+i+".bin");if(!t.ok)throw new Error("Unable to load the street model");e=t.body}return await new Response(e.pipeThrough(new DecompressionStream("gzip"))).json()}var If=[0,6250851,7171177,5132368,12236458,11376502,7960951,11366486,3973030,11578526,8885843,3767681,6251109,11179374],Jg=[0,.044,.044,.086,.186,.05,.05,.181,.162,.206,.035,.05,.059,.055],Pf=[0,0,0,0,9079682,0,0,9400669,13094601,10657684,0,0,0,0];function Kg(){let i=vr(new _s({side:It,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-2,roughness:.87,envMapIntensity:.23}),"",`
        vec2 p=globalPos.xz*1000.;
        vec4 scaleA=texture2D(grain,p*.041);
        vec4 scaleB=texture2D(grain,p*.192);
        vec4 scaleC=texture2D(grain,p*.0082);
        vec2 axis=vec2(cos(local.y),sin(local.y));
        vec2 xy=vec2(dot(p,axis),dot(p,vec2(axis.y,-axis.x)));
        float k=floor(local.x+.5);
        float near=1.-smoothstep(.12,.54,length(vViewPosition));
        float side=0.;
        float paver=0.;
        float lum=.86+.18*scaleA.r+.10*scaleB.g+.105*(scaleB.a-.5);
        float diff=max(length(fwidth(xy)),.01);
        vec2 sq=fwidth(xy);
        if(k<=3.||k==6.||k==12.){
            // Rolled asphalt, aggregate, long traces of wear and repair seams.
            float age=scaleC.r*.4+scaleA.b*.33+scaleA.g*.27;
            float patchTone=smoothstep(.54,.595,scaleC.g+.035*scaleA.b);
            lum=(.76+.296*age+.059*patchTone+.17*scaleB.a+.079*scaleB.g);
            lum*=1.-.067*near*seam(xy.y*.257,.15,.11);
            float repair=band(scaleA.r+.011*scaleB.b-.47,.0028,.009);
            lum*=1.-.13*near*repair*smoothstep(.55,.78,scaleC.g);
            lum*=.96+.079*scaleC.b;
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.128,.121,.105),.21*scaleC.g);
            float oxidation=texture2D(grain,p*.011).b;
            vec2 lane=xy*vec2(.056,.684);
            float rubber=texture2D(grain,lane*.126).g;
            float wear=smoothstep(.23,.65,scaleA.r+.045*scaleB.b);
            float stone=texture2D(grain,p*.39).b;
            float joint=min(abs(scaleC.g-.487),abs(scaleA.r-.481));
            float split=(1.-smoothstep(.001,.011,joint))*smoothstep(.485,.64,scaleA.g);
            lum*=.725+.145*wear+.182*oxidation+.133*rubber+.133*stone-.31*split;
            diffuseColor.rgb*=mix(vec3(1.),vec3(.84,.897,.964),scaleC.r);
            vec4 mineral=texture2D(grain,p*.135);
            vec2 block=floor(xy/vec2(3.5,1.75));
            float patched=rect(fract(xy/vec2(3.5,1.75))-.5,vec2(.464,.457),sq*.22);
            lum*=1.-.182*patched*step(.966,h21(block))*near;
            lum*=.74+.205*scaleC.r+.086*mineral.g+.156*scaleA.g+.093*mineral.b;
            side=.021;
        }else if(k==4.||k==7.||k==9.){
            vec2 tile=xy/vec2(2.04,2.23);
            if(k==7.){tile=xy/vec2(.272,.139);tile.x+=.5*mod(floor(tile.y),2.);}
            if(k==9.){tile=xy/vec2(1.48,80.);}
            vec2 d=abs(fract(tile+.5)-.5);
            vec2 w=clamp(fwidth(tile)*.53,vec2(.002),vec2(.75));
            vec2 gap=1.-smoothstep(vec2(k==7.?.039:.012)-w,vec2(k==7.?.039:.012)+w,d);
            float joint=max(gap.x,gap.y)*(1.-smoothstep(.1,.47,max(w.x,w.y)));
            lum*=.92+.12*h21(floor(tile))+.074*scaleC.r;
            float drop=smoothstep(.381,.656,scaleC.r+.29*(scaleA.g-.5));
            float graininess=.116*(scaleB.g-.5)+.09*(scaleA.b-.5);
            lum*=.815+.195*scaleA.g-.488*joint+graininess+.11*drop;
            diffuseColor.rgb*=mix(vec3(1.,.927,.836),vec3(.922,.98,1.),drop);
            paver=.045;
        }else if(k==5.||k==13.){
            lum*=.64+.31*scaleB.r+.28*scaleA.b+.11*scaleB.a;
        }else if(k==10.){
            lum*=.72+.26*scaleA.r+.27*scaleC.r+.06*scaleB.a;
            lum*=1.-.069*smoothstep(-.1,.1,sin(xy.x*.69));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.232,.207,.084),smoothstep(.42,.81,scaleC.r));
        }else if(k==11.){
            vec2 loc=p+16160.;
            vec2 uv=(loc-vec2(15400.,9000.))/vec2(3100.,19300.);
            vec2 bend=vec2(scaleC.r-.51,scaleC.g-.5)*.0051;
            float center=texture2D(channelMap,uv+bend*vec2(1.,.13)).r;
            float wet=smoothstep(.555,.739,center+.236*(scaleA.r-.5)+.17*(scaleB.g-.49));
            // The channel braids between exposed gravel deposits.
            vec3 riparian=mix(vec3(.067,.095,.036),vec3(.203,.202,.115),scaleA.g);
            vec3 shingle=mix(vec3(.091,.084,.063),vec3(.282,.243,.194),scaleB.g);
            float stone=smoothstep(.249,.476,center+.58*(scaleC.r-.38)+.24*(scaleB.r-.4));
            vec3 bed=mix(riparian,shingle,stone);
            float phase=breeze.y*.91;
            vec3 current=texture2D(grain,p*vec2(.024,.099)+vec2(.0,phase*.023)).rgb;
            float ripple=(current.r-.5)*1.72+(current.g-.5)*.54;

            vec3 water=mix(vec3(.026,.066,.060),vec3(.059,.125,.134),center+scaleA.g-.56);
            diffuseColor.rgb=mix(bed,water*(1.+.25*ripple),wet);
            lum=.56+.51*scaleB.b+.39*scaleA.r+.122*scaleB.a;
            side=.044*wet;
        }else if(k==8.){
            float ripple=sin(p.x*2.2+scaleB.g*.8+scaleA.r*21.)*sin(1.21*p.y+scaleA.b*.67);
            lum*=1.09+ripple*.24;
            side=.142;
        }
        diffuseColor.rgb*=lum;
    `,`
        float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
        outgoingLight+=rim*(side+paver)*vec3(.74,.86,1.);
    `);return bc(wc(i),!1)}function jg(){return wc(vr(new un({side:It,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-.18,polygonOffsetUnits:-4}),"",`
        vec2 st=globalPos.xz*1000.;
        vec4 patchTone=texture2D(grain,st*.13);
        diffuseColor.rgb*=.67+.24*patchTone.g+.26*patchTone.a;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.11,.11),.38*smoothstep(.5,.76,patchTone.b));
    `))}function ih(i,e,t,n){return Math.hypot(t-i,n-e)}function yr(i,e){return[i[e]*.01,i[e+1]*.01]}var _a=13420984,nh=13804110;function Qg(i,e,t,n,s){function r(o,c,l,h,f,u,d,p,g,x,m=.091){let y=(w,P)=>{let L=o+l*w-h*P,b=c+h*w+l*P;return[L,s(L,b)*1e3+m,b]},_=p-g*.5,v=p+g*.5,A=Math.ceil((d-u)/2.05);for(let w=0;w<A;w++){let P=u+(d-u)*w/A,L=u+(d-u)*(w+1)/A;i.face(y(P,_),y(P,v),y(L,v),y(L,_),x,void 0,As)}}function a(o,c,l,h){let f=(d,p)=>{let g=o+l*d-h*p,x=c+h*d+l*p;return[g,s(g,x)*1e3+.11,x]},u=(d,p,g,x,m=.072)=>{let y=m*.5/Math.hypot(g-d,x-p),_=(x-p)*y,v=(d-g)*y;i.face(f(d+_,p+v),f(d-_,p-v),f(g-_,x-v),f(g+_,x+v),_a,void 0,As)};for(let d of[-.53,.53])for(let p=0;p<12;p++){let g=Ot*p/12,x=Ot*(p+1)/12;u(d+.32*Math.cos(g),.139+.242*Math.sin(g),d+.32*Math.cos(x),.139+.242*Math.sin(x))}u(-.53,.139,-.145,-.324),u(-.53,.139,-.042,.139),u(-.042,.139,-.17,-.335),u(-.17,-.272,.383,-.272),u(.383,-.272,-.042,.139),u(.53,.139,.31,-.41),u(-.279,-.343,-.056,-.343),u(.29,-.41,.549,-.41),u(1.25,0,2.66,0,.143);for(let d of[-1,1])u(2.69,0,2.03,d*.397,.146)}for(let[o,c,l,h,f,u,d,p,g,x]of e){let w=function(L,b,S,I=0,U=0){if(!I)r(o,c,l,h,f,0,f,L,b,S,A?.114:.097);else for(let D=-(u%U);D<f;D+=U){let V=Math.max(D,0),O=Math.min(D+I,f);O>V+.03&&r(o,c,l,h,f,V,O,L,b,S,A?.114:.097)}},m=p*.5,y=x&1,_=x&4,v=x&32,A=d===3;if(A){x&128&&w(0,.116,nh,1.14,4.21);continue}let P=g===3?1.54:0;if(!y&&x&8)for(let L of[-1,1])w(P+L*.143,.124,nh);if(d===1&&x&2)for(let L of[-1,1])w(L*(m-.196),.389,10197392),w(L*(m-.396),.066,4671561),w(L*(m-.045),.084,4604737);if(d===2||d===12||v||_){for(let L of[-1,1])if(w(L*(m-(_?1.92:v&&d!==2?1.11:d===12?1.19:.48)),d===12?.162:.127,d===12&&L<0?nh:_a),_&&v&&(w(L*(m-.525),.095,_a),w(L*(m-1.16),1.286,3765862,6.7,18.2),f>14&&p>7.9)){let b=L*(m-1.16),S=L>0?5:f-5;a(o+l*S-h*b,c+h*S+l*b,l*L,h*L)}}if(g>2||y&&g>1){let L=p-2*(_?1.92:d===12?1.19:1.01);for(let b=1;b<g;b++){let S=L*(b/g-.5);(y||Math.abs(S-P)>1.12)&&w(S,.15,_a,2.87,8.8)}}}for(let[o,c]of t){let[l,h]=yr(c,0),[f,u]=yr(c,c.length-2),d=ih(l,h,f,u);if(d<1.4||d>45)continue;let p=(f-l)/d,g=(u-h)/d;for(let x of[-1,1])r(l,h,p,g,d,.08,d-.08,x*1.576,.169,_a,.113);o&&r(l,h,p,g,d,.07,d-.08,0,2.79,9657673,.111);for(let x=.6;x<d-.29;x+=1.029)r(l,h,p,g,d,x,Math.min(d-.07,x+.488),0,2.7,o?11367265:14737103,.115);for(let x of[-1,1]){let m=x===1?d:0,y=(v,A,w)=>{let P=l+p*(m+x*v)-g*A,L=h+g*(m+x*v)+p*A;return[P,s(P,L)*1e3+w,L]},_=(v,A,w,P,L,b,S)=>i.face(y(v,-L,w),y(v,L,w),y(A,b,P),y(A,-b,P),S,void 0,As);_(-.11,.41,.101,.209,1.38,1.47,11511963),_(.41,1.89,.209,.204,1.47,1.61,12433063),_(.42,.96,.217,.214,1.03,1.03,13080387)}}for(let[o,c,l]of n){let h=Math.cos(l),f=Math.sin(l);for(let u of[-1,1])r(o,c,h,f,5,-2.64,2.48,1.405*u,.082,15131086,.078);r(o,c,h,f,5,2.39,2.49,0,2.83,14209990,.079)}}function e_(i){let e=new Map;for(let[t,n,s,r]of i)for(let a=2;a<r.length;a+=2){let[o,c]=yr(r,a-2),[l,h]=yr(r,a),f=Math.hypot(l-o,h-c),u=Math.atan2(h-c,l-o);for(let d=0;d<f+4;d+=4){let p=o+(l-o)*d/f,g=c+(h-c)*d/f,x=Math.floor(p/14),m=Math.floor(g/14),y=x*4096+m;e.has(y)||e.set(y,[]),e.get(y).push([p,g,u,Math.min(n*.5,5)])}}return(t,n)=>{let s=Math.floor(t/14),r=Math.floor(n/14),a=15,o=0;for(let c=s-1;c<=s+1;c++)for(let l=r-1;l<=r+1;l++){let h=e.get(c*4096+l);if(h)for(let f=0;f<h.length;f++){let u=h[f],d=Math.hypot(u[0]-t,u[1]-n)-u[3];d<a&&(a=d,o=u[2])}}return o}}function Df(i,e,t,n){let s=new Map,r=236;function a(y,_){let v=Math.floor(y/r),A=Math.floor(_/r),w=v*1e3+A;return s.has(w)||s.set(w,{x:(v+.5)*r,z:(A+.5)*r,faces:[],sides:[],stripes:[],crossings:[],slots:[],fences:[],props:[],banks:[]}),s.get(w)}let o=e_(i.axes);for(let y of Object.keys(i.mesh)){let[_,v]=i.mesh[y],A=+y,w=i.levels[y],P=(Pf[A]||A===11)&&new Map,L=(b,S,I)=>{let U=Math.min(b,S)*1e6+Math.max(b,S);P.has(U)?P.delete(U):P.set(U,[b,S,I])};for(let b=0;b<v.length;b+=3){let S=v[b]*2,I=v[b+1]*2,U=v[b+2]*2,D=a((_[S]+_[I]+_[U])/300,(_[S+1]+_[I+1]+_[U+1])/300);D.faces.push(A,_[S],_[S+1],w[S/2],_[I],_[I+1],w[I/2],_[U],_[U+1],w[U/2]),P&&(L(S,I,D),L(I,U,D),L(U,S,D))}if(P)for(let[b,S,I]of P.values())if(A===11){let U=_[b]*.01,D=_[b+1]*.01,V=_[S]*.01-U,O=_[S+1]*.01-D;D<25800&&I.banks.push([U,D,V,O])}else I.sides.push(A,_[b],_[b+1],_[S],_[S+1]);delete i.mesh[y]}function c(y,_){let v=0;for(let A=2;A<y.length;A+=2){let[w,P]=yr(y,A-2),[L,b]=yr(y,A),S=ih(w,P,L,b);if(S<.025)continue;let I=(L-w)/S,U=(b-P)/S,D=Math.ceil(S/52);for(let V=0;V<D;V++){let O=S/D,W=w+I*O*V,Q=P+U*O*V;_(a(W+I*O*.5,Q+U*O*.5),W,Q,I,U,O,v),v+=O}}}for(let[y,_,v,A,w]of i.lines)c(w,(P,L,b,S,I,U,D)=>P.stripes.push([L,b,S,I,U,D,y,_,v,A]));for(let[y,_]of i.fences)c(_,(v,A,w,P,L,b,S)=>v.fences.push([y,A,w,P,L,b,S]));for(let y of i.crossings)a(y[1][0]/100,y[1][1]/100).crossings.push(y);for(let y of i.props)a(y[1],y[2]).props.push(y);for(let y of i.slots)a(y[0],y[1]).slots.push(y);let l=Kg(),h=jg(),f=ns();function u(y,_){let v=new Ft,A=new Ft,w=(I,U,D)=>[I*.01,e(I*.01,U*.01)*1e3+Jg[D],U*.01],P=I=>[L[I]*.01,L[I+2]*.001,L[I+1]*.01],L=y.faces;for(let I=0;I<L.length;I+=10){let U=L[I],D=P(I+1),V=P(I+4),O=P(I+7),W=U===4||U===9||U===7?o((D[0]+V[0]+O[0])/3,(D[2]+V[2]+O[2])/3):0,Q=ts(D,V,O);Q[1]<0?v.face(D,O,V,null,If[U],[U,W,U,W],Q.map(B=>-B)):v.face(D,V,O,null,If[U],[U,W,U,W],Q)}let b=y.sides;for(let I=0;I<b.length;I+=5){let U=b[I],D=w(b[I+1],b[I+2],U),V=w(b[I+3],b[I+4],U);A.face(D,V,[V[0],V[1]-.24,V[2]],[D[0],D[1]-.24,D[2]],Pf[U])}v.finish(_,l,!1),A.finish(_,f,!1);let S=new Ft;Qg(S,y.stripes,y.crossings,y.slots,e),S.finish(_,h,!1)}let d=new Set,p=1/0,g=0,x=0,m=!1;return(y,_)=>{let v=(y.x+16.16)*1e3,A=(y.z+16.16)*1e3;if(!m&&Math.abs(_-x)<.09&&Math.hypot(p-v,g-A)<20)return!1;p=v,g=A,x=_;let w=[];for(let b of s.values()){let S=ih(v,A,b.x,b.z),I=_<3.6&&S<Math.min(1530,1050+_*190),U=_<.67&&S<(b.art?518:454);b.group&&(b.group.visible=I,I&&(b.seen=performance.now()),b.art&&(b.art.visible=U)),I&&(!b.group||U&&!b.art)&&w.push([S,b,U])}w.sort((b,S)=>b[0]-S[0]);let P=0,L=performance.now();for(let[,b,S]of w)if(b.group||(b.group=new xn,u(b,b.group),t.add(b.group),d.add(b)),S&&!b.art&&(b.art=new xn,n(b,b.art),b.group.add(b.art)),b.seen=performance.now(),P++,P>=4&&performance.now()-L>9||P>=12)break;if(d.size>98)for(let b of[...d].sort((S,I)=>I.seen-S.seen).slice(83))b.group.visible||(Es(b.group),b.group=null,b.art=null,d.delete(b));return m=P<w.length,P>0}}var Ac=class extends Ft{constructor(){super(),this.parameters=[]}set(...e){this.current=e}vert(e,t,n,s){return this.parameters.push(...this.current),super.vert(e,t,n,s)}geometry(){let e=super.geometry();return e.setAttribute("details",new $t(this.parameters,4)),e}};function t_(i,e,t,n,s,r,a,o,c){let l=(d,p,g)=>[e+d*r-p*a,s+g,t+d*a+p*r],h=c()>.5?12170663:10790297;if(i.box(e,s-.21,t,n*1.05,.49,n*.78,5724501,r,a),i.box(e,s+.28,t,n,.62,n*.75,h,r,a),!o)return;i.box(e,s+.9,t,n+.072,.072,n*.75+.075,14407883,r,a);let f=n*.22,u=l(-n*.135,0,.98);for(let d=0;d<10;d++){let p=Ot*d/10,g=Ot*(d+1)/10;i.face(u,l(Math.cos(g)*f-n*.135,Math.sin(g)*f,.981),l(Math.cos(p)*f-n*.135,Math.sin(p)*f,.981),null,4803657)}i.box(u[0],.983+s,u[2],n*.07,.025,n*.07,10593440,r,a);for(let d of[-1,1]){let p=l(.15*n,d*n*.38,.38);i.box(p[0],p[1],p[2],n*.58,.41,.044,5724499,r,a);for(let g=0;g<3;g++)i.box(p[0],p[1]+g*.125,p[2],n*.59,.034,.063,9934987,r,a)}}var ci={home:[15063235,13617336,15459024,14075045,13420466,15919315,12699841,11712170,13680045],shop:[14996405,15130055,15126965,14271913,13022885,12365729,13748142,15195339,14928045],brick:[11234643,10049598,11758411,10777434,9592395],mission:[15788252,15193265,15786441,15525851,14465428],tile:[11359552,12939599,12084803,11363398,12937543,12282184],asphalt:[6382178,7893868,6510931,9077628,8222316],tar:[12433579,10986135,13157559,9868947,14210763],metal:[11646902,10134951,12368814,8950419,12895936],canopy:[2640193,2448469,10240053,11827012,3421748,3560803,14867396]},sh=(i,e)=>i[e%i.length],Tc;function n_(){if(Tc)return Tc;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=["COFFEE","MARKET","BAKERY","STUDIO","KITCHEN","BOOKS","GALLERY","BICYCLES","BISTRO","C A F É","FLOWERS","SURF SHOP","HOTEL","DINING","PIZZERIA","RECORDS"];e.textAlign="center",e.textBaseline="middle",t.forEach((s,r)=>{let a=r%2*512,o=(r>>1)*128;e.fillStyle=["#243a36","#742f24","#393531","#eee0c4","#2b3d48"][r%5],e.fillRect(a,o,512,128),e.fillStyle=r%5===3?"#352b1e":"#fff0cb",e.font=r%3?"bold 56px Arial":"60px Georgia",e.fillText(s,a+256,o+64,440);for(let c of[15,110])e.fillRect(a+29,o+c,454,2)});let n=new ni(i);return n.colorSpace=hn,n.anisotropy=8,Tc=new un({map:n,side:It}),Tc}function i_(i,e,t,n,s,r,a,o){let c=Math.abs(i[1]-22369.3)<.2&&Math.abs(i[2]-8549.9)<.2,l=[],h=0,f=0,u=0,d=0,p=0;for(let Se=1;Se<i.length;Se+=2){let we=i[Se],Ge=i[Se+1];c&&Se<=9&&(Ge-=3.26),h+=we,f+=Ge,u+=s(we,Ge)*1e3,l.push(new ot(we,Ge))}let g=l.length;h/=g,f/=g,u/=g;let x=Math.abs(cr.area(l));if(x<8)return;for(let Se=0;Se<g;Se++){let we=l[Se].distanceTo(l[(Se+1)%g]);we>d&&(d=we,p=Se)}let m=l[p],y=l[(p+1)%g],_=(y.x-m.x)/d,v=(y.y-m.y)/d,A=Bn(h,f),w=Gt(A),P=w()*21.374,L=i.mat||0,b=x<378&&i[0]<7.1,S=x>320&&x<1970,I=f>25950||h<24400&&h>22300&&f<9e3,U=L===1||!i.mat&&w()<.19,D=i[0]<5.8?1:Math.max(2,Math.round(i[0]/3.35));x>1550&&i[0]<8.4&&(D=1);let V=x>1770&&D<3&&!I,O=c?3:U?4:V?5:b&&!I?1:D>=4?6:I||S?w()<.22?2:3:1,W=sh([[],ci.home,ci.brick,ci.shop,ci.mission,ci.shop,ci.home][O],A),Q=kt(W,.88+w()*.17),B=yc(Q,15657178,.48),se=U?8602931:6907743,re=U?.43:b?.34:.18,Le=Math.max(2.9,i[0])*1.075,Ne=!!i.hips||g===4&&(U||b)&&(!i.data||U),et=U&&Ne?1:Ne?L===5||L===3&&w()<.13?3:2:V||L===7&&w()<.22?3:4,nt=sh([[],ci.tile,ci.asphalt,ci.metal,ci.tar][et],A>>>7);!U&&L===2&&(nt=9271920),!U&&L===6&&(nt=5593169),L===5&&et!==1&&(nt=13684419),L===4&&et===2&&(nt=9996150),nt=kt(nt,.85+w()*.27);let at=Ne?ai(.173*x/d,.68,2.91):0,X=u+Le-at*.39,ne=i.front??p,xe=sh(ci.canopy,A>>>4),Fe=(X-u)/D;for(let Se=0;Se<g;Se++){let we=l[Se],Ge=l[(Se+1)%g],R=we.distanceTo(Ge);if(R<.08)continue;let Ce=(Ge.x-we.x)/R,Ae=(Ge.y-we.y)/R,le=(C,M,k)=>[we.x+C*Ce+M*Ae,k,we.y+C*Ae-M*Ce],ee=(C,M,k,J,K,H,ue,te=!1)=>{let ve=le(C,M,k);n.box(ve[0],k,ve[2],J,K,H,ue,Ce,Ae,te)},Ue=Math.max(1,Math.round(R/(O===5?6.7:O===1?3.52:O===6?2.85:4.15))),he=R/Ue,We=Se===ne||!b&&I&&R>d*.63;if(e.set(R<1.34?0:O,P,he,Fe),e.face(le(R,0,u-5.25),le(0,0,u-5.25),le(0,0,X),le(R,0,X),Q,[R,-5.25,0,X-u]),!(R<.44)){if(Ne)ee(R*.5,re*.45,X-.168,R+re*1.55,.173,re*1.26,se,r),r&&ee(R*.5,re*.52,X-.012,R+re*1.8,.059,re*1.29,nt);else{let C=.315+A%5*.044;ee(R*.5,-.115,X-.21,R+.12,C+.21,.27,Q),r&&(ee(R*.5,-.11,X+C,R+.24,.078,.46,B),ee(R*.5,.094,X-.29,R+.21,.165,.242,yc(B,9798768,.39)))}if(r){if(R>3&&(ee(R*.5,.026,u-.25,R,.63,.099,kt(Q,.6)),D>1&&O!==5&&ee(R*.5,.066,u+Fe-.092,R+.14,.21,.21,B)),O===1||O===5){if(We&&R>5&&O===1){let C=le(1.1,.82,u);if(on(a,"Cedar gate",C[0],C[1],C[2],Math.PI/2-Math.atan2(Ae,Ce)),R>8&&A%3===1)for(let k of[1.9,3.3,4.7]){let J=le(k,1.15,u);on(a,"Planter",J[0],J[1],J[2],Math.atan2(-Ae,Ce),1.35,1,1.12),on(a,"Agave",J[0],J[1]+.48,J[2],k,.78,.77,.59)}let M=(Math.floor(Ue*.5)+.5)*he;ee(M,.62,u+Fe*.79,2.45,.122,1.29,se,!0);for(let k of[-1,1])ee(M+k*1.08,1.14,u-.34,.13,Fe*.79+.34,.135,B)}R>3.5&&ee(.18,.075,u-.36,.102,X-u+.36,.135,7960688)}else if(R>3.8&&We){let C=u+Math.min(3.35,Fe*.81),M=le(R*.5,1.07,u);if(ee(R*.5,.624,u-.33,R*.966,.47,1.37,12298386),c&&R>100)continue;if(U&&R>7&&R<38&&Fe>=3.44&&A%2===0){let J=Math.max(2,Math.round(R/3.9));for(let K=0;K<J;K++){let H=le((K+.5)*R/J,1.41,u+.106);on(a,"Arcade",H[0],H[1],H[2],Math.PI-Math.atan2(Ae,Ce),R/J/3.968,Math.min(.926,Fe/5.65),.68)}continue}if(O===3&&R>14&&R<30&&A%7===3)for(let J of[R*.25,R*.68]){let K=le(J,2.49,u);on(a,"Terrace",K[0],s(K[0],K[2])*1e3+.15,K[2],Math.atan2(-Ae,Ce),.86)}let k=A%4!==0&&D<=3||U;for(let J=0;J<Ue;J++){let K=(J+.5)*he;if(ee(J*he,.096,u-.29,.31,C-u+.4,.252,B),k){let H=J*he+.148,ue=H+he-.296;if(n.face(le(ue,.06,C+.15),le(H,.06,C+.15),le(H,1.19,C-.26),le(ue,1.19,C-.26),xe),ee(K,1.17,C-.47,he-.296,.213,.081,kt(xe,.83)),A%4===2)for(let te=0;te<7;te++){let ve=H+(ue-H)*(te+.27)/7,Re=ve+(ue-H)*.054;n.face(le(Re,.06,C+.158),le(ve,.06,C+.158),le(ve,1.2,C-.252),le(Re,1.2,C-.252),14930869)}for(let te of[H,ue])n.face(le(te,0,C+.15),le(te,0,C-.26),le(te,1.16,C-.26),null,xe)}if(D>=2)for(let H=1;H<Math.min(4,D);H++){let ue=u+H*Fe+Fe*.26;if(ee(K,.098,ue,he*.61,.114,.28,B),(O===6||U)&&he>2&&A%3===0){if(H===1&&J%2){let te=le(K,.69,ue-.114);on(a,"Juliet",te[0],te[1],te[2],Math.PI-Math.atan2(Ae,Ce),he*.24,1,1);continue}ee(K,.496,ue-.11,he*.78,.14,1.02,B,!0),ee(K,.953,ue+.84,he*.776,.073,.061,3421235);for(let te of[-.355,-.17,0,.17,.355])ee(K+te*he,.953,ue,.052,.84,.056,3750455)}}}if(R>6&&I&&O!==6&&Fe>2.98){let J=(Math.floor(Ue*.5)+.5)*he,K=(A>>>7)%16,H=le(J,.122,u+.023);he>2.6&&on(a,"Bronze entry",H[0],H[1],H[2],Math.atan2(-Ae,Ce),.89,Math.min(1,(C-u-.32)/2.79),1);let ue=R*.5,te=C+.266,ve=Math.min(R*.34,1.78),Re=Math.min(.75,Fe-.09-(te-u));if(Re>.295&&A%5!==1){ee(ue,.182,te,ve*2+.1,Re+.07,.296,3157289,!0);let ae=K%2*.5,ce=1-((K>>1)+1)/8;o.face(le(ue+ve,.335,te+.035),le(ue-ve,.335,te+.035),le(ue-ve,.335,te+Re+.035),le(ue+ve,.335,te+Re+.035),16777215,[ae+.005,ce+.003,ae+.495,ce+.122])}D===1&&R>9&&A%3!==1&&(ee(R*.5,.159,X-.483,R+.22,.199,.386,B,!0),ee(R*.5,.129,X-.61,R+.23,.062,.328,yc(B,9857870,.35)))}}}}}function De(Se,we,Ge,R=!1){let Ce=ts(Se,we,Ge);if(Ce[1]<0){let he=we;we=Ge,Ge=he,Ce=ts(Se,we,Ge)}let Ae=Math.hypot(Ce[0],Ce[2]),le=_,ee=v;!R&&Ae>.12&&(le=Ce[2]/Ae,ee=-Ce[0]/Ae),t.set(et,P,0,0);let Ue=t.pos.length/3;for(let he of[Se,we,Ge]){let We=he[0]-h,C=he[2]-f;t.vert(he,[We*le+C*ee,(-We*ee+C*le)/Math.max(.73,Ce[1])],nt,Ce)}t.index.push(Ue,Ue+1,Ue+2)}let ze=l.map(Se=>[Se.x,X,Se.y]);if(Ne&&g===4){let Se=l[0].distanceTo(l[1])<l[1].distanceTo(l[2])?0:1,we=(Ue,he)=>da(ze[(Ue+Se)%4],ze[(he+Se)%4],.5),Ge=we(0,1),R=we(2,3),Ce=ai(.38*x/(d*d),.085,.416),Ae=da(Ge,R,Ce),le=da(R,Ge,Ce);if(Ae[1]+=at,le[1]+=at,i.ridge&&i.ridge[0]===Se){let[,Ue,he,We,C,M]=i.ridge;Ae.splice(0,3,Ue,X+M,he),le.splice(0,3,We,X+M,C)}let ee=[Ae,le];for(let Ue=0;Ue<4;Ue++){let he=(Ue+Se)%4,We=(he+1)%4,C=ze[he],M=ze[We],k=Ue>>1;De(M,C,ee[k]),Ue%2&&De(M,ee[k],ee[1-k]),r&&n.beam(C,ee[k],.093,.093,kt(nt,1.15),4)}if(r&&(n.beam(Ae,le,.127,.127,kt(nt,1.15),5),A%3===1)){let Ue=da(Ae,ze[Se],.48);n.box(Ue[0],Ue[1]-.87,Ue[2],.71,1.95,.95,9987401,_,v),n.box(Ue[0],Ue[1]+1.08,Ue[2],.83,.135,1.06,5590601,_,v)}}else if(i.hips||i.data&&r){let[Se,we]=i.hips||i.data,Ge=ze.slice();for(let R=0;R<Se.length;R+=3)Ge.push([Se[R],X+Se[R+2]*(i.hips?1:.36),Se[R+1]]);for(let R=0;R<we.length;R+=3)De(Ge[we[R]],Ge[we[R+1]],Ge[we[R+2]],!i.hips)}else for(let[Se,we,Ge]of cr.triangulateShape(l,[]))De(ze[Se],ze[we],ze[Ge],!0);if(r&&!Ne&&x>85){let Se=(R,Ce)=>{let Ae=!1;for(let le=0,ee=g-1;le<g;ee=le++){let Ue=l[le],he=l[ee];Ue.y>Ce!=he.y>Ce&&R<Ue.x+(Ce-Ue.y)*(he.x-Ue.x)/(he.y-Ue.y)&&(Ae=!Ae)}return Ae},we=ai(Math.floor(x/237+w()),1,12),Ge=[];for(let R=0;R<we*4&&Ge.length<we;R++){let Ce=(w()-.5)*.86*d,Ae=(w()-.5)*.81*x/d,le=h+_*Ce-v*Ae,ee=f+v*Ce+_*Ae;if(!(!Se(le,ee)||!Se(le+1.6,ee+1.6)||!Se(le-1.6,ee-1.6)||!Se(le-1.6,ee+1.6)||!Se(le+1.6,ee-1.6)||Ge.some(Ue=>Math.hypot(le-Ue[0],ee-Ue[1])<3.42))){if(Ge.push([le,ee]),Ge.length===1&&x>401&&A%3===1&&Se(le-4.6,ee-4.6)&&Se(le+4.6,ee+4.6)&&Se(le+4.6,ee-4.6)&&Se(le-4.6,ee+4.6))on(a,"Solar array",le,X+.187,ee,-Math.atan2(v,_),1.11,1,1),Ge.push([le+_*3,ee+v*3],[le-_*3,ee-v*3],[le+v*3,ee-_*3],[le-v*3,ee+_*3]);else if(R===0&&x>391&&A%2)on(a,"Roof plant",le,X+.075,ee,-Math.atan2(v,_));else if(R<5){let Ue=["Twin condenser","Clerestory","Flue","Twin condenser","Clerestory"][(R+A)%5];if(on(a,Ue,le,X+.097,ee,-Math.atan2(v,_),.87+w()*.22),Ue==="Twin condenser")for(let he of[1.19,1.42]){let We=le+v*he,C=ee-_*he;n.box(We,X+.08,C,2.75,.138,.107,6908770,_,v)}}else w()<.59?t_(n,le,ee,1.56+w()*.98,X+.091,_,v,!0,w):(n.box(le,X-.26,ee,1.72,.61,1.68,7698032,_,v),n.box(le,X+.35,ee,1.63,.14,1.58,9545130,_,v),n.box(le,X+.479,ee,.056,.04,1.64,13618368,_,v));if(R===0&&x>300){let Ue=le+v*1.36,he=ee-_*1.36;n.box(Ue,X-.26,he,2.4,.58,.38,11843245,_,v)}}}}}function Lf(i){let e=yf(),t=bf(),n=ns();return(s,r,a)=>{let o=new Ac,c=new Ac,l=new Ft,h=new Ft;for(let f of r)i_(f,o,c,l,i,a,s,h);h.index.length&&h.finish(s,n_(),!1),_r(s),o.finish(s,e),c.finish(s,t),l.finish(s,n)}}var Ec=Yn(7,.06,.06,.94,.94),Cc=[.238,.177,.115];function s_(i,e){let t=new Ft,n=Gt(e);t.beam([0,-.04,0],[0,1,0],.079,.008,Cc,i<2?5:3,Ec);let s=[66,34,17,9][i];for(let r=0;r<s;r++){let a=r*2.399+n()*.23,o=r/s,c=.22+.78*o,l=(1-o*.86)*(.82+n()*.31),h=[0,c,0],f=[Math.cos(a)*l,c-.12*(1-o)+.052*n(),Math.sin(a)*l],u=[-Math.sin(a),0,Math.cos(a)],d=l*(i<2?.55:.91),p=[f[0],.8,f[2]],g=kt([.82,.92,1.18],(.43+.89*o)*(.7+n()*.61));if(t.face(sn(h,u,-d),sn(h,u,d),sn(f,u,d),sn(f,u,-d),g,Yn(6),p),i<2){let x=[f[0],f[1]+.077,f[2]];t.face(sn(f,u,-d),sn(f,u,d),sn(x,u,d*.79),sn(x,u,-d*.79),g,Yn(6),p)}}return t.geometry(!1)}function r_(i,e){let t=new Ft,n=Gt(e),s=i===1||i===5,r=i===2,a=s?.5:r?.58:.594,o=s?.49:r?.426:.404,c=s?.21:.336,l=[0,c,0],h=s?.045:.047;t.beam([0,-.12,0],l,h*1.38,h,kt(Cc,.77),4,Ec);let f=i===5?0:5,u=(i===5?.93:.84)*(s?1.08:1);for(let p=0;p<f;p++){let g=p*2.39996+e*.001+n()*.31,x=(p+.5)/f*1.8-.8,m=Math.sqrt(1-x*x),y=.71+.37*n()+.145*Math.sin(g*3.4),_=(1-u*.55)*y,v=Math.cos(g),A=Math.sin(g),w=[v*m*_,a+x*o*_,A*m*_],P=u*(.68+n()*.68),L=(.76+.44*n())*(.77+.48*x),S=Math.asin(x)*.93+(n()-.5)*.9,I=[-v*Math.sin(S),Math.cos(S)*o,-A*Math.sin(S)],U=[-A,0,v],D=Yn(4),V=[[-1,-1],[1,-1],[1,1],[-1,1]],O=[L*(.88+n()*.39),L,L*(.83+.3*n())],W=t.pos.length/3;for(let[Q,B]of V){let se=sn(sn(w,U,P*Q),I,P*B),re=[se[0],.25+(se[1]-a)/o*1.45,se[2]];t.vert(se,[D[Q+1],D[B+2]],kt(O,.76+B*.15),re)}t.index.push(W,W+1,W+2,W,W+2,W+3)}let d=kt([1,1,1],i===5?.87:.65);for(let p=0;p<3;p++){let g=p*Math.PI/3,x=i===5?.96:.71,m=x*Math.cos(g),y=x*Math.sin(g);t.face([-m,a-o*.81,-y],[m,a-o*.81,y],[m,a+o*.73,y],[-m,a+o*.73,-y],d,Yn(4),As)}return t.geometry(!1)}function a_(i,e,t,n){let s=new Ft,r=Gt(n),o=(i===5||i===1?"Citrus":i===2?"Eucalyptus":"Live oak")+" "+t,[c,l]=xf(o),h=c.attributes.position;if(e===0)for(let u=0;u<h.count;u+=3){let d=[];for(let p=u;p<u+3;p++)d.push([h.getX(p)*.179,h.getY(p)*.098,h.getZ(p)*.179]);s.face(d[0],d[1],d[2],null,kt(Cc,.89),Ec)}else s.beam([0,-.079,0],[0,.51,0],.061,.018,Cc,4,Ec);let f=e===0?5:e===1?3:1;for(let u=0;u<l.length;u++){let[d,p,g]=l[u],x=[d*.176,g*.098,-p*.176],m=.53+.52*r()+.38*x[1],y=(i===2?.91:1)*(e===0?.31:e===1?.368:.476);for(let _=0;_<f;_++){let v=_*2.399+r()*1.8,A=r()*1.75-.87,w=y*(.81+r()*.49),P=[Math.cos(v),0,Math.sin(v)],L=[Math.sin(v)*A,Math.sqrt(1-A*A)*.56,-Math.cos(v)*A],b=sn(sn(x,P,(r()-.5)*.27),L,(r()-.5)*.242),S=i===2&&_%2===1,I=Yn(_===0||e>=2?4:S?8:i===5?9:i===1?15:Math.floor(r()*4)),U=r()*.46+.69,D=U*m,V=[D*(.84+r()*.32),D,D*(.87+.35*r())],O=s.pos.length/3;for(let[W,Q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let B=sn(sn(b,P,w*W),L,Q*w);S&&(B[1]+=(Q-1)*.029);let se=ai(.41+B[1]*.94+.14*Q,.41,1.38),re=[B[0]-x[0]*.59,(B[1]-.48)*1.41+.21*Q+.18,B[2]-x[2]*.59];s.vert(B,[I[W+1],I[Q+2]],kt(V,se),re)}if(e===0&&_%2===0){let W=[b[0]+L[0]*.079,b[1]+.048,b[2]+L[2]*.079],Q=s.vert(W,[(I[0]+I[2])*.5,(I[1]+I[3])*.5],kt(V,.48+W[1]),[W[0]*.57,.32+(W[1]-.55),W[2]*.57]);for(let B=0;B<4;B++)s.index.push(O+B,Q,O+(B+1)%4)}else s.index.push(O,O+1,O+2,O,O+2,O+3)}}return s.geometry(!1)}var rh=0,ya=0;function Nf(i){ya+=i;let e=.55*Math.sin(ya*1.3)+.37*Math.sin(ya*3.41)+.24*Math.sin(ya*5.79);rh+=(22*(e-Bi.value.x)-5.1*rh)*i,Bi.value.x+=rh*i,Bi.value.y=ya}var o_=[[7439702,7440723,6387278,8619346,6715214,6255949,7373896,9739877],[6850637,6521931,8031308,6719040],[8162420,7767393,6323558,7504743],[5206862,5797457,5863506,4876364],[9740394,8294486,7767897,8492399],[5533504,5666123,6388812,5335363,5794621]],ba=new zt,Uf=new tt;function Ff(i,e,t,n){let s=Kl(),r=new Map,a=new Map,o=1e5,c=1e5,l=0;for(let u of n){let[d,p]=u,g=Math.floor(d/155),x=Math.floor(p/155),m=g*1e3+x;r.has(m)||r.set(m,{x:g*155+77.5,z:x*155+77.5,trees:[]}),r.get(m).trees.push(u)}function h(u){let[d,p,g,x,m,y]=u,_=Bn(d,p),v=Gt(_),A=p>24900,w=y??(A&&g>9.2&&m<4.4&&v()<.55?4:g>11&&v()<.1?3:g>8&&v()<.21?2:g<5.2?1:0),P=o_[w],L=w===4?ai(g*.218,2.5,4.6):w===3?m*.69:w===2?m*.94:m*1.14,b=w===4?g*1.13:g*1.05;ba.position.set(d*.001-16.16,e(d,p),p*.001-16.16),ba.scale.set(.001*L,.001*b,.001*L*(.86+v()*.31)),ba.rotation.set(0,v()*Ot,0),ba.updateMatrix();let S=(.82+.36*v())*ai(.63+x*.0045,.91,1.2);return Uf.setHex(P[_%P.length]).multiplyScalar(S),{matrix:ba.matrix.clone(),color:Uf.clone(),kind:w,seed:_}}function f(u,d){let[p,g,x]=u.split("/").map(Number),m=d.length,y=a.get(u);if(!y){let A=1147+x*1103+371*p;y={geo:p!==3&&p!==4&&g<3?a_(p,g,x,A):p===4?jl(g,A):p===3?s_(g,A):r_(p,A)},a.set(u,y)}if(!y.mesh||y.capacity<m){y.mesh&&(i.remove(y.mesh),y.mesh.dispose());let A=Math.max(16,2**Math.ceil(Math.log2(m))),w=y.mesh=new Ni(y.geo,s,A);w.frustumCulled=!1,w.castShadow=g<3,w.receiveShadow=g<3,w.instanceMatrix.setUsage(El),y.capacity=A,i.add(w)}let _=y.mesh,v=0;for(let A of d)_.setMatrixAt(v,A.matrix),_.setColorAt(v,A.color),v++;_.visible=!0,_.count=m,_.instanceMatrix.needsUpdate=!0,_.instanceColor.needsUpdate=!0}return(u,d)=>{let p=(u.x+16.16)*1e3,g=(u.z+16.16)*1e3;if(Math.hypot(o-p,c-g)<27&&Math.abs(d-l)<.07)return!1;o=p,c=g,l=d;for(let{mesh:y}of a.values())y.visible=!1;if(d>3.3)return!1;let x=new Map,m=Math.min(1730,(t?790:1020)+d*360);for(let y of r.values())if(!(Math.hypot(y.x-p,y.z-g)>m+110))for(let _ of y.trees){let v=Math.hypot(_[0]-p,_[1]-g);if(v>m||_[5]===5&&v>(t?450:590))continue;let A=_.instance||(_.instance=h(_)),w=Math.hypot(v,d*454)*(t?1.21:1)*(A.kind===5?1.47:_[2]<5?1.18:1),P=w<105?0:w<217?1:w<445?2:3,L=A.kind+"/"+P+"/"+(P<2&&A.kind!==3?A.seed%3:0);x.has(L)||x.set(L,[]),x.get(L).push(A)}for(let[y,_]of x)f(y,_);return!0}}(async()=>{let i=T=>document.getElementById(T),t="#3385ff",n=(T,F,Y)=>Math.max(F,Math.min(T,Y)),s=(T,F,Y)=>T+(F-T)*Y,r=Math.PI,a={restore:"M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",plane:"M2 11L22 2l-8 20-3-8zM11 14L22 2",list:"M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",target:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",edit:"M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4",north:"M12 2L4 21l8-5 8 5zM12 2v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",reset:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5",prev:"M5 5v14M19 5L8 12l11 7z",next:"M19 5v14M5 5l11 7-11 7z",play:"M6 3l15 9-15 9z",pause:"M6 4h4v16H6zM14 4h4v16h-4z",close:"M5 5l14 14M19 5L5 19"},o=T=>`<svg viewBox="0 0 24 24" fill="${["play","pause"].includes(T)?"currentColor":"none"}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${a[T]}"/></svg>`;document.querySelectorAll("[data-i]").forEach(T=>T.insertAdjacentHTML("afterbegin",o(T.dataset.i)));let c=T=>{let F=i(T),Y=JSON.parse(F.textContent);return F.remove(),Y},l=Promise.all([va(),va("bake"),va("studio"),va("sites")]),h=fetch("course-districts.json").then(T=>T.json()),{tiles:f,route:u,keys:d,photos:p}=await fetch("landform.json").then(T=>T.json()),g=`Community Data License Agreement - Permissive - Version 2.0

This is the Community Data License Agreement - Permissive, Version 2.0 (the &quot;agreement&quot;). Data Provider(s) and Data Recipient(s) agree as follows:

1. Provision of the Data

1.1. A Data Recipient may use, modify, and share the Data made available by Data Provider(s) under this agreement if that Data Recipient follows the terms of this agreement.

1.2. This agreement does not impose any restriction on a Data Recipient&#x27;s use, modification, or sharing of any portions of the Data that are in the public domain or that may be used, modified, or shared under any other legal exception or limitation.

2. Conditions for Sharing Data

2.1. A Data Recipient may share Data, with or without modifications, so long as the Data Recipient makes available the text of this agreement with the shared Data.

3. No Restrictions on Results

3.1. This agreement does not impose any restriction or obligations with respect to the use, modification, or sharing of Results.

4. No Warranty; Limitation of Liability

4.1. All Data Recipients receive the Data subject to the following terms:

THE DATA IS PROVIDED ON AN &quot;AS IS&quot; BASIS, WITHOUT REPRESENTATIONS, WARRANTIES OR CONDITIONS OF ANY KIND, EITHER EXPRESS OR IMPLIED INCLUDING, WITHOUT LIMITATION, ANY WARRANTIES OR CONDITIONS OF TITLE, NON-INFRINGEMENT, MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE.

NO DATA PROVIDER SHALL HAVE ANY LIABILITY FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING WITHOUT LIMITATION LOST PROFITS), HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE DATA OR RESULTS, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

5. Definitions

5.1. &quot;Data&quot; means the material received by a Data Recipient under this agreement.

5.2. &quot;Data Provider&quot; means any person who is the source of Data provided under this agreement and in reliance on a Data Recipient&#x27;s agreement to its terms.

5.3. &quot;Data Recipient&quot; means any person who receives Data directly or indirectly from a Data Provider and agrees to the terms of this agreement.

5.4. &quot;Results&quot; means any outcome obtained by computational analysis of Data, including for example machine learning models and models&#x27; insights.
`,[[x,m],y,_=[],v={}]=await h,[A,w,P,L]=await l;pf(L),A.levels=w.streets,gf(P);let b=(()=>{let T=new Set(A.trees.remove),F=[],{adjust:Y,orchard:j,mapped:ge}=A.trees;m.forEach((Me,Ee)=>{if(T.has(Ee))return;let Pe=Y[Ee];Pe?F.push([Me[0],Me[1],Pe[0],Me[3],Pe[1],Pe[2]]):F.push(Me)});for(let Me=0;Me<j.length;Me+=3){let Ee=j[Me+2]*.1;F.push([j[Me]*.1,j[Me+1]*.1,Ee,89,Ee*.595,5])}return F.concat(ge)})(),S=[1.018,1.012,1.008,1.006,1.006,1.008,1.01,1.014,.986,.982,.98,.978,.98,.982,.985,.988,.992,1.002,1.004,1.006,1.006,1.006,1.006,1.004,1.002,.998,.995],I=1e4;try{I=+localStorage.venturaGoal||I}catch{}let U=+new URLSearchParams(location.search).get("goal");if(U>=3600&&U<=35999){I=Math.round(U);try{localStorage.venturaGoal=I,history.replaceState(null,"",location.pathname+location.hash)}catch{}}let D=0,V=!1,O="overview",W=[0,26.21875],Q=-1,B=!0,se=[0,8,17,22,26.21875],re=["Ojai loop","Valley descent","River trail","Into Ventura"],Le=T=>String(T).padStart(2,"0"),Ne=(T,F=!1)=>(T=Math.round(T),(F||T>=3600?Math.floor(T/3600)+":"+Le(Math.floor(T/60)%60):Math.floor(T/60))+":"+Le(T%60)),et=S.reduce((T,F,Y)=>T+F*Math.min(1,26.21875-Y),0),nt=T=>I*S[Math.min(26,T)]/et,at=T=>S.reduce((F,Y,j)=>F+nt(j)*n(T-j,0,1),0),X=$,ne=T=>new X((T[1]-4)*4.04,T[4]*.00165,(T[2]-4)*4.04),xe=u.map(ne),Fe=xe.map(()=>new X);function De(T){let F=0,Y=u.length-1;for(;Y>F+1;){let j=F+Y>>1;u[j][0]<=T?F=j:Y=j}return F}function ze(T,F){T=n(T,0,26.21875);let Y=De(T),j=(T-u[Y][0])/(u[Y+1][0]-u[Y][0]);return F?s(u[Y][F],u[Y+1][F],j):xe[Y].clone().lerp(xe[Y+1],j)}let Se=T=>ze(T,3)*3.28084,we=(T,F)=>(Se(F)-Se(T))/((F-T)*52.8),Ge=T=>(T>.049?"+":"")+(Math.abs(T)<.05?0:T).toFixed(1)+"%",R=T=>T===26.21875?"26.2":String(T),Ce=[0];for(let T=1;T<u.length;T++)Ce.push(Ce[T-1]+Math.max(0,u[T-1][3]-u[T][3])*3.28084);function Ae(T){let F=De(T);return Ce[F]+Math.max(0,u[F][3]*3.28084-Se(T))}let le=T=>Math.round(T).toLocaleString("en-US"),ee=(T,F,Y="")=>`<div><small>${T}</small><b>${F} <em>${Y}</em></b></div>`,Ue=T=>T===10500?"At BQ":Ne(Math.abs(10500-T))+(T<10500?" under BQ":" over BQ");function he(){return O==="fly"&&!V&&D>0&&Math.abs(Math.round(D)-D)<1e-5?Math.ceil(D)-1:Math.floor(D)}function We(){let T=O==="overview",F=O==="fly",Y=he(),[j,ge]=F?[Y,Math.min(Y+1,26.21875)]:W,Me=Ae(ge)-Ae(j),Ee=at(ge)-at(j);i("time").textContent=Ne(I),i("bq").textContent=Ue(I),i("overview").innerHTML=o("map")+(T?"Sections":"Overview"),i("title").textContent=T?"Full course":F||Q<0?D>=26.21875?"Finish":Y===26?"Final 0.22 mi":"Mile "+(Y+1):re[Q],i("sub").textContent=T?"Ojai to Ventura":F?"":Q>=0?"Mi "+j+"–"+R(ge)+" · "+Ne(Ee):"At "+Ne(at(ge),!0),i("metrics").innerHTML=ee(F?"Pace":"Avg pace",Ne(Ee/(ge-j)),"/mi")+ee(F?"Mi grade":"Avg grade",Ge(we(j,ge)))+ee(F?"Mi loss":"Descent",le(Me),"ft")+ee(F?"Loss so far":"Climb",le(F?Ae(D):Me+Se(ge)-Se(j)),"ft"),i("play").innerHTML=o(V?"pause":"play"),i("play").title=V?"Pause":"Play flyover",i("play").setAttribute("aria-label",i("play").title)}let C=-1,M="",k=!0,J="";function K(){let T=[O,Q,I,V,he(),D===26.21875].join();J!==T&&(We(),J=T),O==="fly"&&(i("sub").textContent=Ne(at(D),!0)+" elapsed",i("metrics").lastChild.lastChild.firstChild.nodeValue=le(Ae(D))+" "),i("distance").textContent=D.toFixed(2)+" / 26.22 mi",i("read").textContent=le(Se(D))+" ft  ·  "+Ge(we(Math.max(0,D-.04),Math.min(26.21875,D+.04)))+" grade",Be()}let H,ue,te,ve,Re=0,ae=0,ce=i("profile"),Xe=ce.getContext("2d"),He=i("overlay"),oe=He.getContext("2d"),je=document.createElement("canvas"),N=[0,5,10,15,20,26.21875],_e,fe,me=T=>6+T/26.21875*(_e-12),de=T=>fe-21-T/1080*(fe-30);function ie(){_e=ce.clientWidth,fe=ce.clientHeight,je.width=ce.width,je.height=ce.height;let T=je.getContext("2d");T.scale(ve,ve),T.font="11px -apple-system, Arial";for(let j of N)T.textAlign=j===0?"left":j===26.21875?"right":"center",T.fillStyle="#e5edf9",T.fillText(R(j)+(j===26.21875?" mi":""),me(j),fe-3),T.fillStyle="#ffffff24",T.fillRect(me(j),8,1,fe-27);let F=new Path2D;for(let j of u)F.lineTo(me(j[0]),de(j[3]*3.28084));T.lineWidth=2,T.strokeStyle="#82bdff",T.stroke(F),F.lineTo(me(26.21875),fe-19),F.lineTo(6,fe-19),F.closePath();let Y=T.createLinearGradient(0,0,0,fe-14);Y.addColorStop(0,"#4f9cffad"),Y.addColorStop(1,"#408aff10"),T.fillStyle=Y,T.fill(F)}function Be(){Xe.clearRect(0,0,_e,fe),Xe.drawImage(je,0,0,_e,fe),Xe.fillStyle="#579bff32",Xe.fillRect(me(W[0]),4,me(O==="section"?W[1]:D)-me(W[0]),fe-22),Xe.fillStyle="#fff",Xe.fillRect(me(D)-.75,4,1.5,fe-22),Xe.beginPath(),Xe.arc(me(D),de(Se(D)),4,0,7),Xe.fill(),ce.setAttribute("aria-valuenow",D.toFixed(4))}let ke=i("modal");function bt(T){Vi(),ke.innerHTML='<button class=close title="Close">'+o("close")+"</button>"+T,ke.querySelector("button").onclick=()=>ke.close(),ke.showModal(),ke.scrollTop=0}i("goal").onclick=()=>{let T=I;bt("<h2>Goal time</h2><div id=steps>"+["Hours","Minutes","Seconds"].map((j,ge)=>`<div><button aria-label="Increase ${j}" data-step="${[3600,60,1][ge]}">${o("plus")}</button><output></output><small>${j}</small><button aria-label="Decrease ${j}" data-step="-${[3600,60,1][ge]}">${o("minus")}</button></div>`).join("")+'</div><input aria-label="Target finish time" id=slider type=range step=5><p id=preview></p><button class=primary id=apply>Apply goal</button>');let F=i("slider");function Y(j,ge=!0){T=n(j,3600,35999),ge&&(F.min=Math.max(3600,Math.floor(T/300)*300-900),F.max=Math.min(35999,+F.min+2100)),F.value=T,F.setAttribute("aria-valuetext",Ne(T));let Me=Ne(T,!0).split(":");ke.querySelectorAll("output").forEach((Ee,Pe)=>Ee.textContent=Me[Pe]),i("preview").innerHTML=Ne(T/26.21875)+" /mi · "+Ue(T)+"<br><small>Dashboard BQ target · 2:55:00</small>"}ke.querySelectorAll("[data-step]").forEach(j=>j.onclick=()=>Y(T+Number(j.dataset.step))),F.oninput=()=>Y(+F.value,!1),Y(T),i("apply").onclick=()=>{I=T;try{localStorage.venturaGoal=I}catch{}ke.close(),B=!0}};let mt=!1;function Sn(T){mt=T,document.body.classList.toggle("cinema",T),T?i("restore").focus({preventScroll:!0}):i("cinema").focus({preventScroll:!0}),rs()}i("cinema").onclick=()=>Sn(!0),i("restore").onclick=()=>Sn(!1),i("layers").onclick=()=>{let T=[["startView","Ojai orchards",0,1,-.18,0],["arcadeView","Ojai arcade",5.55,.79,-.292,-.034],["valleyView","Valley descent",13.2,1.12,-.31,0],["riverView","Ventura River Trail",21.59,1,-.088,0],["palmView","Palm promenade",25.995,.67,-.17,-.02],["finishView","Ventura approach",26.013,1,0,0],["avenueView","Downtown Ventura",26.105,.69,.08,-.035]];bt(`<h2>Scenic views</h2>${T.map(([F,Y,j])=>`<button class=choice id="${F}">${Y}<span>${j===0?"Start":"Mi "+j.toFixed(2)}</span></button>`).join("")}
 <button class=primary id=wholeRun>${o("play")} Fly full course</button>
 <p>Drag to orbit and tilt. Pinch or scroll to zoom. Use the frame button to hide the route and controls, then tap the scene to play or pause.</p>
 <details><summary>Map data and credits</summary>
 <p>The streets follow <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> via Geofabrik, under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL</a>. Racecast provides the GPS route. Terrain uses Mapzen / AWS Terrain Tiles with 1.65× vertical relief.</p>
 <p>Microsoft Global ML Building Footprints, USGS coastal LiDAR and land cover estimated from USDA NAIP inform the model. Architecture, vegetation and street details are reconstructed for visualization. Positions, dimensions and finishes are approximate.</p><details><summary>Microsoft data license</summary><pre>${g}</pre></details></details>`);for(let[F,,Y,j,ge,Me]of T)i(F).onclick=()=>{ke.close(),Ns(Y),$n=j,kn=ge,jt=Me,rs()};i("wholeRun").onclick=()=>{ke.close(),Pc(),ch()}};function wn(T=[0,1,2,3]){bt("<h2>Course sections</h2>"+T.map(F=>`<button class=choice data-part="${F}">${re[F]} <span>Mi ${se[F]}–${R(se[F+1])} · ${Ne(at(se[F+1])-at(se[F]))}</span></button>`).join("")),ke.querySelectorAll("[data-part]").forEach(F=>F.onclick=()=>{ke.close(),Dc(+F.dataset.part)})}i("splits").onclick=()=>{bt("<h2>Mile splits</h2><p>"+Ne(I)+" goal · Choose a row to view that mile.</p><table><thead><tr><th>Mile</th><th>Pace</th><th>Elapsed</th><th>Grade</th><th>Loss ft</th><th>Σ loss ft</th></tr></thead><tbody>"+S.map((T,F)=>{let Y=Math.min(F+1,26.21875);return`<tr class="${F===he()?"current":""}"><td><button>${F===26?"0.22":F+1}</button></td><td>${Ne(nt(F))}</td><td>${Ne(at(Y),!0)}</td><td>${Ge(we(F,Y))}</td><td>${le(Ae(Y)-Ae(F))}</td><td>${le(Ae(Y))}</td></tr>`}).join("")+'</tbody></table><p>Σ loss is cumulative descent. Grades use net change. GPS estimates via <a href="https://racecast.io/race/ventura-marathon" target="_blank">Racecast</a> · USDA NAIP / USGS · Mapzen terrain (1.65× relief).</p>'),ke.querySelectorAll("tbody tr").forEach((T,F)=>T.onclick=()=>{ke.close(),Lc(F)})};let Ma=new Map,Ps=new Set(d),In=new Map;function Zn(T,F){let Y=Math.floor(T*2),j=Math.floor(F*2),ge=Ma.get(Y+"-"+j);if(!ge)return 0;let Me=(T*2-Y)*48,Ee=(F*2-j)*48,Pe=Math.floor(Ee)*49+Math.floor(Me),ye=Me%1,Ve=Ee%1;return(ye+Ve<1?ge[Pe]*(1-ye-Ve)+ge[Pe+1]*ye+ge[Pe+49]*Ve:ge[Pe+50]*(ye+Ve-1)+ge[Pe+1]*(1-Ve)+ge[Pe+49]*(1-ye))*.00165/4}function br(){u.forEach((T,F)=>xe[F].y=Zn(T[1],T[2])),rs()}let bi=[],Ds=0,ki=-1,Ls=0;function Us(){if(O!=="fly"){bi=[],ki=-1;return}let T=performance.now();if(T-Aa<95&&ce.hasPointerCapture(hh)||Math.abs(D-ki)<.012&&bi.length)return;ki=D;let F=new Set;for(let ge of[0,.045,-.045,.13,.23,.32,.45]){let Me=ze(D+ge,1)*8,Ee=ze(D+ge,2)*8;for(let Pe of[0,-.31,.31])for(let ye of[0,-.31,.31]){let Ve=Math.floor(Me+Pe)+"-"+Math.floor(Ee+ye);Ps.has(Ve)&&F.add(Ve)}}let Y=Math.floor(ze(D,1)*8),j=Math.floor(ze(D,2)*8);for(let ge=-1;ge<=1;ge++)for(let Me=-1;Me<=1;Me++){let Ee=Y+ge+"-"+(j+Me);Ps.has(Ee)&&F.add(Ee)}bi=[...F];for(let ge of bi)In.has(ge)&&(In.get(ge).seen=T);for(;In.size>(te?10:15);){let ge=[...In].filter(([Pe,ye])=>ye.mesh&&!F.has(Pe)).sort((Pe,ye)=>Pe[1].seen-ye[1].seen)[0];if(!ge)break;let[Me,{mesh:Ee}]=ge;Kt.remove(Ee),Ee.geometry.dispose(),Ee.userData.roof?.dispose(),Ee.material.map.dispose(),Ee.material.dispose(),In.delete(Me)}Mr()}function Mr(){for(let T of bi){if(Ds>=2)return;if(In.has(T))continue;let F={seen:performance.now()};In.set(T,F),Ds++,Sa(T,F).catch(()=>{Ps.delete(T),In.delete(T)}).finally(()=>{Ds--,Mr()})}}async function Sa(T,F){let[Y,j]=T.split("-").map(Number),ge=Y/8,Me=j/8,Ee=new Image;if(Ee.decoding="async",Ee.src="biomes/"+T+".webp",await Ee.decode(),!bi.includes(T)){In.delete(T);return}let Pe=new an(Ee);Pe.colorSpace=Xn,Pe.anisotropy=8,Pe.needsUpdate=!0;let ye=new mi(.505,.505,12,12);ye.rotateX(-r/2);let Ve=ye.attributes.position;for(let lt=0;lt<Ve.count;lt++)Ve.setY(lt,Zn(ge+lt%13/96,Me+Math.floor(lt/13)/96));ye.computeVertexNormals();let Ke=new Jt(ye,th(Pe,!0,{transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-1}));Ke.position.set((ge+.0625-4)*4.04,0,(Me+.0625-4)*4.04),Ke.receiveShadow=!0,F.mesh=Ke,F.start=Ls=performance.now(),Kt.add(Ke),B=!0}function Rc(T){if(Us(),Ls){let F=!1;for(let Y of In.values())Y.mesh&&Y.mesh.material.opacity<1&&(Y.mesh.material.opacity=n((T-Y.start)/260,0,1),Y.mesh.material.opacity<1?F=!0:(Y.mesh.material.transparent=!1,Y.mesh.material.depthWrite=!0,Y.mesh.material.needsUpdate=!0,zn.shadowMap.needsUpdate=!0));return F||(Ls=0),F}return!1}let Kt=new Xr,_n=new mn(43,1,.003,115);Kt.background=new tt(11650251),Kt.fog=new Wr(11650251,19,52);let zn;try{zn=new xc({canvas:i("terrain"),antialias:!1,alpha:!1})}catch(T){throw i("loading").textContent="3D terrain needs WebGL 2. Try a browser with hardware acceleration.",T}i("terrain").addEventListener("webglcontextlost",T=>{T.preventDefault(),Vi(),Ht=!1,i("loading").hidden=!1,i("loading").textContent="Restoring terrain…"}),i("terrain").addEventListener("webglcontextrestored",()=>{Ht=!0,B=!0,i("loading").hidden=!0}),wf(Kt,zn,()=>B=!0),Kt.add(new Qr(13230591,9994605,1.375));let vn=new ta(16768950,4.93);vn.position.set(-4,4,2),Kt.add(vn);let Ic=Af(zn,Kt,_n,vn),E=[],z=new Map,q=160;function Z(T,F){let Y=Math.floor(T/q)+":"+Math.floor(F/q);return z.has(Y)||z.set(Y,{x:(Math.floor(T/q)+.5)*q*.001-16.16,z:(Math.floor(F/q)+.5)*q*.001-16.16,b:[],roads:[]}),z.get(Y)}function G(T,F){return E.find(Y=>T>=Y.x&&F>=Y.z&&T<Y.x+Y.n&&F<Y.z+Y.n)}function pe(T,F){let Y=Zn(T/4040,F/4040);if(Y)return Y;let j=G(T,F);if(!j)return 0;let ge=(T-j.x)/j.n*j.r,Me=(F-j.z)/j.n*j.r,Ee=Math.floor(ge),Pe=Math.floor(Me),ye=Ee+Pe*(j.r+1),Ve=j.heights;return s(s(Ve[ye],Ve[ye+1],ge-Ee),s(Ve[ye+j.r+1],Ve[ye+j.r+2],ge-Ee),Me-Pe)*.00165/4}let Te,Oe,Ie,$e,Qe;function qe(T,F){let Y=new xn;T.b.length&&Ie(Y,T.b,F),Kt.add(Y),T.group=Y,T.near=F}function ut(){E.sort((T,F)=>T.n-F.n),x.forEach((T,F)=>{T.data=y[F],T.ridge=w.roof[F],T.mat=_[F],T.hips=v[F],T.id=F,Z(T[1],T[2]).b.push(T)}),_f(Kt,pe),Ie=Lf(pe),Qe=Df(A,pe,Kt,Cf(pe)),$e=Rf(b,x),Oe=Ff(Kt,pe,te,b),Te=Sf(L,Kt,pe,te),vn.castShadow=!0,vn.shadow.mapSize.set(2048,2048),Object.assign(vn.shadow.camera,{left:-.216,right:.216,top:.216,bottom:-.216,near:6.26,far:7.74}),vn.shadow.camera.updateProjectionMatrix(),vn.shadow.bias=-67e-6,vn.shadow.normalBias=155e-6,vn.shadow.radius=1.32,Kt.add(vn.target),zn.shadowMap.type=na,zn.shadowMap.autoUpdate=!1,zn.shadowMap.enabled=!0}let _t=new X(100,100,100),Mt=[],Lt=0;function St(T,F){let Y=[];$e(T,F);let j=Oe(T,F),ge=Te(T,F);j=ge||j;let Me=Qe(T,F);j=j||Me;for(let ye of z.values()){let Ve=Math.hypot(ye.x-T.x,ye.z-T.z),Ke=F<3.6&&Ve<Math.min(1.6,.88+F*.37),lt=F<.59&&Ve<(ye.near?.37:.322);ye.group&&(Ke!==ye.group.visible&&(j=!0),ye.group.visible=Ke,Ke&&(ye.last=performance.now())),Ke&&(!ye.group||ye.near!==lt)&&Y.push([Ve+(ye.group&&ye.near?.7:0),ye,lt])}Y.sort((ye,Ve)=>ye[0]-Ve[0]);let Ee=performance.now(),Pe=0;for(let[,ye,Ve]of Y)if(ye.group?Es(ye.group):Mt.push(ye),qe(ye,Ve),ye.last=performance.now(),j=!0,Pe++,Pe>=6&&performance.now()-Ee>7||Pe>=19)break;if(Mt.length>184){Mt.sort((Ve,Ke)=>Ke.last-Ve.last);let ye=Mt.filter((Ve,Ke)=>Ke<163||Ve.group.visible);for(let Ve of Mt)ye.includes(Ve)||(Es(Ve.group),Ve.group=null);Mt=ye}return(_t.distanceTo(T)>.032||j)&&(_t.copy(T),vn.target.position.copy(T),vn.position.copy(T).add(Cs.clone().multiplyScalar(7)),zn.shadowMap.needsUpdate=!0),Pe<Y.length||Me||ge}let Ze=new Set(f.filter(T=>T[2]===.5).map(T=>T[0]+","+T[1]));async function Et([T,F,Y,j,ge,Me]){let Ee=new Image;Ee.src="data:image/webp;base64,"+Me,await Ee.decode();let Pe=Ee;matchMedia("(pointer:coarse)").matches&&Ee.width>1024&&(Pe=document.createElement("canvas"),Pe.width=Pe.height=Y===.5?1024:768,Pe.getContext("2d").drawImage(Ee,0,0,Pe.width,Pe.height));let ye=new an(Pe);ye.colorSpace=Xn,ye.anisotropy=4,ye.needsUpdate=!0;let Ve=new Uint16Array(Uint8Array.from(atob(ge),Pt=>Pt.charCodeAt(0)).buffer);Y===.5&&Ma.set(T*2+"-"+F*2,Ve);let Ke=new mi(Y*4.04,Y*4.04,j,j);Ke.rotateX(-r/2);let lt=Ke.attributes.position;for(let Pt=0;Pt<lt.count;Pt++)lt.setY(Pt,Ve[Pt]*.00165/4);if(Ke.computeVertexNormals(),Y===2){let Pt=Ke.index.array,Vn=[];for(let Ye=0;Ye<j;Ye++)for(let xt=0;xt<j;xt++){if(Ze.has(T+Math.floor(xt/(j/4))/2+","+(F+Math.floor(Ye/(j/4))/2)))continue;let st=6*(xt+Ye*j);for(let ht=0;ht<6;ht++)Vn.push(Pt[st+ht])}Ke.setIndex(Vn)}let Tn=new Jt(Ke,th(ye,!1,{polygonOffset:!0,polygonOffsetFactor:.01,polygonOffsetUnits:6}));Tn.position.set((T+Y/2-4)*4.04,0,(F+Y/2-4)*4.04),Kt.add(Tn),Tn.receiveShadow=Y===.5,Y<=2&&E.push({x:T*4040,z:F*4040,n:Y*4040,r:j,heights:Ve,mat:new un({map:ye,side:It})})}let Je,Bt,kn=0,jt=0,$n=1,vt=26.21875,Ht=!1,yn=T=>Math.atan2(Math.sin(T),Math.cos(T));function cn(){let[T,F]=W,Y=ze(T),j=ze(F),ge=j.clone().sub(Y),Me=te?Math.atan2(ge.x,ge.z):Math.atan2(ge.z,-ge.x);O==="overview"&&(Me=te?-.28:1.03);let Ee=te?1.15:.84,Pe=Math.sin(Me),ye=Math.cos(Me),Ve=1/0,Ke=-1/0,lt=1/0,Tn=-1/0;for(let ft=De(T);ft<=Math.min(xe.length-1,De(F)+1);ft++){let{x:Wt,z:Ct}=xe[ft],Dt=Wt*ye-Ct*Pe,yt=Wt*Pe+Ct*ye;Ve=Math.min(Ve,Dt),Ke=Math.max(Ke,Dt),lt=Math.min(lt,yt),Tn=Math.max(Tn,yt)}let Pt=(Ve+Ke)/2,Vn=(lt+Tn)/2,Ye=new X(Pt*ye+Vn*Pe,(Y.y+j.y)/2,Vn*ye-Pt*Pe),xt=te?H-60:H-200,st=ae,ht=.72;for(let ft=De(T);ft<=Math.min(xe.length-1,De(F)+1);ft++){let{x:Wt,y:Ct,z:Dt}=xe[ft].clone().sub(Ye),yt=Wt*Pe+Dt*ye,Xt=yt*Math.cos(Ee)+Ct*Math.sin(Ee);ht=Math.max(ht,Xt+Math.max(Math.abs(Wt*ye-Dt*Pe)/Math.max(xt,160),Math.abs(yt*Math.sin(Ee)-Ct*Math.cos(Ee))/Math.max(st,140))*ue/Math.tan(43*r/360))}Bt={center:Ye,yaw:Me,pitch:Ee,dist:ht*1.04}}function ln(T){let F=new X;for(let Y=-5;Y<=5;Y++)F.addScaledVector(ze(T+Y*.007),(6-Math.abs(Y))/36);return F}function ss(){let T=ln(D+.071).sub(ln(D-.054));Bt={center:Gi?os(D):ze(D),yaw:Math.atan2(-T.x,-T.z),pitch:te?.281:.26,dist:te?.107:.097}}function li(){k=!0,H=innerWidth,ue=innerHeight,te=H<=790&&ue>550,ve=Math.min(devicePixelRatio,2),zn.setPixelRatio(Math.min(ve,1.65,Math.sqrt((te?89e4:2e6)/(H*ue)))),zn.setSize(H,ue,!1);for(let T of[He,ce])T.width=T.clientWidth*ve,T.height=T.clientHeight*ve,T.getContext("2d").setTransform(ve,0,0,ve,0,0);ie(),_n.aspect=H/ue,_n.updateProjectionMatrix(),rs()}function Of(){let T=document.querySelector("footer").getBoundingClientRect();if(document.body.style.setProperty("--cardTop",ue-T.top+"px"),mt){Re=0,ae=ue*.85;return}let F=i("goal").getBoundingClientRect().bottom+(te?47:34),Y=T.top-24;Re=(F+Y)/ue-1,ae=Y-F}function rs(){Of(),O==="fly"?ss():cn(),B=!0}function wa(){kn=jt=0,$n=1,rs()}function Vi(){V=!1,B=!0}function Pc(){Vi(),D=0,O="overview",Q=-1,W=[0,26.21875],vt=26.21875,wa()}function ah(T,F,Y){Vi(),O="section",W=[T,F],Q=Y,D=T,vt=F,wa()}let oh=T=>T<8?0:T<17?1:T<22?2:3,Dc=T=>ah(se[T],se[T+1],T),Lc=T=>ah(T,Math.min(T+1,26.21875),-1);function ch(T=!1){!T&&O!=="fly"&&(W=[0,26.21875],vt=26.21875),D>=vt-1e-4&&(D=W[0]);let F=O!=="fly";O="fly",V=!0,Fs=F?1.25:0,F?wa():rs()}function Ns(T){cs=0;let F=O!=="fly";Vi(),D=n(T,0,26.21875),vt=26.21875,W=[0,26.21875],O="fly",Q=-1,F?wa():ss(),Je=null,Fs=0,K(),B=!0}i("exit").onclick=T=>{T.preventDefault(),location.replace(i("exit").href)},i("overview").onclick=()=>O==="overview"?wn():Pc(),i("play").onclick=()=>V?Vi():ch(O==="section");function lh(T){if(O==="section")return Q>=0?Dc((Q+T+4)%4):Lc((W[0]+T+27)%27);Ns(T<0?Math.ceil(D-1e-5)-1:Math.floor(D+1e-5)+1)}i("prev").onclick=()=>lh(-1),i("next").onclick=()=>lh(1),i("north").onclick=()=>{kn=-Bt.yaw,B=!0};function Ta(T){$n=n($n*T,O==="fly"?.32:.22,Math.max(1,Math.min(4,34/Bt.dist))),B=!0}i("plus").onclick=()=>Ta(.72),i("minus").onclick=()=>Ta(1.39),He.onwheel=T=>{T.preventDefault(),Ta(Math.exp(n(T.deltaY*.002,-.3,.3)))};let hh=0,Aa=0;function Uc(T){hh=T.pointerId,Aa=performance.now();let F=ce.getBoundingClientRect(),Y=(T.clientX-F.left)*_e/F.width,j=(T.clientY-F.top)*fe/F.height,ge=N.find(Me=>Math.abs(me(Me)-Y)<(j>fe-18?16:0));Ns(ge??(Y-6)/(_e-12)*26.21875)}ce.onpointerdown=T=>{ce.setPointerCapture(T.pointerId),Uc(T)},ce.onpointermove=T=>{ce.hasPointerCapture(T.pointerId)&&Uc(T)},ce.onpointercancel=()=>{Aa=0,B=!0},ce.onpointerup=T=>{ce.hasPointerCapture(T.pointerId)&&Uc(T),Aa=0,B=!0},window.onkeydown=T=>{if(!(ke.open||T.target.tagName==="SELECT")){if(T.target===ce){let F={Home:0,End:26.21875,ArrowRight:D+.1,ArrowUp:D+.1,ArrowLeft:D-.1,ArrowDown:D-.1,PageUp:D+1,PageDown:D-1};if(T.key in F){T.preventDefault(),Ns(F[T.key]);return}}if(T.key==="Escape"&&mt){Sn(!1);return}T.code==="Space"&&(mt||T.target.tagName!=="BUTTON")&&(T.preventDefault(),i("play").click()),T.key==="ArrowLeft"&&i("prev").click(),T.key==="ArrowRight"&&i("next").click(),T.key==="Escape"&&Pc()}};let hi=new Map,Ea=0,uh=()=>{let[T,F]=hi.values();return Math.hypot(T.clientX-F.clientX,T.clientY-F.clientY)};He.onpointerdown=T=>{He.setPointerCapture(T.pointerId),hi.set(T.pointerId,T),Ea=hi.size>1?100:0},He.onpointermove=T=>{if(!hi.has(T.pointerId))return;let F=hi.get(T.pointerId),Y=T.clientX-F.clientX,j=T.clientY-F.clientY;if(Ea+=Math.abs(Y)+Math.abs(j),hi.size===2){let ge=uh();hi.set(T.pointerId,T),Ta(ge/Math.max(1,uh()))}else Ea>4&&(kn-=Y*.006,jt=n(jt+j*.005,-.49,.82),B=!0);hi.set(T.pointerId,T)},He.onpointercancel=T=>hi.delete(T.pointerId),He.onpointerup=T=>{if(hi.delete(T.pointerId),Ea>6)return;if(mt){i("play").click();return}let F=30,Y=-1;if(Fe.forEach(({x:ge,y:Me,z:Ee},Pe)=>{let ye=Math.hypot(ge-T.clientX,Me-T.clientY);Ee<1&&Ee>-1&&ye<F&&(F=ye,Y=Pe)}),Y<0)return;let j=u[Y][0];if(O==="overview"){let ge=new Set;Fe.forEach((Me,Ee)=>{Math.hypot(Me.x-T.clientX,Me.y-T.clientY)<F+4&&ge.add(oh(u[Ee][0]))}),ge.size>1?wn([...ge]):Dc(oh(j))}else O==="section"?Lc(Math.floor(j)):Ns(j)};function as(T){return T.project(_n),T.x=(T.x+1)*H/2,T.y=(1-T.y)*ue/2,T}let Gi;function Bf(){let T=[{mi:0,world:xe[0]}];for(let F=1;F<xe.length-1;F++){let Y=u[F-1][0],j=u[F][0],ge=u[F+1][0],Me=Math.min(.0042,(j-Y)*.49,(ge-j)*.49);if(Me<=0)continue;let Ee=ze(j-Me),Pe=xe[F],ye=ze(j+Me);if(Ee.clone().add(ye).addScaledVector(Pe,-2).length()<15e-5){T.push({mi:j,world:Pe});continue}for(let Ke=0;Ke<=8;Ke++){let lt=Ke/8;T.push({mi:j+Me*(2*lt-1),world:Ee.clone().multiplyScalar((1-lt)**2).addScaledVector(Pe,2*lt*(1-lt)).addScaledVector(ye,lt*lt)})}}return T.push({mi:26.21875,world:xe[xe.length-1]}),T}function Nc(T){let F=0,Y=Gi.length-1;for(;Y>F+1;){let j=F+Y>>1;Gi[j].mi>T?Y=j:F=j}return F}function os(T){T=n(T,0,26.21875);let F=Nc(T),Y=Gi[F],j=Gi[F+1];return Y.world.clone().lerp(j.world,(T-Y.mi)/Math.max(1e-8,j.mi-Y.mi))}function zf(){if(oe.clearRect(0,0,H,ue),mt)return;let T=O==="fly",F=n(Je.dist*1.85,.15,.81),Y=new Path2D,j=new Path2D,ge=!1;for(let Ye=0;Ye<xe.length;Ye++){let xt=u[Ye][0];if(T&&Math.abs(xt-D)>F){Fe[Ye].z=2;continue}let{x:st,y:ht,z:ft}=as(Fe[Ye].copy(xe[Ye]));if(!T){if(ft>=1||ft<=-1||st<-1800||st>H+1800||ht<-1800||ht>ue+1800){ge=!1;continue}ge?Y.lineTo(st,ht):Y.moveTo(st,ht),ge=!0}}oe.save(),oe.lineJoin=oe.lineCap="round";function Me(Ye,xt,st){oe.lineWidth=st,oe.strokeStyle=xt,oe.stroke(Ye)}function Ee(Ye,xt){oe.fillStyle=xt,oe.fill(Ye)}function Pe(Ye,xt,st,ht){let ft=new Path2D;return ft.arc(Ye,xt,st,0,2*r),Ee(ft,ht),ft}function ye(Ye,xt,...st){let ht=oe.createLinearGradient(0,Ye,0,xt);return st.forEach((ft,Wt)=>ht.addColorStop(Wt/(st.length-1),ft)),ht}function Ve(Ye=0,xt=0){oe.shadowColor="#04152973",oe.shadowBlur=Ye*ve,oe.shadowOffsetY=xt*ve}let Ke=[],lt;if(T){let xt=function(st,ht,ft){let Wt=(te?3.15:3.9)*(ft?1:.69),Ct=Nc(st)+1,Dt=Nc(ht),yt=[];function Xt(){if(yt.length<2){yt.length=0;return}for(let Vt=0;Vt<yt.length;Vt++){let At=yt[Vt],fn=yt[Vt-1]||At,Qt=yt[Vt+1]||At,Kn=Math.atan2(Qt.y-fn.y,Qt.x-fn.x);At.nx=-Math.sin(Kn),At.ny=Math.cos(Kn)}let Yt=(Vt,At)=>{let fn=new Path2D;for(let Qt of yt)fn.lineTo(Qt.x+Qt.nx*Qt.k*Vt,Qt.y+Qt.ny*Qt.k*Vt);for(let Qt=yt.length-1;Qt>=0;Qt--){let Kn=yt[Qt];fn.lineTo(Kn.x-Kn.nx*Kn.k*Vt,Kn.y-Kn.ny*Kn.k*Vt)}fn.closePath(),Ee(fn,At)};Yt(Wt+2.25,"#05183b96"),Yt(Wt+1.32,ft?"#f2fbff":"#e5f2ffcd"),Yt(Wt,ft?ye(lt.y-ue*.28,lt.y+ue*.26,"#51cbff","#1774ff","#1553e8"):"#6387a9"),yt.length=0}let Ca=(Yt,Vt)=>{let At=Ye(Yt),fn=n((F-Math.abs(Vt-D))/(F*.42),0,1);At.k*=fn*fn*(3-2*fn);let Qt=yt[yt.length-1];(!Qt||Math.hypot(At.x-Qt.x,At.y-Qt.y)>.15)&&yt.push(At)},ui,qt,Gn=-_n.near,Jn=(Yt,Vt)=>{let At=Yt.clone().applyMatrix4(_n.matrixWorldInverse);if(ui&&At.z<Gn!=ui.z<Gn){let fn=(Gn-ui.z)/(At.z-ui.z);Ca(ui.lerp(At,fn),s(qt,Vt,fn)),At.z>=Gn&&Xt()}ui=At,qt=Vt,At.z<Gn&&Ca(At.clone(),Vt)};Jn(os(st),st);for(let Yt=Ct;Yt<=Dt;Yt++)Jn(Gi[Yt].world,Gi[Yt].mi);Jn(os(ht),ht),Xt()};Gi??=Bf(),lt=as(os(D));let Ye=st=>{let ht=-st.z;st.applyMatrix4(_n.projectionMatrix),st.x=(st.x+1)*H/2,st.y=(1-st.y)*ue/2;let ft=n(Je.dist/ht,.038,2.7);return{x:st.x,y:st.y,k:Math.pow(ft,.78)}};D>0&&xt(Math.max(0,D-F),D,!1),D<26.21875&&xt(D,Math.min(26.21875,D+F),!0),oe.globalCompositeOperation="destination-in",oe.fillStyle=ye(lt.y-ue*.37,lt.y-ue*.015,"#0000","#0007","#000f","#000f"),oe.fillRect(0,0,H,ue),oe.globalCompositeOperation="source-over",Ke.push([lt.x,lt.y,25,25])}else{let Ye=te?3.6:4.35;if(O==="section"){let[st,ht]=W,ft=as(ze(st)),Wt=as(ze(ht));ge=!1;let Ct=({x:Dt,y:yt,z:Xt})=>{if(Xt<=-1||Xt>=1){ge=!1;return}ge?j.lineTo(Dt,yt):j.moveTo(Dt,yt),ge=!0};Ct(ft);for(let Dt=De(st)+1;Dt<=De(ht);Dt++)Ct(Fe[Dt]);Ct(Wt),Me(Y,"#132d47a0",Ye+1.4),Me(Y,"#e2eeffc9",Ye-.8)}let xt=O==="section"?j:Y;Ve(4,1.5),Me(xt,"#082863c0",Ye+3.8),Ve(),Me(xt,"#f7fcff",Ye+2.5),Me(xt,"#176df6",Ye)}let Tn=document.querySelector("footer").getBoundingClientRect().top,Pt=i("tools").getBoundingClientRect();function Vn(Ye,xt,st=!1){if(T&&Math.abs(Ye-D)>F*.85)return;let{x:ht,y:ft,z:Wt}=as(T?os(Ye):ze(Ye));if(Wt>=1||Wt<=-1||ft>Tn+10)return;let Ct=st?Ye===0?32:36:12;if(ht<0||ht>H||ft<0)return;let Dt,yt,Xt=1/0,Ca=st?T?[[0,-48]]:[[0,-30],[0,30],[44,-23],[-44,-23],[44,23],[-44,23]]:[[0,0]];for(let[qt,Gn]of Ca){let Jn=ht+qt,Yt=ft+Gn;if(Jn<Ct+3||Jn>H-Ct-3||Yt<75||Yt>Tn-15||Yt<Pt.bottom+16&&Yt>Pt.top-16&&Jn>=Pt.left-Ct-4&&Jn<=Pt.right+Ct+4||Ke.some(([At,fn,Qt,Kn])=>Math.abs(At-Jn)<Qt+Ct+6&&Math.abs(fn-Yt)<Kn+17))continue;let Vt=0;if(st&&!T)for(let At of Fe)At.z<1&&At.z>-1&&Math.abs(At.x-Jn)<Ct+6&&Math.abs(At.y-Yt)<19&&Vt++;if(Vt<Xt&&(Xt=Vt,Dt=Jn,yt=Yt),Vt===0)break}if(!isFinite(Xt))return;if(Ke.push([Dt,yt,Ct,12]),oe.save(),oe.translate(Dt,yt),st){let qt=new Path2D;qt.moveTo(0,0),qt.lineTo(ht-Dt,ft-yt),Me(qt,"#14213ace",3.8),Me(qt,"#fff",2),(!T||Math.hypot(lt.x-ht,lt.y-ft)>20)&&Pe(ht-Dt,ft-yt,4,"white")}let ui=new Path2D;if(ui.roundRect(-Ct,-12,2*Ct,24,st?8:12),Ve(5,2),Ee(ui,ye(-12,12,"#28333e","#111922")),Ve(),Me(ui,"#ffffffdf",1.35),st)if(Ye===0){let qt=new Path2D;qt.moveTo(-22,-5),qt.lineTo(-14,0),qt.lineTo(-22,5),qt.closePath(),Ee(qt,"#73c4ff")}else{oe.fillStyle="#fff";for(let qt=0;qt<4;qt++)for(let Gn=0;Gn<3;Gn++)(qt+Gn)%2===0&&oe.fillRect(-26+qt*3,-4.5+Gn*3,3,3)}oe.fillStyle="white",oe.textAlign="center",oe.textBaseline="middle",oe.font=st?"650 12px system-ui, sans-serif":"650 11px system-ui, sans-serif",oe.fillText(xt,st?8:0,.35),oe.restore()}if(Vn(0,"Start",!0),Vn(26.21875,"Finish",!0),O==="overview")for(let Ye of[5,15,20,10,25])Vn(Ye,Ye);else for(let Ye=1;Ye<=26;Ye++)(T||Ye>=W[0]&&Ye<=W[1])&&Vn(Ye,Ye);if(T&&lt.z<1&&lt.z>-1){let Ye=as(os(D-.0018)),xt=as(os(D+.0035));oe.save(),oe.translate(lt.x,lt.y);let st=te?.93:1;oe.scale(st,st),Pe(0,0,24,"#126fff35"),Ve(6,2.5),Pe(0,0,16.1,ye(-16,16,"#ffffff","#ebf4ff")),Ve();let ht=oe.createRadialGradient(-4,-11,1,0,2,16);ht.addColorStop(0,"#55b6ff"),ht.addColorStop(.65,"#1780ff"),ht.addColorStop(1,"#0754e0"),Pe(0,0,13.35,ht),oe.rotate(Math.atan2(xt.y-Ye.y,xt.x-Ye.x)+r/2);let ft=new Path2D("M -.9 -8.1 Q 0 -9.9 .9 -8.1 L 7.25 5.7 Q 7.85 7.2 6.3 6.65 L .75 4.05 Q 0 3.75 -.75 4.05 L -6.3 6.65 Q -7.85 7.2 -7.25 5.7 Z");Ee(ft,"#fff"),oe.restore()}oe.restore(),i("north").firstChild.style.transform="rotate("+-Je.yaw+"rad)"}let fh=0,Fs=0,dh=0,cs=0;function kf(T,F,Y,j){let ge=0,Me=(T.x+16.16)*1e3,Ee=(T.z+16.16)*1e3;for(let Pe of[0,.17,.33,.5,.71]){let ye=s(Me,(F.x+16.16)*1e3,Pe),Ve=s(Ee,(F.z+16.16)*1e3,Pe),Ke=pe(ye,Ve)+.0055*(1-Pe);ge=Math.max(ge,(Ke-s(T.y,F.y,Pe))/(1-Pe))}for(let Pe of[-1,0,1])for(let ye of[-1,0,1]){let Ve=z.get(Math.floor(Me/q)+Pe+":"+(Math.floor(Ee/q)+ye));if(Ve)for(let Ke of Ve.b){if(!Ke.extent){let ft=1/0,Wt=-1/0,Ct=1/0,Dt=-1/0,yt=0;for(let Xt=1;Xt<Ke.length;Xt+=2)ft=Math.min(ft,Ke[Xt]),Wt=Math.max(Wt,Ke[Xt]),Ct=Math.min(Ct,Ke[Xt+1]),Dt=Math.max(Dt,Ke[Xt+1]),yt+=pe(Ke[Xt],Ke[Xt+1]);Ke.extent=[ft,Wt,Ct,Dt,yt*2/(Ke.length-1)+Ke[0]*.001075+.004]}let[lt,Tn,Pt,Vn,Ye]=Ke.extent;if(Ye<T.y)continue;let xt=Math.max(0,lt-Me,Me-Tn),st=Math.max(0,Pt-Ee,Ee-Vn),ht=1-la.smoothstep(Math.sqrt(xt*xt+st*st),1,24);ge=Math.max(ge,(Ye-T.y)*ht)}}return cs=j?ge:s(cs,ge,1-Math.exp(-Y*(ge>cs?15:5))),T.y+=cs,Math.abs(cs-ge)}function ph(T){requestAnimationFrame(ph);let F=Math.min(.05,(T-fh)/1e3);if(fh=T,V&&Nf(F),!Ht||!V&&!B)return;V&&Fs>0?Fs-=F:V&&(D=Math.min(vt,D+F*26.21875/600*Number(i("speed").value)),D>=vt&&Vi(),ss());let Y=O==="fly",j={...Bt,yaw:Bt.yaw+kn,pitch:n(Bt.pitch+jt,.185,1.55),dist:Bt.dist*$n,ox:0,oy:Re+(Y?mt?.108:.16:0)},ge=!Je;Je||(Je={...j,center:j.center.clone()});let Me=1-Math.exp(-F*7);Y&&Fs<=0?Je.center.copy(j.center):Je.center.lerp(j.center,Me),Je.yaw+=yn(j.yaw-Je.yaw)*(V&&Fs<=0?1-Math.exp(-F*4.3):Me);let Ee=Je.center.distanceTo(j.center)+Math.abs(yn(j.yaw-Je.yaw));for(let Pt of["pitch","dist","ox","oy"])Je[Pt]=s(Je[Pt],j[Pt],Me),Ee+=Math.abs(j[Pt]-Je[Pt]);let{yaw:Pe,pitch:ye,dist:Ve,center:Ke}=Je;_n.position.setFromSphericalCoords(Ve,r/2-ye,Pe).add(Ke),Y&&Ve<.45?Ee+=kf(_n.position,Ke,F,ge):cs=0,_n.lookAt(Ke),_n.updateMatrixWorld(),_n.projectionMatrix.elements[8]=-Je.ox,_n.projectionMatrix.elements[9]=Je.oy,Kt.fog.near=Ve*.66,Kt.fog.far=Ve*2.7+1.71;let lt=Rc(T),Tn=St(Ke,Ve)||lt;Ic(Ve),zf(),(C!==D&&(!V||T-dh>45)||M!==O+V+I+Q||k)&&(dh=T,K(),C=D,M=O+V+I+Q,k=!1),B=Tn||Ee>25e-6}document.addEventListener("visibilitychange",()=>{document.hidden&&Vi()}),window.onresize=li,We(),li(),new ResizeObserver(()=>{Ht&&rs()}).observe(document.querySelector("footer")),Promise.all(f.map(Et)).then(()=>{f=null,br(),ut(),Ht=!0;let T=Number(new URLSearchParams(location.hash.slice(1)).get("mi")??0);Ns(isFinite(T)?T:26.013),requestAnimationFrame(ph),i("loading").hidden=!0}).catch(()=>{i("loading").textContent="Terrain could not load. Reload to retry."})})().catch(i=>{let e=document.getElementById("loading");e&&(e.hidden=!1,e.textContent="Map unavailable. Reload to retry."),console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
