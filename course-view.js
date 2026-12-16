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
(()=>{var df=0,Ll=1,ff=2;var va=1,uf=2,Pi=3,Ui=0,qn=1,Lt=2,Ti=0,Ir=1,Zl=2,Dl=3,Nl=4,hf=5,ir=100,pf=101,mf=102,vf=103,xf=104,gf=200,yf=201,Mf=202,bf=203,vo=204,xo=205,_f=206,Sf=207,Pf=208,Tf=209,If=210,wf=211,zf=212,Ef=213,Af=214,No=0,Uo=1,Fo=2,wr=3,Oo=4,Vo=5,ko=6,Bo=7,Ho=0,qf=1,Rf=2,Hi=0,Cf=1,Lf=2,Zf=3,Df=4,Nf=5,Uf=6,Ff=7;var Ul=300,Cr=301,Lr=302,_s=303,Xo=304,xa=306,Qn=1e3,bi=1001,fs=1002,Ln=1003,Of=1004;var ga=1005;var St=1006,Go=1007;var xn=1008;var Gn=1009,Fl=1010,Ol=1011,Ss=1012,Wo=1013,Ii=1014,fi=1015,ei=1016,jo=1017,Yo=1018,Ps=1020,Vl=35902,kl=35899,Bl=1021,Hl=1022,Un=1023,us=1026,Ts=1027,Wn=1028,Jo=1029,Ko=1030,Qo=1031;var $o=1033,ya=33776,Ma=33777,ba=33778,_a=33779,ec=35840,tc=35841,nc=35842,ic=35843,rc=36196,sc=37492,ac=37496,oc=37808,cc=37809,lc=37810,dc=37811,fc=37812,uc=37813,hc=37814,pc=37815,mc=37816,vc=37817,xc=37818,gc=37819,yc=37820,Mc=37821,bc=36492,_c=36494,Sc=36495,Pc=36283,Tc=36284,Ic=36285,wc=36286;var Ws=2300,go=2301,mo=2302,Sl=2400,Pl=2401,Tl=2402;var Vf=3200,zc=3201;var Ec=0,kf=1,jn="",Mn="srgb",Fi="srgb-linear",js="linear",At="srgb";var Tr=7680;var Il=519,Bf=512,Hf=513,Xf=514,Xl=515,Gf=516,Wf=517,jf=518,Yf=519,wl=35044,Gl=35048;var Wl="300 es",ci=2e3,Ys=2001;function jl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=Js("canvas");return i.style.display="block",i}var Ud={},hs=null;function Yl(...i){let e="THREE."+i.shift();hs?hs("log",e,...i):console.log(e,...i)}function ot(...i){let e="THREE."+i.shift();hs?hs("warn",e,...i):console.warn(e,...i)}function ht(...i){let e="THREE."+i.shift();hs?hs("error",e,...i):console.error(e,...i)}function ps(...i){let e=i.join(" ");e in Ud||(Ud[e]=!0,ot(...i))}function Kf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fd=1234567,Xs=Math.PI/180,ms=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Jl(i,e){return(i%e+e)%e}function Fh(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Oh(i,e,t){return i!==e?(t-i)/(e-i):0}function Gs(i,e,t){return(1-t)*i+t*e}function Vh(i,e,t,n){return Gs(i,e,1-Math.exp(-t*n))}function kh(i,e=1){return e-Math.abs(Jl(i,e*2)-e)}function Bh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gh(i,e){return i+Math.random()*(e-i)}function Wh(i){return i*(.5-Math.random())}function jh(i){i!==void 0&&(Fd=i);let e=Fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yh(i){return i*Xs}function Jh(i){return i*ms}function Kh(i){return(i&i-1)===0&&i!==0}function Qh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ep(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),d=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),h=s((n-e)/2),v=a((n-e)/2);switch(r){case"XYX":i.set(o*d,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*d,o*c);break;case"XZX":i.set(o*d,l*v,l*h,o*c);break;case"YXY":i.set(l*h,o*d,l*v,o*c);break;case"ZYZ":i.set(l*v,l*h,o*d,o*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ls(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function An(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ui={DEG2RAD:Xs,RAD2DEG:ms,generateUUID:Is,clamp:pt,euclideanModulo:Jl,mapLinear:Fh,inverseLerp:Oh,lerp:Gs,damp:Vh,pingpong:kh,smoothstep:Bh,smootherstep:Hh,randInt:Xh,randFloat:Gh,randFloatSpread:Wh,seededRandom:jh,degToRad:Yh,radToDeg:Jh,isPowerOfTwo:Kh,ceilPowerOfTwo:Qh,floorPowerOfTwo:$h,setQuaternionFromProperEuler:ep,normalize:An,denormalize:ls},ct=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],d=n[r+2],u=n[r+3],f=s[a+0],h=s[a+1],v=s[a+2],x=s[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=h,e[t+2]=v,e[t+3]=x;return}if(u!==x||l!==f||c!==h||d!==v){let m=l*f+c*h+d*v+u*x;m<0&&(f=-f,h=-h,v=-v,x=-x,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),g=Math.sin(b);p=Math.sin(p*b)/g,o=Math.sin(o*b)/g,l=l*p+f*o,c=c*p+h*o,d=d*p+v*o,u=u*p+x*o}else{l=l*p+f*o,c=c*p+h*o,d=d*p+v*o,u=u*p+x*o;let b=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=b,c*=b,d*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],d=n[r+3],u=s[a],f=s[a+1],h=s[a+2],v=s[a+3];return e[t]=o*v+d*u+l*h-c*f,e[t+1]=l*v+d*f+c*u-o*h,e[t+2]=c*v+d*h+o*f-l*u,e[t+3]=d*v-o*u-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(r/2),u=o(s/2),f=l(n/2),h=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=f*d*u+c*h*v,this._y=c*h*u-f*d*v,this._z=c*d*v+f*h*u,this._w=c*d*u-f*h*v;break;case"YXZ":this._x=f*d*u+c*h*v,this._y=c*h*u-f*d*v,this._z=c*d*v-f*h*u,this._w=c*d*u+f*h*v;break;case"ZXY":this._x=f*d*u-c*h*v,this._y=c*h*u+f*d*v,this._z=c*d*v+f*h*u,this._w=c*d*u-f*h*v;break;case"ZYX":this._x=f*d*u-c*h*v,this._y=c*h*u+f*d*v,this._z=c*d*v-f*h*u,this._w=c*d*u+f*h*v;break;case"YZX":this._x=f*d*u+c*h*v,this._y=c*h*u+f*d*v,this._z=c*d*v-f*h*u,this._w=c*d*u-f*h*v;break;case"XZY":this._x=f*d*u-c*h*v,this._y=c*h*u-f*d*v,this._z=c*d*v+f*h*u,this._w=c*d*u+f*h*v;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],f=n+o+u;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(n>o&&n>u){let h=2*Math.sqrt(1+n-o-u);this._w=(d-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>u){let h=2*Math.sqrt(1+o-n-u);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+d)/h}else{let h=2*Math.sqrt(1+u-n-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-n*c,this._z=s*d+a*c+n*l-r*o,this._w=a*d-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),d=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-s*u,this.z=r+l*u+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new Y,Od=new Vi,ft=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],f=n[2],h=n[5],v=n[8],x=r[0],m=r[3],p=r[6],b=r[1],g=r[4],y=r[7],P=r[2],S=r[5],w=r[8];return s[0]=a*x+o*b+l*P,s[3]=a*m+o*g+l*S,s[6]=a*p+o*y+l*w,s[1]=c*x+d*b+u*P,s[4]=c*m+d*g+u*S,s[7]=c*p+d*y+u*w,s[2]=f*x+h*b+v*P,s[5]=f*m+h*g+v*S,s[8]=f*p+h*y+v*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*s*d+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,f=o*l-d*s,h=c*s-a*l,v=t*u+n*f+r*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=u*x,e[1]=(r*c-d*n)*x,e[2]=(o*n-r*a)*x,e[3]=f*x,e[4]=(d*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=h*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new ft,Vd=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===At&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jn?js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ps("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ps("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fi]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Vd,fromXYZ:kd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Vd,fromXYZ:kd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var bt=tp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jr,yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Jr===void 0&&(Jr=Js("canvas")),Jr.width=e.width,Jr.height=e.height;let r=Jr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ni(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},np=0,vs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(il(r[a].image)):s.push(il(r[a]))}else s=il(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var ip=0,rl=new Y,Yt=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,r=bi,s=St,a=xn,o=Un,l=Gn,c=i.DEFAULT_ANISOTROPY,d=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Is(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Ul;Yt.DEFAULT_ANISOTROPY=1;var Wt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],f=l[1],h=l[5],v=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,y=(h+1)/2,P=(p+1)/2,S=(d+f)/4,w=(u+x)/4,T=(v+m)/4;return g>y&&g>P?g<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(g),r=S/n,s=w/n):y>P?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=S/r,s=T/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=w/s,r=T/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-v)*(m-v)+(u-x)*(u-x)+(f-d)*(f-d));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(u-x)/b,this.z=(f-d)/b,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Yt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(s,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),ja.subVectors(this.max,Us),Kr.subVectors(e.a,Us),Qr.subVectors(e.b,Us),$r.subVectors(e.c,Us),Ji.subVectors(Qr,Kr),Ki.subVectors($r,Qr),br.subVectors(Kr,$r);let t=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-br.z,br.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,br.z,0,-br.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-br.y,br.x,0];return!sl(t,Kr,Qr,$r,ja)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,Kr,Qr,$r,ja))?!1:(Ya.crossVectors(Ji,Ki),t=[Ya.x,Ya.y,Ya.z],sl(t,Kr,Qr,$r,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],si=new Y,Wa=new _i,Kr=new Y,Qr=new Y,$r=new Y,Ji=new Y,Ki=new Y,br=new Y,Us=new Y,ja=new Y,Ya=new Y,_r=new Y;function sl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){_r.fromArray(i,s);let o=r.x*Math.abs(_r.x)+r.y*Math.abs(_r.y)+r.z*Math.abs(_r.z),l=e.dot(_r),c=t.dot(_r),d=n.dot(_r);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var rp=new _i,Fs=new Y,al=new Y,Si=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(al)),this.expandByPoint(Fs.copy(e.center).sub(al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ri=new Y,ol=new Y,Ja=new Y,Qi=new Y,cl=new Y,Ka=new Y,ll=new Y,_o=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ol.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(ol);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ja),o=Qi.dot(this.direction),l=-Qi.dot(Ja),c=Qi.lengthSq(),d=Math.abs(1-a*a),u,f,h,v;if(d>0)if(u=a*l-o,f=a*o-l,v=s*d,u>=0)if(f>=-v)if(f<=v){let x=1/d;u*=x,f*=x,h=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),h=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),h=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ol).addScaledVector(Ja,f),h}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),r=Ri.dot(Ri)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,r,s){cl.subVectors(t,e),Ka.subVectors(n,e),ll.crossVectors(cl,Ka);let a=this.direction.dot(ll),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,e);let l=o*this.direction.dot(Ka.crossVectors(Qi,Ka));if(l<0)return null;let c=o*this.direction.dot(cl.cross(Qi));if(c<0||l+c>a)return null;let d=-o*Qi.dot(ll);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class i{constructor(e,t,n,r,s,a,o,l,c,d,u,f,h,v,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,d,u,f,h,v,x,m)}set(e,t,n,r,s,a,o,l,c,d,u,f,h,v,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=f,p[3]=h,p[7]=v,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/es.setFromMatrixColumn(e,0).length(),s=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*d,h=a*u,v=o*d,x=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=h+v*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=v+h*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*d,h=l*u,v=c*d,x=c*u;t[0]=f+x*o,t[4]=v*o-h,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=h*o-v,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*d,h=l*u,v=c*d,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=v+h*o,t[1]=h+v*o,t[5]=a*d,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*d,h=a*u,v=o*d,x=o*u;t[0]=l*d,t[4]=v*c-h,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=h*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,h=a*c,v=o*l,x=o*c;t[0]=l*d,t[4]=x-f*u,t[8]=v*u+h,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=h*u+v,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,h=a*c,v=o*l,x=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=f*u+x,t[5]=a*d,t[9]=h*u-v,t[2]=v*u-h,t[6]=o*d,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,ap)}lookAt(e,t,n){let r=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),$i.crossVectors(n,kn),$i.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),$i.crossVectors(n,kn)),$i.normalize(),Qa.crossVectors(kn,$i),r[0]=$i.x,r[4]=Qa.x,r[8]=kn.x,r[1]=$i.y,r[5]=Qa.y,r[9]=kn.y,r[2]=$i.z,r[6]=Qa.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],f=n[9],h=n[13],v=n[2],x=n[6],m=n[10],p=n[14],b=n[3],g=n[7],y=n[11],P=n[15],S=r[0],w=r[4],T=r[8],M=r[12],_=r[1],E=r[5],q=r[9],Z=r[13],L=r[2],D=r[6],O=r[10],V=r[14],N=r[3],W=r[7],j=r[11],se=r[15];return s[0]=a*S+o*_+l*L+c*N,s[4]=a*w+o*E+l*D+c*W,s[8]=a*T+o*q+l*O+c*j,s[12]=a*M+o*Z+l*V+c*se,s[1]=d*S+u*_+f*L+h*N,s[5]=d*w+u*E+f*D+h*W,s[9]=d*T+u*q+f*O+h*j,s[13]=d*M+u*Z+f*V+h*se,s[2]=v*S+x*_+m*L+p*N,s[6]=v*w+x*E+m*D+p*W,s[10]=v*T+x*q+m*O+p*j,s[14]=v*M+x*Z+m*V+p*se,s[3]=b*S+g*_+y*L+P*N,s[7]=b*w+g*E+y*D+P*W,s[11]=b*T+g*q+y*O+P*j,s[15]=b*M+g*Z+y*V+P*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],f=e[10],h=e[14],v=e[3],x=e[7],m=e[11],p=e[15];return v*(+s*l*u-r*c*u-s*o*f+n*c*f+r*o*h-n*l*h)+x*(+t*l*h-t*c*f+s*a*f-r*a*h+r*c*d-s*l*d)+m*(+t*c*u-t*o*h-s*a*u+n*a*h+s*o*d-n*c*d)+p*(-r*o*d-t*l*u+t*o*f+r*a*u-n*a*f+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],f=e[10],h=e[11],v=e[12],x=e[13],m=e[14],p=e[15],b=u*m*c-x*f*c+x*l*h-o*m*h-u*l*p+o*f*p,g=v*f*c-d*m*c-v*l*h+a*m*h+d*l*p-a*f*p,y=d*x*c-v*u*c+v*o*h-a*x*h-d*o*p+a*u*p,P=v*u*l-d*x*l-v*o*f+a*x*f+d*o*m-a*u*m,S=t*b+n*g+r*y+s*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=b*w,e[1]=(x*f*s-u*m*s-x*r*h+n*m*h+u*r*p-n*f*p)*w,e[2]=(o*m*s-x*l*s+x*r*c-n*m*c-o*r*p+n*l*p)*w,e[3]=(u*l*s-o*f*s-u*r*c+n*f*c+o*r*h-n*l*h)*w,e[4]=g*w,e[5]=(d*m*s-v*f*s+v*r*h-t*m*h-d*r*p+t*f*p)*w,e[6]=(v*l*s-a*m*s-v*r*c+t*m*c+a*r*p-t*l*p)*w,e[7]=(a*f*s-d*l*s+d*r*c-t*f*c-a*r*h+t*l*h)*w,e[8]=y*w,e[9]=(v*u*s-d*x*s-v*n*h+t*x*h+d*n*p-t*u*p)*w,e[10]=(a*x*s-v*o*s+v*n*c-t*x*c-a*n*p+t*o*p)*w,e[11]=(d*o*s-a*u*s-d*n*c+t*u*c+a*n*h-t*o*h)*w,e[12]=P*w,e[13]=(d*x*r-v*u*r+v*n*f-t*x*f-d*n*m+t*u*m)*w,e[14]=(v*o*r-a*x*r-v*n*l+t*x*l+a*n*m-t*o*m)*w,e[15]=(a*u*r-d*o*r+d*n*l-t*u*l-a*n*f+t*o*f)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+n,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,u=o+o,f=s*c,h=s*d,v=s*u,x=a*d,m=a*u,p=o*u,b=l*c,g=l*d,y=l*u,P=n.x,S=n.y,w=n.z;return r[0]=(1-(x+p))*P,r[1]=(h+y)*P,r[2]=(v-g)*P,r[3]=0,r[4]=(h-y)*S,r[5]=(1-(f+p))*S,r[6]=(m+b)*S,r[7]=0,r[8]=(v+g)*w,r[9]=(m-b)*w,r[10]=(1-(f+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=es.set(r[0],r[1],r[2]).length(),a=es.set(r[4],r[5],r[6]).length(),o=es.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ai.copy(this);let c=1/s,d=1/a,u=1/o;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=d,ai.elements[5]*=d,ai.elements[6]*=d,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ci,l=!1){let c=this.elements,d=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),h=(n+r)/(n-r),v,x;if(l)v=s/(a-s),x=a*s/(a-s);else if(o===ci)v=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ys)v=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ci,l=!1){let c=this.elements,d=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),h=-(n+r)/(n-r),v,x;if(l)v=1/(a-s),x=a/(a-s);else if(o===ci)v=-2/(a-s),x=-(a+s)/(a-s);else if(o===Ys)v=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new Y,ai=new qt,sp=new Y(0,0,0),ap=new Y(1,1,1),$i=new Y,Qa=new Y,kn=new Y,Bd=new qt,Hd=new Vi,$n=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],u=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},op=0,Xd=new Y,ts=new Vi,Ci=new qt,$a=new Y,Os=new Y,cp=new Y,lp=new Vi,Gd=new Y(1,0,0),Wd=new Y(0,1,0),jd=new Y(0,0,1),Yd={type:"added"},dp={type:"removed"},ns={type:"childadded",child:null},dl={type:"childremoved",child:null},Ut=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new $n,n=new Vi,r=new Y(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qt},normalMatrix:{value:new ft}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Wd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Xd.copy(e).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Wd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Os,$a,this.up):Ci.lookAt($a,Os,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),ts.setFromRotationMatrix(Ci),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),ns.child=e,this.dispatchEvent(ns),ns.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dp),dl.child=e,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),h=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ut.DEFAULT_UP=new Y(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new Y,Li=new Y,fl=new Y,Zi=new Y,is=new Y,rs=new Y,Jd=new Y,ul=new Y,hl=new Y,pl=new Y,ml=new Wt,vl=new Wt,xl=new Wt,nr=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oi.subVectors(e,t),r.cross(oi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){oi.subVectors(r,t),Li.subVectors(n,t),fl.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(Li),l=oi.dot(fl),c=Li.dot(Li),d=Li.dot(fl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,h=(c*l-o*d)*f,v=(a*d-o*l)*f;return s.set(1-h-v,v,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return ml.setScalar(0),vl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ml,s.x),a.addScaledVector(vl,s.y),a.addScaledVector(xl,s.z),a}static isFrontFacing(e,t,n,r){return oi.subVectors(n,t),Li.subVectors(e,t),oi.cross(Li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),oi.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;is.subVectors(r,n),rs.subVectors(s,n),ul.subVectors(e,n);let l=is.dot(ul),c=rs.dot(ul);if(l<=0&&c<=0)return t.copy(n);hl.subVectors(e,r);let d=is.dot(hl),u=rs.dot(hl);if(d>=0&&u<=d)return t.copy(r);let f=l*u-d*c;if(f<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(is,a);pl.subVectors(e,s);let h=is.dot(pl),v=rs.dot(pl);if(v>=0&&h<=v)return t.copy(s);let x=h*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(rs,o);let m=d*v-h*u;if(m<=0&&u-d>=0&&h-v>=0)return Jd.subVectors(s,r),o=(u-d)/(u-d+(h-v)),t.copy(r).addScaledVector(Jd,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(is,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},eo={h:0,s:0,l:0};function gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bt.workingColorSpace){if(e=Jl(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=gl(a,s,e+1/3),this.g=gl(a,s,e),this.b=gl(a,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Mn){function n(s){s!==void 0&&parseFloat(s)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=Qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return bt.workingToColorSpace(Tn.copy(this),e),Math.round(pt(Tn.r*255,0,255))*65536+Math.round(pt(Tn.g*255,0,255))*256+Math.round(pt(Tn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,r=Tn.g,s=Tn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Mn){bt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,r=Tn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(er),this.setHSL(er.h+e,er.s+t,er.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(er),e.getHSL(eo);let n=Gs(er.h,eo.h,t),r=Gs(er.s,eo.s,t),s=Gs(er.l,eo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Ye;Ye.NAMES=Qf;var fp=0,ki=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Ir,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vo,this.blendDst=xo,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vo&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==ir&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qs=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Di=up();function up(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,s[l]=c|d}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function hp(i){Math.abs(i)>65504&&ot("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),Di.floatView[0]=i;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function pp(i){let e=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(i&1023)]+Di.exponentTable[e],Di.floatView[0]}var Er=class{static toHalfFloat(e){return hp(e)}static fromHalfFloat(e){return pp(e)}},an=new Y,to=new ct,mp=0,on=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=An(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array),r=An(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array),r=An(r,this.array),s=An(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wl&&(e.usage=this.usage),e}};var $s=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ea=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},vp=0,Kn=new qt,yl=new Ut,ss=new Y,Bn=new _i,Vs=new _i,vn=new Y,Zn=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jl(e)?ea:$s)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ft().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(Bn.min,Vs.min),Bn.expandByPoint(vn),vn.addVectors(Bn.max,Vs.max),Bn.expandByPoint(vn)):(Bn.expandByPoint(Vs.min),Bn.expandByPoint(Vs.max))}Bn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)vn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(vn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)vn.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(e,c),vn.add(ss)),r=Math.max(r,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new Y,l[T]=new Y;let c=new Y,d=new Y,u=new Y,f=new ct,h=new ct,v=new ct,x=new Y,m=new Y;function p(T,M,_){c.fromBufferAttribute(n,T),d.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),f.fromBufferAttribute(s,T),h.fromBufferAttribute(s,M),v.fromBufferAttribute(s,_),d.sub(c),u.sub(c),h.sub(f),v.sub(f);let E=1/(h.x*v.y-v.x*h.y);isFinite(E)&&(x.copy(d).multiplyScalar(v.y).addScaledVector(u,-h.y).multiplyScalar(E),m.copy(u).multiplyScalar(h.x).addScaledVector(d,-v.x).multiplyScalar(E),o[T].add(x),o[M].add(x),o[_].add(x),l[T].add(m),l[M].add(m),l[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,M=b.length;T<M;++T){let _=b[T],E=_.start,q=_.count;for(let Z=E,L=E+q;Z<L;Z+=3)p(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let g=new Y,y=new Y,P=new Y,S=new Y;function w(T){P.fromBufferAttribute(r,T),S.copy(P);let M=o[T];g.copy(M),g.sub(P.multiplyScalar(P.dot(M))).normalize(),y.crossVectors(S,M);let E=y.dot(l[T])<0?-1:1;a.setXYZW(T,g.x,g.y,g.z,E)}for(let T=0,M=b.length;T<M;++T){let _=b[T],E=_.start,q=_.count;for(let Z=E,L=E+q;Z<L;Z+=3)w(e.getX(Z+0)),w(e.getX(Z+1)),w(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let r=new Y,s=new Y,a=new Y,o=new Y,l=new Y,c=new Y,d=new Y,u=new Y;if(e)for(let f=0,h=e.count;f<h;f+=3){let v=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,u=o.normalized,f=new c.constructor(l.length*d),h=0,v=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*d;for(let p=0;p<d;p++)f[v++]=c[h++]}return new on(f,d,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let d=0,u=c.length;d<u;d++){let f=c[d],h=e(f,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){let h=c[u];d.push(h.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let f=0,h=u.length;f<h;f++)d.push(u[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kd=new qt,Sr=new _o,no=new Si,Qd=new Y,io=new Y,ro=new Y,so=new Y,Ml=new Y,ao=new Y,$d=new Y,oo=new Y,fn=class extends Ut{constructor(e=new Zn,t=new Qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ao.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=o[l],u=s[l];d!==0&&(Ml.fromBufferAttribute(u,e),a?ao.addScaledVector(Ml,d):ao.addScaledVector(Ml.sub(t),d))}t.add(ao)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),!(no.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(no,Qd)===null||Sr.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&(Kd.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(Kd),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let m=f[v],p=a[m.materialIndex],b=Math.max(m.start,h.start),g=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=b,P=g;y<P;y+=3){let S=o.getX(y),w=o.getX(y+1),T=o.getX(y+2);r=co(this,p,e,n,c,d,u,S,w,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=v,p=x;m<p;m+=3){let b=o.getX(m),g=o.getX(m+1),y=o.getX(m+2);r=co(this,a,e,n,c,d,u,b,g,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let m=f[v],p=a[m.materialIndex],b=Math.max(m.start,h.start),g=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=b,P=g;y<P;y+=3){let S=y,w=y+1,T=y+2;r=co(this,p,e,n,c,d,u,S,w,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=v,p=x;m<p;m+=3){let b=m,g=m+1,y=m+2;r=co(this,a,e,n,c,d,u,b,g,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function xp(i,e,t,n,r,s,a,o){let l;if(e.side===qn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ui,o),l===null)return null;oo.copy(o),oo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(oo);return c<t.near||c>t.far?null:{distance:c,point:oo.clone(),object:i}}function co(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,io),i.getVertexPosition(l,ro),i.getVertexPosition(c,so);let d=xp(i,e,t,n,io,ro,so,$d);if(d){let u=new Y;nr.getBarycoord($d,io,ro,so,u),r&&(d.uv=nr.getInterpolatedAttribute(r,o,l,c,u,new ct)),s&&(d.uv1=nr.getInterpolatedAttribute(s,o,l,c,u,new ct)),a&&(d.normal=nr.getInterpolatedAttribute(a,o,l,c,u,new Y),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Y,materialIndex:0};nr.getNormal(io,ro,so,f.normal),d.face=f,d.barycoord=u}return d}var xs=class i extends Zn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],d=[],u=[],f=0,h=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(u,2));function v(x,m,p,b,g,y,P,S,w,T,M){let _=y/w,E=P/T,q=y/2,Z=P/2,L=S/2,D=w+1,O=T+1,V=0,N=0,W=new Y;for(let j=0;j<O;j++){let se=j*E-Z;for(let le=0;le<D;le++){let ce=le*_-q;W[x]=ce*b,W[m]=se*g,W[p]=L,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=S>0?1:-1,d.push(W.x,W.y,W.z),u.push(le/w),u.push(1-j/T),V+=1}}for(let j=0;j<T;j++)for(let se=0;se<w;se++){let le=f+se+D*j,ce=f+se+D*(j+1),qe=f+(se+1)+D*(j+1),He=f+(se+1)+D*j;l.push(le,ce,He),l.push(ce,qe,He),N+=6}o.addGroup(h,N,M),h+=N,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=Zr(i[t]);for(let r in n)e[r]=n[r]}return e}function gp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var $f={clone:Zr,merge:zn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=Mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ta=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tr=new Y,ef=new ct,tf=new ct,In=class extends ta{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,os=1,So=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new In(as,os,e,t);r.layers=this.layers,this.add(r);let s=new In(as,os,e,t);s.layers=this.layers,this.add(s);let a=new In(as,os,e,t);a.layers=this.layers,this.add(a);let o=new In(as,os,e,t);o.layers=this.layers,this.add(o);let l=new In(as,os,e,t);l.layers=this.layers,this.add(l);let c=new In(as,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(u,f,h),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},na=class extends Yt{constructor(e=[],t=Cr,n,r,s,a,o,l,c,d){super(e,t,n,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Po=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xs(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Ti});s.uniforms.tEquirect.value=t;let a=new fn(r,s),o=t.minFilter;return t.minFilter===xn&&(t.minFilter=St),new So(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},wn=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),h=.02,v=.005;c.inputState.pinching&&f>h+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ia=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ra=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ht=class extends Yt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ln,d=Ln,u,f){super(null,a,o,l,c,d,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class extends on{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new qt,nf=new qt,lo=[],rf=new _i,_p=new qt,ks=new fn,Bs=new Si,Nn=class extends fn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,_p)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),rf.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Bs.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),e.ray.intersectsSphere(Bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,cs),nf.multiplyMatrices(n,cs),ks.matrixWorld=nf,ks.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=s,l.object=this,t.push(l)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ht(new Float32Array(r*this.count),r,this.count,Wn,fi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bl=new Y,Sp=new Y,Pp=new ft,Mi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bl.subVectors(n,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pp.getNormalMatrix(e),r=this.coplanarPoint(bl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pr=new Si,Tp=new ct(.5,.5),fo=new Y,rr=class{constructor(e=new Mi,t=new Mi,n=new Mi,r=new Mi,s=new Mi,a=new Mi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],u=s[5],f=s[6],h=s[7],v=s[8],x=s[9],m=s[10],p=s[11],b=s[12],g=s[13],y=s[14],P=s[15];if(r[0].setComponents(c-a,h-d,p-v,P-b).normalize(),r[1].setComponents(c+a,h+d,p+v,P+b).normalize(),r[2].setComponents(c+o,h+u,p+x,P+g).normalize(),r[3].setComponents(c-o,h-u,p-x,P-g).normalize(),n)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(c-l,h-f,p-m,P-y).normalize();else if(r[4].setComponents(c-l,h-f,p-m,P-y).normalize(),t===ci)r[5].setComponents(c+l,h+f,p+m,P+y).normalize();else if(t===Ys)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=Tp.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fo.x=r.normal.x>0?e.max.x:e.min.x,fo.y=r.normal.y>0?e.max.y:e.min.y,fo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var li=class extends Yt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ar=class extends Yt{constructor(e,t,n=Ii,r,s,a,o=Ln,l=Ln,c,d=us,u=1){if(d!==us&&d!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},aa=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var To=class i extends Zn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),d(),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(s.slice(),3)),this.setAttribute("uv",new Gt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let g=new Y,y=new Y,P=new Y;for(let S=0;S<t.length;S+=3)h(t[S+0],g),h(t[S+1],y),h(t[S+2],P),l(g,y,P,b)}function l(b,g,y,P){let S=P+1,w=[];for(let T=0;T<=S;T++){w[T]=[];let M=b.clone().lerp(y,T/S),_=g.clone().lerp(y,T/S),E=S-T;for(let q=0;q<=E;q++)q===0&&T===S?w[T][q]=M:w[T][q]=M.clone().lerp(_,q/E)}for(let T=0;T<S;T++)for(let M=0;M<2*(S-T)-1;M++){let _=Math.floor(M/2);M%2===0?(f(w[T][_+1]),f(w[T+1][_]),f(w[T][_])):(f(w[T][_+1]),f(w[T+1][_+1]),f(w[T+1][_]))}}function c(b){let g=new Y;for(let y=0;y<s.length;y+=3)g.x=s[y+0],g.y=s[y+1],g.z=s[y+2],g.normalize().multiplyScalar(b),s[y+0]=g.x,s[y+1]=g.y,s[y+2]=g.z}function d(){let b=new Y;for(let g=0;g<s.length;g+=3){b.x=s[g+0],b.y=s[g+1],b.z=s[g+2];let y=m(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;a.push(y,1-P)}v(),u()}function u(){for(let b=0;b<a.length;b+=6){let g=a[b+0],y=a[b+2],P=a[b+4],S=Math.max(g,y,P),w=Math.min(g,y,P);S>.9&&w<.1&&(g<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),P<.2&&(a[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function h(b,g){let y=b*3;g.x=e[y+0],g.y=e[y+1],g.z=e[y+2]}function v(){let b=new Y,g=new Y,y=new Y,P=new Y,S=new ct,w=new ct,T=new ct;for(let M=0,_=0;M<s.length;M+=9,_+=6){b.set(s[M+0],s[M+1],s[M+2]),g.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),S.set(a[_+0],a[_+1]),w.set(a[_+2],a[_+3]),T.set(a[_+4],a[_+5]),P.copy(b).add(g).add(y).divideScalar(3);let E=m(P);x(S,_+0,b,E),x(w,_+2,g,E),x(T,_+4,y,E)}}function x(b,g,y,P){P<0&&b.x===1&&(a[g]=b.x-1),y.x===0&&y.z===0&&(a[g]=P/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};function Ip(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=eu(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=qp(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let d=o,u=l;for(let f=t;f<r;f+=t){let h=i[f],v=i[f+1];h<o&&(o=h),v<l&&(l=v),h>d&&(d=h),v>u&&(u=v)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return oa(s,a,t,o,l,c,0),a}function eu(i,e,t,n,r){let s;if(r===kp(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=sf(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=sf(a/n|0,i[a],i[a+1],s);return s&&ys(s,s.next)&&(la(s),s=s.next),s}function qr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ys(t,t.next)||Xt(t.prev,t,t.next)===0)){if(la(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oa(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Dp(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?zp(i,n,r,s):wp(i)){e.push(l.i,i.i,c.i),la(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ep(qr(i),e),oa(i,e,t,n,r,s,2)):a===2&&Ap(i,e,t,n,r,s):oa(qr(i),e,t,n,r,s,1);break}}}function wp(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(r,s,a),u=Math.min(o,l,c),f=Math.max(r,s,a),h=Math.max(o,l,c),v=n.next;for(;v!==e;){if(v.x>=d&&v.x<=f&&v.y>=u&&v.y<=h&&Hs(r,o,s,l,a,c,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function zp(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Xt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,d=r.y,u=s.y,f=a.y,h=Math.min(o,l,c),v=Math.min(d,u,f),x=Math.max(o,l,c),m=Math.max(d,u,f),p=zl(h,v,e,t,n),b=zl(x,m,e,t,n),g=i.prevZ,y=i.nextZ;for(;g&&g.z>=p&&y&&y.z<=b;){if(g.x>=h&&g.x<=x&&g.y>=v&&g.y<=m&&g!==r&&g!==a&&Hs(o,d,l,u,c,f,g.x,g.y)&&Xt(g.prev,g,g.next)>=0||(g=g.prevZ,y.x>=h&&y.x<=x&&y.y>=v&&y.y<=m&&y!==r&&y!==a&&Hs(o,d,l,u,c,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;g&&g.z>=p;){if(g.x>=h&&g.x<=x&&g.y>=v&&g.y<=m&&g!==r&&g!==a&&Hs(o,d,l,u,c,f,g.x,g.y)&&Xt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;y&&y.z<=b;){if(y.x>=h&&y.x<=x&&y.y>=v&&y.y<=m&&y!==r&&y!==a&&Hs(o,d,l,u,c,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ep(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ys(n,r)&&nu(n,t,t.next,r)&&ca(n,r)&&ca(r,n)&&(e.push(n.i,t.i,r.i),la(t),la(t.next),t=i=r),t=t.next}while(t!==i);return qr(t)}function Ap(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Fp(a,o)){let l=iu(a,o);a=qr(a,a.next),l=qr(l,l.next),oa(a,e,t,n,r,s,0),oa(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function qp(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=eu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Up(c))}r.sort(Rp);for(let s=0;s<r.length;s++)t=Cp(r[s],t);return t}function Rp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Cp(i,e){let t=Lp(i,e);if(!t)return e;let n=iu(t,i);return qr(n,n.next),qr(t,t.next)}function Lp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(ys(i,t))return t;do{if(ys(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&tu(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);ca(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Zp(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Zp(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function Dp(i,e,t,n){let r=i;do r.z===0&&(r.z=zl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Np(r)}function Np(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function zl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Up(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tu(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Hs(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&tu(i,e,t,n,r,s,a,o)}function Fp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Op(i,e)&&(ca(i,e)&&ca(e,i)&&Vp(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||ys(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ys(i,e){return i.x===e.x&&i.y===e.y}function nu(i,e,t,n){let r=ho(Xt(i,e,t)),s=ho(Xt(i,e,n)),a=ho(Xt(t,n,i)),o=ho(Xt(t,n,e));return!!(r!==s&&a!==o||r===0&&uo(i,t,e)||s===0&&uo(i,n,e)||a===0&&uo(t,i,n)||o===0&&uo(t,e,n))}function uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ho(i){return i>0?1:i<0?-1:0}function Op(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&nu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ca(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function Vp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function iu(i,e){let t=El(i.i,i.x,i.y),n=El(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function sf(i,e,t,n){let r=El(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function El(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kp(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Al=class{static triangulate(e,t,n=2){return Ip(e,t,n)}},Ms=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];af(e),of(n,e);let a=e.length;t.forEach(af);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,of(n,t[l]);let o=Al.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function af(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function of(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var da=class i extends To{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bi=class i extends Zn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,d=l+1,u=e/o,f=t/l,h=[],v=[],x=[],m=[];for(let p=0;p<d;p++){let b=p*f-a;for(let g=0;g<c;g++){let y=g*u-s;v.push(y,-b,0),x.push(0,0,1),m.push(g/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let g=b+c*p,y=b+c*(p+1),P=b+1+c*(p+1),S=b+1+c*p;h.push(g,y,S),h.push(y,P,S)}this.setIndex(h),this.setAttribute("position",new Gt(v,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var di=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var bn=class extends ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bs=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function po(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Rr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wo=class extends Rr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:s=e,o=2*t-n;break;case Tl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pl:a=e,l=2*n-t;break;case Tl:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*d,this._offsetNext=a*d}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,v=(n-t)/(r-t),x=v*v,m=x*v,p=-f*m+2*f*x-f*v,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*v+1,g=(-1-h)*m+(1.5+h)*x+.5*v,y=h*m-h*x;for(let P=0;P!==o;++P)s[P]=p*a[d+P]+b*a[c+P]+g*a[l+P]+y*a[u+P];return s}},zo=class extends Rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(r-t),u=1-d;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*d;return s}},Eo=class extends Rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=po(t,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:po(e.times,Array),values:po(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return mo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ht("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Bp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,f=u-n,h=u+n;for(let v=0;v!==n;++v){let x=t[u+v];if(x!==t[f+v]||x!==t[h+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let h=0;h!==n;++h)t[f+h]=t[u+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=go;var sr=class extends Xn{constructor(e,t,n){super(e,t,n)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Ws;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};Ao.prototype.ValueTypeName="color";var qo=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName="number";var Ro=class extends Rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let d=c+o;c!==d;c+=4)Vi.slerpFlat(s,0,a,c-o,a,c,l);return s}},fa=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Xn{constructor(e,t,n){super(e,t,n)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Ws;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};Co.prototype.ValueTypeName="vector";var Lo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=c.length;u<f;u+=2){let h=c[u],v=c[u+1];if(h.global&&(h.lastIndex=0),h.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ru=new Lo,Zo=class{constructor(e){this.manager=e!==void 0?e:ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ha=class extends ua{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_l=new qt,cf=new Y,lf=new Y,ql=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pa=class extends ta{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rl=class extends ql{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Do=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ql="\\[\\]\\.:\\/",Hp=new RegExp("["+Ql+"]","g"),$l="[^"+Ql+"]",Xp="[^"+Ql.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",$l),Wp=/(WCOD+)?/.source.replace("WCOD",Xp),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),Jp=new RegExp("^"+Gp+Wp+jp+Yp+"$"),Kp=["material","materials","bones","map"],Cl=class{constructor(e,t,n){let r=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hp,"")}static parseTrackName(e){let t=Jp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Kp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Cl;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xg=new Float32Array(1);function ed(i,e,t,n){let r=Qp(n);switch(t){case Bl:return i*e;case Wn:return i*e/r.components*r.byteLength;case Jo:return i*e/r.components*r.byteLength;case Ko:return i*e*2/r.components*r.byteLength;case Qo:return i*e*2/r.components*r.byteLength;case Hl:return i*e*3/r.components*r.byteLength;case Un:return i*e*4/r.components*r.byteLength;case $o:return i*e*4/r.components*r.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(i,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(i,8)*Math.max(e,8)/2;case rc:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case _c:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ic:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case Gn:case Fl:return{byteLength:1,components:1};case Ss:case Ol:case ei:return{byteLength:2,components:1};case jo:case Yo:return{byteLength:2,components:4};case Ii:case Wo:case fi:return{byteLength:4,components:1};case Vl:case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function wu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function em(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,d);else{u.sort((h,v)=>h.start-v.start);let f=0;for(let h=1;h<u.length;h++){let v=u[f],x=u[h];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,u[f]=x)}u.length=f+1;for(let h=0,v=u.length;h<v;h++){let x=u[h];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,$m=`uniform sampler2D dfgLUT;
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
}`,e0=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,Mv=`#define NORMAL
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
}`,bv=`#define NORMAL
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
}`,_v=`#define PHONG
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
}`,Sv=`#define PHONG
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
}`,Pv=`#define STANDARD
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
}`,Tv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,wv=`#define TOON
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
}`,zv=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:tm,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:rm,alphatest_fragment:sm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:cm,batching_pars_vertex:lm,batching_vertex:dm,begin_vertex:fm,beginnormal_vertex:um,bsdfs:hm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:vm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:ym,color_fragment:Mm,color_pars_fragment:bm,color_pars_vertex:_m,color_vertex:Sm,common:Pm,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Im,displacementmap_pars_vertex:wm,displacementmap_vertex:zm,emissivemap_fragment:Em,emissivemap_pars_fragment:Am,colorspace_fragment:qm,colorspace_pars_fragment:Rm,envmap_fragment:Cm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Zm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Wm,envmap_vertex:Nm,fog_vertex:Um,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Vm,gradientmap_pars_fragment:km,lightmap_pars_fragment:Bm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Xm,lights_pars_begin:Gm,lights_toon_fragment:jm,lights_toon_pars_fragment:Ym,lights_phong_fragment:Jm,lights_phong_pars_fragment:Km,lights_physical_fragment:Qm,lights_physical_pars_fragment:$m,lights_fragment_begin:e0,lights_fragment_maps:t0,lights_fragment_end:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:c0,map_particle_fragment:l0,map_particle_pars_fragment:d0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:u0,morphinstance_vertex:h0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:v0,morphtarget_vertex:x0,normal_fragment_begin:g0,normal_fragment_maps:y0,normal_pars_fragment:M0,normal_pars_vertex:b0,normal_vertex:_0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:w0,opaque_fragment:z0,packing:E0,premultiplied_alpha_fragment:A0,project_vertex:q0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:N0,shadowmap_vertex:U0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:V0,skinning_vertex:k0,skinnormal_vertex:B0,specularmap_fragment:H0,specularmap_pars_fragment:X0,tonemapping_fragment:G0,tonemapping_pars_fragment:W0,transmission_fragment:j0,transmission_pars_fragment:Y0,uv_pars_fragment:J0,uv_pars_vertex:K0,uv_vertex:Q0,worldpos_vertex:$0,background_vert:ev,background_frag:tv,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:rv,cube_frag:sv,depth_vert:av,depth_frag:ov,distanceRGBA_vert:cv,distanceRGBA_frag:lv,equirect_vert:dv,equirect_frag:fv,linedashed_vert:uv,linedashed_frag:hv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:vv,meshlambert_frag:xv,meshmatcap_vert:gv,meshmatcap_frag:yv,meshnormal_vert:Mv,meshnormal_frag:bv,meshphong_vert:_v,meshphong_frag:Sv,meshphysical_vert:Pv,meshphysical_frag:Tv,meshtoon_vert:Iv,meshtoon_frag:wv,points_vert:zv,points_frag:Ev,shadow_vert:Av,shadow_frag:qv,sprite_vert:Rv,sprite_frag:Cv},Re={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},wi={basic:{uniforms:zn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:zn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:zn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:zn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:zn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:zn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:zn([Re.points,Re.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:zn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:zn([Re.common,Re.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:zn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:zn([Re.sprite,Re.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:zn([Re.common,Re.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:zn([Re.lights,Re.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};wi.physical={uniforms:zn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Ac={r:0,b:0,g:0},Dr=new $n,Lv=new qt;function Zv(i,e,t,n,r,s,a){let o=new Ye(0),l=s===!0?0:1,c,d,u=null,f=0,h=null;function v(g){let y=g.isScene===!0?g.background:null;return y&&y.isTexture&&(y=(g.backgroundBlurriness>0?t:e).get(y)),y}function x(g){let y=!1,P=v(g);P===null?p(o,l):P&&P.isColor&&(p(P,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(g,y){let P=v(y);P&&(P.isCubeTexture||P.mapping===xa)?(d===void 0&&(d=new fn(new xs(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Zr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Dr.copy(y.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(Dr)),d.material.toneMapped=bt.getTransfer(P.colorSpace)!==At,(u!==P||f!==P.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,u=P,f=P.version,h=i.toneMapping),d.layers.enableAll(),g.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new fn(new Bi(2,2),new Dn({name:"BackgroundMaterial",uniforms:Zr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=bt.getTransfer(P.colorSpace)!==At,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,f=P.version,h=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function p(g,y){g.getRGB(Ac,Kl(i)),n.buffers.color.setClear(Ac.r,Ac.g,Ac.b,y,a)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(o,l)},render:x,addToRenderList:m,dispose:b}}function Dv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(_,E,q,Z,L){let D=!1,O=u(Z,q,E);s!==O&&(s=O,c(s.object)),D=h(_,Z,q,L),D&&v(_,Z,q,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,y(_,E,q,Z),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,E,q){let Z=q.wireframe===!0,L=n[_.id];L===void 0&&(L={},n[_.id]=L);let D=L[E.id];D===void 0&&(D={},L[E.id]=D);let O=D[Z];return O===void 0&&(O=f(l()),D[Z]=O),O}function f(_){let E=[],q=[],Z=[];for(let L=0;L<t;L++)E[L]=0,q[L]=0,Z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:q,attributeDivisors:Z,object:_,attributes:{},index:null}}function h(_,E,q,Z){let L=s.attributes,D=E.attributes,O=0,V=q.getAttributes();for(let N in V)if(V[N].location>=0){let j=L[N],se=D[N];if(se===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),j===void 0||j.attribute!==se||se&&j.data!==se.data)return!0;O++}return s.attributesNum!==O||s.index!==Z}function v(_,E,q,Z){let L={},D=E.attributes,O=0,V=q.getAttributes();for(let N in V)if(V[N].location>=0){let j=D[N];j===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(j=_.instanceColor));let se={};se.attribute=j,j&&j.data&&(se.data=j.data),L[N]=se,O++}s.attributes=L,s.attributesNum=O,s.index=Z}function x(){let _=s.newAttributes;for(let E=0,q=_.length;E<q;E++)_[E]=0}function m(_){p(_,0)}function p(_,E){let q=s.newAttributes,Z=s.enabledAttributes,L=s.attributeDivisors;q[_]=1,Z[_]===0&&(i.enableVertexAttribArray(_),Z[_]=1),L[_]!==E&&(i.vertexAttribDivisor(_,E),L[_]=E)}function b(){let _=s.newAttributes,E=s.enabledAttributes;for(let q=0,Z=E.length;q<Z;q++)E[q]!==_[q]&&(i.disableVertexAttribArray(q),E[q]=0)}function g(_,E,q,Z,L,D,O){O===!0?i.vertexAttribIPointer(_,E,q,L,D):i.vertexAttribPointer(_,E,q,Z,L,D)}function y(_,E,q,Z){x();let L=Z.attributes,D=q.getAttributes(),O=E.defaultAttributeValues;for(let V in D){let N=D[V];if(N.location>=0){let W=L[V];if(W===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),W!==void 0){let j=W.normalized,se=W.itemSize,le=e.get(W);if(le===void 0)continue;let ce=le.buffer,qe=le.type,He=le.bytesPerElement,G=qe===i.INT||qe===i.UNSIGNED_INT||W.gpuType===Wo;if(W.isInterleavedBufferAttribute){let Q=W.data,ue=Q.stride,Pe=W.offset;if(Q.isInstancedInterleavedBuffer){for(let Ie=0;Ie<N.locationSize;Ie++)p(N.location+Ie,Q.meshPerAttribute);_.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ie=0;Ie<N.locationSize;Ie++)m(N.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Ie=0;Ie<N.locationSize;Ie++)g(N.location+Ie,se/N.locationSize,qe,j,ue*He,(Pe+se/N.locationSize*Ie)*He,G)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)p(N.location+Q,W.meshPerAttribute);_.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<N.locationSize;Q++)m(N.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Q=0;Q<N.locationSize;Q++)g(N.location+Q,se/N.locationSize,qe,j,se*He,se/N.locationSize*Q*He,G)}}else if(O!==void 0){let j=O[V];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(N.location,j);break;case 3:i.vertexAttrib3fv(N.location,j);break;case 4:i.vertexAttrib4fv(N.location,j);break;default:i.vertexAttrib1fv(N.location,j)}}}}b()}function P(){T();for(let _ in n){let E=n[_];for(let q in E){let Z=E[q];for(let L in Z)d(Z[L].object),delete Z[L];delete E[q]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let E=n[_.id];for(let q in E){let Z=E[q];for(let L in Z)d(Z[L].object),delete Z[L];delete E[q]}delete n[_.id]}function w(_){for(let E in n){let q=n[E];if(q[_.id]===void 0)continue;let Z=q[_.id];for(let L in Z)d(Z[L].object),delete Z[L];delete q[_.id]}}function T(){M(),a=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Nv(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let h=0;for(let v=0;v<u;v++)h+=d[v];t.update(h,n,1)}function l(c,d,u,f){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let v=0;v<c.length;v++)a(c[v],d[v],f[v]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,u);let v=0;for(let x=0;x<u;x++)v+=d[x]*f[x];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Uv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==Un&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let T=w===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Gn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==fi&&!T)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(ot("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:P,maxSamples:S}}function Fv(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Mi,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let h=u.length!==0||f||n!==0||r;return r=f,n=u.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,h){let v=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||v===null||v.length===0||s&&!m)s?d(null):c();else{let b=s?0:n,g=b*4,y=p.clippingState||null;l.value=y,y=d(v,f,g,h);for(let P=0;P!==g;++P)y[P]=t[P];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,f,h,v){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,v!==!0||m===null){let p=h+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let g=0,y=h;g!==x;++g,y+=4)a.copy(u[g]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ov(i){let e=new WeakMap;function t(a,o){return o===_s?a.mapping=Cr:o===Xo&&(a.mapping=Lr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===_s||o===Xo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Po(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var or=4,su=[.125,.215,.35,.446,.526,.582],Ur=20,Vv=256,Sa=new pa,au=new Ye,td=null,nd=0,id=0,rd=!1,kv=new Y,Rc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=kv}=s;td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),id=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(td,nd,id),this._renderer.xr.enabled=rd,e.scissorTest=!1,ws(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cr||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),id=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:ei,format:Un,colorSpace:Fi,depthBuffer:!1},r=ou(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Bv(s)),this._blurMaterial=Xv(s,e,t),this._ggxMaterial=Hv(s,e,t)}return r}_compileMaterial(e){let t=new fn(new Zn,e);this._renderer.compile(t,Sa)}_sceneToCubeUV(e,t,n,r,s){let l=new In(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(au),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fn(new xs,new Qs({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(au),p=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[g],s.y,s.z)):y===1?(l.up.set(0,0,c[g]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[g],s.z)):(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[g]));let P=this._cubeSize;ws(r,y*P,g>2?P:0,P,P),u.setRenderTarget(r),p&&u.render(x,l),u.render(e,l)}u.toneMapping=h,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Cr||e.mapping===Lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;ws(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Sa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-d*d),f=.05+c*.95,h=u*f,{_lodMax:v}=this,x=this._sizeLods[n],m=3*x*(n>v-or?n-v+or:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=v-t,ws(s,m,p,3*x,2*x),r.setRenderTarget(s),r.render(o,Sa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=v-n,ws(e,m,p,3*x,2*x),r.setRenderTarget(e),r.render(o,Sa)}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ht("blur direction must be either latitudinal or longitudinal!");let d=3,u=this._lodMeshes[r];u.material=c;let f=c.uniforms,h=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Ur-1),x=s/v,m=isFinite(s)?1+Math.floor(d*x):Ur;m>Ur&&ot(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ur}`);let p=[],b=0;for(let w=0;w<Ur;++w){let T=w/x,M=Math.exp(-T*T/2);p.push(M),w===0?b+=M:w<m&&(b+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:g}=this;f.dTheta.value=v,f.mipInt.value=g-n;let y=this._sizeLods[r],P=3*y*(r>g-or?r-g+or:0),S=4*(this._cubeSize-y);ws(t,P,S,3*y,2*y),l.setRenderTarget(t),l.render(u,Sa)}};function Bv(i){let e=[],t=[],n=[],r=i,s=i-or+1+su.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-or?l=su[a-i+or-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),d=-c,u=1+c,f=[d,d,u,d,u,u,d,d,u,u,d,u],h=6,v=6,x=3,m=2,p=1,b=new Float32Array(x*v*h),g=new Float32Array(m*v*h),y=new Float32Array(p*v*h);for(let S=0;S<h;S++){let w=S%3*2/3-1,T=S>2?0:-1,M=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];b.set(M,x*v*S),g.set(f,m*v*S);let _=[S,S,S,S,S,S];y.set(_,p*v*S)}let P=new Zn;P.setAttribute("position",new on(b,x)),P.setAttribute("uv",new on(g,m)),P.setAttribute("faceIndex",new on(y,p)),n.push(new fn(P,null)),r>or&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ou(i,e,t){let n=new Hn(i,e,t);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ws(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Hv(i,e,t){return new Dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Vv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Xv(i,e,t){let n=new Float32Array(Ur),r=new Y(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function cu(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function lu(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function Gv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===_s||l===Xo,d=l===Cr||l===Lr;if(c||d){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Rc(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let h=o.image;return c&&h&&h.height>0||d&&h&&r(h)?(t===null&&(t=new Rc(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ps("WebGLRenderer: "+n+" extension not supported."),r}}}function jv(i,e,t,n){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete r[f.id];let h=s.get(f);h&&(e.remove(h),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let h in f)e.update(f[h],i.ARRAY_BUFFER)}function c(u){let f=[],h=u.index,v=u.attributes.position,x=0;if(h!==null){let b=h.array;x=h.version;for(let g=0,y=b.length;g<y;g+=3){let P=b[g+0],S=b[g+1],w=b[g+2];f.push(P,S,S,w,w,P)}}else if(v!==void 0){let b=v.array;x=v.version;for(let g=0,y=b.length/3-1;g<y;g+=3){let P=g+0,S=g+1,w=g+2;f.push(P,S,S,w,w,P)}}else return;let m=new(jl(f)?ea:$s)(f,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function d(u){let f=s.get(u);if(f){let h=u.index;h!==null&&f.version<h.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function Yv(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,s,f*a),t.update(h,n,1)}function c(f,h,v){v!==0&&(i.drawElementsInstanced(n,h,s,f*a,v),t.update(h,n,v))}function d(f,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,v);let m=0;for(let p=0;p<v;p++)m+=h[p];t.update(m,n,1)}function u(f,h,v,x){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,f,0,x,0,v);let p=0;for(let b=0;b<v;b++)p+=h[b]*x[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Jv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Kv(i,e,t){let n=new WeakMap,r=new Wt;function s(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],g=0;h===!0&&(g=1),v===!0&&(g=2),x===!0&&(g=3);let y=o.attributes.position.count*g,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*P*4*u),w=new zr(S,y,P,u);w.type=fi,w.needsUpdate=!0;let T=g*4;for(let _=0;_<u;_++){let E=m[_],q=p[_],Z=b[_],L=y*P*4*_;for(let D=0;D<E.count;D++){let O=D*T;h===!0&&(r.fromBufferAttribute(E,D),S[L+O+0]=r.x,S[L+O+1]=r.y,S[L+O+2]=r.z,S[L+O+3]=0),v===!0&&(r.fromBufferAttribute(q,D),S[L+O+4]=r.x,S[L+O+5]=r.y,S[L+O+6]=r.z,S[L+O+7]=0),x===!0&&(r.fromBufferAttribute(Z,D),S[L+O+8]=r.x,S[L+O+9]=r.y,S[L+O+10]=r.z,S[L+O+11]=Z.itemSize===4?r.w:1)}}f={count:u,texture:w,size:new ct(y,P)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let v=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Qv(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var zu=new Yt,du=new Ar(1,1),Eu=new zr,Au=new bo,qu=new na,fu=[],uu=[],hu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function Es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=fu[r];if(s===void 0&&(s=new Float32Array(r),fu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zc(i,e){let t=uu[e];t===void 0&&(t=new Int32Array(e),uu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),hn(t,n)}}function rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),hn(t,n)}}function sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),hn(t,n)}}function ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function px(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(du.compareFunction=Xl,s=du):s=zu,t.setTexture2D(e||s,r)}function mx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Au,r)}function vx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||qu,r)}function xx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Eu,r)}function gx(i){switch(i){case 5126:return $v;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return rx;case 35676:return sx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return cx;case 35669:case 35673:return lx;case 5125:return dx;case 36294:return fx;case 36295:return ux;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return xx}}function yx(i,e){i.uniform1fv(this.addr,e)}function Mx(i,e){let t=Es(e,this.size,2);i.uniform2fv(this.addr,t)}function bx(i,e){let t=Es(e,this.size,3);i.uniform3fv(this.addr,t)}function _x(i,e){let t=Es(e,this.size,4);i.uniform4fv(this.addr,t)}function Sx(i,e){let t=Es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Px(i,e){let t=Es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tx(i,e){let t=Es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ix(i,e){i.uniform1iv(this.addr,e)}function wx(i,e){i.uniform2iv(this.addr,e)}function zx(i,e){i.uniform3iv(this.addr,e)}function Ex(i,e){i.uniform4iv(this.addr,e)}function Ax(i,e){i.uniform1uiv(this.addr,e)}function qx(i,e){i.uniform2uiv(this.addr,e)}function Rx(i,e){i.uniform3uiv(this.addr,e)}function Cx(i,e){i.uniform4uiv(this.addr,e)}function Lx(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||zu,s[a])}function Zx(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Au,s[a])}function Dx(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||qu,s[a])}function Nx(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Eu,s[a])}function Ux(i){switch(i){case 5126:return yx;case 35664:return Mx;case 35665:return bx;case 35666:return _x;case 35674:return Sx;case 35675:return Px;case 35676:return Tx;case 5124:case 35670:return Ix;case 35667:case 35671:return wx;case 35668:case 35672:return zx;case 35669:case 35673:return Ex;case 5125:return Ax;case 36294:return qx;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Nx}}var ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gx(t.type)}},od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ux(t.type)}},cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function vu(i,e){i.seq.push(e),i.map[e.id]=e}function Fx(i,e,t){let n=i.name,r=n.length;for(sd.lastIndex=0;;){let s=sd.exec(n),a=sd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){vu(t,c===void 0?new ad(o,i,e):new od(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new cd(o),vu(t,u)),t=u}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Fx(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function xu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ox=37297,Vx=0;function kx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var gu=new ft;function Bx(i){bt._getMatrix(gu,bt.workingColorSpace,i);let e=`mat3( ${gu.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+kx(i.getShaderSource(e),o)}else return s}function Hx(i,e){let t=Bx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xx(i,e){let t;switch(e){case Cf:t="Linear";break;case Lf:t="Reinhard";break;case Zf:t="Cineon";break;case Df:t="ACESFilmic";break;case Uf:t="AgX";break;case Ff:t="Neutral";break;case Nf:t="Custom";break;default:ot("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new Y;function Gx(){bt.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function jx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pa(i){return i!==""}function Mu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(Jx,Qx)}var Kx=new Map;function Qx(i,e){let t=st[e];if(t===void 0){let n=Kx.get(e);if(n!==void 0)t=st[n],ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ld(t)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(i){return i.replace($x,e3)}function e3(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Su(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function t3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===va?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function n3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cr:case Lr:e="ENVMAP_TYPE_CUBE";break;case xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i3(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Lr&&(e="ENVMAP_MODE_REFRACTION"),e}function r3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ho:e="ENVMAP_BLENDING_MULTIPLY";break;case qf:e="ENVMAP_BLENDING_MIX";break;case Rf:e="ENVMAP_BLENDING_ADD";break}return e}function s3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function a3(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=t3(t),c=n3(t),d=i3(t),u=r3(t),f=s3(t),h=Wx(t),v=jx(s),x=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(m=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?st.tonemapping_pars_fragment:"",t.toneMapping!==Hi?Xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Hx("linearToOutputTexel",t.outputColorSpace),Gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=ld(a),a=Mu(a,t),a=bu(a,t),o=ld(o),o=Mu(o,t),o=bu(o,t),a=_u(a),o=_u(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let g=b+m+a,y=b+p+o,P=xu(r,r.VERTEX_SHADER,g),S=xu(r,r.FRAGMENT_SHADER,y);r.attachShader(x,P),r.attachShader(x,S),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(E){if(i.debug.checkShaderErrors){let q=r.getProgramInfoLog(x)||"",Z=r.getShaderInfoLog(P)||"",L=r.getShaderInfoLog(S)||"",D=q.trim(),O=Z.trim(),V=L.trim(),N=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,P,S);else{let j=yu(r,P,"vertex"),se=yu(r,S,"fragment");ht("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+j+`
`+se)}else D!==""?ot("WebGLProgram: Program Info Log:",D):(O===""||V==="")&&(W=!1);W&&(E.diagnostics={runnable:N,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:p}})}r.deleteShader(P),r.deleteShader(S),T=new zs(r,x),M=Yx(r,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Ox)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=S,this}var o3=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fd(e),t.set(e,n)),n}},fd=class{constructor(e){this.id=o3++,this.code=e,this.usedTimes=0}};function c3(i,e,t,n,r,s,a){let o=new Ks,l=new dd,c=new Set,d=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,h=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,E,q,Z){let L=q.fog,D=Z.geometry,O=M.isMeshStandardMaterial?q.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),N=V&&V.mapping===xa?V.image.height:null,W=v[M.type];M.precision!==null&&(h=r.getMaxPrecision(M.precision),h!==M.precision&&ot("WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=j!==void 0?j.length:0,le=0;D.morphAttributes.position!==void 0&&(le=1),D.morphAttributes.normal!==void 0&&(le=2),D.morphAttributes.color!==void 0&&(le=3);let ce,qe,He,G;if(W){let _t=wi[W];ce=_t.vertexShader,qe=_t.fragmentShader}else ce=M.vertexShader,qe=M.fragmentShader,l.update(M),He=l.getVertexShaderID(M),G=l.getFragmentShaderID(M);let Q=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Pe=Z.isInstancedMesh===!0,Ie=Z.isBatchedMesh===!0,ke=!!M.map,ye=!!M.matcap,be=!!V,we=!!M.aoMap,R=!!M.lightMap,Me=!!M.bumpMap,ze=!!M.normalMap,de=!!M.displacementMap,ie=!!M.emissiveMap,De=!!M.metalnessMap,he=!!M.roughnessMap,Xe=M.anisotropy>0,C=M.clearcoat>0,I=M.dispersion>0,k=M.iridescence>0,ee=M.sheen>0,ne=M.transmission>0,X=Xe&&!!M.anisotropyMap,ve=C&&!!M.clearcoatMap,oe=C&&!!M.clearcoatNormalMap,Fe=C&&!!M.clearcoatRoughnessMap,Ne=k&&!!M.iridescenceMap,re=k&&!!M.iridescenceThicknessMap,pe=ee&&!!M.sheenColorMap,je=ee&&!!M.sheenRoughnessMap,Se=!!M.specularMap,Ce=!!M.specularColorMap,nt=!!M.specularIntensityMap,U=ne&&!!M.transmissionMap,ge=ne&&!!M.thicknessMap,xe=!!M.gradientMap,Te=!!M.alphaMap,me=M.alphaTest>0,ae=!!M.alphaHash,Ae=!!M.extensions,it=Hi;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(it=i.toneMapping);let yt={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:ce,fragmentShader:qe,defines:M.defines,customVertexShaderID:He,customFragmentShaderID:G,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Ie,batchingColor:Ie&&Z._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&Z.instanceColor!==null,instancingMorph:Pe&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Fi,alphaToCoverage:!!M.alphaToCoverage,map:ke,matcap:ye,envMap:be,envMapMode:be&&V.mapping,envMapCubeUVHeight:N,aoMap:we,lightMap:R,bumpMap:Me,normalMap:ze,displacementMap:f&&de,emissiveMap:ie,normalMapObjectSpace:ze&&M.normalMapType===kf,normalMapTangentSpace:ze&&M.normalMapType===Ec,metalnessMap:De,roughnessMap:he,anisotropy:Xe,anisotropyMap:X,clearcoat:C,clearcoatMap:ve,clearcoatNormalMap:oe,clearcoatRoughnessMap:Fe,dispersion:I,iridescence:k,iridescenceMap:Ne,iridescenceThicknessMap:re,sheen:ee,sheenColorMap:pe,sheenRoughnessMap:je,specularMap:Se,specularColorMap:Ce,specularIntensityMap:nt,transmission:ne,transmissionMap:U,thicknessMap:ge,gradientMap:xe,opaque:M.transparent===!1&&M.blending===Ir&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:me,alphaHash:ae,combine:M.combine,mapUv:ke&&x(M.map.channel),aoMapUv:we&&x(M.aoMap.channel),lightMapUv:R&&x(M.lightMap.channel),bumpMapUv:Me&&x(M.bumpMap.channel),normalMapUv:ze&&x(M.normalMap.channel),displacementMapUv:de&&x(M.displacementMap.channel),emissiveMapUv:ie&&x(M.emissiveMap.channel),metalnessMapUv:De&&x(M.metalnessMap.channel),roughnessMapUv:he&&x(M.roughnessMap.channel),anisotropyMapUv:X&&x(M.anisotropyMap.channel),clearcoatMapUv:ve&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(M.sheenRoughnessMap.channel),specularMapUv:Se&&x(M.specularMap.channel),specularColorMapUv:Ce&&x(M.specularColorMap.channel),specularIntensityMapUv:nt&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:ge&&x(M.thicknessMap.channel),alphaMapUv:Te&&x(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ze||Xe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!D.attributes.uv&&(ke||Te),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:Z.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:le,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&bt.getTransfer(M.map.colorSpace)===At,decodeVideoTextureEmissive:ie&&M.emissiveMap.isVideoTexture===!0&&bt.getTransfer(M.emissiveMap.colorSpace)===At,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Lt,flipSided:M.side===qn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)_.push(E),_.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(b(_,M),g(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function b(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function g(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let _=v[M.type],E;if(_){let q=wi[_];E=$f.clone(q.uniforms)}else E=M.uniforms;return E}function P(M,_){let E;for(let q=0,Z=d.length;q<Z;q++){let L=d[q];if(L.cacheKey===_){E=L,++E.usedTimes;break}}return E===void 0&&(E=new a3(i,_,M,s),d.push(E)),E}function S(M){if(--M.usedTimes===0){let _=d.indexOf(M);d[_]=d[d.length-1],d.pop(),M.destroy()}}function w(M){l.remove(M)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:S,releaseShaderCache:w,programs:d,dispose:T}}function l3(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function d3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tu(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,f,h,v,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:h,groupOrder:v,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=h,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,f,h,v,x,m){let p=a(u,f,h,v,x,m);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(u,f,h,v,x,m){let p=a(u,f,h,v,x,m);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||d3),n.length>1&&n.sort(f||Pu),r.length>1&&r.sort(f||Pu)}function d(){for(let u=e,f=i.length;u<f;u++){let h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function f3(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Tu,i.set(n,[a])):r>=s.length?(a=new Tu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function u3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Ye};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function h3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var p3=0;function m3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v3(i){let e=new u3,t=h3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let r=new Y,s=new qt,a=new qt;function o(c){let d=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let h=0,v=0,x=0,m=0,p=0,b=0,g=0,y=0,P=0,S=0,w=0;c.sort(m3);for(let M=0,_=c.length;M<_;M++){let E=c[M],q=E.color,Z=E.intensity,L=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=q.r*Z,u+=q.g*Z,f+=q.b*Z;else if(E.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(E.sh.coefficients[O],Z);w++}else if(E.isDirectionalLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,N=t.get(E);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.directionalShadow[h]=N,n.directionalShadowMap[h]=D,n.directionalShadowMatrix[h]=E.shadow.matrix,b++}n.directional[h]=O,h++}else if(E.isSpotLight){let O=e.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(q).multiplyScalar(Z),O.distance=L,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[x]=O;let V=E.shadow;if(E.map&&(n.spotLightMap[P]=E.map,P++,V.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[x]=V.matrix,E.castShadow){let N=t.get(E);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=D,y++}x++}else if(E.isRectAreaLight){let O=e.get(E);O.color.copy(q).multiplyScalar(Z),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=O,m++}else if(E.isPointLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let V=E.shadow,N=t.get(E);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,n.pointShadow[v]=N,n.pointShadowMap[v]=D,n.pointShadowMatrix[v]=E.shadow.matrix,g++}n.point[v]=O,v++}else if(E.isHemisphereLight){let O=e.get(E);O.skyColor.copy(E.color).multiplyScalar(Z),O.groundColor.copy(E.groundColor).multiplyScalar(Z),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==h||T.pointLength!==v||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==b||T.numPointShadows!==g||T.numSpotShadows!==y||T.numSpotMaps!==P||T.numLightProbes!==w)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=y+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,T.directionalLength=h,T.pointLength=v,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=b,T.numPointShadows=g,T.numSpotShadows=y,T.numSpotMaps=P,T.numLightProbes=w,n.version=p3++)}function l(c,d){let u=0,f=0,h=0,v=0,x=0,m=d.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let g=c[p];if(g.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isSpotLight){let y=n.spot[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(g.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(g.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),f++}else if(g.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let e=new v3(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function x3(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Iu(i),e.set(r,[o])):s>=a.length?(o=new Iu(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var g3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y3=`uniform sampler2D shadow_pass;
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
}`;function M3(i,e,t){let n=new rr,r=new ct,s=new ct,a=new Wt,o=new bs({depthPacking:zc}),l=new Io,c={},d=t.maxTextureSize,u={[Ui]:qn,[qn]:Ui,[Lt]:Lt},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:g3,fragmentShader:y3}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let v=new Zn;v.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fn(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let p=this.type;this.render=function(S,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Ti),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Z=p!==Pi&&this.type===Pi,L=p===Pi&&this.type!==Pi;for(let D=0,O=S.length;D<O;D++){let V=S[D],N=V.shadow;if(N===void 0){ot("WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let W=N.getFrameExtents();if(r.multiply(W),s.copy(N.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/W.x),r.x=s.x*W.x,N.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/W.y),r.y=s.y*W.y,N.mapSize.y=s.y)),N.map===null||Z===!0||L===!0){let se=this.type!==Pi?{minFilter:Ln,magFilter:Ln}:{};N.map!==null&&N.map.dispose(),N.map=new Hn(r.x,r.y,se),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let j=N.getViewportCount();for(let se=0;se<j;se++){let le=N.getViewport(se);a.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),q.viewport(a),N.updateMatrices(V,se),n=N.getFrustum(),y(w,T,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===Pi&&b(N,T),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,E)};function b(S,w){let T=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Hn(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,T,f,x,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,T,h,x,null)}function g(S,w,T,M){let _=null,E=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)_=E;else if(_=T.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let q=_.uuid,Z=w.uuid,L=c[q];L===void 0&&(L={},c[q]=L);let D=L[Z];D===void 0&&(D=_.clone(),L[Z]=D,w.addEventListener("dispose",P)),_=D}if(_.visible=w.visible,_.wireframe=w.wireframe,M===Pi?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let q=i.properties.get(_);q.light=T}return _}function y(S,w,T,M,_){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Pi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let Z=e.update(S),L=S.material;if(Array.isArray(L)){let D=Z.groups;for(let O=0,V=D.length;O<V;O++){let N=D[O],W=L[N.materialIndex];if(W&&W.visible){let j=g(S,W,M,_);S.onBeforeShadow(i,S,w,T,Z,j,N),i.renderBufferDirect(T,null,Z,j,S,N),S.onAfterShadow(i,S,w,T,Z,j,N)}}}else if(L.visible){let D=g(S,L,M,_);S.onBeforeShadow(i,S,w,T,Z,D,null),i.renderBufferDirect(T,null,Z,D,S,null),S.onAfterShadow(i,S,w,T,Z,D,null)}}let q=S.children;for(let Z=0,L=q.length;Z<L;Z++)y(q[Z],w,T,M,_)}function P(S){S.target.removeEventListener("dispose",P);for(let T in c){let M=c[T],_=S.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var b3={[No]:Uo,[Fo]:ko,[Oo]:Bo,[wr]:Vo,[Uo]:No,[ko]:Fo,[Bo]:Oo,[Vo]:wr};function _3(i,e){function t(){let U=!1,ge=new Wt,xe=null,Te=new Wt(0,0,0,0);return{setMask:function(me){xe!==me&&!U&&(i.colorMask(me,me,me,me),xe=me)},setLocked:function(me){U=me},setClear:function(me,ae,Ae,it,yt){yt===!0&&(me*=it,ae*=it,Ae*=it),ge.set(me,ae,Ae,it),Te.equals(ge)===!1&&(i.clearColor(me,ae,Ae,it),Te.copy(ge))},reset:function(){U=!1,xe=null,Te.set(-1,0,0,0)}}}function n(){let U=!1,ge=!1,xe=null,Te=null,me=null;return{setReversed:function(ae){if(ge!==ae){let Ae=e.get("EXT_clip_control");ae?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ge=ae;let it=me;me=null,this.setClear(it)}},getReversed:function(){return ge},setTest:function(ae){ae?Q(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(ae){xe!==ae&&!U&&(i.depthMask(ae),xe=ae)},setFunc:function(ae){if(ge&&(ae=b3[ae]),Te!==ae){switch(ae){case No:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=ae}},setLocked:function(ae){U=ae},setClear:function(ae){me!==ae&&(ge&&(ae=1-ae),i.clearDepth(ae),me=ae)},reset:function(){U=!1,xe=null,Te=null,me=null,ge=!1}}}function r(){let U=!1,ge=null,xe=null,Te=null,me=null,ae=null,Ae=null,it=null,yt=null;return{setTest:function(_t){U||(_t?Q(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(_t){ge!==_t&&!U&&(i.stencilMask(_t),ge=_t)},setFunc:function(_t,On,Cn){(xe!==_t||Te!==On||me!==Cn)&&(i.stencilFunc(_t,On,Cn),xe=_t,Te=On,me=Cn)},setOp:function(_t,On,Cn){(ae!==_t||Ae!==On||it!==Cn)&&(i.stencilOp(_t,On,Cn),ae=_t,Ae=On,it=Cn)},setLocked:function(_t){U=_t},setClear:function(_t){yt!==_t&&(i.clearStencil(_t),yt=_t)},reset:function(){U=!1,ge=null,xe=null,Te=null,me=null,ae=null,Ae=null,it=null,yt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,d={},u={},f=new WeakMap,h=[],v=null,x=!1,m=null,p=null,b=null,g=null,y=null,P=null,S=null,w=new Ye(0,0,0),T=0,M=!1,_=null,E=null,q=null,Z=null,L=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=V>=2);let W=null,j={},se=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),ce=new Wt().fromArray(se),qe=new Wt().fromArray(le);function He(U,ge,xe,Te){let me=new Uint8Array(4),ae=i.createTexture();i.bindTexture(U,ae),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<xe;Ae++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ge+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ae}let G={};G[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(wr),Me(!1),ze(Ll),Q(i.CULL_FACE),we(Ti);function Q(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function ue(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Pe(U,ge){return u[U]!==ge?(i.bindFramebuffer(U,ge),u[U]=ge,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ie(U,ge){let xe=h,Te=!1;if(U){xe=f.get(ge),xe===void 0&&(xe=[],f.set(ge,xe));let me=U.textures;if(xe.length!==me.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Ae=me.length;ae<Ae;ae++)xe[ae]=i.COLOR_ATTACHMENT0+ae;xe.length=me.length,Te=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Te=!0);Te&&i.drawBuffers(xe)}function ke(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let ye={[ir]:i.FUNC_ADD,[pf]:i.FUNC_SUBTRACT,[mf]:i.FUNC_REVERSE_SUBTRACT};ye[vf]=i.MIN,ye[xf]=i.MAX;let be={[gf]:i.ZERO,[yf]:i.ONE,[Mf]:i.SRC_COLOR,[vo]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Pf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[bf]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[Sf]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function we(U,ge,xe,Te,me,ae,Ae,it,yt,_t){if(U===Ti){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),U!==hf){if(U!==m||_t!==M){if((p!==ir||y!==ir)&&(i.blendEquation(i.FUNC_ADD),p=ir,y=ir),_t)switch(U){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",U);break}else switch(U){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",U);break}b=null,g=null,P=null,S=null,w.set(0,0,0),T=0,m=U,M=_t}return}me=me||ge,ae=ae||xe,Ae=Ae||Te,(ge!==p||me!==y)&&(i.blendEquationSeparate(ye[ge],ye[me]),p=ge,y=me),(xe!==b||Te!==g||ae!==P||Ae!==S)&&(i.blendFuncSeparate(be[xe],be[Te],be[ae],be[Ae]),b=xe,g=Te,P=ae,S=Ae),(it.equals(w)===!1||yt!==T)&&(i.blendColor(it.r,it.g,it.b,yt),w.copy(it),T=yt),m=U,M=!1}function R(U,ge){U.side===Lt?ue(i.CULL_FACE):Q(i.CULL_FACE);let xe=U.side===qn;ge&&(xe=!xe),Me(xe),U.blending===Ir&&U.transparent===!1?we(Ti):we(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let Te=U.stencilWrite;o.setTest(Te),Te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(U){_!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),_=U)}function ze(U){U!==df?(Q(i.CULL_FACE),U!==E&&(U===Ll?i.cullFace(i.BACK):U===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),E=U}function de(U){U!==q&&(O&&i.lineWidth(U),q=U)}function ie(U,ge,xe){U?(Q(i.POLYGON_OFFSET_FILL),(Z!==ge||L!==xe)&&(i.polygonOffset(ge,xe),Z=ge,L=xe)):ue(i.POLYGON_OFFSET_FILL)}function De(U){U?Q(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function he(U){U===void 0&&(U=i.TEXTURE0+D-1),W!==U&&(i.activeTexture(U),W=U)}function Xe(U,ge,xe){xe===void 0&&(W===null?xe=i.TEXTURE0+D-1:xe=W);let Te=j[xe];Te===void 0&&(Te={type:void 0,texture:void 0},j[xe]=Te),(Te.type!==U||Te.texture!==ge)&&(W!==xe&&(i.activeTexture(xe),W=xe),i.bindTexture(U,ge||G[U]),Te.type=U,Te.texture=ge)}function C(){let U=j[W];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function I(){try{i.compressedTexImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function ee(){try{i.texSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function ne(){try{i.texSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function oe(){try{i.texStorage2D(...arguments)}catch(U){U("WebGLState:",U)}}function Fe(){try{i.texStorage3D(...arguments)}catch(U){U("WebGLState:",U)}}function Ne(){try{i.texImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function re(){try{i.texImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function pe(U){ce.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ce.copy(U))}function je(U){qe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),qe.copy(U))}function Se(U,ge){let xe=c.get(ge);xe===void 0&&(xe=new WeakMap,c.set(ge,xe));let Te=xe.get(U);Te===void 0&&(Te=i.getUniformBlockIndex(ge,U.name),xe.set(U,Te))}function Ce(U,ge){let Te=c.get(ge).get(U);l.get(ge)!==Te&&(i.uniformBlockBinding(ge,Te,U.__bindingPointIndex),l.set(ge,Te))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},W=null,j={},u={},f=new WeakMap,h=[],v=null,x=!1,m=null,p=null,b=null,g=null,y=null,P=null,S=null,w=new Ye(0,0,0),T=0,M=!1,_=null,E=null,q=null,Z=null,L=null,ce.set(0,0,i.canvas.width,i.canvas.height),qe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:ue,bindFramebuffer:Pe,drawBuffers:Ie,useProgram:ke,setBlending:we,setMaterial:R,setFlipSided:Me,setCullFace:ze,setLineWidth:de,setPolygonOffset:ie,setScissorTest:De,activeTexture:he,bindTexture:Xe,unbindTexture:C,compressedTexImage2D:I,compressedTexImage3D:k,texImage2D:Ne,texImage3D:re,updateUBOMapping:Se,uniformBlockBinding:Ce,texStorage2D:oe,texStorage3D:Fe,texSubImage2D:ee,texSubImage3D:ne,compressedTexSubImage2D:X,compressedTexSubImage3D:ve,scissor:pe,viewport:je,reset:nt}}function S3(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,d=new WeakMap,u,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,I){return h?new OffscreenCanvas(C,I):Js("canvas")}function x(C,I,k){let ee=1,ne=Xe(C);if((ne.width>k||ne.height>k)&&(ee=k/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let X=Math.floor(ee*ne.width),ve=Math.floor(ee*ne.height);u===void 0&&(u=v(X,ve));let oe=I?v(X,ve):u;return oe.width=X,oe.height=ve,oe.getContext("2d").drawImage(C,0,0,X,ve),ot("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+X+"x"+ve+")."),oe}else return"data"in C&&ot("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(C,I,k,ee,ne=!1){if(C!==null){if(i[C]!==void 0)return i[C];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=I;if(I===i.RED&&(k===i.FLOAT&&(X=i.R32F),k===i.HALF_FLOAT&&(X=i.R16F),k===i.UNSIGNED_BYTE&&(X=i.R8)),I===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.R8UI),k===i.UNSIGNED_SHORT&&(X=i.R16UI),k===i.UNSIGNED_INT&&(X=i.R32UI),k===i.BYTE&&(X=i.R8I),k===i.SHORT&&(X=i.R16I),k===i.INT&&(X=i.R32I)),I===i.RG&&(k===i.FLOAT&&(X=i.RG32F),k===i.HALF_FLOAT&&(X=i.RG16F),k===i.UNSIGNED_BYTE&&(X=i.RG8)),I===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RG8UI),k===i.UNSIGNED_SHORT&&(X=i.RG16UI),k===i.UNSIGNED_INT&&(X=i.RG32UI),k===i.BYTE&&(X=i.RG8I),k===i.SHORT&&(X=i.RG16I),k===i.INT&&(X=i.RG32I)),I===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGB8UI),k===i.UNSIGNED_SHORT&&(X=i.RGB16UI),k===i.UNSIGNED_INT&&(X=i.RGB32UI),k===i.BYTE&&(X=i.RGB8I),k===i.SHORT&&(X=i.RGB16I),k===i.INT&&(X=i.RGB32I)),I===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),k===i.UNSIGNED_INT&&(X=i.RGBA32UI),k===i.BYTE&&(X=i.RGBA8I),k===i.SHORT&&(X=i.RGBA16I),k===i.INT&&(X=i.RGBA32I)),I===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),I===i.RGBA){let ve=ne?js:bt.getTransfer(ee);k===i.FLOAT&&(X=i.RGBA32F),k===i.HALF_FLOAT&&(X=i.RGBA16F),k===i.UNSIGNED_BYTE&&(X=ve===At?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(C,I){let k;return C?I===null||I===Ii||I===Ps?k=i.DEPTH24_STENCIL8:I===fi?k=i.DEPTH32F_STENCIL8:I===Ss&&(k=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ii||I===Ps?k=i.DEPTH_COMPONENT24:I===fi?k=i.DEPTH_COMPONENT32F:I===Ss&&(k=i.DEPTH_COMPONENT16),k}function P(C,I){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ln&&C.minFilter!==St?Math.log2(Math.max(I.width,I.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?I.mipmaps.length:1}function S(C){let I=C.target;I.removeEventListener("dispose",S),T(I),I.isVideoTexture&&d.delete(I)}function w(C){let I=C.target;I.removeEventListener("dispose",w),_(I)}function T(C){let I=n.get(C);if(I.__webglInit===void 0)return;let k=C.source,ee=f.get(k);if(ee){let ne=ee[I.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(C),Object.keys(ee).length===0&&f.delete(k)}n.remove(C)}function M(C){let I=n.get(C);i.deleteTexture(I.__webglTexture);let k=C.source,ee=f.get(k);delete ee[I.__cacheKey],a.memory.textures--}function _(C){let I=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(I.__webglFramebuffer[ee]))for(let ne=0;ne<I.__webglFramebuffer[ee].length;ne++)i.deleteFramebuffer(I.__webglFramebuffer[ee][ne]);else i.deleteFramebuffer(I.__webglFramebuffer[ee]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ee])}else{if(Array.isArray(I.__webglFramebuffer))for(let ee=0;ee<I.__webglFramebuffer.length;ee++)i.deleteFramebuffer(I.__webglFramebuffer[ee]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ee=0;ee<I.__webglColorRenderbuffer.length;ee++)I.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ee]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let k=C.textures;for(let ee=0,ne=k.length;ee<ne;ee++){let X=n.get(k[ee]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(k[ee])}n.remove(C)}let E=0;function q(){E=0}function Z(){let C=E;return C>=r.maxTextures&&ot("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),E+=1,C}function L(C){let I=[];return I.push(C.wrapS),I.push(C.wrapT),I.push(C.wrapR||0),I.push(C.magFilter),I.push(C.minFilter),I.push(C.anisotropy),I.push(C.internalFormat),I.push(C.format),I.push(C.type),I.push(C.generateMipmaps),I.push(C.premultiplyAlpha),I.push(C.flipY),I.push(C.unpackAlignment),I.push(C.colorSpace),I.join()}function D(C,I){let k=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let ee=C.image;if(ee===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,C,I);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+I)}function O(C,I){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){G(k,C,I);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+I)}function V(C,I){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){G(k,C,I);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+I)}function N(C,I){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Q(k,C,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+I)}let W={[Qn]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[fs]:i.MIRRORED_REPEAT},j={[Ln]:i.NEAREST,[Of]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},se={[Bf]:i.NEVER,[Yf]:i.ALWAYS,[Hf]:i.LESS,[Xl]:i.LEQUAL,[Xf]:i.EQUAL,[jf]:i.GEQUAL,[Gf]:i.GREATER,[Wf]:i.NOTEQUAL};function le(C,I){if(I.type===fi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===St||I.magFilter===Go||I.magFilter===ga||I.magFilter===xn||I.minFilter===St||I.minFilter===Go||I.minFilter===ga||I.minFilter===xn)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,W[I.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,W[I.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,W[I.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,j[I.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,j[I.minFilter]),I.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,se[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ln||I.minFilter!==ga&&I.minFilter!==xn||I.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function ce(C,I){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,I.addEventListener("dispose",S));let ee=I.source,ne=f.get(ee);ne===void 0&&(ne={},f.set(ee,ne));let X=L(I);if(X!==C.__cacheKey){ne[X]===void 0&&(ne[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ne[X].usedTimes++;let ve=ne[C.__cacheKey];ve!==void 0&&(ne[C.__cacheKey].usedTimes--,ve.usedTimes===0&&M(I)),C.__cacheKey=X,C.__webglTexture=ne[X].texture}return k}function qe(C,I,k){return Math.floor(Math.floor(C/k)/I)}function He(C,I,k,ee){let X=C.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,k,ee,I.data);else{X.sort((re,pe)=>re.start-pe.start);let ve=0;for(let re=1;re<X.length;re++){let pe=X[ve],je=X[re],Se=pe.start+pe.count,Ce=qe(je.start,I.width,4),nt=qe(pe.start,I.width,4);je.start<=Se+1&&Ce===nt&&qe(je.start+je.count-1,I.width,4)===Ce?pe.count=Math.max(pe.count,je.start+je.count-pe.start):(++ve,X[ve]=je)}X.length=ve+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Fe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let re=0,pe=X.length;re<pe;re++){let je=X[re],Se=Math.floor(je.start/4),Ce=Math.ceil(je.count/4),nt=Se%I.width,U=Math.floor(Se/I.width),ge=Ce,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,nt,U,ge,xe,k,ee,I.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function G(C,I,k){let ee=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ee=i.TEXTURE_3D);let ne=ce(C,I),X=I.source;t.bindTexture(ee,C.__webglTexture,i.TEXTURE0+k);let ve=n.get(X);if(X.version!==ve.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let oe=bt.getPrimaries(bt.workingColorSpace),Fe=I.colorSpace===jn?null:bt.getPrimaries(I.colorSpace),Ne=I.colorSpace===jn||oe===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let re=x(I.image,!1,r.maxTextureSize);re=he(I,re);let pe=s.convert(I.format,I.colorSpace),je=s.convert(I.type),Se=g(I.internalFormat,pe,je,I.colorSpace,I.isVideoTexture);le(ee,I);let Ce,nt=I.mipmaps,U=I.isVideoTexture!==!0,ge=ve.__version===void 0||ne===!0,xe=X.dataReady,Te=P(I,re);if(I.isDepthTexture)Se=y(I.format===Ts,I.type),ge&&(U?t.texStorage2D(i.TEXTURE_2D,1,Se,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Se,re.width,re.height,0,pe,je,null));else if(I.isDataTexture)if(nt.length>0){U&&ge&&t.texStorage2D(i.TEXTURE_2D,Te,Se,nt[0].width,nt[0].height);for(let me=0,ae=nt.length;me<ae;me++)Ce=nt[me],U?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ce.width,Ce.height,pe,je,Ce.data):t.texImage2D(i.TEXTURE_2D,me,Se,Ce.width,Ce.height,0,pe,je,Ce.data);I.generateMipmaps=!1}else U?(ge&&t.texStorage2D(i.TEXTURE_2D,Te,Se,re.width,re.height),xe&&He(I,re,pe,je)):t.texImage2D(i.TEXTURE_2D,0,Se,re.width,re.height,0,pe,je,re.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){U&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Se,nt[0].width,nt[0].height,re.depth);for(let me=0,ae=nt.length;me<ae;me++)if(Ce=nt[me],I.format!==Un)if(pe!==null)if(U){if(xe)if(I.layerUpdates.size>0){let Ae=ed(Ce.width,Ce.height,I.format,I.type);for(let it of I.layerUpdates){let yt=Ce.data.subarray(it*Ae/Ce.data.BYTES_PER_ELEMENT,(it+1)*Ae/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,it,Ce.width,Ce.height,1,pe,yt)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ce.width,Ce.height,re.depth,pe,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,Se,Ce.width,Ce.height,re.depth,0,Ce.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ce.width,Ce.height,re.depth,pe,je,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,Se,Ce.width,Ce.height,re.depth,0,pe,je,Ce.data)}else{U&&ge&&t.texStorage2D(i.TEXTURE_2D,Te,Se,nt[0].width,nt[0].height);for(let me=0,ae=nt.length;me<ae;me++)Ce=nt[me],I.format!==Un?pe!==null?U?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Ce.width,Ce.height,pe,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,me,Se,Ce.width,Ce.height,0,Ce.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ce.width,Ce.height,pe,je,Ce.data):t.texImage2D(i.TEXTURE_2D,me,Se,Ce.width,Ce.height,0,pe,je,Ce.data)}else if(I.isDataArrayTexture)if(U){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Se,re.width,re.height,re.depth),xe)if(I.layerUpdates.size>0){let me=ed(re.width,re.height,I.format,I.type);for(let ae of I.layerUpdates){let Ae=re.data.subarray(ae*me/re.data.BYTES_PER_ELEMENT,(ae+1)*me/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,re.width,re.height,1,pe,je,Ae)}I.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,je,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,re.width,re.height,re.depth,0,pe,je,re.data);else if(I.isData3DTexture)U?(ge&&t.texStorage3D(i.TEXTURE_3D,Te,Se,re.width,re.height,re.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,je,re.data)):t.texImage3D(i.TEXTURE_3D,0,Se,re.width,re.height,re.depth,0,pe,je,re.data);else if(I.isFramebufferTexture){if(ge)if(U)t.texStorage2D(i.TEXTURE_2D,Te,Se,re.width,re.height);else{let me=re.width,ae=re.height;for(let Ae=0;Ae<Te;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Se,me,ae,0,pe,je,null),me>>=1,ae>>=1}}else if(nt.length>0){if(U&&ge){let me=Xe(nt[0]);t.texStorage2D(i.TEXTURE_2D,Te,Se,me.width,me.height)}for(let me=0,ae=nt.length;me<ae;me++)Ce=nt[me],U?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,pe,je,Ce):t.texImage2D(i.TEXTURE_2D,me,Se,pe,je,Ce);I.generateMipmaps=!1}else if(U){if(ge){let me=Xe(re);t.texStorage2D(i.TEXTURE_2D,Te,Se,me.width,me.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,je,re)}else t.texImage2D(i.TEXTURE_2D,0,Se,pe,je,re);m(I)&&p(ee),ve.__version=X.version,I.onUpdate&&I.onUpdate(I)}C.__version=I.version}function Q(C,I,k){if(I.image.length!==6)return;let ee=ce(C,I),ne=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let X=n.get(ne);if(ne.version!==X.__version||ee===!0){t.activeTexture(i.TEXTURE0+k);let ve=bt.getPrimaries(bt.workingColorSpace),oe=I.colorSpace===jn?null:bt.getPrimaries(I.colorSpace),Fe=I.colorSpace===jn||ve===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ne=I.isCompressedTexture||I.image[0].isCompressedTexture,re=I.image[0]&&I.image[0].isDataTexture,pe=[];for(let ae=0;ae<6;ae++)!Ne&&!re?pe[ae]=x(I.image[ae],!0,r.maxCubemapSize):pe[ae]=re?I.image[ae].image:I.image[ae],pe[ae]=he(I,pe[ae]);let je=pe[0],Se=s.convert(I.format,I.colorSpace),Ce=s.convert(I.type),nt=g(I.internalFormat,Se,Ce,I.colorSpace),U=I.isVideoTexture!==!0,ge=X.__version===void 0||ee===!0,xe=ne.dataReady,Te=P(I,je);le(i.TEXTURE_CUBE_MAP,I);let me;if(Ne){U&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,nt,je.width,je.height);for(let ae=0;ae<6;ae++){me=pe[ae].mipmaps;for(let Ae=0;Ae<me.length;Ae++){let it=me[Ae];I.format!==Un?Se!==null?U?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae,0,0,it.width,it.height,Se,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae,nt,it.width,it.height,0,it.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae,0,0,it.width,it.height,Se,Ce,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae,nt,it.width,it.height,0,Se,Ce,it.data)}}}else{if(me=I.mipmaps,U&&ge){me.length>0&&Te++;let ae=Xe(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,nt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(re){U?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,pe[ae].width,pe[ae].height,Se,Ce,pe[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,nt,pe[ae].width,pe[ae].height,0,Se,Ce,pe[ae].data);for(let Ae=0;Ae<me.length;Ae++){let yt=me[Ae].image[ae].image;U?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae+1,0,0,yt.width,yt.height,Se,Ce,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae+1,nt,yt.width,yt.height,0,Se,Ce,yt.data)}}else{U?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Se,Ce,pe[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,nt,Se,Ce,pe[ae]);for(let Ae=0;Ae<me.length;Ae++){let it=me[Ae];U?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae+1,0,0,Se,Ce,it.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae+1,nt,Se,Ce,it.image[ae])}}}m(I)&&p(i.TEXTURE_CUBE_MAP),X.__version=ne.version,I.onUpdate&&I.onUpdate(I)}C.__version=I.version}function ue(C,I,k,ee,ne,X){let ve=s.convert(k.format,k.colorSpace),oe=s.convert(k.type),Fe=g(k.internalFormat,ve,oe,k.colorSpace),Ne=n.get(I),re=n.get(k);if(re.__renderTarget=I,!Ne.__hasExternalTextures){let pe=Math.max(1,I.width>>X),je=Math.max(1,I.height>>X);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,X,Fe,pe,je,I.depth,0,ve,oe,null):t.texImage2D(ne,X,Fe,pe,je,0,ve,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ie(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ne,re.__webglTexture,0,de(I)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ne,re.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(C,I,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),I.depthBuffer){let ee=I.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,X=y(I.stencilBuffer,ne),ve=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=de(I);ie(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,X,I.width,I.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,X,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,X,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,C)}else{let ee=I.textures;for(let ne=0;ne<ee.length;ne++){let X=ee[ne],ve=s.convert(X.format,X.colorSpace),oe=s.convert(X.type),Fe=g(X.internalFormat,ve,oe,X.colorSpace),Ne=de(I);k&&ie(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Fe,I.width,I.height):ie(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Fe,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(C,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(I.depthTexture);ee.__renderTarget=I,(!ee.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),D(I.depthTexture,0);let ne=ee.__webglTexture,X=de(I);if(I.depthTexture.format===us)ie(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(I.depthTexture.format===Ts)ie(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ke(C){let I=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ee){let ne=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),I.__depthDisposeCallback=ne}I.__boundDepthTexture=ee}if(C.depthTexture&&!I.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let ee=C.texture.mipmaps;ee&&ee.length>0?Ie(I.__webglFramebuffer[0],C):Ie(I.__webglFramebuffer,C)}else if(k){I.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[ee]),I.__webglDepthbuffer[ee]===void 0)I.__webglDepthbuffer[ee]=i.createRenderbuffer(),Pe(I.__webglDepthbuffer[ee],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=I.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,X)}}else{let ee=C.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),Pe(I.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,I,k){let ee=n.get(C);I!==void 0&&ue(ee.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ke(C)}function be(C){let I=C.texture,k=n.get(C),ee=n.get(I);C.addEventListener("dispose",w);let ne=C.textures,X=C.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=I.version,a.memory.textures++),X){k.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(I.mipmaps&&I.mipmaps.length>0){k.__webglFramebuffer[oe]=[];for(let Fe=0;Fe<I.mipmaps.length;Fe++)k.__webglFramebuffer[oe][Fe]=i.createFramebuffer()}else k.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){k.__webglFramebuffer=[];for(let oe=0;oe<I.mipmaps.length;oe++)k.__webglFramebuffer[oe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let oe=0,Fe=ne.length;oe<Fe;oe++){let Ne=n.get(ne[oe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ie(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let oe=0;oe<ne.length;oe++){let Fe=ne[oe];k.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[oe]);let Ne=s.convert(Fe.format,Fe.colorSpace),re=s.convert(Fe.type),pe=g(Fe.internalFormat,Ne,re,Fe.colorSpace,C.isXRRenderTarget===!0),je=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,k.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),le(i.TEXTURE_CUBE_MAP,I);for(let oe=0;oe<6;oe++)if(I.mipmaps&&I.mipmaps.length>0)for(let Fe=0;Fe<I.mipmaps.length;Fe++)ue(k.__webglFramebuffer[oe][Fe],C,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe);else ue(k.__webglFramebuffer[oe],C,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(I)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let oe=0,Fe=ne.length;oe<Fe;oe++){let Ne=ne[oe],re=n.get(Ne),pe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,re.__webglTexture),le(pe,Ne),ue(k.__webglFramebuffer,C,Ne,i.COLOR_ATTACHMENT0+oe,pe,0),m(Ne)&&p(pe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ee.__webglTexture),le(oe,I),I.mipmaps&&I.mipmaps.length>0)for(let Fe=0;Fe<I.mipmaps.length;Fe++)ue(k.__webglFramebuffer[Fe],C,I,i.COLOR_ATTACHMENT0,oe,Fe);else ue(k.__webglFramebuffer,C,I,i.COLOR_ATTACHMENT0,oe,0);m(I)&&p(oe),t.unbindTexture()}C.depthBuffer&&ke(C)}function we(C){let I=C.textures;for(let k=0,ee=I.length;k<ee;k++){let ne=I[k];if(m(ne)){let X=b(C),ve=n.get(ne).__webglTexture;t.bindTexture(X,ve),p(X),t.unbindTexture()}}}let R=[],Me=[];function ze(C){if(C.samples>0){if(ie(C)===!1){let I=C.textures,k=C.width,ee=C.height,ne=i.COLOR_BUFFER_BIT,X=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(C),oe=I.length>1;if(oe)for(let Ne=0;Ne<I.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Fe=C.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ne=0;Ne<I.length;Ne++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne]);let re=n.get(I[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,k,ee,0,0,k,ee,ne,i.NEAREST),l===!0&&(R.length=0,Me.length=0,R.push(i.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&C.resolveDepthBuffer===!1&&(R.push(X),Me.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ne=0;Ne<I.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne]);let re=n.get(I[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let I=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function de(C){return Math.min(r.maxSamples,C.samples)}function ie(C){let I=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function De(C){let I=a.render.frame;d.get(C)!==I&&(d.set(C,I),C.update())}function he(C,I){let k=C.colorSpace,ee=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Fi&&k!==jn&&(bt.getTransfer(k)===At?(ee!==Un||ne!==Gn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",k)),I}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=q,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=ye,this.setupRenderTarget=be,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ie}function P3(i,e){function t(n,r=jn){let s,a=bt.getTransfer(r);if(n===Gn)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Bl)return i.ALPHA;if(n===Hl)return i.RGB;if(n===Un)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===Wn)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===Ko)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===ba||n===_a)if(a===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ec)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===sc||n===ac)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===rc||n===sc)return a===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ac)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oc||n===cc||n===lc||n===dc||n===fc||n===uc||n===hc||n===pc||n===mc||n===vc||n===xc||n===gc||n===yc||n===Mc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===oc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===_c||n===Sc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===bc)return a===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Tc||n===Ic||n===wc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var T3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I3=`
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

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:T3,fragmentShader:I3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fn(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends Oi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,f=null,h=null,v=null,x=typeof XRWebGLBinding<"u",m=new ud,p={},b=t.getContextAttributes(),g=null,y=null,P=[],S=[],w=new ct,T=null,M=new In;M.viewport=new Wt;let _=new In;_.viewport=new Wt;let E=[M,_],q=new Do,Z=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=P[G];return Q===void 0&&(Q=new gs,P[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=P[G];return Q===void 0&&(Q=new gs,P[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=P[G];return Q===void 0&&(Q=new gs,P[G]=Q),Q.getHandSpace()};function D(G){let Q=S.indexOf(G.inputSource);if(Q===-1)return;let ue=P[Q];ue!==void 0&&(ue.update(G.inputSource,G.frame,c||a),ue.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",V);for(let G=0;G<P.length;G++){let Q=S[G];Q!==null&&(S[G]=null,P[G].disconnect(Q))}Z=null,L=null,m.reset();for(let G in p)delete p[G];e.setRenderTarget(g),h=null,f=null,u=null,r=null,y=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",O),r.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Pe=null,Ie=null;b.depth&&(Ie=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?Ts:us,Pe=b.stencil?Ps:Ii);let ke={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ke),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Hn(f.textureWidth,f.textureHeight,{format:Un,type:Gn,depthTexture:new Ar(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Hn(h.framebufferWidth,h.framebufferHeight,{format:Un,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),He.setContext(r),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(G){for(let Q=0;Q<G.removed.length;Q++){let ue=G.removed[Q],Pe=S.indexOf(ue);Pe>=0&&(S[Pe]=null,P[Pe].disconnect(ue))}for(let Q=0;Q<G.added.length;Q++){let ue=G.added[Q],Pe=S.indexOf(ue);if(Pe===-1){for(let ke=0;ke<P.length;ke++)if(ke>=S.length){S.push(ue),Pe=ke;break}else if(S[ke]===null){S[ke]=ue,Pe=ke;break}if(Pe===-1)break}let Ie=P[Pe];Ie&&Ie.connect(ue)}}let N=new Y,W=new Y;function j(G,Q,ue){N.setFromMatrixPosition(Q.matrixWorld),W.setFromMatrixPosition(ue.matrixWorld);let Pe=N.distanceTo(W),Ie=Q.projectionMatrix.elements,ke=ue.projectionMatrix.elements,ye=Ie[14]/(Ie[10]-1),be=Ie[14]/(Ie[10]+1),we=(Ie[9]+1)/Ie[5],R=(Ie[9]-1)/Ie[5],Me=(Ie[8]-1)/Ie[0],ze=(ke[8]+1)/ke[0],de=ye*Me,ie=ye*ze,De=Pe/(-Me+ze),he=De*-Me;if(Q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(he),G.translateZ(De),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ie[10]===-1)G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Xe=ye+De,C=be+De,I=de-he,k=ie+(Pe-he),ee=we*be/C*Xe,ne=R*be/C*Xe;G.projectionMatrix.makePerspective(I,k,ee,ne,Xe,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function se(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let Q=G.near,ue=G.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),q.near=_.near=M.near=Q,q.far=_.far=M.far=ue,(Z!==q.near||L!==q.far)&&(r.updateRenderState({depthNear:q.near,depthFar:q.far}),Z=q.near,L=q.far),q.layers.mask=G.layers.mask|6,M.layers.mask=q.layers.mask&3,_.layers.mask=q.layers.mask&5;let Pe=G.parent,Ie=q.cameras;se(q,Pe);for(let ke=0;ke<Ie.length;ke++)se(Ie[ke],Pe);Ie.length===2?j(q,M,_):q.projectionMatrix.copy(M.projectionMatrix),le(G,q,Pe)};function le(G,Q,ue){ue===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(ue.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ms*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(G){return p[G]};let ce=null;function qe(G,Q){if(d=Q.getViewerPose(c||a),v=Q,d!==null){let ue=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Pe=!1;ue.length!==q.cameras.length&&(q.cameras.length=0,Pe=!0);for(let be=0;be<ue.length;be++){let we=ue[be],R=null;if(h!==null)R=h.getViewport(we);else{let ze=u.getViewSubImage(f,we);R=ze.viewport,be===0&&(e.setRenderTargetTextures(y,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(y))}let Me=E[be];Me===void 0&&(Me=new In,Me.layers.enable(be),Me.viewport=new Wt,E[be]=Me),Me.matrix.fromArray(we.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(we.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(R.x,R.y,R.width,R.height),be===0&&(q.matrix.copy(Me.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Pe===!0&&q.cameras.push(Me)}let Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let be=u.getDepthInformation(ue[0]);be&&be.isValid&&be.texture&&m.init(be,r.renderState)}if(Ie&&Ie.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let be=0;be<ue.length;be++){let we=ue[be].camera;if(we){let R=p[we];R||(R=new aa,p[we]=R);let Me=u.getCameraImage(we);R.sourceTexture=Me}}}}for(let ue=0;ue<P.length;ue++){let Pe=S[ue],Ie=P[ue];Pe!==null&&Ie!==void 0&&Ie.update(Pe,Q,c||a)}ce&&ce(G,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),v=null}let He=new wu;He.setAnimationLoop(qe),this.setAnimationLoop=function(G){ce=G},this.dispose=function(){}}},Nr=new $n,w3=new qt;function z3(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,g,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,g):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),g=b.envMap,y=b.envMapRotation;g&&(m.envMap.value=g,Nr.copy(y),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),m.envMapRotation.value.setFromMatrix4(w3.makeRotationFromEuler(Nr)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,g){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=g*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function E3(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,g){let y=g.program;n.uniformBlockBinding(b,y)}function c(b,g){let y=r[b.id];y===void 0&&(v(b),y=d(b),r[b.id]=y,b.addEventListener("dispose",m));let P=g.program;n.updateUBOMapping(b,P);let S=e.render.frame;s[b.id]!==S&&(f(b),s[b.id]=S)}function d(b){let g=u();b.__bindingPointIndex=g;let y=i.createBuffer(),P=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return ht("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let g=r[b.id],y=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let S=0,w=y.length;S<w;S++){let T=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,_=T.length;M<_;M++){let E=T[M];if(h(E,S,M,P)===!0){let q=E.__offset,Z=Array.isArray(E.value)?E.value:[E.value],L=0;for(let D=0;D<Z.length;D++){let O=Z[D],V=x(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,q+L,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,g,y,P){let S=b.value,w=g+"_"+y;if(P[w]===void 0)return typeof S=="number"||typeof S=="boolean"?P[w]=S:P[w]=S.clone(),!0;{let T=P[w];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return P[w]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function v(b){let g=b.uniforms,y=0,P=16;for(let w=0,T=g.length;w<T;w++){let M=Array.isArray(g[w])?g[w]:[g[w]];for(let _=0,E=M.length;_<E;_++){let q=M[_],Z=Array.isArray(q.value)?q.value:[q.value];for(let L=0,D=Z.length;L<D;L++){let O=Z[L],V=x(O),N=y%P,W=N%V.boundary,j=N+W;y+=W,j!==0&&P-j<V.storage&&(y+=P-j),q.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=V.storage}}}let S=y%P;return S>0&&(y+=P-S),b.__size=y,b.__cache={},this}function x(b){let g={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(g.boundary=4,g.storage=4):b.isVector2?(g.boundary=8,g.storage=8):b.isVector3||b.isColor?(g.boundary=16,g.storage=12):b.isVector4?(g.boundary=16,g.storage=16):b.isMatrix3?(g.boundary=48,g.storage=48):b.isMatrix4?(g.boundary=64,g.storage=64):b.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ot("WebGLRenderer: Unsupported uniform value type.",b),g}function m(b){let g=b.target;g.removeEventListener("dispose",m);let y=a.indexOf(g.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var A3=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Xi=null;function q3(){return Xi===null&&(Xi=new Ht(A3,32,32,Ko,ei),Xi.minFilter=St,Xi.magFilter=St,Xi.wrapS=bi,Xi.wrapT=bi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Cc=class{constructor(e={}){let{canvas:t=Jf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let v=new Set([$o,Qo,Jo]),x=new Set([Gn,Ii,Ss,Ps,jo,Yo]),m=new Uint32Array(4),p=new Int32Array(4),b=null,g=null,y=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,w=!1;this._outputColorSpace=Mn;let T=0,M=0,_=null,E=-1,q=null,Z=new Wt,L=new Wt,D=null,O=new Ye(0),V=0,N=t.width,W=t.height,j=1,se=null,le=null,ce=new Wt(0,0,N,W),qe=new Wt(0,0,N,W),He=!1,G=new rr,Q=!1,ue=!1,Pe=new qt,Ie=new Y,ke=new Wt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function we(){return _===null?j:1}let R=n;function Me(A,B){return t.getContext(A,B)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),R===null){let B="webgl2";if(R=Me(B,A),R===null)throw Me(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let ze,de,ie,De,he,Xe,C,I,k,ee,ne,X,ve,oe,Fe,Ne,re,pe,je,Se,Ce,nt,U,ge;function xe(){ze=new Wv(R),ze.init(),nt=new P3(R,ze),de=new Uv(R,ze,e,nt),ie=new _3(R,ze),de.reversedDepthBuffer&&f&&ie.buffers.depth.setReversed(!0),De=new Jv(R),he=new l3,Xe=new S3(R,ze,ie,he,de,nt,De),C=new Ov(S),I=new Gv(S),k=new em(R),U=new Dv(R,k),ee=new jv(R,k,De,U),ne=new Qv(R,ee,k,De),je=new Kv(R,de,Xe),Ne=new Fv(he),X=new c3(S,C,I,ze,de,U,Ne),ve=new z3(S,he),oe=new f3,Fe=new x3(ze),pe=new Zv(S,C,I,ie,ne,h,l),re=new M3(S,ne,de),ge=new E3(R,De,de,ie),Se=new Nv(R,ze,De),Ce=new Yv(R,ze,De),De.programs=X.programs,S.capabilities=de,S.extensions=ze,S.properties=he,S.renderLists=oe,S.shadowMap=re,S.state=ie,S.info=De}xe();let Te=new hd(S,R);this.xr=Te,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=ze.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ze.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(N,W,!1))},this.getSize=function(A){return A.set(N,W)},this.setSize=function(A,B,$=!0){if(Te.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,W=B,t.width=Math.floor(A*j),t.height=Math.floor(B*j),$===!0&&(t.style.width=A+"px",t.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(N*j,W*j).floor()},this.setDrawingBufferSize=function(A,B,$){N=A,W=B,j=$,t.width=Math.floor(A*$),t.height=Math.floor(B*$),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(ce)},this.setViewport=function(A,B,$,K){A.isVector4?ce.set(A.x,A.y,A.z,A.w):ce.set(A,B,$,K),ie.viewport(Z.copy(ce).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(qe)},this.setScissor=function(A,B,$,K){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,B,$,K),ie.scissor(L.copy(qe).multiplyScalar(j).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(A){ie.setScissorTest(He=A)},this.setOpaqueSort=function(A){se=A},this.setTransparentSort=function(A){le=A},this.getClearColor=function(A){return A.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,$=!0){let K=0;if(A){let H=!1;if(_!==null){let _e=_.texture.format;H=v.has(_e)}if(H){let _e=_.texture.type,Le=x.has(_e),Be=pe.getClearColor(),Oe=pe.getClearAlpha(),et=Be.r,rt=Be.g,Qe=Be.b;Le?(m[0]=et,m[1]=rt,m[2]=Qe,m[3]=Oe,R.clearBufferuiv(R.COLOR,0,m)):(p[0]=et,p[1]=rt,p[2]=Qe,p[3]=Oe,R.clearBufferiv(R.COLOR,0,p))}else K|=R.COLOR_BUFFER_BIT}B&&(K|=R.DEPTH_BUFFER_BIT),$&&(K|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),pe.dispose(),oe.dispose(),Fe.dispose(),he.dispose(),C.dispose(),I.dispose(),ne.dispose(),U.dispose(),ge.dispose(),X.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Fa),Te.removeEventListener("sessionend",pr),xi.stop()};function me(A){A.preventDefault(),Yl("WebGLRenderer: Context Lost."),w=!0}function ae(){Yl("WebGLRenderer: Context Restored."),w=!1;let A=De.autoReset,B=re.enabled,$=re.autoUpdate,K=re.needsUpdate,H=re.type;xe(),De.autoReset=A,re.enabled=B,re.autoUpdate=$,re.needsUpdate=K,re.type=H}function Ae(A){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){let B=A.target;B.removeEventListener("dispose",it),yt(B)}function yt(A){_t(A),he.remove(A)}function _t(A){let B=he.get(A).programs;B!==void 0&&(B.forEach(function($){X.releaseProgram($)}),A.isShaderMaterial&&X.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,$,K,H,_e){B===null&&(B=ye);let Le=H.isMesh&&H.matrixWorld.determinant()<0,Be=Gc(A,B,$,K,H);ie.setMaterial(K,Le);let Oe=$.index,et=1;if(K.wireframe===!0){if(Oe=ee.getWireframeAttribute($),Oe===void 0)return;et=2}let rt=$.drawRange,Qe=$.attributes.position,ut=rt.start*et,mt=(rt.start+rt.count)*et;_e!==null&&(ut=Math.max(ut,_e.start*et),mt=Math.min(mt,(_e.start+_e.count)*et)),Oe!==null?(ut=Math.max(ut,0),mt=Math.min(mt,Oe.count)):Qe!=null&&(ut=Math.max(ut,0),mt=Math.min(mt,Qe.count));let Ft=mt-ut;if(Ft<0||Ft===1/0)return;U.setup(H,K,Be,$,Oe);let Bt,zt=Se;if(Oe!==null&&(Bt=k.get(Oe),zt=Ce,zt.setIndex(Bt)),H.isMesh)K.wireframe===!0?(ie.setLineWidth(K.wireframeLinewidth*we()),zt.setMode(R.LINES)):zt.setMode(R.TRIANGLES);else if(H.isLine){let $e=K.linewidth;$e===void 0&&($e=1),ie.setLineWidth($e*we()),H.isLineSegments?zt.setMode(R.LINES):H.isLineLoop?zt.setMode(R.LINE_LOOP):zt.setMode(R.LINE_STRIP)}else H.isPoints?zt.setMode(R.POINTS):H.isSprite&&zt.setMode(R.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ps("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))zt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let $e=H._multiDrawStarts,Tt=H._multiDrawCounts,xt=H._multiDrawCount,En=Oe?k.get(Oe).bytesPerElement:1,Et=he.get(K).currentProgram.getUniforms();for(let Dt=0;Dt<xt;Dt++)Et.setValue(R,"_gl_DrawID",Dt),zt.render($e[Dt]/En,Tt[Dt])}else if(H.isInstancedMesh)zt.renderInstances(ut,Ft,H.count);else if($.isInstancedBufferGeometry){let $e=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Tt=Math.min($.instanceCount,$e);zt.renderInstances(ut,Ft,Tt)}else zt.render(ut,Ft)};function On(A,B,$){A.transparent===!0&&A.side===Lt&&A.forceSinglePass===!1?(A.side=qn,A.needsUpdate=!0,Wr(A,B,$),A.side=Ui,A.needsUpdate=!0,Wr(A,B,$),A.side=Lt):Wr(A,B,$)}this.compile=function(A,B,$=null){$===null&&($=A),g=Fe.get($),g.init(B),P.push(g),$.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),A!==$&&A.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();let K=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Le=0;Le<_e.length;Le++){let Be=_e[Le];On(Be,$,H),K.add(Be)}else On(_e,$,H),K.add(_e)}),g=P.pop(),K},this.compileAsync=function(A,B,$=null){let K=this.compile(A,B,$);return new Promise(H=>{function _e(){if(K.forEach(function(Le){he.get(Le).currentProgram.isReady()&&K.delete(Le)}),K.size===0){H(A);return}setTimeout(_e,10)}ze.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Cn=null;function Ua(A){Cn&&Cn(A)}function Fa(){xi.stop()}function pr(){xi.start()}let xi=new wu;xi.setAnimationLoop(Ua),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(A){Cn=A,Te.setAnimationLoop(A),A===null?xi.stop():xi.start()},Te.addEventListener("sessionstart",Fa),Te.addEventListener("sessionend",pr),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(B),B=Te.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,B,_),g=Fe.get(A,P.length),g.init(B),P.push(g),Pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G.setFromProjectionMatrix(Pe,ci,B.reversedDepth),ue=this.localClippingEnabled,Q=Ne.init(this.clippingPlanes,ue),b=oe.get(A,y.length),b.init(),y.push(b),Te.enabled===!0&&Te.isPresenting===!0){let _e=S.xr.getDepthSensingMesh();_e!==null&&Jt(_e,B,-1/0,S.sortObjects)}Jt(A,B,0,S.sortObjects),b.finish(),S.sortObjects===!0&&b.sort(se,le),be=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,be&&pe.addToRenderList(b,A),this.info.render.frame++,Q===!0&&Ne.beginShadows();let $=g.state.shadowsArray;re.render($,A,B),Q===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=b.opaque,H=b.transmissive;if(g.setupLights(),B.isArrayCamera){let _e=B.cameras;if(H.length>0)for(let Le=0,Be=_e.length;Le<Be;Le++){let Oe=_e[Le];Yn(K,H,A,Oe)}be&&pe.render(A);for(let Le=0,Be=_e.length;Le<Be;Le++){let Oe=_e[Le];yn(b,A,Oe,Oe.viewport)}}else H.length>0&&Yn(K,H,A,B),be&&pe.render(A),yn(b,A,B);_!==null&&M===0&&(Xe.updateMultisampleRenderTarget(_),Xe.updateRenderTargetMipmap(_)),A.isScene===!0&&A.onAfterRender(S,A,B),U.resetDefaultState(),E=-1,q=null,P.pop(),P.length>0?(g=P[P.length-1],Q===!0&&Ne.setGlobalState(S.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?b=y[y.length-1]:b=null};function Jt(A,B,$,K){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||G.intersectsSprite(A)){K&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);let Le=ne.update(A),Be=A.material;Be.visible&&b.push(A,Le,Be,$,ke.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||G.intersectsObject(A))){let Le=ne.update(A),Be=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ke.copy(Le.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(Be)){let Oe=Le.groups;for(let et=0,rt=Oe.length;et<rt;et++){let Qe=Oe[et],ut=Be[Qe.materialIndex];ut&&ut.visible&&b.push(A,Le,ut,$,ke.z,Qe)}}else Be.visible&&b.push(A,Le,Be,$,ke.z,null)}}let _e=A.children;for(let Le=0,Be=_e.length;Le<Be;Le++)Jt(_e[Le],B,$,K)}function yn(A,B,$,K){let{opaque:H,transmissive:_e,transparent:Le}=A;g.setupLightsView($),Q===!0&&Ne.setGlobalState(S.clippingPlanes,$),K&&ie.viewport(Z.copy(K)),H.length>0&&Xr(H,B,$),_e.length>0&&Xr(_e,B,$),Le.length>0&&Xr(Le,B,$),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Yn(A,B,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[K.id]===void 0&&(g.state.transmissionRenderTarget[K.id]=new Hn(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?ei:Gn,minFilter:xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let _e=g.state.transmissionRenderTarget[K.id],Le=K.viewport||Z;_e.setSize(Le.z*S.transmissionResolutionScale,Le.w*S.transmissionResolutionScale);let Be=S.getRenderTarget(),Oe=S.getActiveCubeFace(),et=S.getActiveMipmapLevel();S.setRenderTarget(_e),S.getClearColor(O),V=S.getClearAlpha(),V<1&&S.setClearColor(16777215,.5),S.clear(),be&&pe.render($);let rt=S.toneMapping;S.toneMapping=Hi;let Qe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),g.setupLightsView(K),Q===!0&&Ne.setGlobalState(S.clippingPlanes,K),Xr(A,$,K),Xe.updateMultisampleRenderTarget(_e),Xe.updateRenderTargetMipmap(_e),ze.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let mt=0,Ft=B.length;mt<Ft;mt++){let Bt=B[mt],{object:zt,geometry:$e,material:Tt,group:xt}=Bt;if(Tt.side===Lt&&zt.layers.test(K.layers)){let En=Tt.side;Tt.side=qn,Tt.needsUpdate=!0,Gr(zt,$,K,$e,Tt,xt),Tt.side=En,Tt.needsUpdate=!0,ut=!0}}ut===!0&&(Xe.updateMultisampleRenderTarget(_e),Xe.updateRenderTargetMipmap(_e))}S.setRenderTarget(Be,Oe,et),S.setClearColor(O,V),Qe!==void 0&&(K.viewport=Qe),S.toneMapping=rt}function Xr(A,B,$){let K=B.isScene===!0?B.overrideMaterial:null;for(let H=0,_e=A.length;H<_e;H++){let Le=A[H],{object:Be,geometry:Oe,group:et}=Le,rt=Le.material;rt.allowOverride===!0&&K!==null&&(rt=K),Be.layers.test($.layers)&&Gr(Be,B,$,Oe,rt,et)}}function Gr(A,B,$,K,H,_e){A.onBeforeRender(S,B,$,K,H,_e),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(S,B,$,K,A,_e),H.transparent===!0&&H.side===Lt&&H.forceSinglePass===!1?(H.side=qn,H.needsUpdate=!0,S.renderBufferDirect($,B,K,H,A,_e),H.side=Ui,H.needsUpdate=!0,S.renderBufferDirect($,B,K,H,A,_e),H.side=Lt):S.renderBufferDirect($,B,K,H,A,_e),A.onAfterRender(S,B,$,K,H,_e)}function Wr(A,B,$){B.isScene!==!0&&(B=ye);let K=he.get(A),H=g.state.lights,_e=g.state.shadowsArray,Le=H.state.version,Be=X.getParameters(A,H.state,_e,B,$),Oe=X.getProgramCacheKey(Be),et=K.programs;K.environment=A.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(A.isMeshStandardMaterial?I:C).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",it),et=new Map,K.programs=et);let rt=et.get(Oe);if(rt!==void 0){if(K.currentProgram===rt&&K.lightsStateVersion===Le)return Va(A,Be),rt}else Be.uniforms=X.getUniforms(A),A.onBeforeCompile(Be,S),rt=X.acquireProgram(Be,Oe),et.set(Oe,rt),K.uniforms=Be.uniforms;let Qe=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qe.clippingPlanes=Ne.uniform),Va(A,Be),K.needsLights=pn(A),K.lightsStateVersion=Le,K.needsLights&&(Qe.ambientLightColor.value=H.state.ambient,Qe.lightProbe.value=H.state.probe,Qe.directionalLights.value=H.state.directional,Qe.directionalLightShadows.value=H.state.directionalShadow,Qe.spotLights.value=H.state.spot,Qe.spotLightShadows.value=H.state.spotShadow,Qe.rectAreaLights.value=H.state.rectArea,Qe.ltc_1.value=H.state.rectAreaLTC1,Qe.ltc_2.value=H.state.rectAreaLTC2,Qe.pointLights.value=H.state.point,Qe.pointLightShadows.value=H.state.pointShadow,Qe.hemisphereLights.value=H.state.hemi,Qe.directionalShadowMap.value=H.state.directionalShadowMap,Qe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Qe.spotShadowMap.value=H.state.spotShadowMap,Qe.spotLightMatrix.value=H.state.spotLightMatrix,Qe.spotLightMap.value=H.state.spotLightMap,Qe.pointShadowMap.value=H.state.pointShadowMap,Qe.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=rt,K.uniformsList=null,rt}function Oa(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=zs.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Va(A,B){let $=he.get(A);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Gc(A,B,$,K,H){B.isScene!==!0&&(B=ye),Xe.resetTextureUnits();let _e=B.fog,Le=K.isMeshStandardMaterial?B.environment:null,Be=_===null?S.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Fi,Oe=(K.isMeshStandardMaterial?I:C).get(K.envMap||Le),et=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,rt=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Qe=!!$.morphAttributes.position,ut=!!$.morphAttributes.normal,mt=!!$.morphAttributes.color,Ft=Hi;K.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Ft=S.toneMapping);let Bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,zt=Bt!==void 0?Bt.length:0,$e=he.get(K),Tt=g.state.lights;if(Q===!0&&(ue===!0||A!==q)){let Qt=A===q&&K.id===E;Ne.setState(K,A,Qt)}let xt=!1;K.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Tt.state.version||$e.outputColorSpace!==Be||H.isBatchedMesh&&$e.batching===!1||!H.isBatchedMesh&&$e.batching===!0||H.isBatchedMesh&&$e.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&$e.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&$e.instancing===!1||!H.isInstancedMesh&&$e.instancing===!0||H.isSkinnedMesh&&$e.skinning===!1||!H.isSkinnedMesh&&$e.skinning===!0||H.isInstancedMesh&&$e.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&$e.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&$e.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&$e.instancingMorph===!1&&H.morphTexture!==null||$e.envMap!==Oe||K.fog===!0&&$e.fog!==_e||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Ne.numPlanes||$e.numIntersection!==Ne.numIntersection)||$e.vertexAlphas!==et||$e.vertexTangents!==rt||$e.morphTargets!==Qe||$e.morphNormals!==ut||$e.morphColors!==mt||$e.toneMapping!==Ft||$e.morphTargetsCount!==zt)&&(xt=!0):(xt=!0,$e.__version=K.version);let En=$e.currentProgram;xt===!0&&(En=Wr(K,B,H));let Et=!1,Dt=!1,ti=!1,It=En.getUniforms(),Kt=$e.uniforms;if(ie.useProgram(En.program)&&(Et=!0,Dt=!0,ti=!0),K.id!==E&&(E=K.id,Dt=!0),Et||q!==A){ie.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),It.setValue(R,"projectionMatrix",A.projectionMatrix),It.setValue(R,"viewMatrix",A.matrixWorldInverse);let mn=It.map.cameraPosition;mn!==void 0&&mn.setValue(R,Ie.setFromMatrixPosition(A.matrixWorld)),de.logarithmicDepthBuffer&&It.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&It.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Dt=!0,ti=!0)}if(H.isSkinnedMesh){It.setOptional(R,H,"bindMatrix"),It.setOptional(R,H,"bindMatrixInverse");let Qt=H.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),It.setValue(R,"boneTexture",Qt.boneTexture,Xe))}H.isBatchedMesh&&(It.setOptional(R,H,"batchingTexture"),It.setValue(R,"batchingTexture",H._matricesTexture,Xe),It.setOptional(R,H,"batchingIdTexture"),It.setValue(R,"batchingIdTexture",H._indirectTexture,Xe),It.setOptional(R,H,"batchingColorTexture"),H._colorsTexture!==null&&It.setValue(R,"batchingColorTexture",H._colorsTexture,Xe));let nn=$.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&je.update(H,$,En),(Dt||$e.receiveShadow!==H.receiveShadow)&&($e.receiveShadow=H.receiveShadow,It.setValue(R,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Kt.envMap.value=Oe,Kt.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&B.environment!==null&&(Kt.envMapIntensity.value=B.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=q3()),Dt&&(It.setValue(R,"toneMappingExposure",S.toneMappingExposure),$e.needsLights&&Wc(Kt,ti),_e&&K.fog===!0&&ve.refreshFogUniforms(Kt,_e),ve.refreshMaterialUniforms(Kt,K,j,W,g.state.transmissionRenderTarget[A.id]),zs.upload(R,Oa($e),Kt,Xe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(zs.upload(R,Oa($e),Kt,Xe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&It.setValue(R,"center",H.center),It.setValue(R,"modelViewMatrix",H.modelViewMatrix),It.setValue(R,"normalMatrix",H.normalMatrix),It.setValue(R,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Qt=K.uniformsGroups;for(let mn=0,Ns=Qt.length;mn<Ns;mn++){let ni=Qt[mn];ge.update(ni,En),ge.bind(ni,En)}}return En}function Wc(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function pn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(A,B,$){let K=he.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),he.get(A.texture).__webglTexture=B,he.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let $=he.get(A);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0};let ka=R.createFramebuffer();this.setRenderTarget=function(A,B=0,$=0){_=A,T=B,M=$;let K=!0,H=null,_e=!1,Le=!1;if(A){let Oe=he.get(A);if(Oe.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(R.FRAMEBUFFER,null),K=!1;else if(Oe.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(Oe.__hasExternalTextures)Xe.rebindTextures(A,he.get(A.texture).__webglTexture,he.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(Oe.__boundDepthTexture!==Qe){if(Qe!==null&&he.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}let et=A.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Le=!0);let rt=he.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(rt[B])?H=rt[B][$]:H=rt[B],_e=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?H=he.get(A).__webglMultisampledFramebuffer:Array.isArray(rt)?H=rt[$]:H=rt,Z.copy(A.viewport),L.copy(A.scissor),D=A.scissorTest}else Z.copy(ce).multiplyScalar(j).floor(),L.copy(qe).multiplyScalar(j).floor(),D=He;if($!==0&&(H=ka),ie.bindFramebuffer(R.FRAMEBUFFER,H)&&K&&ie.drawBuffers(A,H),ie.viewport(Z),ie.scissor(L),ie.setScissorTest(D),_e){let Oe=he.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,Oe.__webglTexture,$)}else if(Le){let Oe=B;for(let et=0;et<A.textures.length;et++){let rt=he.get(A.textures[et]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+et,rt.__webglTexture,$,Oe)}}else if(A!==null&&$!==0){let Oe=he.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Oe.__webglTexture,$)}E=-1},this.readRenderTargetPixels=function(A,B,$,K,H,_e,Le,Be=0){if(!(A&&A.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Oe=Oe[Le]),Oe){ie.bindFramebuffer(R.FRAMEBUFFER,Oe);try{let et=A.textures[Be],rt=et.format,Qe=et.type;if(!de.textureFormatReadable(rt)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(Qe)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-K&&$>=0&&$<=A.height-H&&(A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Be),R.readPixels(B,$,K,H,nt.convert(rt),nt.convert(Qe),_e))}finally{let et=_!==null?he.get(_).__webglFramebuffer:null;ie.bindFramebuffer(R.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,B,$,K,H,_e,Le,Be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Oe=Oe[Le]),Oe)if(B>=0&&B<=A.width-K&&$>=0&&$<=A.height-H){ie.bindFramebuffer(R.FRAMEBUFFER,Oe);let et=A.textures[Be],rt=et.format,Qe=et.type;if(!de.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ut),R.bufferData(R.PIXEL_PACK_BUFFER,_e.byteLength,R.STREAM_READ),A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Be),R.readPixels(B,$,K,H,nt.convert(rt),nt.convert(Qe),0);let mt=_!==null?he.get(_).__webglFramebuffer:null;ie.bindFramebuffer(R.FRAMEBUFFER,mt);let Ft=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Kf(R,Ft,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,_e),R.deleteBuffer(ut),R.deleteSync(Ft),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,$=0){let K=Math.pow(2,-$),H=Math.floor(A.image.width*K),_e=Math.floor(A.image.height*K),Le=B!==null?B.x:0,Be=B!==null?B.y:0;Xe.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,$,0,0,Le,Be,H,_e),ie.unbindTexture()};let mr=R.createFramebuffer(),vr=R.createFramebuffer();this.copyTextureToTexture=function(A,B,$=null,K=null,H=0,_e=null){_e===null&&(H!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=H,H=0):_e=0);let Le,Be,Oe,et,rt,Qe,ut,mt,Ft,Bt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if($!==null)Le=$.max.x-$.min.x,Be=$.max.y-$.min.y,Oe=$.isBox3?$.max.z-$.min.z:1,et=$.min.x,rt=$.min.y,Qe=$.isBox3?$.min.z:0;else{let nn=Math.pow(2,-H);Le=Math.floor(Bt.width*nn),Be=Math.floor(Bt.height*nn),A.isDataArrayTexture?Oe=Bt.depth:A.isData3DTexture?Oe=Math.floor(Bt.depth*nn):Oe=1,et=0,rt=0,Qe=0}K!==null?(ut=K.x,mt=K.y,Ft=K.z):(ut=0,mt=0,Ft=0);let zt=nt.convert(B.format),$e=nt.convert(B.type),Tt;B.isData3DTexture?(Xe.setTexture3D(B,0),Tt=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xe.setTexture2DArray(B,0),Tt=R.TEXTURE_2D_ARRAY):(Xe.setTexture2D(B,0),Tt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let xt=R.getParameter(R.UNPACK_ROW_LENGTH),En=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Et=R.getParameter(R.UNPACK_SKIP_PIXELS),Dt=R.getParameter(R.UNPACK_SKIP_ROWS),ti=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Bt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Bt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,et),R.pixelStorei(R.UNPACK_SKIP_ROWS,rt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Qe);let It=A.isDataArrayTexture||A.isData3DTexture,Kt=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let nn=he.get(A),Qt=he.get(B),mn=he.get(nn.__renderTarget),Ns=he.get(Qt.__renderTarget);ie.bindFramebuffer(R.READ_FRAMEBUFFER,mn.__webglFramebuffer),ie.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let ni=0;ni<Oe;ni++)It&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,he.get(A).__webglTexture,H,Qe+ni),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,he.get(B).__webglTexture,_e,Ft+ni)),R.blitFramebuffer(et,rt,Le,Be,ut,mt,Le,Be,R.DEPTH_BUFFER_BIT,R.NEAREST);ie.bindFramebuffer(R.READ_FRAMEBUFFER,null),ie.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||he.has(A)){let nn=he.get(A),Qt=he.get(B);ie.bindFramebuffer(R.READ_FRAMEBUFFER,mr),ie.bindFramebuffer(R.DRAW_FRAMEBUFFER,vr);for(let mn=0;mn<Oe;mn++)It?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,nn.__webglTexture,H,Qe+mn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,nn.__webglTexture,H),Kt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Qt.__webglTexture,_e,Ft+mn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Qt.__webglTexture,_e),H!==0?R.blitFramebuffer(et,rt,Le,Be,ut,mt,Le,Be,R.COLOR_BUFFER_BIT,R.NEAREST):Kt?R.copyTexSubImage3D(Tt,_e,ut,mt,Ft+mn,et,rt,Le,Be):R.copyTexSubImage2D(Tt,_e,ut,mt,et,rt,Le,Be);ie.bindFramebuffer(R.READ_FRAMEBUFFER,null),ie.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Kt?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Tt,_e,ut,mt,Ft,Le,Be,Oe,zt,$e,Bt.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Tt,_e,ut,mt,Ft,Le,Be,Oe,zt,Bt.data):R.texSubImage3D(Tt,_e,ut,mt,Ft,Le,Be,Oe,zt,$e,Bt):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,_e,ut,mt,Le,Be,zt,$e,Bt.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,_e,ut,mt,Bt.width,Bt.height,zt,Bt.data):R.texSubImage2D(R.TEXTURE_2D,_e,ut,mt,Le,Be,zt,$e,Bt);R.pixelStorei(R.UNPACK_ROW_LENGTH,xt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,En),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Et),R.pixelStorei(R.UNPACK_SKIP_ROWS,Dt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ti),_e===0&&B.generateMipmaps&&R.generateMipmap(Tt),ie.unbindTexture()},this.initRenderTarget=function(A){he.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),ie.unbindTexture()},this.resetState=function(){T=0,M=0,_=null,ie.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Fr=new Yt;Fr.anisotropy=2;var Or=new Yt;Or.wrapS=Or.wrapT=fs;Or.anisotropy=4;var zi={};async function R3(i){let e=new Image,t=null;e.src=t?"data:image/webp;base64,"+t.textContent:i+".webp?v=grove1",t?.remove();try{await e.decode(),zi[i]=e}catch{console.warn("Using procedural fallback for "+i)}}async function Ru(){await Promise.all(["meadow","boughs","oats","crowns"].map(R3));let i=document.createElement("canvas");i.width=i.height=2,i.getContext("2d").fillRect(0,0,2,2),Or.image=zi.meadow||i,Or.needsUpdate=!0,zi.crowns&&(Fr.image=zi.crowns,Fr.needsUpdate=!0,delete zi.crowns),delete zi.meadow}function Cu(i,e){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d",{willReadFrequently:!0}),r=Array.from({length:1024},(l,c)=>Math.round(255*Math.pow(c/1023,1/2.2))),s=l=>r[Math.min(1023,Math.max(0,Math.round(l*1023)))],a=new Map;function o(l,c,d=0,u=1,f=1){let h=l===11,v=h?zi.oats:zi.boughs;if(!v)return;if(!a.has(c)){let p=v.width/(h?1:2),b=e-8;n.clearRect(0,0,e,e),n.drawImage(v,h?0:c%2*p,h?0:(c>>1)*p,p,p,4,4,b,b);let g=n.getImageData(0,0,e,e),y=g.data,P=new Float32Array(e*e),S=0,w=0;for(let _=0;_<P.length;_++){let E=_*4,q=y[E+3]/255;P[_]=(.23*y[E]+.68*y[E+1]+.09*y[E+2])/255,S+=P[_]*q,w+=q}let T=S/Math.max(1,w);for(let _=0;_<P.length;_++){let E=_*4;if(!y[E+3])continue;let q=_%e,Z=Math.floor(_/e),L=Math.hypot((q/e-.5)*2,(Z/e-.5)*2),D=c===2?.79:h?1.14:.89,O=Math.min(1,Math.min(q,Z,e-q,e-Z)/(e*.046),Math.max(0,(D+.28-L+.116*(P[_]-.4))/.29)),V=P[_],N=(h?.48:.545)*Math.pow(V/Math.max(.15,T),1.38),W=(P[_-2]-P[_+2])*.66+.23*(P[_-6]-P[_+6]),j=(P[_+2*e]-P[_-2*e])*.66+.23*(P[_+6*e]-P[_-6*e]);y[E]=s(h?N*(.84+.32*V):.49+(W||0)),y[E+1]=s(N),y[E+2]=s(h?N*.83:.49+(j||0)),y[E+3]=255*Math.min(1,1.14*y[E+3]/255)*O}let M=document.createElement("canvas");M.width=M.height=e,M.getContext("2d").putImageData(g,0,0),a.set(c,M)}let x=l%4*e,m=(l>>2)*e;i.save(),i.clearRect(x,m,e,e),i.beginPath(),i.rect(x+3,m+3,e-6,e-6),i.clip(),i.translate(x+e/2,m+e/2),i.rotate(d),i.scale(f*u,f),i.drawImage(a.get(c),-e/2,-e/2),i.restore()}o(0,0),o(1,1),o(2,0,.29,-1,.94),o(3,1,-.27,-1,.97),o(4,0,Math.PI/2,-1),o(8,2),o(9,3),o(15,3,.21,-1,.94),o(11,4),delete zi.oats,delete zi.boughs}var cn=new Y(.893,.246,.374).normalize(),cr=768,Vr=384,C3=`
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
 let key=normalize(vec3f(.893,.246,.374));
 let mu=max(dot(ray,key),0.);
 let alt=max(ray.y,0.);
 let base=mix(vec3f(.657,.692,.691),vec3f(.052,.201,.47),1.-exp(-alt*15.4));
 var sky=base+vec3f(1.,.67,.365)*(.075*pow(mu,5.));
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
}`;async function L3(){if(!navigator.gpu)return null;let i=await navigator.gpu.requestAdapter({powerPreference:"low-power"});if(!i)return null;let e=await i.requestDevice();try{let t=cr*Vr*16,n=e.createShaderModule({code:C3}),r=await e.createComputePipelineAsync({layout:"auto",compute:{module:n,entryPoint:"main"}}),s=e.createBuffer({size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),a=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),o=e.createBindGroup({layout:r.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s}}]}),l=e.createCommandEncoder(),c=l.beginComputePass();c.setPipeline(r),c.setBindGroup(0,o),c.dispatchWorkgroups(cr/8,Vr/8),c.end(),l.copyBufferToBuffer(s,0,a,0,t),e.queue.submit([l.finish()]),await a.mapAsync(GPUMapMode.READ);let d=a.getMappedRange().slice(0);return a.unmap(),new Float32Array(d)}finally{e.destroy()}}function Z3(){let i=new Float32Array(cr*Vr*4);for(let e=0;e<Vr;e++){let t=((e+.5)/Vr-.5)*Math.PI,n=Math.sin(t),r=Math.cos(t),s=1-Math.exp(-Math.max(0,n)*15.4);for(let a=0;a<cr;a++){let o=((a+.5)/cr-.5)*2*Math.PI,l=r*Math.cos(o),c=r*Math.sin(o),u=.075*Math.max(l*cn.x+n*cn.y+c*cn.z,0)**5,f=4*(a+cr*e),h=Math.min(1,Math.max(0,-n*4));i[f]=(.657-.605*s+u)*(1-h)+.16*h,i[f+1]=(.692-.491*s+.67*u)*(1-h)+.166*h,i[f+2]=(.691-.221*s+.365*u)*(1-h)+.122*h,i[f+3]=1}}return i}function Lu(i,e,t){st.shadowmap_pars_fragment=st.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );",`float limit=max(abs(shadowCoord.x-.5),abs(shadowCoord.y-.5));
        return mix(1.,shadow,shadowIntensity*(1.-smoothstep(.378,.497,limit)));`),st.fog_fragment=`
    #ifdef USE_FOG
       {
       float d=max(0.,vFogDepth-fogNear);
       vec3 look=normalize(vec3(-vViewPosition)*mat3(viewMatrix));
       #if NUM_DIR_LIGHTS > 0 && (defined(LAMBERT) || defined(STANDARD) || defined(PHONG))
       vec3 keyDir=normalize(directionalLights[0].direction*mat3(viewMatrix));
       #else
       vec3 keyDir=vec3(.9,.2,.35);
       #endif
       // Two scattering layers. Low coastal haze fills the valley floor,
       // clearer air leaves successive high ridgelines visible behind it.
       float distanceKm=length(vViewPosition);
       float elevation=cameraPosition.y+distanceKm*look.y;
       float shore=1.-smoothstep(.04,.31,cameraPosition.y);
       float daylight=smoothstep(-.038,.183,keyDir.y);
       float cosSun=max(0.,dot(look,keyDir));
       float forward=pow(cosSun,5.);
       float horizon=exp(-abs(look.y)*8.);
       float high=smoothstep(.027,.53,elevation-cameraPosition.y);
       float low=exp(-4.2*max(0.,elevation-.026));
       float normalView=1.-smoothstep(.24,1.,fogNear);
       float km=max(distanceKm-fogNear,0.);
       float valleyDepth=.178*km+.51*low*(1.-exp(-.87*km))*(1.+shore*.38);
       valleyDepth+=.235*smoothstep(.43,1.38,km)*(1.-.74*high);
       // Optical depth varies with elevation through the marine inversion.
       float floorHeight=.028+.12*clamp(cameraPosition.y,0.,.45);
       float layer=exp(-max(0.,elevation-floorHeight)*13.);
       valleyDepth+=.158*layer*smoothstep(.35,2.4,km);
       float tau=mix(.76*d/max(.01,fogFar-fogNear),valleyDepth,normalView);
       tau*=1.-.29*high;
       float extinction=1.-exp(-tau*(1.+forward*.49));
       float night=1.-daylight;
       vec3 cool=mix(vec3(.117,.128,.238),vec3(.126,.191,.267),daylight);
       vec3 warm=mix(vec3(.468,.219,.205),vec3(.872,.571,.302),daylight);
       float farField=smoothstep(.48,5.6,km);
       vec3 mist=mix(cool,mix(vec3(.284,.228,.293),vec3(.329,.427,.548),daylight),
           horizon*(.23+.69*farField));
       mist=mix(mist,warm,forward*(.47+.23*night));
       mist+=vec3(.075,.065,.051)*low*farField*daylight;
       mist+=vec3(.149,.068,.054)*night*horizon*farField;
       float veil=clamp(extinction*(.957-.103*high),0.,.956);
       float inversion=smoothstep(.38,1.91,km)*(1.-smoothstep(.027,.173,look.y));
       mist+=vec3(.043,.059,.084)*inversion*(1.-.57*forward);
       mist+=night*vec3(.037,.069,.083)*(1.-forward);
       gl_FragColor.rgb=mix(gl_FragColor.rgb,mist,veil);
       }
    #endif`,st.tonemapping_fragment=`
      vec3 sceneEnergy=max(gl_FragColor.rgb,vec3(0.));
      float L=dot(sceneEnergy,vec3(.2126,.7152,.0722));
      sceneEnergy+=vec3(.002,.005,.009)*exp(-L*11.);
      vec3 over=max(vec3(0.),sceneEnergy-.59);
      gl_FragColor.rgb=min(sceneEnergy,vec3(.59))+over/(1.+over*2.35);
    `;let n,r=(s,a)=>{let o=new Uint16Array(cr*Vr*4);for(let c=0;c<o.length;c++)o[c]=Er.toHalfFloat(s[c]);let l=new Ht(o,cr,Vr,Un,ei);l.minFilter=l.magFilter=St,l.mapping=_s,l.needsUpdate=!0,l.colorSpace=Fi,i.background=i.environment=l,i.environmentIntensity=.27,i.userData.atmosphere=a?"WebGPU":"analytic",n?.dispose(),n=l,t()};return r(Z3(),!1),Promise.race([L3(),new Promise(s=>setTimeout(()=>s(null),2800))]).then(s=>{s&&r(s,!0)}).catch(s=>{})}var Dc={value:null},pd={value:null},Zu={value:null},Du={value:1};async function Nu(i){let e=new Uint8Array(256),t=0;for(let[s,a,o]of i)o===.5&&(e[2*s+32*a]=++t);pd.value=new Ht(e,16,16,Wn),pd.value.needsUpdate=!0;let n=new Image,r=document.getElementById("irradiance");n.src="course-light.webp?v=1",r&&r.remove();try{await n.decode();let s=Dc.value=new Yt(n);s.flipY=!1,s.colorSpace=jn,s.magFilter=s.minFilter=St,s.generateMipmaps=!1,s.needsUpdate=!0}catch{Du.value=0,Dc.value=new Ht(new Uint8Array([0,0,0,255]),1,1),Dc.value.needsUpdate=!0}}function Uu(i){Zu.value=i}var md=`
uniform sampler2D bounceAtlas,bounceIndex,groundAltitude;
uniform float giAmount;
uniform vec3 solarKey;
// Each atlas tile has one guard probe on all four sides. UV coordinates
// are absolute, independent of the view and of the active GPU batches.
vec2 probeCoord(vec2 p){
    vec2 grid=(p+16.16)/2.02;
    float id=floor(texture2D(bounceIndex,(floor(grid)+.5)/16.).r*255.+.5)-1.;
    if(id<0.)return vec2(-1.);
    return (vec2(mod(id,8.),floor(id/8.))*258.+1.+fract(grid)*256.)/2064.;
}
// Coarse offscreen reflection from the same spatial field as the diffuse bake.
// Accumulate partial coverage so glints remain continuous across canopy edges.
vec3 traceLandscape(vec3 origin,vec3 dir,vec3 sky){
    if(giAmount<.001)return sky;
    float remain=1.,stepLen=.009;
    vec3 radiance=vec3(0.);
    for(int j=0;j<11;j++){
        vec3 p=origin+stepLen*dir;
        vec2 uv=probeCoord(p.xz);
        if(uv.x<0.)break;
        vec4 obj=texture2D(bounceAtlas,uv+vec2(0.,.5));
        float height=texture2D(groundAltitude,p.xz/32.32+.5+vec2(.5/1536.)).r;
        float top=max(0.,(obj.a-.22)*34.615);
        float cover=smoothstep(-1.1,1.8,(height-p.y)*1000.+top);
        if(cover>.001){
            vec4 c=texture2D(bounceAtlas,uv);
            float leaf=smoothstep(-.034,.037,c.g-c.r);
            vec3 tint=mix(vec3(.33,.224,.154),vec3(.072,.121,.054),leaf);
            float energy=mix(obj.r,obj.b,smoothstep(.03,.45,solarKey.y));
            vec3 lit=tint*(.18+.28*c.a+1.65*energy*energy);
            radiance+=remain*cover*mix(lit,sky,smoothstep(.023,.27,stepLen)*.46);
            remain*=1.-cover;
            if(remain<.01)break;
        }
        stepLen=stepLen*1.19+.003;
    }
    return radiance+remain*sky;
}
vec3 localIrradiance(vec3 skyI,vec3 P,vec3 N,float d){
    vec2 uv=probeCoord(P.xz);
    if(uv.x<0.||giAmount<.001||d>2.6)return skyI;
    vec4 diffuse=texture2D(bounceAtlas,uv);
    vec4 beam=texture2D(bounceAtlas,uv+vec2(0.,.5));
    float groundY=texture2D(groundAltitude,P.xz/32.32+.5+vec2(.5/1536.)).r;
    float h=max(0.,1000.*(P.y-groundY));
    float top=max(0.,(beam.a-.22)*34.615);
    float open=smoothstep(1.,8.,h-top*.56);
    float above=smoothstep(.8,5.2,h);
    float local=1.-smoothstep(.78,2.6,d);
    float occluded=(1.-diffuse.a)*(1.-.89*open);
    float skyAccess=1.-.83*occluded;
    float altitude=solarKey.y;
    vec3 energy=beam.rgb*beam.rgb/3.3;
    float solar=mix(mix(energy.x,energy.y,smoothstep(.067,.226,altitude)),
        energy.z,smoothstep(.226,.486,altitude))*smoothstep(-.01,.091,altitude);
    vec3 lightColor=mix(vec3(1.,.415,.149),vec3(1.,.83,.64),smoothstep(.025,.48,altitude));
    vec3 bounce=diffuse.rgb*diffuse.rgb/2.25;
    vec3 tint=bounce/max(.017,dot(bounce,vec3(.27,.62,.11)));
    float seeGround=clamp(.54-.48*N.y+.23*above,.08,1.);
    // Separate diffuse from the moving key. Sky visibility attenuates
    // only the indirect component, leaving direct sun and specular intact.
    vec3 reflected=bounce*vec3(.82,.96,1.18)+solar*lightColor*mix(vec3(1.),tint,.6)*4.3;
    return mix(skyI,skyI*skyAccess+reflected*(1.12+2.33*seeGround),giAmount*local);
}
`;function vd(i){Object.assign(i,{bounceAtlas:Dc,bounceIndex:pd,solarKey:{value:cn},giAmount:Du,groundAltitude:Zu})}function lr(i){vd(i.uniforms),i.fragmentShader=md+i.fragmentShader.replace("#include <lights_fragment_begin>",`
        #include <lights_fragment_begin>
        #if defined(RE_IndirectDiffuse)
        vec3 cameraRelative=vViewPosition*mat3(viewMatrix);
        irradiance=localIrradiance(irradiance,cameraPosition-cameraRelative,
             geometryNormal*mat3(viewMatrix),length(cameraRelative));
        #endif
    `)}function Fu(i,e){let t=new Ht(i,e,e,Wn);return t.magFilter=St,t.minFilter=xn,t.generateMipmaps=!0,t.needsUpdate=!0,t}var D3=Fu(new Uint8Array(1),1);function Ou(i,e){let t=new Map,n=e?512:896;for(let[,r,,s]of i)for(let a=2;a<s.length;a+=2){let o=s[a-2]*.01,l=s[a-1]*.01,c=s[a]*.01-o,d=s[a+1]*.01-l,u=Math.ceil(Math.hypot(c,d)/38),f=r*.5;for(let h=0;h<u;h++){let v=o+c*h/u,x=l+d*h/u,m=c/u,p=d/u,b=Math.min(v,v+m)-f-12,g=Math.max(v,v+m)+f+12,y=Math.min(x,x+p)-f-12,P=Math.max(x,x+p)+f+12;for(let S=Math.floor(b/2020);S<=Math.floor(g/2020);S++)for(let w=Math.floor(y/2020);w<=Math.floor(P/2020);w++){let T=S*32+w;t.has(T)||t.set(T,[]),t.get(T).push([v-S*2020,x-w*2020,m,p,f])}}}return(r,s,a)=>{let o=t.get(64*r+2*s);if(a!==.5||!o)return D3;let l=new Uint8Array(n*n),c=2020/n;for(let[d,u,f,h,v]of o){let x=v+11,m=1/Math.max(1e-4,f*f+h*h),p=Math.max(0,Math.floor((Math.min(d,d+f)-x)/c)),b=Math.min(n,(Math.max(d,d+f)+x)/c),g=Math.max(0,Math.floor((Math.min(u,u+h)-x)/c)),y=Math.min(n,(Math.max(u,u+h)+x)/c);for(let P=g;P<y;P++)for(let S=p;S<b;S++){let w=(S+.5)*c-d,T=(P+.5)*c-u,M=Math.min(1,Math.max(0,(f*w+h*T)*m)),_=w-f*M,E=T-h*M,q=Math.sqrt(_*_+E*E)-v,Z=S+P*n;l[Z]=Math.max(l[Z],Math.min(255,Math.round((10-q)*18.2)))}}return Fu(l,n)}}var xd=ui.clamp,kr=ui.smoothstep;function As(i,e,t=0){let n=i.length,r=Math.ceil(e*3),s=[],a=new Float64Array(n),o=0;for(let l=-r;l<=r;l++){let c=Math.exp(-.5*(l/e)**2);s.push(c),o+=c}for(let l=0;l<n;l++){let c=0;for(let d=-r;d<=r;d++)c+=s[d+r]*i[xd(l+d+t,0,n-1)];a[l]=c/o}return a}function Vu(i,e,t,n,r){let s=Math.ceil(i*256),a=s+1,o=()=>new Float64Array(a),l=Array.from({length:a},(T,M)=>e(M/s*i)),c=As(l.map(T=>T.x),2.7),d=As(l.map(T=>T.z),2.7),u=As(l.map(T=>T.y),5),f=o();for(let T=0;T<a;T++){let M=Math.max(0,T-4),_=Math.min(a-1,T+4),E=Math.atan2(c[M]-c[_],d[M]-d[_]),q=T?f[T-1]:E;f[T]=q+Math.atan2(Math.sin(E-q),Math.cos(E-q))}let h=As(f,14,4),v=o(),x=o(),m=o(),p=new Map,b=(T,M)=>Math.floor(T/40)*2048+Math.floor(M/40);function g(T,M,_,E){let q=b(T,M);p.has(q)||p.set(q,[]),p.get(q).push(T,M,_,E)}for(let[T,M,_,,E]of t)_>=9&&g(T,M,E+2,r(T,M)*1e3+_*1.07);for(let T of n){let M=1/0,_=-1/0,E=1/0,q=-1/0;for(let D=1;D<T.length;D+=2)M=Math.min(M,T[D]),_=Math.max(_,T[D]),E=Math.min(E,T[D+1]),q=Math.max(q,T[D+1]);let Z=(M+_)*.5,L=(E+q)*.5;g(Z,L,Math.min(34,Math.hypot(M-_,q-E)*.5),r(Z,L)*1e3+T[0]*1.08+3.6)}let y=o();for(let T=0;T<a;T++)y[T]=kr(Math.abs(h[Math.min(a-1,T+16)]-h[Math.max(0,T-16)]),.14,1.46);let P=As(y,15,5);for(let T=0;T<a;T++){let M=T/s*i,_=(j,se,le)=>kr(M,j-le,j)*(1-kr(M,se,se+le)),E=_(12.94,13.45,.56),q=_(18.38,18.74,.49),Z=_(21.39,21.83,.45),L=_(5.41,5.68,.27),D=kr(M,25.91,26.15),O=E+q+Z;h[T]+=.034*Math.sin(M*2.72)-.21*E+.32*q-.284*Z-.119*L-.047*D;let V=1-kr(M,.03,.52);v[T]=.235-.054*V+.113*P[T]+.013*Math.cos(M*3.8)+.053*O-.018*L-.021*D,x[T]=.094+.022*V+.033*P[T]+.006*Math.cos(M*2.3)+.036*O-.013*L-.021*D;let N=Math.sin(h[T])*x[T]*1e3*Math.cos(v[T]),W=Math.cos(h[T])*x[T]*1e3*Math.cos(v[T]);for(let j of[1,.79,.59]){let se=(c[T]+16.16)*1e3+N*j,le=(d[T]+16.16)*1e3+W*j,ce=r(se,le)*1e3+5,qe=b(se,le);for(let He=-1;He<=1;He++)for(let G=-1;G<=1;G++){let Q=p.get(qe+2048*He+G);if(Q)for(let ue=0;ue<Q.length;ue+=4){if(Q[ue+3]<ce)continue;let Pe=Q[ue]-se,Ie=Q[ue+1]-le,ke=Q[ue+2],ye=1-kr(Pe*Pe+Ie*Ie,ke*ke,(ke+9)**2);ce=Math.max(ce,u[T]*1e3+(Q[ue+3]+2-u[T]*1e3)*ye)}}m[T]=Math.max(m[T],(ce*.001-u[T])/j-Math.sin(v[T])*x[T])}}let S=o();for(let T=0;T<a;T++)for(let M=-24;M<=24;M++){let _=m[xd(T+M,0,a-1)]*(1-kr(Math.abs(M),4,24));S[T]=Math.max(S[T],_)}let w=As(S,6,2);return(T,M)=>{let _=xd(T/i*s,0,s),E=Math.min(s-1,Math.floor(_)),q=_-E,Z=j=>j[E]+q*(j[E+1]-j[E]),L=Z(v),D=Z(x),O=D*Math.cos(L),V=D*Math.sin(L)+Math.min(.026,Z(w)),N=e(T),W=M?.48:.78;return N.x+=(Z(c)-N.x)*W,N.z+=(Z(d)-N.z)*W,N.y=Z(u),{center:N,yaw:Z(h),pitch:Math.atan2(V,O)+(M?.023:0),dist:Math.hypot(O,V)*(M?1.09:1)}}}var ln=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),hi=(i,e,t)=>i+(e-i)*t,wt=Math.PI*2,Ta=Y,vt=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296);function tn(i,e){let t=Math.imul(i*97|0,1597334677)^Math.imul(e*89|0,3812015801);return t=Math.imul(t^t>>>16,569420461),(t^t>>>15)>>>0}var gd=new Map;function Nc(i){if(typeof i!="number")return i;if(!gd.has(i)){let e=new Ye(i);gd.set(i,[e.r,e.g,e.b])}return gd.get(i)}var Pt=(i,e)=>Nc(i).map(t=>t*e),Uc=(i,e,t)=>{let n=Nc(e);return Nc(i).map((r,s)=>hi(r,n[s],t))};var Ia=[0,1,0],_n=(i,e,t=1)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],wa=(i,e,t)=>[hi(i[0],e[0],t),hi(i[1],e[1],t),hi(i[2],e[2],t)];function dr(i,e,t){let n=e[0]-i[0],r=e[1]-i[1],s=e[2]-i[2],a=t[0]-i[0],o=t[1]-i[1],l=t[2]-i[2],c=r*l-s*o,d=s*a-n*l,u=n*o-r*a,f=Math.hypot(c,d,u)||1;return[c/f,d/f,u/f]}var Rt=class{constructor(){this.pos=[],this.uv=[],this.no=[],this.rgb=[],this.index=[]}vert(e,t,n,r){let s=this.pos.length/3;return this.pos.push(...e),this.uv.push(...t),this.no.push(...r),this.rgb.push(...Nc(n)),s}face(e,t,n,r,s,a=[0,0,1,1],o=null,l=null){let c=o||dr(e,t,n),[d,u,f,h]=a,v=this.vert(e,[d,u],l?l[0]:s,c);this.vert(t,[f,u],l?l[1]:s,c),this.vert(n,[f,h],l?l[2]:s,c),this.index.push(v,v+1,v+2),r&&(this.vert(r,[d,h],l?l[3]:s,c),this.index.push(v,v+2,v+3))}box(e,t,n,r,s,a,o,l=1,c=0,d=!1,u=[0,0,1,1],f=null){let h=l*r*.5,v=c*r*.5,x=-c*a*.5,m=l*a*.5,p=[e-h-x,t,n-v-m],b=[e+h-x,t,n+v-m],g=[e+h+x,t,n+v+m],y=[e-h+x,t,n-v+m],P=[p[0],t+s,p[2]],S=[b[0],t+s,b[2]],w=[g[0],t+s,g[2]],T=[y[0],t+s,y[2]];this.face(b,p,P,S,o,u,[c,0,-l]),this.face(g,b,S,w,o,u,[l,0,c]),this.face(y,g,w,T,o,u,[-c,0,l]),this.face(p,y,T,P,o,u,[-l,0,-c]),this.face(P,T,w,S,f||o,u,Ia),d&&this.face(p,b,g,y,Pt(o,.6),u,[0,-1,0])}beam(e,t,n,r,s,a=5,o=[0,0,1,1]){let l=new Ta(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),c=new Ta().crossVectors(l,Math.abs(l.z)<.93?new Ta(0,0,1):new Ta(1,0,0)).normalize(),d=new Ta().crossVectors(l,c),u=(v,x,m)=>[x[0]+m*(c.x*Math.cos(v)+d.x*Math.sin(v)),x[1]+m*(c.y*Math.cos(v)+d.y*Math.sin(v)),x[2]+m*(c.z*Math.cos(v)+d.z*Math.sin(v))],f=u(0,e,n),h=u(0,t,r);for(let v=1;v<=a;v++){let x=wt*v/a,m=u(x,e,n),p=u(x,t,r);this.face(f,m,p,h,s,o),f=m,h=p}}geometry(e=!0){let t=new Zn;if(e)for(let n=0;n<this.pos.length;n+=3)this.pos[n]=this.pos[n]*.001-16.16,this.pos[n+1]*=.001,this.pos[n+2]=this.pos[n+2]*.001-16.16;return t.setAttribute("position",new Gt(this.pos,3)),t.setAttribute("normal",new Gt(this.no,3)),t.setAttribute("uv",new Gt(this.uv,2)),t.setAttribute("color",new Gt(this.rgb,3)),t.setIndex(this.index),t}finish(e,t,n=!0,r=!0){if(!this.index.length)return;let s=new fn(this.geometry(),t);return s.castShadow=n,s.receiveShadow=r,e.add(s),s}};function qs(i){i.removeFromParent(),i.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry&&!e.userData.shared&&e.geometry.dispose()})}var fr=matchMedia("(pointer:coarse)").matches?320:448,Rs,Fn=(i,e=.018,t=.018,n=.982,r=.982)=>[(i%4+e)*.25,(3-(i>>2)+t)*.25,(i%4+n)*.25,(3-(i>>2)+r)*.25];function N3(){if(Rs)return Rs;let i=document.createElement("canvas");i.width=i.height=4*fr;let e=i.getContext("2d"),t=vt(411),n=Array.from({length:256},(c,d)=>"rgb("+d+","+d+","+d+")"),r=c=>n[ln(c,0,255)|0],s=(c,d,u,f,h,v)=>{e.lineWidth=h,e.strokeStyle=r(v),e.beginPath(),e.moveTo(c,d),e.lineTo(u,f),e.stroke()},a=null,o=(c,d,u,f,h,v)=>{e.fillStyle=a?`rgb(${a[0]},${ln(v,0,255)|0},${a[1]})`:r(v),e.beginPath(),e.ellipse(c,d,u,f,h,0,wt),e.fill()};function l(c,d){e.save(),e.translate(c%4*fr,(c>>2)*fr),e.beginPath(),e.rect(3,3,fr-6,fr-6),e.clip(),e.scale(fr/320,fr/320),d(),e.restore()}for(let c of[0,1,2,3,4,8,9,10,12,15])l(c,()=>{let d=c===4,u=c===8,f=c===9,h=c>=10,v=d?77:h?47:u?37:41,x=vt(2421+c*1273),m=Array.from({length:7},(b,g)=>{let y=g*2.39996+x()*.63,P=g?54+x()*44:15;return[Math.cos(y)*P,Math.sin(y)*P]});e.translate(160,160);let p=[];for(let b=0;b<v;b++){let g=b*2.39996+t()*.8,y=Math.sqrt((b+t())/v),[P,S]=m[b%m.length],w=ln(Math.cos(g)*y*(d?121:93)+P*(d?.14:.39),-124,124),T=ln(Math.sin(g)*y*103+S*.32,-119,119),M=.63*Math.sqrt(1-y*y)+.37*t(),_=(h?23:26)*(t()*.69+.68);p.push([w,T,_,M]);let E=w*.51+t()*30-15,q=(T+99)*.44;s(0,94,E,q,t()*2.6+1.17,95),s(E,q,w,T,1.6,134)}p.sort((b,g)=>b[3]-g[3]);for(let[b,g,y,P]of p){let S=136+79*P;u||o(b,g,y*.74,y*.63,0,S*.73);let w=d?57:h?43:u?58:67;for(let T=0;T<w;T++){let M=t()*wt,_=Math.sqrt(t()),E=Math.cos(M)*_,q=Math.sin(M)*_,Z=S+t()*102-34*_-35*q-21*E-14,L=(d?4.65:u?10:f?8.6:6.12)*(.52+t()*.95),D=L*(u?.219:f?.41:.26+t()*.34),O=u?1.29-E*.89+t()*.64:M+t()-.5,V=b+E*y,N=g+q*y;c!==12&&(a=[Math.round(183+47*E+21*Math.cos(O)),Math.round(183-47*q-21*Math.sin(O))]),o(V,N,L,D,O,Z),T%4===0&&o(V,N,L*.88,D*.29,O,Z*1.28),a=null,c===12&&T%7===0&&P>.38&&(e.fillStyle=t()<.65?"#ff947b":"#ffcd6a",e.beginPath(),e.arc(V+2,N-3,4.6+t()*3.3,0,wt),e.fill())}}});l(5,()=>{e.translate(160,0),s(0,320,0,7,8,171);for(let c=0;c<59;c++){let d=(c+t()*.47)/59;for(let u of[-1,1]){if(t()<.054)continue;let f=312-d*297+t()*2.45,h=u*(33+110*Math.pow(Math.sin(Math.PI*d),.62))*(.76+t()*.28),v=Math.min(f-7,21+39*d+t()*23),x=(t()-.6)*23,m=145+t()*111,p=h*(.84+t()*.15);e.beginPath(),e.moveTo(0,f+3.1),e.quadraticCurveTo(h*.66,f-v*.45+x,p,f-v),e.quadraticCurveTo(h*.56,f-v*.46+x-5.5,0,f-2.7),e.fillStyle=r(m),e.fill(),e.beginPath(),e.moveTo(0,f),e.quadraticCurveTo(h*.61,f-v*.46+x-3,p,f-v),e.strokeStyle=r(m*.63),e.lineWidth=1.3,e.stroke()}}s(0,320,0,16,3,238)}),l(6,()=>{e.translate(160,0),s(0,320,0,4,8,110);for(let c=0;c<49;c++)for(let d of[-1,1]){let u=298-c*5.8,f=d*(125-c*1.9)*(.72+t()*.38);s(0,u,f,u-23,4,130);for(let h=0;h<50;h++){let v=t();s(f*v,u-v*23,f*v+d*(3+t()*15),u-v*23-t()*17,2+t()*4,133+t()*118)}}}),l(13,()=>{s(160,319,160,168,10,184);for(let c=0;c<43;c++){let d=-1.62+c*.077,u=128+t()*20-13*Math.abs(d),f=(v,x)=>[160+Math.sin(v)*x,164-Math.cos(v)*x],h=f(d,u);e.fillStyle=r(134+t()*103),e.beginPath(),e.moveTo(160,178);for(let v of[f(d-.053,u*.74),h,f(d+.05,u*.64)])e.lineTo(...v);e.fill(),s(160,175,...h,1.73,241),t()<.38&&s(...h,h[0]+Math.sin(d)*6,h[1]+17+t()*21,1.8,158)}});for(let c of[7,14])l(c,()=>{e.fillStyle=r(212),e.fillRect(0,0,320,320);for(let d=0;d<2700;d++){let u=t()*320,f=t()*320;s(u,f,u+t()*9-4,f+4+t()*24,1+t()*5,161+t()*91)}if(c===14)for(let d=0;d<18;d++){let u=320*d/18;for(let f=0;f<13;f++){let h=f*25,v=4*Math.sin(f*.41+d);s(h,u+v,h+26,u+v+2,4,111+t()*42),s(h,u+v+3,h+24,u+v+5,2,240)}}});return l(11,()=>{for(let c=0;c<87;c++){let d=t()*2-1,u=160+d*74,f=120+t()*143,h=u+d*54+t()*24;e.fillStyle=r(94+t()*97),e.beginPath(),e.moveTo(u-7,320),e.quadraticCurveTo(u,218,h,f),e.quadraticCurveTo(u+17,218,u+8,320),e.fill()}for(let c=0;c<179;c++){let d=(t()-.5)*2,u=160+d*(52+t()*92),f=19+d*d*144+t()*113,h=160+d*62,v=269-t()*104;if(e.beginPath(),e.moveTo(h,319),e.quadraticCurveTo(h,v,u,f),e.quadraticCurveTo(h+6+t()*4,v,h+4,319),e.fillStyle=r(132+t()*121),e.fill(),c%3===2&&(e.beginPath(),e.moveTo(h+1,318),e.quadraticCurveTo(h+1,v,u,f),e.lineWidth=1.79,e.strokeStyle=r(107+t()*64),e.stroke()),c%4===0)for(let x=0;x<8;x++)o(u-d*x*2.4,f+3*x,6,1.85,-1.57+d*.7+(x%2-.5)*.81,200+t()*54)}}),Cu(e,fr),Rs=new li(i),Rs.colorSpace=Mn,Rs.anisotropy=4,Rs}function za(i,e=!1,t=!1){let n=new bn({map:N3(),side:Lt,alphaTest:.32,alphaToCoverage:!0,vertexColors:!0});n.shadowSide=Lt,n.customProgramCacheKey=()=>e?"understory":t?"hillside":"canopy";let r=`
        #include <begin_vertex>
        float phase=instanceMatrix[3].x*143.+instanceMatrix[3].z*102.;
        float stiffness=max(position.y,0.)*max(position.y,0.)*${e?"3.7":"1.0"};
        float sweep=sin(phase*.43-gust.y*2.56);
        float sway=${e?"1.":"0."};
        transformed.x+=stiffness*(.016*gust.x+.008*sin(phase+gust.y*1.94)+sway*.007*sweep);
        transformed.z+=stiffness*.009*cos(phase+gust.y*2.64);
        transformed.y+=stiffness*.0028*sin(phase+position.z*7.+gust.y*3.9);
    `,s=n.userData.shadow=new bs({map:n.map,alphaTest:.32,side:Lt,depthPacking:zc});return s.customProgramCacheKey=()=>e?"grassShadow":"leafShadow",s.onBeforeCompile=a=>{a.uniforms.gust=i,a.vertexShader=`uniform vec2 gust;
`+a.vertexShader.replace("#include <begin_vertex>",r),a.fragmentShader=a.fragmentShader.replace("#include <alphatest_fragment>","if(diffuseColor.a < .345)discard;")},n.onBeforeCompile=a=>{lr(a),a.uniforms.gust=i,a.vertexShader=`uniform vec2 gust;
varying float blade;
`+a.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
            blade=float(!((uv.x>.75 && uv.y>.5 && uv.y<.75) || (uv.x>.5 && uv.x<.75 && uv.y<.25)));
            vColor.xyz=mix(color,vColor.xyz,blade);
        `).replace("#include <begin_vertex>",r),a.fragmentShader=`varying float blade;
`+a.fragmentShader.replace("#include <map_fragment>",`
            vec4 sampledDiffuseColor=texture2D(map,vMapUv);
            // Compensate for transparent texels in downsampled foliage,
            // preserving canopy hue and coverage as the camera moves.
            vec2 botCell=floor(vMapUv*4.);
            float folded=float(botCell.y==3.||(botCell.y==2.&&botCell.x==0.)||
                (botCell.y==1.&&botCell.x<3.)||(botCell.y==0.&&botCell.x==3.));
            float invCoverage=1./max(sampledDiffuseColor.a,.61);
            vec2 foldNormal=(sampledDiffuseColor.rb*invCoverage-.49)*folded;
            float chlorophyll=sampledDiffuseColor.g;
            sampledDiffuseColor.rgb=mix(sampledDiffuseColor.rgb,vec3(chlorophyll),folded);
            sampledDiffuseColor.rgb*=mix(1.,invCoverage,.61*blade);
            diffuseColor*=sampledDiffuseColor;
            diffuseColor.a=min(1.,diffuseColor.a*(1.+.18*blade));
            diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.76,.94,1.07),vec3(1.12,1.05,.83),chlorophyll),blade);

            ${e?`// Alpha-to-coverage feather for sub-pixel ground cover.
            diffuseColor.a*=1.-smoothstep(.19,.313,length(vViewPosition));
            float blossom=smoothstep(.23,.48,sampledDiffuseColor.r-sampledDiffuseColor.g);
            diffuseColor.rgb=mix(diffuseColor.rgb,sampledDiffuseColor.rgb*.81,blossom);`:`diffuseColor.a*=1.-smoothstep(${t?"1.61,2.13":".716,.948"},length(vViewPosition));`}
        `).replace("#include <shadowmap_pars_fragment>",st.shadowmap_pars_fragment.replace(/shadow = \(\s+texture2DCompare[\s\S]*?17\.0 \);/,`shadow = (texture2DCompare(shadowMap,shadowCoord.xy,shadowCoord.z)*2.
                +texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx0,dy2),shadowCoord.z)
                +texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx1,dy3),shadowCoord.z)
                +texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx2,dy1),shadowCoord.z)
                +texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx3,dy0),shadowCoord.z))/6.;`)).replace("#include <normal_fragment_begin>",st.normal_fragment_begin.replace("normal *= faceDirection;","")).replace("#include <normal_fragment_maps>",`
            // Tilt the lobe normal towards each terminal leaflet. Use a fixed
            // world axis so reflected highlights do not rotate with the camera.
            vec3 axis=(mat3(viewMatrix)*vec3(.86,.24,.45));
            vec3 across=cross(normal,axis);
            normal=normalize(normal+.92*(across*foldNormal.x+cross(normal,across)*foldNormal.y));
        `).replace("#include <lights_lambert_pars_fragment>",st.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
                float trans=pow(max(0.,dot(-directLight.direction,geometryViewDir)),4.);
                float rim=max(0.,dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
                float edge=1.-abs(dot(geometryViewDir,geometryNormal));
                float leafLight=.047+(.24+.31*edge)*trans+.049*edge;
                vec3 scattering=vec3(1.25,1.05,.55)*leafLight*(1.-dotNL*.76);
                vec3 irradiance = directLight.color*(dotNL+blade*scattering);
                reflectedLight.directSpecular+=directLight.color*(.016*blade*pow(rim,26.)*dotNL);
            `)).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*blade*${e?".094":".066"};
            #include <opaque_fragment>`)},n}var Rn={value:new ct},U3,F3;function yd(){return F3??=za(Rn)}function ku(i){return U3??=[Md(0,517,i),yd()]}function Md(i,e,t){let n=new Rt,r=vt(e),s=!t&&e%3===0,a=t?1.237:.854,o=t?.07:r()*.39+.095,l=v=>[o*v*(.23+.77*v),a*v,-.1*Math.sin(v*3.1)],c=[.39,.31,.238],d=Fn(14,.056,.06,.944,.94);if(t){let v=t.attributes.position;for(let x=0;x<504;x+=3){let m=[],p=[];for(let y=x;y<x+3;y++){let P=v.getY(y)/a,S=l(P),w=1.31+.62*(1-P)**6+.84*P**8;m.push([S[0]+v.getX(y)*w,S[1],S[2]+v.getZ(y)*w]);let T=Math.floor(x/84),M=Math.atan2(v.getZ(y),v.getX(y));p.push([.625+Math.sin(M*2+.4)*.105,.024+.201*ln(P*6-T)])}let b=dr(...m),g=n.pos.length/3;m.forEach((y,P)=>n.vert(y,p[P],c,b)),n.index.push(g,g+1,g+2)}}else{let v=[7,4,2,1][i],x=m=>(s?.045:.065)+.064*(1-m)**7+.019*m**6;for(let m=0;m<v;m++){let p=m/v,b=(m+1)/v;n.beam(l(m?p:-.03),l(b),x(p),x(b),c,i===0?8:5,d)}}let u=l(1);i<2&&(n.beam(l(.914),l(.967),.075,.123,[.184,.112,.053],8,d),n.beam(l(.967),u,.13,.084,[.224,.137,.076],8,d));let f=(s?[37,24,16,10]:[43,28,18,10])[i],h=[7,4,3,2][i];for(let v=0;v<f;v++){let x=(v+r()*.65)/f,m=v*2.39996+r()*.35,p=x>.808,b=(s?.76:1)*(.83+.33*r())*(p?.68:1),g=b*(t?.326:.243),y=(s?.264:.157)*(.78+.49*r())*(i>1?1.34:1),P=[-Math.sin(m),0,Math.cos(m)],S=1.45-x*2.19+.32*r()+.104*Math.sin(m*3+e),w=(s?.69:1.38)*(.76+r()*.49+.23*x),T=(r()-.5)*1.23,M=p?[1.13,.618,.467]:x>.706?[.99,.945,.78]:[.83+r()*.28,1,.82+r()*.55],_=(1.35-.73*x)*(.71+.53*r());for(let E=0;E<=h;E++){let q=E/h,Z=S-w*q,L=(Math.sin(S)-Math.sin(Z))*b/w,D=(Math.cos(Z)-Math.cos(S))*g/w,O=_n([u[0]+Math.cos(m)*L,u[1]+D-x*.025,u[2]+Math.sin(m)*L],P,T*q*q*.28),V=Pt(M,_*(.42+q*.86+.29*Math.sin(q*3)));for(let N of[-1,0,1]){let W=_n(O,P,y*N*(1+.087*Math.sin(E*2.12+m)));W[1]-=Math.abs(N)*(.022+.012*q+N*.048*T*q);let j=_n([-Math.sin(Z)*Math.cos(m),Math.cos(Z)*1.88+.27,-Math.sin(Z)*Math.sin(m)],P,.4*N+T*q),se=Fn(s?13:5),le=hi(se[0],se[2],.5+.5*N),ce=n.vert(W,[le,hi(se[1],se[3],q)],N?Pt(V,.82):V,j);E&&N!==-1&&n.index.push(ce-4,ce-3,ce,ce-4,ce,ce-1)}}}return n.geometry(!1)}var pi;function Bu(){if(pi)return pi;let i=768,e=i*i,t=new Uint8Array(e*4),n=vt(714602);for(let s=0;s<e;s++)t[4*s]=128,t[4*s+1]=128,t[4*s+2]=Math.floor(n()*57+53),t[4*s+3]=Math.floor(n()*37+65);let r=2*Math.PI/i;for(let s=0;s<5900;s++){let a=n()*i,o=n()*i,l=Math.sin((4*o+2*a)*r)+Math.sin(6*a*r),c=5+Math.pow(n(),1.85)*19,d=ln(.26+.46*n()+.14*l),u=Math.floor(c*1.62),f=.28*Math.cos((2*a-5*o)*r)+.43;for(let h=0;h<u;h++){let v=h*2.39996+n()*.64,x=Math.cos(v),m=Math.sin(v),p=c*(.46+.66*n()),b=n()*.29+.88,g=ln(d+.38*(n()-.5)),y=(n()-.5)*.54,P=g<.42&&n()<.28;for(let S=0;S<p;S++){let w=S/p,T=Math.floor(a+S*(x+(y+f)*w)),_=4*((Math.floor(o+S*(m+.23*w*l))+i)%i*i+(T+i)%i);t[_]=127+x*75+32*w*f,t[_+1]=127+m*75+17*w*l,t[_+2]=g*(255-42*w),t[_+3]=Math.min(255,(68+157*w)*b+(P&&w>.8?52:0))}}}return pi=new Ht(t,i,i),pi.magFilter=St,pi.minFilter=xn,pi.generateMipmaps=!0,pi.anisotropy=4,pi.wrapS=pi.wrapT=Qn,pi.needsUpdate=!0,pi}var Hu=`
    float lawnDepth=length(vViewPosition);
    float bladeRange=1.-smoothstep(.16,.71,lawnDepth);
    float atlasRange=1.-smoothstep(.51,1.75,lawnDepth);
    float fieldMask=clamp(plain+meadowMask+.61*swale*valley*(1.-built),0.,1.)*
        (1.-dustBand)*(1.-smoothstep(1.32,3.26,lawnDepth));

    // Swaths of winter annuals across the fields. Contiguous roots of
    // the pattern are tens of metres across, frayed edges stay sub-metre.
    vec4 drifts=texture2D(grain,rotated*vec2(.0025,.0058)+scrub.gr*.081);
    vec4 reed=texture2D(grain,basin*vec2(.0064,.022)+drifts.gr*.091+gaps.gr*.18);
    float drainagePath=abs(drifts.r+.17*(rock.r-.5)+.048*(mid.g-.5)-.51);
    float hollow=(1.-smoothstep(.012,.067,drainagePath))*smoothstep(.21,.68,gaps.r+.2*flowArea);

    // A second oblique projection with a different footprint, selected
    // by irregular, feathered islands to preserve the detail of the photo.
    vec2 photoA=pos*.065+drifts.gr*.37+scatter.rg*.066;
    vec2 photoB=rotated*.0297+gaps.rg*.57+brush.rg*.018;
    vec3 fresh=texture2D(meadowPhoto,photoA).rgb;
    vec3 bale=texture2D(meadowPhoto,photoB).rgb;
    float overlap=smoothstep(.34,.65,drifts.g+.61*(scatter.r-.5)+.27*(reed.r-.5));
    // The coarsest mip is the photo average. Center the detail around
    // neutral so local shadow and sun are applied just once by the renderer.
    vec3 averageRGB=textureLod(meadowPhoto,vec2(.5),12.).rgb;
    vec3 sampleGrass=mix(fresh,bale,.08+.84*overlap)-averageRGB+.5;
    float photoLuma=dot(sampleGrass,vec3(.28,.63,.09));
    float photoGreen=clamp(sampleGrass.g-sampleGrass.r,-.19,.19);
    float textureGain=clamp(1.+(photoLuma-.50)*1.68,.51,1.57);
    vec4 stalk=texture2D(blades,pos*.05555+.061*rock.gr+.24*drifts.rg);
    float fringe=(photoLuma-.5)*.22*atlasRange+.11*(stalk.b-.5)*bladeRange+.083*(mid.r-.5);
    float massing=.54*drifts.r+.26*gaps.g+.2*scatter.r+.2*(reed.r-.5)+.15*(brush.r-.5);
    float growth=massing+.135*grass+.19*hollow+.08*swale+.047*catchShade-.05*spur+
        .056*(lightness-.5)+fringe+.46*photoGreen*atlasRange;
    float winter=smoothstep(.365,.59,growth);
    float deepGrass=smoothstep(.534,.79,growth+.12*(reed.g-.5));
    float dryTips=smoothstep(.53,.72,reed.g+.24*(mid.r-.5)+.1*stalk.a)*(.88-.61*deepGrass);
    vec3 shoots=mix(vec3(.173,.225,.063),vec3(.057,.116,.036),deepGrass);
    vec3 stems=mix(vec3(.304,.196,.075),vec3(.486,.385,.154),drifts.g);
    vec3 sward=mix(stems,shoots,winter);
    sward=mix(sward,vec3(.408,.337,.131),.44*dryTips);
    sward*=mix(1.,textureGain,atlasRange);
    sward*=1.+.33*(stalk.a-.5)*bladeRange+.26*(reed.b-.5)*atlasRange;
    sward*=mix(vec3(1.),clamp(1.+(sampleGrass-photoLuma)*1.17,.75,1.23),atlasRange);
    sward*=1.+.35*(reed.g-.5)+.27*(brush.g-.5)+.65*(stalk.a-.5)*bladeRange;
    float seedHead=smoothstep(.65,.87,stalk.a)*(1.-stalk.b);
    sward+=bladeRange*seedHead*vec3(.089,.082,.034);
    // Forward transmission is strongest across dry stems when the camera
    // looks into low sun. Modulate diffuse response to retain cast shadows.
    float backlight=max(0.,dot(normalize(-vViewPosition)*mat3(viewMatrix),solarKey));
    float lowLight=smoothstep(.01,.11,solarKey.y)*(1.-smoothstep(.27,.62,solarKey.y));
    float glint=backlight*backlight*backlight*lowLight*atlasRange;
    sward*=1.+vec3(.36,.27,.11)*glint*(.2+dryTips+.51*seedHead);
    float thinSoil=smoothstep(.54,.75,reed.r+.38*(mid.r-.5)-.16*winter);
    cover=mix(cover,sward,fieldMask*(.87-.37*thinSoil));

    // Tree stamps capture the actual crown outlines. Expose ochre leaves
    // and rich humus at the trunk, with scattered litter at the drip line.
    float underTree=smoothstep(.103,.57,1.-coverField.a+.19*(reed.g-.5)+fringe*.81)*
        atlasRange*(1.-built*.84)*(1.-dustBand)*(1.-exposed*.72);
    float fallen=smoothstep(.58,.77,stalk.a-.2*(stalk.b-.5)+.19*(micro.r-.5));
    float leafBed=smoothstep(.38,.64,reed.g+.36*(photoLuma-.5)+.19*(mid.b-.5));
    vec3 duff=mix(vec3(.066,.051,.024),vec3(.196,.138,.057),leafBed);
    duff+=vec3(.17,.107,.044)*fallen*bladeRange;
    duff*=.51+.52*textureGain;
    cover=mix(cover,duff,underTree*.71);
`;var Ei;function Gu(){if(Ei)return Ei;let i=512,e=new Uint8Array(i*i*4),t=vt(971);for(let n=0;n<e.length;n+=4)e[n]=e[n+1]=128,e[n+2]=50,e[n+3]=75;for(let n=0;n<13e3;n++){let r=t()*i,s=t()*i,a=1.8+Math.pow(t(),6)*18;if(e[4*((r|0)+i*(s|0))+3]>84)continue;let o=6.283*t(),l=Math.cos(o),c=Math.sin(o),d=1+.9*t(),u=65+165*t();for(let f=Math.ceil(s-a);f<=s+a;f++)for(let h=Math.ceil(r-a);h<=r+a;h++){let v=(h-r)/a,x=(f-s)/a,m=v*l-x*c,p=d*(v*c+x*l),b=m*m+p*p+.085*Math.sin(6*m)*Math.cos(4*p);if(b>1)continue;let g=((h&511)+i*(f&511))*4;if(e[g+3]>84)continue;let y=Math.sqrt(1-b);e[g]=128+97*v,e[g+1]=128+97*x,e[g+2]=u*(.85+.14*y),e[g+3]=86+160*y}}return Ei=new Ht(e,i,i),Ei.generateMipmaps=!0,Ei.magFilter=St,Ei.minFilter=xn,Ei.wrapS=Ei.wrapT=Qn,Ei.needsUpdate=!0,Ei}var Fc=new Map;function Wu(i){for(let e of i)for(let t=1;t<e.length;t++){let[n,r]=e[t-1],[s,a]=e[t],o=Math.ceil(Math.hypot(s-n,a-r)/3);for(let l=0;l<o;l++){let c=n+(s-n)*l/o,d=r+(a-r)*l/o,u=(c>>5)*2048+(d>>5);Fc.has(u)||Fc.set(u,[]),Fc.get(u).push([c,d])}}}function O3(i,e){let t=1600;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let s=Fc.get(((i>>5)+n)*2048+(e>>5)+r);if(s)for(let[a,o]of s)t=Math.min(t,(a-i)**2+(o-e)**2)}return Math.sqrt(t)}function ju(i,e,t,n){let r=.5*Math.abs((e[0]-t[0])*(e[2]-n[2])-(e[2]-t[2])*(e[0]-n[0])),s=vt(tn(e[0]+n[2],e[2]+t[0])),a=Math.floor(r/68+s());for(let o=0;o<a;o++){let l=Math.sqrt(s()),c=s(),d=p=>e[p]*(1-l)+l*(t[p]*(1-c)+n[p]*c),u=d(0),f=d(1),h=d(2),v=O3(u,h);if(v>=36||s()>(v<10?.075:v<16?.37:.72))continue;let x=(.31+.94*s()**2)*(v<12?.76:1),m=1+Math.floor(6*s());for(let p=0;p<m;p++){let b=x*(p?.26+.54*s():1);i.push(u+(p?(s()-.5)*x*3:0),f+.079*b,h+(p?(s()-.5)*x*6:0),b,s(),s(),s())}}}var bd=new da(1,0),Ea=bd.attributes.position;for(let i=0;i<Ea.count;i++){let e=Ea.getX(i),t=Ea.getY(i),n=Ea.getZ(i);Ea.setXYZ(i,e+.19*t,Math.min(t,.69)+e*.14+.08*n,n-.17*e)}bd.computeVertexNormals();var V3=new di({roughness:.69}),Xu=[8746852,6839632,10392451,11378308,5330003,6775385];function Yu(i,e){if(!e.length)return;let t=new Nn(bd,V3,e.length/7),n=new Ut,r=new Ye;for(let s=0;s<e.length;s+=7){let a=.001*e[s+3],o=e[s+4],l=e[s+5];n.position.set(e[s]*.001-16.16,e[s+1]*.001,e[s+2]*.001-16.16),n.rotation.set((l-.5)*.43,o*6.28,(o-.5)*.38),n.scale.set(a,a*(.32+.43*l),a*(.55+.57*o)),n.updateMatrix(),t.setMatrixAt(s/7,n.matrix),t.setColorAt(s/7,r.setHex(Xu[Math.floor(e[s+6]*Xu.length)]))}t.receiveShadow=t.castShadow=!0,i.add(t)}var Ku,Qu;function Ju(i,e,t,n,r,s,a,o){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d",{alpha:!1});c.scale(e/s,t/a),c.translate(-n,-r),c.lineCap=c.lineJoin="round";let d=new Path2D;for(let f of i){d.moveTo(...f[0]);for(let h of f)d.lineTo(...h);o&&(d.lineTo(f[f.length-1][0],r+a+1e4),d.lineTo(f[0][0],r+a+1e4),d.closePath(),c.fillStyle="white",c.fill(d))}if(o){c.clip(d);for(let f=18;f>0;f--)c.lineWidth=f*f*2.46,c.strokeStyle="rgb("+[128+Math.floor(127*f/18),0,0].join(",")+")",c.stroke(d)}else for(let f=27;f>=1;f--)c.lineWidth=f*2.5,c.strokeStyle="rgb("+[255-8*(f-1),0,0].join(",")+")",c.stroke(d);let u=new li(l);return u.flipY=!1,u}function $u({coast:i,river:e}){Wu(e),Ku=Ju([i],2048,1024,-1e4,11e3,48e3,24e3,!0),Qu=Ju(e,1024,4096,15400,9e3,3100,19300,!1)}function Oc(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(r,s)=>{t.call(i,r,s),r.uniforms.channelMap={value:e?Ku:Qu},r.uniforms.breeze=Rn,r.fragmentShader=`uniform sampler2D channelMap; uniform vec2 breeze;
`+r.fragmentShader,e||(r.uniforms.gravelBed={value:Gu()},r.fragmentShader=`uniform sampler2D gravelBed;
`+r.fragmentShader),e||(r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
if(k==11.&&side>.014)gl_FragColor.a=.075+.22*(1.-side/.044);`))},i.customProgramCacheKey=()=>n+"wet"+e,i}var mi;function Br(){if(mi)return mi;let i=vt(5248),e=512,t=new Uint8Array(e*e*4),n=new Float32Array(e*e);for(let r=0;r<4;r++){n.fill(0);let s=0;for(let a=[3,5,7,9][r];a<=9;a++){let o=1<<a,l=o/e,c=2**(-.52*a);s+=c;let d=new Float32Array(o*o);for(let u=0;u<d.length;u++)d[u]=i();for(let u=0;u<e;u++)for(let f=0;f<e;f++){let h=f*l|0,v=u*l|0,x=(h+1)%o,m=f*l-h,p=u*l-v,b=v*o,g=(v+1)%o*o;n[u*e+f]+=c*hi(hi(d[b+h],d[b+x],m),hi(d[g+h],d[g+x],m),p)}}for(let a=0;a<n.length;a++)t[a*4+r]=Math.round(n[a]/s*255)}return mi=new Ht(t,e,e),mi.wrapS=mi.wrapT=Qn,mi.generateMipmaps=!0,mi.minFilter=xn,mi.magFilter=St,mi.needsUpdate=!0,mi.anisotropy=4,mi}var k3=`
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
`;function Cs(i,e,t,n="",r=!1){return i.customProgramCacheKey=()=>t+n+e,i.onBeforeCompile=s=>{lr(s),s.uniforms.grain={value:Br()};let a="varying vec2 local; varying vec3 globalPos; "+(r?"varying vec4 data;":"")+`
`;s.vertexShader=(r?`attribute vec4 details;
`:"")+a+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=uv; globalPos=position; `+(r?"data=details;":"")+`
`),s.fragmentShader=k3+(r?`varying vec4 data;
`:"")+e+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t+`
`).replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)},i}var _d=()=>new bn({vertexColors:!0,side:Lt});function eh(){return Cs(_d(),"",`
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
        float glassNear=1.-smoothstep(.145,.32,length(vViewPosition));
        if(hole>.025&&glassNear>.001){
            vec3 air=mix(vec3(.37,.452,.509),vec3(.116,.241,.396),smoothstep(.02,.55,worldReflection.y));
            horizon=mix(horizon,traceLandscape(globalPos,worldReflection,air),glassNear);
        }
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
        // Runoff concentrates below sill corners, fading into the render.
        float runoff=band(q.x-win.x,.037,aa.x)*smoothstep(.04,.24,q.y)*step(st.y,.5);
        float wash=texture2D(grain,local*vec2(.18,.015)).g;
        base*=1.-.23*runoff*wash*vis-.12*(1.-smoothstep(.0,.64,local.y))*(.6+wash);
        diffuseColor.rgb=mix(base,pane,hole);
        float glow=hole*(1.-rollup)*(.27+.38*sheen)*(1.-drape);
    `,"outgoingLight+=glow*pane;",!0)}function th(){return Cs(_d(),"",`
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
    `,!0)}var ur=()=>Cs(_d(),"",`
    vec4 noise=texture2D(grain,globalPos.xz*100.+vec2(globalPos.y*27.,-globalPos.y*70.));
    diffuseColor.rgb*=.91+.12*noise.g+.06*noise.a;
`);function nh(i){let n=new Float32Array(37249),r=new Int32Array(37249),s=new Int32Array(32768),a=[1,-1,193,-193,194,192,-192,-194];for(let o of i.children){let l=o.geometry;if(!l?.attributes?.exposure)continue;let c=l.attributes.position.array,d=l.attributes.position.count,u=new Uint8Array(d);if(l.setAttribute("catchment",new on(u,1,!0)),d===37249){s.fill(-1),n.fill(1);for(let f=1;f<192;f++)for(let h=1;h<192;h++){let v=f*193+h,x=Math.min(32767,Math.max(0,Math.round(c[v*3+1]*16e3)));r[v]=s[x],s[x]=v}for(let f=32767;f>=0;f--)for(let h=s[f];h>=0;h=r[h]){let v=0,x=0,m=0,p=0,b=c[h*3+1];for(let y=0;y<8;y++){let P=h+a[y],S=(b-c[P*3+1])*(y<4?1:.7071);S>v?(x=v,p=m,v=S,m=P):S>x&&(x=S,p=P)}let g=Math.min(h%193,192-h%193,h/193,(37249-h)/193);if(u[h]=Math.min(255,Math.log(n[h])*47)*Math.min(1,g*.16),v>0){let y=x/v,P=n[h]/(1+y**3);n[m]+=P,x>0&&(n[p]+=n[h]-P)}}}}}var Ai;function B3(){if(Ai)return Ai;let i=384,e=16,t=vt(77645),n=new Uint8Array(4*i*i),r=Array.from({length:e*e},()=>[t(),t(),t(),t()]);for(let s=0;s<i;s++)for(let a=0;a<i;a++){let o=a*e/i,l=s*e/i,c=9,d=9,u=0,f=0,h=0;for(let p=-1;p<=1;p++)for(let b=-1;b<=1;b++){let g=(o|0)+b,y=(l|0)+p,P=(g&15)+16*(y&15),S=o-g-r[P][0],w=l-y-r[P][1],T=S*S+w*w;T<c?(d=c,c=T,u=P,f=S,h=w):T<d&&(d=T)}let v=r[u],x=4*(a+i*s),m=Math.exp(-12*(d-c));n[x]=128+(v[2]-.5)*146+f*49,n[x+1]=128+(v[3]-.5)*146+h*49,n[x+2]=68+107*v[2]+(1-c)*39+31*t(),n[x+3]=255*m}return Ai=new Ht(n,i,i),Ai.wrapS=Ai.wrapT=Qn,Ai.minFilter=xn,Ai.magFilter=St,Ai.generateMipmaps=!0,Ai.needsUpdate=!0,Ai}var Hr=new ct(-200,-200),Aa=document.createElement("canvas");Aa.width=Aa.height=1024;var Vc=new li(Aa);Vc.generateMipmaps=!1;Vc.minFilter=St;var H3=`
 uniform sampler2D contactMap;
 uniform vec2 contactCenter;
 float ambientContact(vec2 pos){
   vec2 q=(pos-contactCenter)*vec2(1.,-1.)/.632;
   return mix(1.,texture2D(contactMap,.5+q).r,1.-smoothstep(.386,.499,max(abs(q.x),abs(q.y))));
 }
`;function kc(i,e="globalPos.xz"){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(r,s)=>{t.call(i,r,s),r.uniforms.contactMap={value:Vc},r.uniforms.contactCenter={value:Hr},r.fragmentShader=H3+r.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=ambientContact("+e+`);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>n+"contact"+e,i}function ih(i,e,t){let n=Aa.getContext("2d",{alpha:!1}),r=new Map;function s(c,d){let u=Math.floor(c/160),f=Math.floor(d/160),h=u*1e3+f;return r.has(h)||r.set(h,{x:u*160+80,z:f*160+80,b:[],t:[],grass:[]}),r.get(h)}for(let c=0;c<t.length;c+=4)s(t[c]*.1,t[c+1]*.1).grass.push(c);for(let c of i)s(c[0],c[1]).t.push(c);for(let c of e)s(c[1],c[2]).b.push(c);let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,0,32,32,32);return l.addColorStop(0,"#000000ad"),l.addColorStop(.33,"#0000006b"),l.addColorStop(.69,"#0000002a"),l.addColorStop(1,"#00000000"),o.fillStyle=l,o.fillRect(0,0,64,64),(c,d)=>{if(d>2.6){Hr.set(-200,-200);return}if(Math.abs(c.x-Hr.x)+Math.abs(c.z-Hr.y)<.086)return;Hr.set(Math.round(c.x*1024/.632)*.632/1024,Math.round(c.z*1024/.632)*.632/1024);let u=(Hr.x+16.16)*1e3,f=(Hr.y+16.16)*1e3,h=Aa.width/632;n.setTransform(1,0,0,1,0,0),n.fillStyle="white",n.fillRect(0,0,1024,1024),n.setTransform(h,0,0,h,512-u*h,512-f*h);for(let v of r.values())if(!(Math.abs(v.x-u)>452||Math.abs(v.z-f)>452)){n.globalAlpha=.56;for(let x of v.grass){let m=t[x+2]*.159;n.drawImage(a,t[x]*.1-m,t[x+1]*.1-m*.78,m*2,m*1.56)}n.globalAlpha=1;for(let[x,m,p,b,g,y]of v.t){let P=y===4?g*.57:g*1.37;n.drawImage(a,x-P,m-P,P*2,P*2)}n.beginPath();for(let x of v.b){n.moveTo(x[1],x[2]);for(let m=3;m<x.length;m+=2)n.lineTo(x[m],x[m+1]);n.closePath()}n.lineJoin="round",n.fillStyle="#3a3a3a",n.fill();for(let x=1;x<=5;x++)n.lineWidth=x*1.17,n.strokeStyle="rgba(0,0,0,"+(.232-x*.038)+")",n.stroke()}Vc.needsUpdate=!0}}function rh(i,e=!1,t={},n){let r=new bn({map:i,...t});return r.onBeforeCompile=s=>{lr(s),s.uniforms.meadowPhoto={value:Or},s.uniforms.blades={value:Bu()},s.uniforms.formation={value:B3()},s.uniforms.grain={value:Br()},s.uniforms.verge={value:n},s.vertexShader=`attribute float exposure,catchment; varying float flowArea; varying vec3 surfacePosition; varying vec3 terrainNormal; varying float ridge;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
flowArea=catchment;ridge=exposure; terrainNormal=normal; surfacePosition=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`varying vec3 surfacePosition; varying vec3 terrainNormal; varying float ridge;
varying float flowArea; uniform sampler2D grain,verge,formation,blades,meadowPhoto;
`+s.fragmentShader.replace("#include <map_fragment>",`
            vec2 pos=(surfacePosition.xz+16.16)*1000.;
            vec4 rock=texture2D(grain,pos*.015);
            vec4 mid=texture2D(grain,pos*.070);
            vec4 micro=texture2D(grain,pos*.185);
            // Soil, chlorophyll, and built-cover weights from a filtered
            // ground sample. Repeated crowns and shadows are discarded.
            vec4 coverField=texture2D(map,vMapUv);
            vec3 field=coverField.rgb;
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
            vec2 rotated=mat2(.789,.614,-.614,.789)*pos;
            vec4 gaps=texture2D(grain,rotated*.00117);
            vec4 brush=texture2D(grain,rotated*vec2(.017,.028)+gaps.rg*.19);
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
            // Absolute world coordinates anchor all scales of scree and brush.
            // Oblique rock faces need vertical projection to prevent stretching.
            vec3 hillside=normalize(terrainNormal);
            float slope=length(hillside.xz);
            vec3 metres=surfacePosition*1000.;
            vec2 basin=mat2(.82,-.572,.572,.82)*metres.xz;
            vec4 fold=texture2D(grain,basin*.00021);
            vec4 scrub=texture2D(grain,basin*.00136+.021*fold.xy);
            vec4 scatter=texture2D(grain,basin*.00891+scrub.xy*.061);
            float foliage=smoothstep(.34,.64,.45*fold.r+.31*scrub.r+.26*scatter.g+.3*(field.r-.44)+.06*hillside.z);
            float dryAspect=.5+.5*hillside.z;
            vec3 sandstone=mix(vec3(.199,.122,.081),vec3(.419,.312,.18),fold.g+.15*dryAspect);
            vec3 sage=mix(vec3(.058,.088,.041),vec3(.139,.158,.068),scrub.r);
            float stipple=(scatter.g-.5)*.55+(scrub.b-.5)*.54+.32*(mid.g-.5)+.18*(rock.a-.5);
            vec3 chaparral=mix(sandstone,sage,foliage)*(.78+.32*scatter.r+.16*fold.g+stipple);
            vec2 banding=vec2(.007,.025);
            float stratum=metres.y+.17*basin.x+fold.r*46.+scrub.r*4.5;
            vec4 bluff=mix(texture2D(grain,vec2(basin.x,stratum)*banding),
                      texture2D(grain,vec2(basin.y,stratum)*banding),abs(hillside.x));
            float outcrop=smoothstep(.34,.64,slope+.41*(scrub.g-.5)+.36*(fold.r-.5)+.16*(bluff.g-.5));
            float terrace=smoothstep(.22,.52,bluff.r+.16*(bluff.b-.5));
            vec3 crag=mix(vec3(.118,.088,.061),vec3(.389,.301,.203),terrace);
            crag*=.44+bluff.g*.66+.37*bluff.b+.44*(scrub.r-.37)+.29*mid.g;
            vec3 foothill=mix(chaparral,crag,outcrop*.89);
            vec3 prairie=distanceSoil*(.54+lightness*.65+stipple+.24*scrub.r);
            cover=mix(cover,prairie,.66*coarse);
            float exposed=smoothstep(.066,.324,slope+.086*(fold.g-.5)+.081*(scrub.g-.5));
            vec2 washUV=mat2(.913,-.408,.408,.913)*basin;
            vec4 wash=texture2D(grain,washUV*vec2(.0021,.00056)+fold.gr*.12+.046*scrub.gb);
            float gully=1.-smoothstep(.018,.135,abs(wash.r+.17*(scrub.g-.5)-.49));
            vec3 limestone=mix(vec3(.146,.096,.058),vec3(.44,.346,.248),bluff.g);
            float face=smoothstep(.36,.71,slope+.43*(bluff.r-.51)+.24*(scrub.r-.5));
            foothill=mix(foothill,limestone,face*(.27+.51*terrace));
            foothill*=.75+.46*wash.g+.18*scrub.r-.24*gully;
            foothill=mix(foothill,sage*.65,gully*.32*(1.-outcrop));
            // Broken runs of dry annuals and sage along the contour.
            vec2 contour=vec2(dot(basin,vec2(.813,.582)),metres.y*.73+.16*basin.y);
            vec4 ledge=texture2D(grain,contour*vec2(.009,.041)+scrub.gr*.084);
            float grove=smoothstep(.38,.65,ledge.g+.41*(scatter.g-.5)+.29*(wash.g-.5));
            float fissure=1.-smoothstep(.013,.091,abs(ledge.r+.14*(rock.g-.5)-.51));
            foothill=mix(foothill,sage*(.54+.86*scatter.g),grove*(1.-face)*.68);
            foothill*=.72+.54*ledge.g+.27*rock.r-.23*fissure;
            // Concave, sheltered draws retain thicker chaparral. Exposed
            // shoulders reveal pale tilted beds and dark joints in the stone.
            float catchShade=smoothstep(.22,.82,flowArea-.71*ridge+.23*(scatter.g-.5));
            float spur=smoothstep(.015,.276,ridge+.29*(scrub.g-.5)+.17*(fold.r-.5));
            vec2 bedding=vec2(basin.x+.61*basin.y,metres.y+.126*basin.x-.081*basin.y);
            vec2 jointUV=bedding*vec2(.00235,.0071)+fold.gr*.46+scrub.rg*.049+scatter.gr*.006;
            vec4 slab=texture2D(formation,jointUV);
            vec4 debris=texture2D(formation,basin*.033+rock.rg*.025+mid.gr*.004);
            float bluffMask=smoothstep(.21,.59,slope+.31*spur-.34*catchShade+.36*(scrub.r-.5)+.22*(ledge.r-.5));
            float beddingPhase=jointUV.y*83.+bluff.g*1.4;
            float lamina=cos(beddingPhase)*(1.-smoothstep(.48,3.1,fwidth(beddingPhase)));
            vec3 bedrock=mix(vec3(.168,.102,.067),vec3(.57,.474,.341),slab.b);
            bedrock*=.86+.17*lamina+.48*(ledge.g-.5)+.38*(bluff.b-.5)+.29*scatter.g;
            bedrock*=1.-.52*slab.a-.23*debris.a;
            foothill=mix(foothill,bedrock,bluffMask*.77);
            vec3 thicket=mix(vec3(.036,.056,.029),vec3(.161,.177,.076),scatter.g);
            thicket*=.62+.43*scrub.g+.32*grove+.28*(rock.r-.5);
            foothill=mix(foothill,thicket,catchShade*.82);
            foothill*=.84+.41*spur+.24*(slab.b-.5)-.21*catchShade;
            cover=mix(cover,foothill,exposed*.95);
            float meadowEdge=smoothstep(.32,.67,.55*gaps.g+.31*brush.r+.22*rock.g);
            cover*=mix(vec3(.81,.82,.69),vec3(1.12,1.05,1.01),meadowEdge);
            // Preserve surveyed land cover and keep the grass off rock faces.
            float meadowMask=grass*(1.-exposed*.82)*(1.-built*.72);
            float plain=smoothstep(.56,.96,dust)*(1.-.74*grass)*(1.-exposed);
            // Dust and gravel give way to a low green swale.
            float edgeMetres=10.-14.*texture2D(verge,vec2(vMapUv.x,1.-vMapUv.y)).r;
            float margin=edgeMetres+.92*(mid.g-.5)+.68*(micro.r-.5)+2.51*(rock.g-.5);
            float visibility=1.-smoothstep(.32,1.27,length(vViewPosition));
            float dustBand=(1.-smoothstep(-.32,2.16+1.74*brush.r,margin))*visibility;
            float swale=1.-smoothstep(.18,1.91,abs(margin-3.8-.78*gaps.g));
            vec3 clay=mix(vec3(.157,.109,.064),vec3(.368,.282,.182),mid.b);
            clay=mix(clay,gravel,.53*built+.18);
            clay*=.51+.36*brush.g+.33*mid.g+.37*micro.b+.18*micro.a;
            cover=mix(cover,meadow*vec3(.63,.78,.57),visibility*swale*grass*.33);
            float scree=smoothstep(.35,.67,brush.r+.21*(mid.g-.5)+.16*(rock.b-.5));
            vec3 rubble=mix(clay,gravel,.46)*(.54+.94*debris.b-.48*debris.a);
            clay=mix(clay,rubble,scree*visibility);
            float fans=smoothstep(.074,.21,slope)*(1.-smoothstep(.23,.42,slope));
            cover=mix(cover,rubble,fans*scree*(1.-catchShade)*.37);
            cover=mix(cover,clay,dustBand*(.8-.17*built));
            cover*=1.-.145*dustBand*(1.-smoothstep(.11,.93,edgeMetres));
            ${Hu}
            cover*=.87+.18*fold.g+.11*scrub.r;
            // Distant canopy shadow becomes the broad tree cover as fine
            // branches disappear into the atmosphere.
            float crown=smoothstep(.058,.52,1.-coverField.a)*smoothstep(.52,.91,length(vViewPosition));
            cover=mix(cover,sage*(.76+.49*scrub.g),crown*.67);
            float cleft=smoothstep(-.34,.41,ridge);
            cover*=mix(vec3(.54,.62,.71),vec3(1.55,1.37,1.16),cleft);
            float lee=smoothstep(.09,.48,slope)*smoothstep(.65,2.8,length(vViewPosition));
            cover*=mix(vec3(1.),vec3(.77,.84,.89)+.46*cleft+.21*(wash.g-.45),lee);
            cover*=mix(1.,coverField.a,.18+.74*smoothstep(.13,.31,length(vViewPosition)));
            vec2 shoreUV=(pos-vec2(-10000.,11000.))/vec2(48000.,24000.);
            float depth=texture2D(channelMap,shoreUV).r;
            float ocean=smoothstep(.152,.478,depth);
            float offshore=smoothstep(.52,.954,depth);
            float swell=sin(dot(pos,vec2(.074,.141))+rock.g*6.2+breeze.y*.33);
            vec3 pacific=mix(vec3(.028,.169,.196),vec3(.009,.068,.117),offshore);
            swell*=1.-smoothstep(.64,5.3,length(vViewPosition));
            pacific*=.87+.19*rock.g+.085*swell;
            diffuseColor.rgb*=mix(cover,pacific,ocean);
        `),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",`
            #include <normal_fragment_maps>
            vec3 rippleN=vec3((mid.g-.5)*.23+(bluff.g-.5)*slope*.43,0.,(mid.r-.5)*.24+(bluff.b-.5)*slope*.31);
            rippleN.xz+=(stalk.rg-.5)*.69*fieldMask*bladeRange;
            rippleN+=vec3(ledge.r-.5,0.,ledge.g-.5)*exposed*.51;
            rippleN.xz+=1.55*(slab.rg-.5)*bluffMask*exposed;
            rippleN.xz+=(debris.rg-.5)*(.85*dustBand*scree+.32*exposed);
            normal=normalize(normal+mat3(viewMatrix)*rippleN*(1.-ocean));
        `),s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`
            #include <fog_fragment>
            // A subtle layer of distant escarpments and mountain scrub.
            // Keep highland variations visible through the aerial veil, with
            // a second fade to avoid over-sharpening the farthest ridgeline.
            float highland=smoothstep(.7,2.9,length(vViewPosition))*
                (1.-smoothstep(9.,20.,length(vViewPosition)))*exposed*(1.-ocean);
            vec4 foldsFar=texture2D(grain,basin*vec2(.00078,.00042)+fold.gr*.097);
            float spines=smoothstep(.27,.64,foldsFar.r+.33*(scrub.g-.5)+.32*(foldsFar.g-.5)+.54*ridge);
            float ravines=smoothstep(.27,.69,flowArea-.55*ridge+.42*(wash.r-.5));
            float roughnessFar=clamp(.19*(spines-.53)-.155*ravines+.36*(foldsFar.g-.5)+
                .31*(scrub.g-.5)+.29*(scatter.b-.5)+.18*(scatter.g-.5),-.38,.26);
            float hills=smoothstep(1.1,4.8,length(vViewPosition))*(1.-ocean);
            float canopyBand=smoothstep(.21,.68,foldsFar.g+.38*(scrub.r-.5)+.16*ravines);
            vec3 farTint=mix(vec3(.82,.751,.655),vec3(.535,.634,.606),canopyBand);
            gl_FragColor.rgb*=mix(vec3(1.),farTint,hills*(.67+.24*exposed));
            gl_FragColor.rgb*=1.+highland*roughnessFar*vec3(.83,.81,.66);
        `)},r.customProgramCacheKey=()=>e?"closeLand":"regionLand",Oc(kc(r,"surfacePosition.xz"),!0)}function X3(){let i=new Rt,e=vt(448),t=[[-.94,-.21],[-.46,-.56],[.72,-.48],[1,-.08],[.64,.49],[-.68,.58]],n;for(let[r,s,a]of[[-1.25,1.31,.15],[.18,1,.48],[.27,.84,.34],[.39,.91,.74],[.72,.68,.94]]){let o=t.map(([c,d])=>[c*s+.072*e(),r+c*.146+e()*.104,d*s+.1*e()]),l=Pt(16777215,a);if(n)for(let c=0;c<6;c++){let d=(c+1)%6;i.face(n[c],o[c],o[d],n[d],Pt(l,.77+e()*.31))}n=o}for(let r=0;r<6;r++)i.face(n[r],[.22,.91,.04],n[(r+1)%6],null,Pt(16777215,.91+e()*.23));return i.geometry(!1)}function G3(){let i=new Rt;for(let e=0;e<3;e++){let t=2.39996*e,n=Math.cos(t),r=Math.sin(t),s=(l,c)=>[l*n+.34*c*r,c-.33,-l*r+.34*c*n],a=i.pos.length/3,o=Fn(e===1?4:1+e);for(let[l,c]of[[-1,0],[1,0],[1,1],[-1,1]]){let d=s(l,c*1.2);i.vert(d,[o[l+1],o[2*c+1]],Pt(16777215,c?1.15:.22),[d[0]*.8,.15+c,d[2]*.8])}i.index.push(a,a+1,a+2,a,a+2,a+3)}return i.geometry(!1)}var sh=[7435849,7501900,8620124,5860419,5857602,8288851,6057288];function ah(i,e,t,n,r){nh(i);let s=G3(),a=za(Rn,!1,!0),o=X3(),l=new di({vertexColors:!0,roughness:.91,side:Lt});l.onBeforeCompile=p=>{p.uniforms.grain={value:Br()},p.fragmentShader=`uniform sampler2D grain;
`+p.fragmentShader.replace("#include <color_fragment>",`
            #include <color_fragment>
            vec3 p=(cameraPosition-vViewPosition*mat3(viewMatrix))*1000.;
            vec2 section=vec2(p.x+p.z*.58,p.y+.14*p.x-.09*p.z);
            vec4 fleck=texture2D(grain,section*vec2(.061,.29));
            vec4 sand=texture2D(grain,p.xz*.174+p.y*.09);
            float vein=smoothstep(.46,.61,fleck.r+.21*(sand.g-.5));
            diffuseColor.rgb*=mix(vec3(.53,.43,.36),vec3(1.13,1.08,1.),vein)*(.58+.66*sand.g+.24*fleck.b);
        `)};let c=new Ut,d=new Ye,u=new Map,f=(p,b,g,y,P,S,w)=>{r.push([p,b,y,0,g*.92,0]);let T=Math.floor(p/505)*512+Math.floor(b/505);u.has(T)||u.set(T,[[],[]]),u.get(T)[+S].push(p*.001-16.16,t(p,b)-(S?y*32e-5:0),b*.001-16.16,g*.001,y*.001,g*.001*(.52+.51*P()),S?w:P()*wt,S?11046002:sh[Math.floor(P()*sh.length)],.72+P()*.66)};for(let p of e){if(p.n!==2020)continue;let b=p.r,g=b+1,y=p.n/b,P=p.heights,S=vt(tn(p.x,p.z));for(let w=1;w<b;w++)for(let T=1;T<b;T++){let M=T+w*g,_=(P[M+1]-P[M-1])/(64*y),E=(P[M+g]-P[M-g])/(64*y),q=_*_+E*E;if(q<.021||P[M]<710)continue;let Z=p.x+y*(T+S()-.5),L=p.z+y*(w+S()-.5),D=Math.sin(.023*Z-.011*L+Math.sin(.044*L))*.19+Math.sin(.061*L+.027*Z)*.13+E*.4;if(S()>(Math.min(.94,.18+q*3.7)+D)*(n?.74:.93))continue;let O=Math.sin(.085*P[M]/32+.017*Z-.011*L);if(q>.17&&S()<.085+Math.min(.46,q*.58)+.21*O){let W=Math.atan2(_,E),j=1/Math.sqrt(q),se=1.19+S()*2.74,le=1+Math.floor(S()*3);for(let ce=0;ce<le;ce++){let qe=(ce-(le-1)*.5)*se*1.09,He=se*(.57+.57*S());f(Z+qe*E*j,L-qe*_*j,He,He*(.34+.38*S()),S,!0,W+.72*(S()-.5))}continue}let N=3+Math.floor(S()*5);for(let W=0;W<N;W++){let j=S()*wt,se=W?1+S()*5.6:0,le=1.04+S()**1.18*3.12;f(Z+Math.cos(j)*se,L+Math.sin(j)*se,le,le*(.48+S()*.46),S,!1)}}}let h=[];for(let[p,b]of u)for(let g=0;g<2;g++){let y=b[g];if(!y.length)continue;let P=new Nn(g?o:s,g?l:a,y.length/9);for(let S=0;S<y.length;S+=9)c.position.fromArray(y,S),c.scale.fromArray(y,S+3),c.rotation.y=y[S+6],g?(c.rotation.order="YXZ",c.rotation.x=(y[S+8]-.78)*-.39,c.rotation.z=Math.sin(y[S+6]*11)*.185):c.rotation.x=c.rotation.z=0,c.updateMatrix(),P.setMatrixAt(S/9,c.matrix),P.setColorAt(S/9,d.setHex(y[S+7]).multiplyScalar(y[S+8]));P.computeBoundingSphere(),P.receiveShadow=!0,P.matrixAutoUpdate=!1,i.add(P),h.push(P)}let v=-100,x=0,m=0;return(p,b)=>{if(!(Math.abs(v-p.x)+Math.abs(x-p.z)<.08&&Math.abs(m-b)<.1)){v=p.x,x=p.z,m=b;for(let g of h){let y=g.boundingSphere;g.visible=b<1.45&&y.center.distanceToSquared(p)<(y.radius+2.35)**2}}}}var Ls=Math.PI/180,W3=Date.UTC(2027,1,21,14,30);function oh(i,e,t,n){let r=((1377+i)*360/8192-180)*Ls,s=Math.atan(Math.sinh(Math.PI*(1-(3258+e)/4096))),a=(W3+t*1e3)/864e5-10957.5,o=(357.529+.98560028*a)*Ls,l=(280.459+.98564736*a+1.915*Math.sin(o)+.02*Math.sin(2*o))*Ls,c=(23.439-36e-8*a)*Ls,d=Math.atan2(Math.cos(c)*Math.sin(l),Math.cos(l)),u=Math.asin(Math.sin(c)*Math.sin(l)),f=(280.46061837+360.98564736629*a)*Ls+r-d,h=Math.cos(u)*Math.cos(f),v=Math.sin(u);return n.set(-Math.cos(u)*Math.sin(f),h*Math.cos(s)+v*Math.sin(s),h*Math.sin(s)-v*Math.cos(s)).normalize(),Math.asin(n.y)/Ls}function ch(i){let e=Math.floor(i/60)+390;return(Math.floor(e/60)%12||12)+":"+String(e%60).padStart(2,"0")+(e>=720?" PM":" AM")}var lh=atob("9T//v///8vPv/6////////8o//v///L+//P////0//xF/1/58v//T/////+X+v98j/////h4/8//9P//P/7x8//2b//0///f////8vj3///////f//H/3//////5my+fL2b////9NPPz//n///////+P//+OX/////al//+/9P///4+f//Or////+v8v/6/////8//348///U//43+/ff///8v6v///v/zH///7+b///8e/////y+f9P//////////////T/+Y9J/x/9////z/v//4///zn///v//w09+N8///9///n///j/dt7/L6/y///////0////kV////+v7///vzb/8v//ny/R/9j/////z9/8/7///v////9v+veST3/6kr+c/2//8vwv//f///2j/z8pT/8//3/P+m////L/+P/9+x//+Pf////P/5v//8//////9f//v5tPF/v/9///X/9f///P7//vb//4n5//+/n//8/7///89v/z///4///1///7///7+SNf+f9U////b//5z/9/9P38//b/+m/4//+d//v///9Wn///+1+B/vVvHy///8//P/Hyv/////+//2///4///f/////+n/b///P/Lx///////+///y////zx8vb88vZBH/7///+vv//5///6///1//8f/8//n///xf/6/29v8f/3v/z/UV/8///1///4X8/0j//5/0P//+/5/f//////8v/3//3P9v/7L///qf//9v/6/6////NPGv//j//////P//+P////n6//83r//0//bz//9//P//+f//8P////nf9v//////X///////////9f/0///+//r4r/+fzP/6//r//1/2//D///////////9fz2b/X///+P//rz/r/2//v/////8////99/Z/z/v6///////tL//48///r/////9/n//v/////0////7+9vL//6///+/0//////////Vv///+////+f/////4//9e///z+v//6v2//f/26vL//5////n/T/z//////5//j7NP/////9/2b//y9vj/8t9v//+PP/X//2z/9///b//////f//5P+7///////Pv/////+/j///////+///+f/7////+v//z//P/5///89/+P/++P/v/8//r///j/8b//+v8//4zv/z3/X69P/P//a/v///z/////////R////////////////5//+///////////3///+v//////////////////////+f///////+////8fb/////+v////L//////////6///////y////r/37L/////+Pf///////+/4jf+/z/2///4/////+v7///3////////////////////////8v////T/b///r/////////+/z7///////////1//////3//4///1///3/5///////6//X//////////////9///////7/8/P///8///v3/////////9f+//////+////////////////r1//P0/////z///////////////////2//f/////L///+///z/////////////////////////////+Z////////z/9W///P////9//////z/a/////////4/1/////0/////0////n///9vr//////////7r////f//+P+f/////5/////y/////////////z///yP/////8P///+/+b///j/n//49E////+v//////////n////8j///n//6//7//N//////////3////////3//3//0//////b//+///8//////+N//////L/8v//9vr///+T/2//9P////j////9//7//4/4r//3//////+P///////////4//75////////r3/1///0p/////+f+v+/////8v//////////b6//3//////////////3///7//T/+v///////1/6///4///y7///T3+v//r///P/Lf///2//////r/T/////9///n/////////80/////////wP///////+f//P////y///////////////////6////fz///1///////v//9v+v///////////5//j/8/L/////////j///////L//////0/4////7///P/////////n/+fz////////////////7////X///vv/////P/5//////L///L///////////////r/////T9//8v/////P//9fv//8b///////////D//f//+///////////////9/z/f///rpv/+v//3//////+///////////y/////////4/f//////+///////9v+////8n//////zX/r//////7//+C//89/////v////////n//////9////r/n/X/L///////r//////8///+P//////3+P/+///+/P/+P//////8/3/////////3///z//////b//+///////////y//7////28/zfr//1/////////7/8//v+L6///U///////////////y////////9///9///////3/////////r/9v/5//////////8//y///8///9///938//9f///////4v///f/////////////////r///8///////////////////L///L++Pv/////////z///nf////////////////+f/+////////b////3X////0T///7/v//z//9///////8f////////7/9v//////////////f/////////z0//////////////////b///f//3//////n/3/X/////////v///f/+h//////r/+f/////////x//L/b0//f/8v9u/////v/////////++v///////////4////////////////////////////////X///X0//9fn1/8s+//////n//////2///////z9m///////f///z/+lf/////////////P//8q////f///////////363////6//////30b6/vP/////j/////9P//////////////U//w/////2//////Uf//D///30///6j/kv//9P+f////////+P////////+/L///9f//9/////z/95///////////////////6//////////+fv/r/////9v///////v/////f///19vX///P/b///+Pv/////////9/////9v//+vj////////3+///9/H/////////8///z/9//////9/////////L////////z//v///y////f///////9a/f//f//////////1r/z/SP/7///v9v7/+M///////z//////r////P/7////////z///z2//////qP////+P///////3///3/x//////r7D///M//////////v////////////+v//3///2//+/0////3//4//7///9vj///////L//////1///O/z///v////+f/1///////2+W/2///////////////P///9Ky///v8v/03//1/v/1/z////7/////z////0/////////H/////f/////////y//////////////////////X/+P////8///////////////n/////8///P//+//////7/3/////z6////8v/////v/x//j/8+/2/z//////////n//f//+P///Pf/////9fz2/1////9S///7+f/////////////////P/18fn/////////////9/3//f////3//7///8///////////9/y/////////z//I///T////////////////8/P//////+v/w////////T/9/z///P/j//0//////////////fz////////z////////4+v///P/8///////////////3L////fH1///8P+//j////////////+//////9v///z///////////0//////9///f////////////1////+///+v////+//5//////7/////+////78v////+v/5//////H//////////////////////8///////////f///0///y3//3//9v//9////6////7///T/7//3////////P///////////////////////+RNvyv8///+v/z//ev////////P/9f///y//////H///+v/////////6j/////9v///3///////0////8i9v///f//9P/4////////////9Zb//9P//f//////////j//z////b79v//+P/PL///b//////////8////////9f///////////5/6////////////kvLJ//T/f9/7+/X/Lxb0/////U////////1P///+//bvZ////7by//9///X/938v///8/////3v1//rP//P8+v+f/4/J/y//4vZc/6+h///////N/////P/N/P9v/7r/2/9P///6//T/L/tf/8//f//5X/9P///7/f33T////1/z/2//X/////9P////+fT//0////L5av//j////y+JM//69S/9/////6+P//qe//GfI0//WEX9D/5Pj5/9///6dP////8/8f8v+/T//////v9v///635j/5/93X///P/X6/5///////L////+f7/9///P//f/y/wf//8/5/f////LF/8///1/2///1///7/////5//////r///////L/////r//////9//9v//z//z///4/////1/0////////////819v////8vr/8v////3/v/////3wX////0////+P//////+//6P///95//78/9/v8//p//////NPT//xH/X///3////1////+P///2//v///9V///////P//+//5//98//b//7/7/6//35////////9/Tw/2n//TuvX/X////////3D/////0/9//////79G9/////T///+b//9v//z///z/9f39///0////7/9//lr/f3///78w/////v8///b////+n////////4//////////r3+v///08v///z9//2L//z7//E/7///y+/r////////5/f9v9UT///+f/3///9//8v/P//X/////Jz///P/////4/v+/J0X6/v/////1//f/////////8//////4//8//4//P5////Tv///7/4r9///////y/z/////18vb/P//2/////zX/n9/////6T/f7j4//////////9f9P/1n/8vXy9f/09f+////////z//b/v/b/nz/4+f///4///5n/+///n/////qv//////P//////////////7/9//b/H//9r/9Pf/////T/n//6////8f+PP///t/X//D////////n//////////6/1z/////9f/////////////f//b////f/9///f////9f///////3////9v+Pcv//r///r///EP//fx//1/////+PP/b/P3n///////30/v7///9b////P/b////1//8fv///z////7////////+/X/////////v/M/+f+v//+v////////f0////X//9//+v/y/8v/////+v/zr/f////9lv//////////////////9v///0X0//+f/7r/////T33//////0//3///z/+/X+cv9lb///////+vP///9////8////X6//L///T////1////8/H////1///////yP///9fX////y//hfbvgf+f//9v3/r//+/yiP///69E+f//T/+1///2/////P////////b/L/b/+P//L//////5//vz/9/3//9P//j///+o//+f/6///z////pt////L////+S/Zb////b/8fv/z//7qvevcv/1j/9Dr//y/x7///b/X/H/v67H9M/0r/d/b/8f/6n/z48f//9Pf2/////99/0v/29PT/9T//y/L/////f/v/j/9c//Oc//+v8T+PpP/v//j/IVb5///z/2N/+J/4/6vvlf/zP/8/f/hP//9P//ox+v/b933/8WlJf///+L+/P9//8399//f//2//b/z/z/hl/7H8xfPmrq//f/H/8P//X6r6/+/zU/++///09tXP3//P8ksP8l9lps//////////v//2/2Pvf4P/n9r/O/FP+vf/Jj8v/hdP//8vL//0j3j/8X/5j4T4/xD+df/58fv/+E9Poq/0rz8fpH9f8s/w91L8X/dP9f///z/2/yBE/z/P//v8Wq9P//Gd///wp/8v//Gf///8tf/////uf/T/xPQ1/5+f//yLt//v+EIh//t/v/9vz/VP//+f//9/r/+K////8uqf/////2l/////fP//8h////n/hT/x3/cE/8jv9I9Fv//0//8/X+b/X/+P//348P82///8////8v+P9////////79f////5f+F5dD/+v//av//9v/7b//y3/8/9PX/Hf95al//P/r/90/6f389zx/P/2//v//+/39vj/r/P+/7/////4////9o+f+t+P//VmQf/x72T39Pb6j6+Y33///x+N/5///w//8//vn/jziP/19/8m+/+P7//Ov/9f/veP//+P////n/+4H19//+/3///v/v2N//n/Xy8/z/+/8z8v//378vX////98vav//z/+/+HP/+viKjyrP9//y+C/3H//8//8v//+sKffwZ//0///2//+R8/2P/0/890Sl/1Xq//fDnp/F+Xb13//5//r3//b/tYKQ/6/6/2///06o/2//+Y//oZ8//P//r/3j+/rfb1//5///8v////fm/1j/21r49xD/8b//X/X99OT/////OnfxP/f/i/Hzn3L98p/03/T/8P//+W/f/+//5iYf/78i+/8fVqPrr/ef7///j4f/8pmP/0ov+P/2EPP0///2iP8fH2//+P9f9P9f/8/z///////09Pv1/////3n/+P7y//fv/////P//9D8v3///8/c7/v/5jy///vz//y////9f/vz/ZK/8Lv//f0+c/////37/D09j//5fH9uk//RWT/o0/08/+Tf//D///f+PP+n69H9f//+v/////1/7TP//Sfkf+//+///xr/9/P7////LY/0T///9r//L///L6zPPy9/i/3////yT/k+b/9P///4R///c/+0///60zL///9P/x///2/9v5f3//b7iq+/n5r/rwH1+P//X7D/b6j4//2U//j/////0v9O/8/9/2Y48Pjy9/ny/0df//k//P//7/////f///9f8vLw//8u+fn/eV9v//nz/xf/r/nGlpf/758s//X//3/////////P//////P//2D/T//6/4/////27y////8vUFb/9PT/dv+U//n///+/g/n3/3//j//x/y/19a//+Z9a/+/v9K+/+E+E99/751n/9fD///8/T7P/f/T2Py//Cdf19/Fx/vX4/3/W8/Hy/3Nv/96f+z9/+c//e7T1+P/yT//1Ro9H9V//JE//f//3/Dn+/0/1Bv+f/2vi0WQjpfz/P+P/T/88/yVvIBT//xLyPfFP/D//WLP/f2T/8/b0lP////Qy/7qf8z/bhT/x/x9S9fbxVE9I9f3/X//vT/f///f/NPpP9E7/7/az/05bkj5//0z+/2+DFbBVH/X/3/lfMxev//////T1T/bPNfczRf//4+/2+xP/8vT09f/PovCPK/o/jh9o8vY//59ce5w1X///RH3/xv9vQf/z/pT/+W//V//oj/9YPzUv//NG9E86Sf2fKP+vQ+7z/xz3lq/v/Lny/59JPb//jy////5y8v//EjMfj/P4r+//9Ngf//f+9C9L//oyL6X2958vL/DLOPX69PR/sv/99Xf1P//vVPM/HwyvWfj7719zf/z+9Sn7sf2R//9vGQ+i38T/8v/z8/I2//9vL8FvM/9n/2/+0v/3I/N4tfZPP////1/1KfP+z78v4w/ycf///4+qeL8/4vLyuvlPx/d0T49Z/7//R19/h5+f////8f1i///1//2f/2/09g//VzZD85pvIx8jp28PP/T/X//y7/8vbET/Ov///f/975/eZvz/+//aGL+f+CX7//2P//Sf/036//z/iv//bU9D5S9g9P5scqR/r//3fmA+h/9fX04ltajy/PN4P/8i+Y8o9f/88fD/o/P/b//y/98v/////4/v//+fd8/i//nTUy/l/2//////+f/y/Pp2/2X///3//2f//v//Xz/8Vz//X/+f/3//+/j/T4//Wf/3//8tT/bP//85/v+v+JDf////Pf////T///L//v///7J/////z////2+P/5/v////v//7+093+v8faP///8T//+///o//Py//+Jn//f1X//f//6+v+f//8/b///Ovj/zy/3//f/////f/9KL/n/v///Xz/7+//1////////kv+/8v+f/93/+4/7p/+P//2M////7/mf//r1+3TzT/////8U//7//0//z3/w/////8//Jfb///+pv///5I/6//Ty/1//f///b/xP//9C//////9PT0/z9v9v////L/n//x//n1/f//ol//aP/5//r/FWPz/Sx//2+k/59///X///D/v////////y/a//9/8v/0/////f///////4/w9jT///r/8//y/fn4X//6//EfL3//X8++8v//7/////M///33j2//KsX2//+vL9/3/z//+I//+Z+1+f/fj//P/1////8vb///n//////////z8/////////X///+0///6////5y//9fT///+v/8////D/gP/+//+k/x/y/3T/////9vn//2r/4P4u9P//8/f2/7/39qEk9J/yX7rldf/8//ny//+H+PLI9f+b//7/9fv/9/ny+O/P/yP/LD9PX//y/5//bx9P//f/8/////+G/z9L+f3/90+v//+7Eir0Uf/CL/9f//mf//L/v/+/3y9P8zJkX18f/9//X/r/T/////n/D/3/kv/y/09v+vX1zynv9f8/b/8vfv+P/x/+//9v/3/0r23///+v+/Qvr////v+R+P/2M/nS//9f9TVr//L1/1L//6/PT/T5Zfj03///9fMv+bf///f7L///lpL//v38/8//IFX58/+f/Dyf9Sn9X6/28v8b/68/b///9f//+P+j9s//b/3/j/n//+Lw//8X9y+P8z////72Ofz/X/nf//+F/1Py3/Oyv/L3+a////9p///vUf+K/v8e/29f8vf2T////80f/y9vLypv/w///z78/58/T9/29+n/Wf5/9E9f8O8hFw//L/////ry93z1X/L/v+/+//ab////L3+Z//j2//9E//n0+fz8///5/8X0/6/VL5arz/OV+fnx////z/X/x3/4xC//+f/////7gF/39/3/r/H1/Q+7/6I/9v1P//X3TfZm+PFCKLr+//v///+/JV///PSPX////3/y/2+v/vfzzz//+VrzP3/yrLf///X//2//////z//4T/pWHx9jMd8vaVr2//j3Xx/2/q///9OfX/g/w0///P+/+cf//0VY//BF/4/8/P+Pb+/x/GuMdv9fRPjP//Ty//uObx+cH2//1/qfvf///9z1///y9W/6OsnjXfT////v//+//////Pnxv///b/X///CK/fNjq1OX+rQv///r//+frvf/T/CP/8X//y/6//j/////T///X/+v//9rv/7//z91+6L/ivL1//9J/////2+v/9//d1Wvpf/0//8j//H/zPZP/////e+v//f/Wm/////9lv3//0P8////+P3/9/T//9E2/8/6f/Px/zwP9f/28v8fZq/4/Pb2rz80//j//x//ip//Qv/Rf/f3///3cv9g/b///P///0TP/w////3/X/9P9P//n+/1f/v///P/8584/+/yT//un/+fur//m//////5/////1+/9l9P/Rf/z///+M9PO//P6PNPRn+L7vdfr49f8vX/0/7z+UT/TyOP//+f/x//7/r//z+v/+l/9P8///TP9VPz//+f//dv//////OP/5//n/f49///bv/v9f+nK3n4X//v//If8/L5+f/+n38n8/n2Jvf/+P9t9PT/8THcHw////T19v//+z//8y9PhP/Phv3y9U//9Pr//49zn/9/cD8M8v7y/7j/+fT/LF//H7nz/8f/pD/yr3tP9Y8i+E8/L///H1T///6v///vX38v//Lzb//+///n+k//T8/+/53/n/9y86f//s//869Av4f/L/n0/+T/mjkPUy/r/PXPRf9p9fP9/vkl9WT/b/8r8/+f/rOM/1uC///faSL/lP////v/r88P5P/yZ9/G////r/bzT/j/z1E//////8//3///z/////////+P////X//z/////////////////////z////////////////////+f///2//+G///P///////////+9P////////9////+//////b//////////7+/////j/f///////r0//X///n////////3////9v//////f/P/Iv///f///1/f///0+f/y////X///////n4//z////3/3/////////////////1//3////////9/5//L////P/n//hf///y////////8vL9////8///P/+v9/n1/6////v//0/////////6+v////+f///7//b1v//////////1//////////////8v9v////////b////y////////9v3///T///f//////////////+//+///////p//f/////7//////////b//9////////n/3////f//////////z/9////3//8v//+//7//9P/////5n///9P7/L/////////K/7/////9P////////+f8v///////z////////////////z////w/////9///////////////////////7///////////z//zm+/////T///n///pU//XP////P8//////+/iP//////n////yf///////X////fJv/07/X1n9/z///z//////r////0////////+v//8tn/b/////////////////////9P//////v//////////6/////P////////////+///9///////////8//4979vL//y////8p/////////////////2/////4/5///4////////H///////y6///////7//Wf/18//1T///////9P//L5X//1+//x/09PH///////////+X//j/////j/8v/////////0f/////////Ty/7///////v//dL////z////////////////1Y////////3j/////T///b///////////b/+v/v6f//////////L///8///////8/86////////X/////v///f//////3/6////////X////9/////1/f78///////n8/n//3///7//////////5f9/9P//////////X/9/////j///+P//////yv//r//////59P///////////////3//////////9P/v////f/r/9P/2////9//vLv/8////////r///9v////v///P///////////3//+/////5//////9d///////y//////////////////////////////////9/////j///T77//8///////7//P//////p9P////T///8/+s////////////r/////r///+f////T///8/r/8q//3//6////////v/+///////////////z//////P/////z/fr///////f/P/9//////////6///P/////z////////sv/////8////cf/5/////0//2Pv1//////////////////j////////////v////9PP/f/8v////////9v8f/3///57////f//////+v//8v//////9/////////////j/9v/49///P/////r////////zr/////9k//////+P3////1////9P/4////////////f/+K9P///////v/xz//////y/y/////1T/////+P////L///b////////78v///////////0//////////9Pr/////7////////39v////8//////////1////+v//////////X///////////P////////69f////v///n4//////P/n/+f/y9P//z//18y////////////////////+/////v/////X//f+//0////////////9////////3//////8v////8f//////3/////////P///////////////3/////f///9q+////////////2//+f//////////+v///f//r//y+P//qP//+y/9////efP/////////////////n////8+P//+f//9P////////////////L/8v/P////P6////v/T//////4/1///////////////z//z/v//////2//////////T///////8v////vzb//7/+//////Kv/////7n/////b6v/////+v////9f//////r////0//xf///4////pv/2///f/////4//8////////////7//////n//4//VPf///////////9////1//////////////9v///////17/v/////////+//////////////z//j//////1X///////3///////////////3////0+///v////fz/v////7//b//5///2////L//v/f//+v///////v+v///////s//+v+P/////////9////N////4/////////3//f/9///////+v//tv/48PX//z//////////X///////9P//2v//7/+P///////+/3/////////////////////////2///////1//9z8/////9f8f//L/////b///+v////T/f/////+v/7jf////j/////7/Tx//////////////n////4//////8////3///////1/f/////5/5////////3//+/9//n/////9Y/////1T2//9M/4/6///////////8///9/////z/////////3////+//////4//////f/////8v//9f//////////////////////9P/////f//////L////59v/////z/++P/////////x/////////4//f///5f//////tf//+m//////r/////83////////////////////9P///5///////////////////9/////3//P//y/3///y//9f//T/9/3/////////9/L/aQ////f/v/////////93/P///0//////9v9+////z//////+/////5hM//////////////D////y///////////////////////////f//z/+/j/////////+P///////+//z////4//////////9////0///////////////////////vv//1//v///b///7y//////z///////r//0/////8//8v//////////f///////f//////6////////////////////3////////+//v871/////z//Jv////ef///////4////b3////b/////////r///9N//go/////////////2/0//3///////8T///0//9f/2////v0n/9f//////////9v//3//////3///y///P////9/////////X/b/D///z3//v////2//////z///T/////////////////+/+v/////8//+f////////P/9P/1///7//9f////////X/j/////n///////////9P/////2/8///6///////////48///////z//P//n6//////////////kf//9v/////9////T///////z/////////b///8///////n/8/////8///L/f////P7//1//9P//////////////////////L6///2////////8///l/j//////7/////+//////////+P9f///////////////v//7//3////b////v///2/////9////z///////////////T/9P/////////////////////////////9//////v//////////////9/////////////////0///////////////+///3////9v/////////////////////8/28kWxf2p2/3z4Zi//9/N0//Vv//+/L7j1/zgTL/z//+bM8XP6GFr0QvZG+Ek2r/j8wvPxP4lqY/n//5/83Emibx/z9P/58nXKFO/x/P/i//JPj/+f8Dgv/2X6+f7//P4m//z/k/c0ijv08/qq+Vh/dPNZ//AXnzz9//rz8y/2N/97//Lf/tL//lMTP/8lQkS/P9/xL6Ry/6eDTLb5//tDMf9aTkSf/0////VM+PR1P/z/g1u4j17z98/+/88vj//v/2wj9J8/r/9sb/X39F+8RTL/8Yiv+v0j8liG/Pb8VidSR/WSNB//VS9/L/8j/58oWf8/7zv/LH/59POv9Y//SBX1OG/6/z/mSFUqT/L/TPz//4f6YWdN/0Q1n6JF8z9a8++68vN/MyNv/7/y8vD29P//0y//H/v6Pf9/v36y8j9X+fLO//0ULz9v9v///4/1H2Ui0/af5DT3n//9/f9P+Z+zYvXzvf3UUFfEE/ifv/o/r2Kis/X1Iv36/P7/3PH9B3P//xTZr/Jf8fUYZsL3Y3//H1Nb6D9OP7uXMV/OWnX/JP9fz6////8/JyD/n893svnylz9fja93//rlvz9bT/L/wvX//Y9+j5kPTfMXX/8WPxX/////dv9b/9fxl7V1dvbb/z+vR8j/nwwvtP/83732zz9+30xfuoOf0/+h8080X/aERR22IC+hr09kv/9PKja3eP899/7+//iUPod2P/+oqxsz7//v/4Nh8l+JnyjyK1b/JO/mvz//9AT/9S9x8m9WEvi2/2LyL/+h/7z3MoX1//xSY/L6/yY1yVcc/29YL//zg//2/f9fT3ld/xP/809WL/0v82oXZhGj8bn4vTSM75jy9P+/0v/2aTmEv2/fqP//ijyFj/8W87aONB/08k8f9/L2Rzgnr/VE9bUh/qVTiJJDZ/Rj2//6P1RUSD9fZPVvyu/dz8Pv9/fyVI/M1PTvRfb7d+Wd/1Rv9m+u/58/fy/01vy7+fT/5v9pSPPPds/H/zb/9s8a4//1a4qR5DHmYzT/9mdBl/aGv/h/3/f2/zcfIvjIfvi/0//3tfa8u5/99vVjWPJ/L0RSavL0t/n9v5KPyPX/WnKZQfpBgZ7/f/P5/4P//P/9Mf//n48zz/zzH/8/qf//Y/ZP//4T9///Zi9P80/0Wvn/PG/GH/XGD4+4/7S/H/5f/zP01P+P/yLyH/L73/FP//38vIJPz5Pysw//kq//jw//9y/I//Qf/PH/VfMU/3//B1//gk/2RPO/nz8/Ev/7+X9vWf/1b/X42z//7z//O/Q/n49vKfH1//df8f///4//qzg/PyN4kvH/f2rn/3+8//Vff/b/nZCGEv/y+P////Yda89d//+Y/+gi+PSLzz9v/y//WB3/X/+fOfbGTx8r/2j/H/P6L/b/4P//b//0////7/X/+J5j//efgv/5//FfsZ9Wv09PJP8U9vC1VP/xRP+G//Xvv///+Pn/9l/3j////x+pz7/zX9Qvny/y////95L////6P/+E/z/8/0/4kF/UZQV69v/17x7/9PDj//9Pb//89S/5H//2e//Q+C8v7P/3fxH1nfsvTX/T/yDz/z9P8k+W////8/B/r/oystoj//X/QvT9/1Mv///1//n2//vQP4////9N+Uiuj0r/5v+EP5mJL/////+Z/xf7/v+t9P/4H/mGY3a1/1fj//f/Qj//K3//CPT/nzr/XP8y//8f+//5b1/1//2P/3b/L///GfQ/8Ys/+o8v8/+oT/T/L/b2Uofy9f9KX/P4RP//85jwkv//9v//Nf95U43/j/nz9/9sOv1v/+/9//9iH68/Dz+UT7+vP//P8v8f/1MfRf3y/1/3L4p//8//9/L/z//3zy/2E2Lzf/p2/0H///wjZC9P/z//bV/57Pv/35r/8iaH8PKC/28fL/6M//f//w90kl/38b//pP//wf/f//L/CKL/ZfNfH4X//0r5n/G/37P/Evqb/3///z/7l/X9///0/////////9/9X//////1ZP/////////6////8l/////58v/28t3/////////f///f4+P+6//b///////////////L////////////////9///+////////3///////3/+//////4////////X/////X/93/////0////n///////////9f//+/+P///////y//3///7///8////////z7/////////////r///+v//L//////P9f/////y/0//6/T59//////8X/+k//9Pb/8v//+I+Pr//9////////////7///K/////P////3/0//////f5L////////////////8/4/7L/////////7/////////////////////+f///////v//+P////+m/////f/////3//r//////0/y/y9L//r////5///////v//9fr//+///f/z///6///////6//z///////n///3///LzDv/+///6/fb/0///////z//////3P////88////////9//////8v/////1//////X28v////////+T/0///P+b3/////L//6//wo/////y/5/0///////5n/b/////7//////////////////2//R//////////2//////r/X///Pf//r//y8f////+P/////zT1////9P////j3hv//9///9P////H0//////f/Sf//T//0//j/f/////j///////////b1jvby//9/+P////f/+h///6//Z/j6//////b///////b///9f////+f//////////////L//3r9+//3///5////d//1//////H///L/////7/////9v///////////////P/6///b/8b9//9v////////////+n//+P+U/2//v4///////3/////v////P////x///////////0////+v/0////8v/1/v////9P////9f9vn///+P+6////////////z/////v//z//8/3////////////1///P///2/////5/5////////Ef//////Wv8z+v/////v8/+vT/////V//tn/////L///9v//////b/+P////xv///////yT//////7j/////////////X2//9v9v////+P/1////X1//z/////r//z/y/4//////8//1P2////////9P/////0+/X//4///////////////8////X//1j/b7r5X1//b/H/////+/+P//9P//E//////6+f1HT///7////7/z/////7////b4/5/7+vb///////////+///Jf/0//b//1//v////5P//8////n//2L/X5/0////////z+///P+E+f7////v798///D/r/////9f/////////6j/T///z///3/rf+S//L//0/////////0//j//1////8/7//P+P///7n///////////9P/z/////5//9u7///+fXl9l///P/////+/v//P/////9n/z//+L//9Pj89///8u///738///4///5/8///PL5///K/////////4///+////n/P//////zf//f+///8o+v////7//+//9f/////7///z//+/W+/09P/4+///f/+f//////////sf+//////////0/6r//////0L///r/T///////9I9f////+P/7/////f//86//+f/9/6+///8/////j/+f/2L///+8D///bzb/////////9g//////f1Ov9v//////H////////7+f+P/sf////y/////PRv//8ko////07///8v//H////////W//9///8P/2//P///8///z/Jf//////8fz//0////b//////1//+P//P/L4/////5/v//8f///6//7/v/X//1///v3//29P//+//////////////P////+P////////////+f///////////////////1///////y/23/+f9///////89/P+///P//7////////9C//////////+v/z//9f///4//////////////////n/f///L/////////z///////X//////f////////////////////////////+Z/////7//+P//3//fjf8v3//P//T//////////////////////////6/3///z9///3/3///////j////////3//r//P///2Ty////9j///9//aV//////bP////3/9j/6////9P/6//P4/////+z28f////////////////2f/////////9/P7+/////////89f////9v//////Wf/f7/9P9f/6//////b/+/7////P//v//////////////7//j///lv//+f7////y//b/////z3//8P////8v7P8/9i/1//9P//T/9f/////7//b88v//34L/8//8Ly9N///y//+/+P/////J+/9O///6//M+//9+gf//////////////+f////X////z/3/////6//pP//////f7n08v////9v///0/////4/1/9////+P////f//////5/////0//P///b//////y////ev///////6//////9P////////////////+v/////////6/y////////////K//+9v////9/////P//5+v///P////f//1//9v/////////P/////D///P/z///////////////////////////1/////////////////////////////////////////////////////x///4+v////+f//////////P////N///3//////+/////////8f/////////s9f/////59v/////////////////7n//9vP////+//////////9////////////9/////z9///2//////f/////f7////////////T/9f////////////////////+v//////+v/5////////////////+///////+P////////+P//////7//////////K//////////+vj6////T///////L///////////T////////////////////1//8v/////f////////X////f///7/1//9/9Y/fz////0////+P/////////////////////5///////////////////8/4/6/0//////7///////6v+z//j///+P///////9/3//////////n//////y+//f////////////////b//////5////9P////////////////b/////////////b4//9/////n////////////////9///2////v///+v///v/////P+f//////////////////////////////L////3/7//7/////+////////+/4///////r//z///9/8v/////////////P///////5//9//////////2//////8/////////nv/////4///28v///////1X///////8v/////////////4//////////////////////////////////////////n//f///////////3//+v////////8u//z/r///////v////7////P/////////8/////////////T///+v////T//////////////////f////////////P//4//+/r////////fT//3////z//P//////r////////////////+/8///////////////////vz////8X//z///////v///////////////////1//////P//Y///s////+P//////j/+P////8k/////////////////////5////L/+P/0////9f//////////////////+v//////v/+P///f//////9/////////////////////7//0X///8v9f/9/9////////////9z////////////////f//y////////////////////v///P////0///9//////Lf////////////////////////////n/v//////////////////////0////P///+f/v//////////////////7///+P///////////////////////////////8/P//////////////////9f//////////v//////////0////////////9f//////////////////9v//////////+//////9///8//////P//////7//////8vj///8v///////////////////////////////////////////////39v//////////////j///8f//////////f//////4/0/////////4/5///3////////////////b/9P////////////////////+/////////////////////////////////////////////////9P//////T/////T/////////8v///////////////Pf//////3//////////////////r////+/////P/////////7/z///////47///////////X////f/////////////////////9////////////////f/////////////3//f//////8v//////z///////9v//////////////////X//////2/+///////6//////////////+f///f////////H/////7//2//b///////////8v///f///////////////////y////////////////f//////////v//////////////////////////8v//////z////f9///////////T////0////////////////////n///////9///////v/z/+////////v//////////n////3///////7///////////////y//////////7/////j////////////////+T/////////////b///j///7/////////X/X///////////////8f//////////////////////////9v9P///z/5//////////9///////////////b///+F//////9/r///////9//2/////8/4////////////////////n/////////////9v//////////////////////////////n/9/////T/f/////////H//////////5///////////////6/////////////6+f///////////////////////9//n/////////////+//////////////////f/////////4///////////////////8/////////////////z//////L/////////////9v///+/////////2r///////////////b///////////7P/////////////////0////////////////////////////////////////////////////////H///////////////////////////9P///6////////////////8///////9f////////////////////////P///////////////////+f+///8/qf////X///////////////n///v///8v//////////////8/9f//////X//////////////6/////////3/4//3/////////9v///////y//////8b/9//+f//////////////+vn///+///+f///////////4////////r/////////////////////++//////z/8vP//////////////////////x//+P////////////v/////f///////////////////////9P//X///////////////3//0////+v////////f///////////////////8v/v////////n/////j///////j//59P//z//////////P//////+P//////////////////8f/////////////////////9////////r///////////////////////////////////////////////////////////9f//////////////f///////////34////////////////tf/////////////7///////////////////////3/////////f///9/+/////////////////////f/////v////////////////9P//9v//////////9v////////////////////r/9f+P///////z//////////////b////////f///2////////f///////////////j//////////////x/2b//////////////9////r/r/////+v////+P////////+v///////////2////////+P///////f///////y/////////////////+/////9////8v//////////P///////////f//////////9//////////////////////P//////////////5//////vP////////////b/7//////////////////////////////////////////////////////////////////8///////5/////////////////////fX//////7//////////////////////////////////r///////////+v////////////////////////////////8//3////////////////j/////////j///r///v/////////f///r/////////////////////9f/////////////////////////////z//////8f//9/////////////T///////////////////////8////////////////////7////////+/////b///////////X/////////8v///////////////////////////////////////////////3///5/////////////////////////////z/////////////9//////////////////////////////////////////+/////////////////////////////////////////9f///////////z////////////////////////////////////9f/////4////////////////////////////z/////////////////////////////////////////////////////////z/////////////z///////////////////////////////////////////////////////////9P/////////////////////1//////////////////////////////////////////////////////////8///////////////////////////////////////////////////////////X///v///////////////j////6////////////////////////////////////////////////////////////j///////////L///////////////////8v////////////v////////P///////////////////////////////////f/////////////////////////////////////////////////////y////////9///////////n/////////////////+v/////////z///////////+////T///////////////////////9Pv/////9P////////////////////////////j/////////////f83/////b/9///////8P////8v//////8/////+f/////////////f///9//////////////////////////////////////////////////////////////P/////9f//////////+Pz//z////////////////////////b///////+P/////////////////////////////////////////////////////////88///////OP/////8H////////5//////////////////b/3/////////z//////////4/////////////////////////////////////f////9//v////////////////////////////P//////////3////////9v///////////////////////2////////////////9P/P//b///////////////////////////////////////////////////D/////////9v/////9//////////////////////////////////X///////////////////////////////////////////////////////////////+v//////////X///T/9//////97z/7////Of//L///r8///////w////////////X//x+P//////////////////////3/r//7/////////////2//////////////////9f7/////3///////bP//////L/////9//////////2//+//////48/+P////////8/////+P+Pb//z///////////z////9f3///////r4/9b/////T////////39/3//////0r//1//////mf//////+/j////z//////////H/////T////////////a/2////////////////8f+E/////////3//T/3/T8/9////////////////f/+/9v//n////////f////b///////////////T//////////+/x/////8rvv////5///////////8/////3////K//v7////0/5/6//z//88f////+v/6////////D//2j//////3//9f/++f////////+f/////////1//////X03////+r///9Z/v///////5////7//x/2//////////v////////0/P/+8f//////f////3///5//L/////////n//+/////2////////r///v//2///z////////////////////////////n9Tf//P/+r/////////5/////3H3////Qv////////f///n///8fnf/6/4//////////f19//v///v//9P/////f////////T/z/////v/+P////f//////////y////+O///+/////////////9f/////j//7///P//////////////n////////////6//////////+P///6/yn4//////b/z////////////2/6/////+b/X3////////////3//1/////0//////+//////////////3//9f8///lP//////7////1/////////5////////T//////////////////////I////////+k///0//////9v//////9fv/////X//////1////+v/98f/P/y////8//z////////r///8v////////P/9v/0/z/////////////P///v/6////////+v////////8///////////////3////////5///////////////1+v+fc///////////9P////////f////P///6//9P////L////y///+/2///////6////X//4//////+///////r/+v///9////////////////////////v/gvr//0//////b/////+/v/+v///7///1/////3//8v/P///v/v+L+PX////0///6+P//X//1+/L/////////////n///r/1v/////z/6//v/9v////b/XvMP//v///f9//f///3///+v////////////T5//T6/2/3///y7f8v///1////////j/9f///x//h///n6////jP/y7//////Pj/////+v//8P///9////r3//L//////53/j//4///2//9///P/+f/0//70/4//9P/////2//+//+///1//b////23/v///v////4ePv//0mc9///+///b///+M//9Pr/////////mv//9//3///2//////b8/23s//////////T///////n/j6n/////////////3////x/////2//vf9/////+f/7z3//X62v////////82/////5/7//////+P////////+f//////n/9///r/+e+///b///by9fH/Uf/7//3+///yv///H/r//586/3////9v///f//T//f////////b4////+P/3X///rS//9f////v//////+///f//+Pz+//f////xX8/4////////96//+vj///m////6r28r9f////+Y////v//2////rf///6//////z/7///+///+/////////n///9f///730L+//+/b////////////6/58//+d//o///P/f//f+/////////5/////////0/////2b7//D/P//////////////z//////b/+f////8S//8f+k/x////r/////////////qf/f//Rf//////gf7/8yX/+7f/9P///////7+H///////y///0//////9P//////8/n//v//+/+f/9///////z/4/83///X/8///X/z////P////////38//////9P//////v////+//74//L///9v/+////T///H/D7///////6////9n/2///5/4/////7///f/P////////z///9fw/P//P//b/8v//+f/v1//2//////////P3//n/T97/7//P///////0////+k//9//6////X/v/L7X/54/w//r/9v//f/j////2df//K/b7////f2n+///////f///P/0j/8/8///9v////b/////v/8v//9///z/S////////3+PT///9v//////////+o//////n///+v//////z/v////8/////f////8p//////////////+PF//////1//n/9f////////+/////n////2//9R9/z////////////6//////////yP//8v///////7/////FP///L//4////9f////////L8/////////////////7///2//////9P//z////////////////////z/////59v3/////N/9/////////X////0////////////////+f/8/6/PP2+P/Pn////////98//////yr/+f/P//8f//////9f//+v////n///v//////////y///////v///2+f//z///////jVf///L//////7+v//N///+P/z//z+///P//////////H/37/0//v////3/6/2////V/9/n//z/88/X///8v//9f///23///////9/////////////X/////32//qu/59f+v//n//8/////////////////3////////////dM//8f///f//////b9/0//b//7/3////////H//////0v///////+//2+P////T/X//5////+G///5/////4//n///////+//7//9P/+////n//5/////////f//X///////////9PX///rP/3////r/9J/1/9////////////ri/+9v//////mtT//f3/X/X/f/9c/+9P///v///2///z/////1/9///8/7////////n//5//n///Sfz3/P///1///////7//+f/0////////9v9v////////////n/9//////////////////////z//Vf////////8///////////z///////////j4r////////////////////+//////////////9v////////////////+Hif//v//vn///////////r/////////+f////v/7/////f/9P////////+J///3////SP+v///6///+tP/////6////9///z3//////////////v/////9//////////58/////////cP////////////////////ff8l//1//////8/////////////+D////3//////+f////8v/4//////9f////+P//+f///2///2////r///9//6///7////////////+a9P+///9f//////9v//////////9P///9////////////////+f//////////////+f//8vn//x/2/8//////////8f/////////6////////L///L//P//////////////X/+P3////////////0f//////4///8/////////////////7//j////////f/////0////////////j38v///y//n///7/////9P//9f/f/3//OP///////////6///z//////fx/////4X/T////1z//7////////////b0/y//JP/////////x////+s/9///////////9///2////L8v///////+//////6////////////9/T///j//6//+P///v+P3//1//P/z/////9f///v/////////6////9l////////+f/////6///z//////////9c/2//n/////T///////b/Mf///////////2////3/j7/39/////////////////33///0/7////////+v//8/P//////o///////6////r/9/n///////z///X////4+f//f/////////L///8D///ST5uv/+/8/6+B////+f/8an///f39T6/5a////fb/R2rv9P////8fqeFP/P+vxP/7mV/KT/z/z//2//L///8f///v+f///8/7///////y/2//b+////r/z//////////w/y///0T/j//7////3+/5L//m+v//ny//+Pf///z7//b////////x+P////Zfz//P////T/j/z//w/////x/////+////////9Pz/vv//j//6+///////////j///9f///6+K7///j/L///b/////b/////3/9v9W/a/J/08v///f//////ePb/////L///////////h/////9//1/1///////////6j///f8//////9v//9F/y///y///+f////2////+//5/8////P/T//4///0//v////9//Xv7/////////8f3yT//68v//////f///7///////T//ej/z/T/////////////Jv/4/3P/////7/9//y//////////T/P4///1X/8z//////M7///////y////f///r///MP9vn//P///58f/y9i3/////D///+vj+9/Tf//7/v///P1////S5////+b////+vhv/1+8/////6+v/89P////+f/2//T/n/j///9f//zPb/9j//j///3+9v/////58/7///X/9/8///T1+P/9nz8v////X/T//////2//P///L/PzP/////////////m////0//L/8v/v////////+w+v//8Z//9PXK/v/////z/2pv////f/L/////9//3/7/w8v//////z/8v////r2/////6f/9O//+k/+////89////+P9Pn//////6/18/v///f/////9P////////////9fj///b/////////+f///+L//////7/xQf//8/////////H//zn/L/8///////+j////////fXf/9B////9v//P///v////P/23y////7/uv/f///4z////7//9P///////0//+dL//z/8+X9U///////z//8f///Z/p/v9/8/82//////9t//////9v/5X/////7/+v/////4+v//39/////8//T/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8f//9Ib///lP+Pz///9ff/+f8u9v/Z/4/7r/fyS5////+f////P/////7///H/33//8f/6/x3///91/2//////ov/z////Tx8f///2Imb/////pPD/8w//9v/4//9vf///v/z6L////4+PX//1X//1//////b8/////1//P//z8f/7Px/2+f//f0T//xr//7///5X/Kv//8//D///////////9v/v///r//z/5+7//z/av8f/z/////9/z//ZP////r/9C//mfX/9f+99f+5////6f///5j///8fNP83////T/9fn2j////9//9P8///H////6/8////9P/08P//35r//x9zL///////3//2///2/z/8/xf/lf9/D///8/H//1//r////P9f////P/+69////v/69S//+Pr////6//9Pf///Vhb/IX//pv/9f/+f/zX////////99/9fn/lfP////y//T///8//4//7//9e/r//oX/+v//8tH/////////9/X/9v/5b///H/9f/P9z///Kv/b/9P/////xb//z/4/1////+P9///Pf//L5//+AQPf5//9f//D/+f1/9///j0+U///89d//39///x//f/L/b///h///L/8f8S+v///z///P///8/////y////+v9P81H1/y/3/////5yz////j//////19P////////9v//9k/////6/////z//n/P/9P9N///w+vvy9fn/xt//P//////39vD/v/////z2//9f/7j/T///LPkv/f/v9Z//b///TvF0Xy//9rgy8o//L3///z/2////+/pv////9P/////W9GP/fxWi//+v/5/4z0///v/9n/+/////+mLN9v/+///6//9N///1///8////T///////X/////9j99X////ynz///y/6/3//f///////33//////7///9vj/7/n/n/Y/8vj/ze//P//1H/9Mr//194+Y/1//tC8/Tfyvv/D8/l//H//3/v//9//5/3///15f+P+TL///9v9o//////v//x//X/3/////n38P/0////ffz/9/////8U9z///8/7b////6//n/+P//7/7/pfH//yP/////U1P///j49P//T//y8f/1/xj1b//////v///P////T//z//8ly4j9f/z//x//j5/f//9f//fPGv+/9/+Nn//79///72/0//9o///3//9P/f9v+Phv///zX//8////X8/y84////X894/69f//D///+/Lw9v/Pz/9P/9v//v//////T//2/89Dzv///5/////f/594P0/9319f/588X/////x///xf+/9f/aL7//r//y+/9f/3/0L///gf3/8v/////z//b//8//+g//9/9v////9P39Vv////8P/2+v////j6//jyw/WFT/X0/v8/+fOft/8flU+6+P+4709Bb192/08x/7nzL17v/0P/9yP5/9X4//8+8wz2v3/2+Pk//e9vQ5yfT/bv91z29f3fqi9i7///X/RP/03/Zz9Xb/+v//QvmpX/Xyxfvf////Kvoyz7KpmX/79v//X7b//8j3+yp/PG/yhyn/dvM5P/WvR/z/9q/0C8/z+7e+L/HyPz9Hv/XxX/f/9gN3Jf+/7/dkfywooPH5/+dT/9TNI7/+nf7TqL748iv8v2LzGc9v+I/fz79n+TLq/9R/f6P/kv//dJiT+FXfloX/9P8zkffZb61//4g0h/I3nzY9/iWX8TXy+fr/gr9/KvM/l4/I9f8+XB7/ZU9f//df8iLwVpidkkH4/1hvPzkvL/Wogkyf8xT8/v+jr/v7IvBK9cMY//v///pP//WPgSRGH5f168yP/g/08r//o99fVV8kL2P7Lx89soNo9fev//9S9fP/9ItdKrn/dET/jz8aUSjvr49P//7/9v+EJfPf/z+liv////n/dGb35q/2//+JD18/8i/98/q2I/r59P/9URP+9jSfL5/G/xL///+bv/iPlL9zjz//8n9YR0NMaI/+X283Pxw//40x+Y/ya38////9T7/f0/Lkf//4ZpTxjyPxvfUvr/+/Xl8aRm9x9v//lPhf//cs/2T8sxX/9CXfbvP0/5jzH/V2/67/+C+T+PqG4tX29p9i/0H/T/t/P/v29mFPMfb3P2/y8V+s8s//b/Tz+vdjb/qHR9pDf19f+PD/PPv//fL/SXj5Wq8pJZj/+7Qv//Zaww9m9R3m/1L6Y8/D339nP/LwPB9zfyf49Kb58W9Ea//45zAAUp7MilaSN7Zbwl+ZxQt6L6V/Xe82H6z3zIs/QM/7SYr/ef8Pe/kfY4X/q/N4Nf4bVCjB9UgsaDH1zvG7P4Y5g/f/X/X0X/UvrvZSnIMjZRg/V/msSf/fu/aupp3/X/T9VU9aVcabJN9vFdN6JM82///x//ixTzzfSPX/9G75FdwvLm/7f5Ubds4U/3/480Xz9o/29FOyas//dpX8/5n9Xfz0nzv3j6PP6vTtGCo1nfM/v4yZ7vuP/CD1Z29c9TX/hP8l+Iz/kfXz7wO6X/X1v8WUv3n/bfVRk+8fZof8//9/Ve3iX1qb9jP/Y+r//it5nyQclSpj6R8WIW9V9mUn8BIvdOcF2d5nP1n/L088SP/0n//1/////KnjXjV/Sm//+pXbWf7x2V9PNSD6nSHTU6//jfg2bzicbWrL/5X1Rn94Hxj/j6ff/zWf/3L7//Hun6S2u9//g/hzYvQ7Xf86jiLz+6tDb/7/75/6/4t1POu0Vc8zSf8ZI4ff35H/8u8P32/sYy9JMv/YX/HynCc/k8mfjxdPEzb/r/j//////////vH//8//PP//X/9///T29/hv//f/T/////////8v5/8vL///Zf/////8/2////////9P//////Lx+f/v+sevT/H/7/c//fX/////////////L///P/H////f/y+P//f///r5/9+f/7///7/z/////4///3/37/X/b///////+///n3/f8/Rv//n///////////////9f/9avP///////8/////9P///f//f4H8/2YP8///j////y/4L/9P///z///5////T//2//////n//////7///k/x/2v4j//////z/22////////x////z///9f/P///////////8///////0/z//r/b/////9v///////19P//9P///2/////y8//ykv///x/I//////r2/078/990//zy///Z//v///6f//////////////v8L//////z/v8h+f///////////0///z/////////0/w///6/////////0//////+v///2///////y/1//f/9T//////fv//////////Ns9f/y//L/////+P/6//+X//+f///6/7r/j09v//9v/PP/n///8v3/8P////T/+v8v//z///9Z///0T6//////8U3/P////23///n48Pb/9fT///8v9/nQv0//T+///8mI/3/D////9v////////+a//n//3//F0///8/1/1///////////+/0//////////////X/////+/b//////////8/5//+f////76////////9f////////////9//v8/X/8v//////+/f/////8///9fgf//////9v+//+//G/9f///////v//P/8///+f/y3/j/+P/y/7T///rx//////8f+P9v///7L/D////19/j//0/////PM2///1+P//r//////////3/////w/4/+////////////9v///0/f9f9Z//+/////X///z///+P///8/5//8/f///b6//v///////f//0r/vy/3//r9////+vr4//r//////////7//L///////////////+v/8/6v//v9f//////+f9P/////v/////////P//9v/f/Pz5/////3/3/5/0////9P////P/+PT/////8f///y/8z/+v/8///////6+f//////I///7//////////7////78X///WX///6v///////+/+f//////+f//9P8v/////0//////8r/f//z////////q/6n/L/D/8f//7/v//////5///////3D7//Vf/////////93/f6D//P///yoVPy9/////////+////////2////////////mf//+/3/b5///8/f////////7/P////1//////////////////7/+///T//////1//////n/9P//+u+P///9/////3///P///19f////n/z///////////8f//n///////7///////8f/2T/7//f////v+/4///v////////+/////z//////7//////T//1////X//6Ov9/r//vf4n////////3/0f4///////3///+ik/7//X7T///L///f/v////9f0//+vv/b//////yb//4/3////////8///L4////k///n/z/7////07b//O8//j/n///////////f///yv////3/9vv///83/2/////y/////v//9v////////9f+2//////P1+E/////49P/////y/0+fNP//9f/6/z//H/r/////////1l//+P/6jP9f+f/H////////b0/////+3/f///X///8v/27yP/+f/29P///f//v////47//P///4//////8f/yP////6//////////////b///n+///+b//6/y////////X/j/////9vV///z8////f+/f//////L9/////////2///z///////////////5//X/8/////JC//r+z///Ly///////////+/+/////////2//////v///////+P/////y9///8v///////////////9//////6f9P////////////v/////9f/7////j///b///////////f////1////////P////////////////+////7///9f//3////////////z//////////////f///////////r///f/////P9//9///////9Pz///Vf////////9//6/////1///7//8v//v/////+v//n/////hv//////7/z///Xf//////+P//T/////L/8v////f/////9//////////P/////////////5b/////91+f/1/0/////6b///9vj//6//aP//iv9rP//6/////////////////////y//////+P+f//T0////f/b//////////////////////////8///////5v///9v/y/////////////+//////f////+/////////8////L////////////////P////3/9c////+4//////////+/X/M/////9P/y//////////////////////8////5L1///////+///5/y////////////+P/////////6////5v////+v////////j/+f9f/////e////////////+v/////3/////yT/////////////b0/////////////3//////z//+///////////3/3/////2////////////n//+//bxX////0/P/v//////+v9vr/Sv8f/88ff/ev///y//j0//Kf//9vL//w////+3//8v/P////////9v/y/2/3///y+P/////zXf/////v/48P/6+f///5/4j/+/////8v///0nP////////////L/b/////v/P/X/v//78//x+////////1v5/3+Hou/3///7////n/Ks/1///////+/P//lv3//y//T///9u/////7/1////Dz//9P/5+H/////////0xf+P+ynP//j/////8//2/////38/////b/9s8+//////////3f//////Ly////+P///9T/Xf9P//////9f34b6/////5//8m/z8W////8vk//P///////4b2///z////+E////b//v//v+//////////b/+f//+v////////8/5//w/9//X/Zf///8//9Vb97+9v///P/w//b7/19//58v/v//L//y/+v///////////P/+v///9//9f8/f///+/8y////b7//3//xT/e//////9+f+v///////////2//8///////////8v////Vs/////+P//f//+/T//3//369PZ////5/2ZP/9//3/f/f/3/Sv//n1+eb/z79///9f3/8///n////4Pz/z9f//7//6/2///09af/+P//b//5X/T89r8/////////tM///////0////////////T///8P//+/////+w//+v///0//ff//9v////OO3/r9//f1//c//87/9f///8///+9fv////////9//j39P//aP//818y/2/1//nz+vT////3xv9///rP//+f////+f+P///////////f////3////1/2///v///////f////L//13P/y///////////3//W/+fHv+7/4//////+/z////////0YP8PX8//j//P9+//////+Y//+fr/////Qv////8vz//////6/0///4qLz/////+oX7//////X//////8X/P//////1/5/7////8fT/////////////////////////////////////H//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////2tCv/W6s6T/z5kkIj63W/a48wLyC0+YdRb/FLr69v/a///6whavJv95S0L9/3/y/ID5r1P4sb6rH+lP9f9/RfRVU/P4VRaaIVWPWD9PstLcj5n68m//n/ryY8TIU2M69FXZpbbzQqKXNf/1y7B//xS/Q3cvcuX3TyKWZ1Z///9UIeMq9PH07QX7aAI3n//9fh9VHFP09Ys4Zd+Vb7+vTxqF9I/7g/9PPwb8p231+NY/pH80Wq9fVP95WAePJm/5KVspycYqq18/8/kX9/88f89t7lQvlu88X+/rFr8ZJ/8jL7JyQy7FRv+C+T/zSZuof+/b+j98//9P9PX+vwz/8dZv9v8/OS8v8wn//2+P////4vE/+F++8k///P/33//9q78u///7P39JP08Zr///+oT//0z/8vz/9fgv/z/4So//909PT0/y8P/2JI/f+P/j///1+rr//3J77x////f28/T/+P+f//9Z///1WP9H//+v9v/4Yv8ff/+/////+P////1v+j9tH2///s//WkD/////km73/v/6+/H9T0/28j9XP//x//////j//x///z//+f/1/0nzLn/zP///+WT/aP//9P///yv5//P/hvz/h/D5//8/y/X38f//x7/+//Jfev/8////P//9//T///P/+f////34/0/y//////jz/78///8/+PV//3//OC+M/yny8Uuv9eSq/7j/8K////kjz5/8v/j5f/b/xv/9j////4+f3//12S9///+f//Zm////pP//+P/5///1723y//6V80X9/z//T/9x//r//y//9s//9////fn/Pv/3///v//Pv9hP///H////1/5bNb/X/X4/xj/8f9P/y//9Kf/T1/vOGQ///97vv//81/++vj//P9P//4v/z/6/z1R//+Pu///gu/FJv+v8n6o/y/5D//7/////8b/9fv/qET//PL/9/Yv/v9vuPLzv//8//T/qV/wv/j/84//s/+P+D9A////7d+Pb/Pz9qrP/7//+P9L/35P/////yW/P/U/////9P/4r45////5/G/d//v/RP8Wj7//////bz9P/+L1Mvbz/y//+P//////9///pf///N/8/N+D//+////xuP/////v7Pkv/09PL/9Bf4+j8v//////j//////3//ny//T/q/9v//b3+5//e/b3H2L/b//8fy9//C///0//+v/z///P/8//Tyf//y////Xj7T/y/9//9/9lzljwjy7///////X//y+jb/X///X///JP/3t3//L4/y//T//Bn//v//9SH2n/////XzT2Ly/y9P96/f//+yqPcP9rXy+j/fyP//8/rf/2b/PvT///+j/////1X3+f8j3//5////SP+e/U8/9P//vC+v9f+D9/by3/5v/8////T9//9Pj/rm9Z/+/z+H/////xz0///6//l//6tF///0/7/09P/zbzrf//of//8j/fXz//+a//3/T/Sf//ro8vL0/////4+P//b//zH/xv///6T////18k+f/z/1/fSP/zZf/5/zbJ//b//dTz/8//+FT//3vy+v//9I///7////9///9/34//9P///vPzKf/28v9V8j//If/3+///+4//Iv//+fV9Dw/+Ov/Pf3////9I9v//////9OKf//9/+vJ+L/P89/+8h7///+T/L/T//+/1bPz/zy6/Kp/y/1///y+Pv/PfL/9v//f/WZ/2b6+vX/L5//71+f/y/////L//Qv//9F//8y/7/3b//x/3X/L4//v+/09q/dz/P4///9//nY//3/T39P7//89P////////////3/v/T0+H+f//r/+f///8/1//f/OPzxz2+v/+/5rv/+//91P//88f//+f+vH/D/8f/yX/eP//5f/8+o/P/f+fXf//98/+//9q//+v//X/df8v//b//4/6//2f9/ajf/9P9P7///Uvz9//s///n0Wv/fX///T/////+ff39PT6//+/9M//b5v/8uX2////v/9v/0/7n/P//0+//f/4//5vT9/3//n5///1H/6P//+V9P//+/9zb/n39PPPn/8vj3/2//j09P/0//9J///0z//6/7/f8//w9P/2fzr/P//////2///fq3//NEZ//2r/r0//////////73z////yr//1//9Pw+///5Lt///fz///j/xP/0nP+r//ny/vb/e///6////0r4jk9//////4//z/c5/3/8///z/v//n/7/by/1/f/8/y////////////Mv///78PRu//3/////9HL/z1L3//9vn/9f//Of8Pn///+//yP/qv/v/6qf8+7/+f/+73/v///6/yJP//Z4/49/+p///9/z+vr5/8/z/////////3/////1/zSP//H/9fz1//P/+q/0j//zvy+vv/L/5ae///3/+r6Nf/L99v+vPzlP//8f9fj/+29///389/L/8/j2//Wv///////f9v8///n/+v//9v/////5///7NW9fw4b/5F////iP+8/1/fT5//v//+//MvP/+f+R//Xy//j/r/L1////9W/5/4/5/fby//+fLP///3/8D//03/8/9K+//5OfRf//+v1f/0+v/v9P//9e+oL0//0vz/T/b/Nf//9v//9y/6/1hub/b8gvL/8v3////fpv9P+m/////9////Ty////j29u////si////9////vj/lvbH/3/0P2/9+W+//+qq9P4//4VP/7H///f/f6ef/v//T1845PX/ZP//9vfzz///P5Zvb////zdv//9zfy/4//////z////f+vL///////pK+U//L1X//0//////+//7/yz//6////f///ki//X///9//6//////////RC/7///29o//8///8//vT5/0/y/GLf+sR4/2/P/4//X/+G//+z/4/77P29xt/y+I9kr/z6///0/+9P+P9//yP09oT//v//+/8v////0/+P//b5//9bn///+P//f//////////3RfVo///////zT/////////////////b//3+P//+P//858////6//////////P/28/0////////////////9P7//////7/6////////8v//////+v//z/P///9Fn5///////5/3//z/////j/r////5////////r//7/////P//////////////L0/59v////n5////////9+/68f////////3/j/+///////z////Vn/f/8v/9////9P//P///z/T9/0at////////////9f//P/P////5//////r/9Pn/P///////f//1//2p///////2///3/vkG/HP2Kv/P+X////35j7mWlB9Nn/I5n/H0T/+v///////NP2/5//lXb5L//85////P///Z/////yn/////n7/v8f/5/4SP//n5Pz//9PP/9PL//1//j/L//K//iYr+/z/v36///09v//6v/5//T//7Y//0n//+T/r/X1/z////9oT/QfP3RP//P/+fT//vT///ry9f//8vDz9P8f//f/VPL////99zXvL///T/8vRvSv/////f///9/7pKT2hrf/89////L6J//1WT9/9//1MjlalGKh/9+18v//8fz0/z//Tyj/X//z91//H///T8z/o/+/+v/P/////y2vf1P5//+P////z/z//3f6v/pP9fHv3z//2af/9q/r//FPb/9P+vj7///W/////fU0//9PP///zf/5///4vFJU/4/0/z9vlY///4/////////y//Kf//Tx7//8n/H/8yn///HzX//6/f8U30///5Dx/6Pzrv/9/18v//xl////z58f//TP+J+/pf//X/f/8/z/hvSc+p////b1/0VP//9vKG//////9////79e//+r////X//////5dfZv/5//L/j7///0//+//x///zr/r//+///xnfT/T/0/////af/5//+P9f/P////z//////39X+Cp//333//L5n/ff/5////PBqfP99/bP/39//////P//H5M///ck////t//69t////4vP/j+//+kNNr3///1/1+E/0+U/0/0P9Dz1C87r//v/3+f////P/+P//ZvH/jx//+KNWwx////h/barz////E/ct//H/Uf9/ix/2//qPT//yZWhN//X/Lfb/7///+f///yv1H/9f8n/2//RP//////////////////z0/6+Xz//v/32f//r/z///9v//////t////8/zdv/////////1uP+P+vb8////fzb///Wf/v//7/z1+v3//89/9P9q/89f/////6//f/n///3p/1///////P///f//+//xIvv/v//7n///f/j3/8//////n/v/+K/P/////v+v/f//8/3///8vP3/8+plfl2Ur34//MVGaRvf/+fkK/t8jkglvMQ9P7/N+T+JjqEeiD6RWeFd18zS9ETsczUpv8//08vr2Yx1ERzKCyffXWf/7gpH4f5hx8vcyJr/1da+/goJ0MeIfz0pPpUo4/6EjxfL/9Tf7NENfGvnVEEr/8f9Q46skWDYv9Pb/5C+vsv35P38iL1/8JfUkRbGt+fJk8PJjIvNs+ZW0roJVPWLDRvdDMf8hD0+0TbWW/L9s9Po7IR8gMPkf//i2g1/8QU8Tj16f8TSqk/j/JSmM/f/8Y3u48Tt/H1wW/zivS0JYf5+Abx94Hz9pjwPxXy5+FIf1byaEcB//TyQ4823PtShyZPyPT7eZfzjPaVWP9D/X9KxPcj+vRdejT5+v//GFI14P80Uz8/75X0pTFn9f//IfYk9PP1hm+mRPIV/7/1+H+/9v//j/8jGfXyqiLLH0+fL/U/dcP7C9olB0/18z329vqZ/Jr///0vXfX+P3/co//Zr78v7x+Fof3z9LUvU/+kVPNiJ/U88fJEL/T3///4b/8fXzj/H194sqNP8///+vJHN7QaU3aJ9fNjLOXUb2cfFy89l2Uv/2WZPFpBT4jv9I1PThtv83Bt/59f+j8/9zlqKC9DcMPf9M+g//L+99/68f//tfNP9h//8dJI/x8P//MuNPrf1IUNHz8qIxM34fj/I23//D+iwpea+CH1/0/8MvJcRH+RWJ+/f1xzT///+Tu/8f/yOvH8G56FHs3f//8vq1Uv/vv/9c8jT/P/8vyfbzr5/x9/L5I/f//2//r/3////////E/////0////////////////8///////+f////z/v/8v///////y///1/////6/6L//1/////7/v////////////////T//P////8///////////9v//////X///////////9P//v///z/v///////9////r//z///8v+/b///////n///f+/////////////+////z/////T///////j/+v///P/2////9v/f/9////X/j/////v73/////////819D/////////////y/6/////////v////6v////////Nv//////8v/+/P+v////+v9v/8///+Pz/////0///////////9///+////+P/////++69P///P//////////8v+f/////6///6///7b/r/f/////////l/8v/////////////y////////////////X///////////8//////////////4////9P/7////9P//////P///T///////////////////////////r//3+U////z/////////jP/2/6Kf8v//L/////9O7/////////////////////n/////////ev///////8////////////v/9v//////////j/////////////+fX/n/8k///////z/v////9P//////////+f//+v//+f//////v//////2/////3////vy////L+///////////1r/8v/9//////////////////////L///b///////n///z/P/////+c/P////75///////z/////7///99f//8v////////////////+v/////////////1L//////////7//b///////Tz+////G//////////+P///vL////9/z//////dP//L///L//0/0n////////f////r////2//j/zy//9P//+P//+P//////////////T/////9P////X////////39////6f/9f////////3///+///7y+P///////////////1////z////P///////7///f////n/////r/////////8v//////////8///z//////9//////////////8//////2/z////9////5/////0g////////o/6///////////1//////////9P/////////4/8/7////////P///X/xf////////n//////v9v//9v/////////////0///3/////////v////+P/////5/T/2//r//38v/9f/////////////////////n/9P//vT/2/////////0////n////f/4////+P////T////////z/////5///////////w///////yT///X///8/////jv////7////f/8//////////8j//Xv/////v//+P////////r////////2///4/////++W+f/////////////8////n///////f/9f/5////////////r//3////+f96//9f/v////8+//9///////////lq///////7////////f/Q//6//8v///D8nT/////3//////////9hv//T/////+v////////////9f///8//////9v//////////P//4//Tz//////32z/j//////////////0//n////2//////z/7v/6////n/////7///////////W9+L//////P//////////////////////1/3///9////T/X/////9///9f/////+8/H////////3Lf///x////////T///+P//X/////8///////f///8///T///9P///9/////////////4////j///9/////8/2P//9f///////////////0b////////0////////////////////rf//////////+//78v///09f////8/8vP///////8/j/////+f//////////////3/////+P///4/3+P//////////n//////////7////////9v///1//////r///o///b////////////2//////9///z///L/P//3//////97//////9vj////f////////r//////9//3/v/T///w//////f///8///////v///////////y/5///////f////////8v//////+c/1/z//////+f///////z//////////3//////P///9///////9//9/f/L///////7/+P////////////////f///X///8///f/r///////z///////////9/+f///////////////2/7///6//n//y////////////////////////+/3///X///+f////X////////+8//1//////////////////////+c///////1//T///+f8///8v///////49f/89///////8v////////////////9f////////9v//+v/////y/////////f//////L/b//////z///9///////y//////////f/////////+/////b///////88//////9/3//3//f/7////////7//+v////////////9v//////3//////////7//v////1/////////9/1//////8f8//8///3/////////////0//9/L//////////5/+P+//////////////////X///3///////////////////9PtP////////9v////v0//////////////////////n/9P/9//9////////f//////////////////////n////Pz//////////////////////1/6///////////6/++P////////////////j////P////X/////////////////////////////////H/f//////////////////////////////////f/8////////+v//////////////+////////////z////////////////+f//////////P/////////////9P//////////////////////////////////////////n/b/+////v///////////2////L///////////////////////////////3//////////1////////////////////////9f////////////////7/9/////////////////////j//////////////////7//////////////////////3////////+///////2///////////////f////////////////////////////////j/////////////////////////////////////////H//////////////////////////////////////////////////////////////f///////////////////////2//////////j///////////+f///v//////////z///9v////L////z////////////9P//////////////////////////////y//////////////////////////////////////////////////////v/9///////////////////////////3//////////////3////////////////z/////////////////////P7/////n////v+P/////////8//////////////////////P/P////2/////6///////////////////////5//9s///y//////8v////////////////////////////////////9v///////9//XP//////////8v///////////////////////////////5/y/4/////8//////////////////////j///////+f//////////////////////////+P////////+f8v////////////////////////////8///////////+f////3//////////////////////+/////////////9X//f9P//////////////////////////9v/4/////////////////////////////////z/////4//////////+f////////////////////////r/////////j/////////////8///////n//5////////////////////////////////////P//////////////1/////////////////////f///////8///////////3//P///////8//////////////////////////////////////9//////////L/////////////////////+P/f///////1//j/////////////////////r////////////4////////////////////////////////n/D/9f//////////+P////////8v//8///////v//////0////+P/////8//////////////////3///X+///98v///////////////////////////////////////////3////////////////3///////////////////P////////////9///PP///////9f////////9v/////////////////////////////////////z//////////////j8/////1//////////////////9f/////z////j//1///////////////2/4//////////8v/////////////////////f/////////////////+8f////////////////9v////70////+f//L//////////////z//////////L///////////9//59v/////4/////////////////////////////////////////1//9v/////////9/////////////////////////////////0/4//8////////v////////////////////////////////+f//////////////+v/v///////////////////8/+///////////////4////////////////////L////////////////////////2//////////////////////f///////////////////////3/////n//3////////////////////////////////9///////35////////9P/////////////////////2//+v///////////5///5//////////////////////////+v/////9////////////////////+f///P/////////////v////////////////////////////+f////X////////7//////L/////8v////////////////////////9v////////////////////+f8/////////////////////r///////+v/////////4//////////////////9v////////////////////P///////////////////////////8////5//////r//////2////T///f////////y//+f////////////////9P/////5///////3///////////////////z////////+v////////////////////////L////////////y//////////P///////////////////////////////////////////////j/////////////7///r/////////8////5//f///+LL//2//8/D///////////////////////////+P////////9v9v/////9////////////////////////////9///////////////////////////////////+P//////f//9/////8//9P////////////////j///f1////////+v8v//////3/////H////////////+//////9P////////////////////9////////////////T///////////0///////z////3/////////////////v////////9///////9/7//r////////////////6////////////////////////////f/////X///////////j////////2/0////////////8//////3////////////////8f////////////////n/////////9//////4///////////////////4////////////T6tf////z//////////////////////////////////9//b/L///z///////////////8v/////2////9f///////////1X///////////////z///T//////////////////////////6/////////////9//+///////b////9///////////////z//////////////+P////////////+P///5//8P//////n////////9//8v//+///////P///9///////7/+///////////+v/////////5//7/////z/////////////////8v////////f////////////0//////T/v/////////////////8j////////////f////////////L//v/9f//8vz////////v////////+N////f//////////////////////////////////7////r//////////4/////////P//////+f/4/////////////5/z////////////////////9S///+/2//9f8fP/9P9f//9v////////////84//////b///9v+v//////////T///z/////P/////////9////P////9f/////////f//////L/////9v8f//////+v//////+P/+r/b//////y///////////////////////7Mi//X6////n////f////////////////+f/1/+//9P+P+P///++vz/////////////z/////9//////0////////+S//3/////////////8///////////////7/////b/////z5////3///////8///////////////+v//////////9////2//////////////jf81//////83//n//1/////7//////8////////y///5//////////9v////+f///5+V//r///////////8/Pzr/////9//+//////9P/////+//+j/////73////v///0////////////+////y//////Nf///4+P/////zb//3//7/v/////////+f//////////////r///b/////v///v//////1///7////X///////T////0///////////8/5////////f//3////////////////////////////z//v////v///////L/////r4///////6//////L0////////9v/1////b///T/P///////////////////////////////////////////////8//////////////3////////3/////9P//8v////////+m/7/6n/+v/P////////8v///3//////////////////L////P+//////7//////////b5b/////z///+/f28///b///////////////////////3///////TyX//+////////+//////////4///////+///0//////////////////+//////4/1////X///+P//L/+//////////0///////////v/////2////P/if/z////////////9f/////////////////1aa//////////////+v/1////////+fn//////////1dv////////////////////////j/////n/////9P////+f//////////////////////9P////////////r+n/j/+f////////P///9P////////r/////////////8v////////////////f/////9P/////+b////f//qv///z////////9f//n//////yL/T/////////8///9f///z///////////////////y//X///////7//y//f///////////////////////////b//v9v////////////VP9v+P/////4/////8///78v/////1////////X////////////f////3///////////z4////////////8v+f//+jX//8Xx9vD5+f8//+//W///r2/29//9z///zyP/8/D/n////w+L//+V//RD////H9svX//3Ufwvj////+//L/7/T/9P////Mv3/9/+f////lv//b//9/Wb/L/////X//g+i7/+p///0/1/2//b/xf/7r1zHiP8/n/9fn//////u//j///z/n/onXNef7///+H9f9q///////4///8X8jz9fz///+Pb3r/U/z/KT9v8///+o7/n/8Ppv//+/X//4//9f/3//X/8//yH/z/+f9D//v///////P///r/8v/w80//H/+2/z/0cPdU////j7+P/9iv//8ej///LP//8/n28/T///r//68n//H2+P////OvR/f/L7//T4//8z/v//d////9//X3////////uvjyavn98///b//yP/Tzhf///PH/9P////3/+vqvb/8Ooff//+/fz/z1/08///+/9fv///T//v/1v7/H//+3Xz////P////5/////98/M/LH3fD////z+/8v9P/////y/fH/Ar+v////9f/b/0v///Kv///fT7////9f//T/Ee/z/3T/X/9PZk//X0////z////x9H//n8//70x//0/////1//P/+/r//f9/r////6/5/f//f8j+///+////Vf/zQ/8j+v///x////758z/////P////8///f/+vz/j//9/4/v///5/P/+///0//////z//2/e3/Q/T49f8v//9P8f3/8k///68F///////7//////////+/j/75///36PT28s/0b//+/////1f///Wv+N//u/sv//9v////v7//////avUP//T/NvQrr4Nl///+v///+f//T///f/f/Jv//////////+v//+x////j///3//f+fWa7//R82//9CEviy/8/5H///D9//b5//Ly8///////H////59v/3/1//dMOlf4sv//X/P/s///b/+v//+cD/zvH///34n//vf///z/kP///7/////P/6/s8f9f/5T///8/9f/2///0X93/+PP2P////z+v///6D/9v///2f/v/9PL4///f//jv/5///z/u/7Xy/P///1/y/5f/+//3///3nv/+///79v+P3/i+//T//Pl///////+/T69v74R///9/9b8/cxb//1///0/9/39///////H3r0//Nf/irv9j/y9vL///CDnwSLTwZmevQKle76dBcqQ/P3hEcv8/IWz2+Ed5X6+UhEpdn1nyo5FE8/vP7f/+++K0//T1fCqtL0kWf/2/Wv////////+v//////////z/////////8P//H///8/z4//////8vT///////////9f/v//j//6/////////P//////8f///////////////////4//////////////////////P/////////X///////////////////9P///////+//////L/////8//////G///////1//////////////r///////////8//////f//////X//8//////n////////6/////////8//////n/////+v////////////n////5///4///+/////////////////////////////282+FLPn/v2v29f+G+tavb//zPeJa8/OvKvj7/9bY/+/3STz/c/IGP/9vX9/x//f28yZf6fh//VX1Hm9z9T/y+P/9//v4KR+nT6f/ZkeD9vj/vfj0r8+///+f//1C//9fn///9c/52UUU/wj/LV1f7/L1hkT630JP/65/i2xnH4/4f8ZvT/APv/3P9PkxjxPA//v2P8J/Tz//VBLw///6GV/0Uy+f+s/7/3/7r/l/r//4Vgqv9q9vTf//5PcSIi+P/2OvT4//8stP3/z9G/9U/6v+/urM2Z/P9s/w8YMfzWz/6v7/NP/f9l+V7/rgLz95z/cp/MN+/5a2n/weBxFsXxgPOCSEj/DycJoh9SJWciY1SUMDs2UkolsfEv+2k7I8QRBYKxYTKfIRLiRVc+jwSj9FYVGJqjVjMCFMLXSJkmI8l8MVSlgz1WJYR4mE0xJiGVByFLMiNN8tI/lWaGUiAgQGf+KmRXKBYWpChWRKH6JhM0v/82+yE0F1JI8RfPUkMmIfMyUxGMvx2TQySRFWU7HWOljFgRQDPSgyIxL7yAGjeQRUhvmR8pRfkcL8g6jIAk9vz/9K3/1uuh68UKz8cvLm3q388lR3//fy40WPn3PO8lxfTmpfcUgf//a5j/ED8IKL/5Qu8v+P/8q5NP71ol+tXS/6eG9PO0+a+P8oOmIuMvoqfzZj/0A89Jcy/yIvM1/+P0AULxak30C/YvqE/0nf/2oP//n/jxKTnPgv/70FP9L7RT/8H301ZvxMXKhfhKb9e7cktx8xI/f3Uyx+//j68Wf6nBnx2iTZpyYvFyG/O88iUv/Jlh018/Z6Hi8l5f9EX4+fN6/sKr8vLK+fT2N+IO/6ZrL//+P+zyPRz5/39FuvnB9BP/f7uvs/K4ERv1/ymUXjJK9ygkn8K/ov/51P/0lhts//8fT27rOf3//xH4dIPZeUX8+0//32VT/qk/pxb9JBJnL+/zHF8Tvvz/pNyB8WPCfu/3d3O/8kwPiHT/gV8vzyP5/1v6cZE8b/c/yf9H//l5L/8IHv9INiWFlTc9xy/D+BPxbfHxXf8Y8flY8b+CX+X8+PKT8c9/yk5yIfH2ev4UNP/2H1Uv7+IExzf09Pv/9kG8xJ8nFP9VJo8wXD80bv9viPk/v/Vfr9r/OxpL/x4UNf8ZT8kc7////1+//xD/ZJpJV9Q1S/Ay9H9Rb3j3+FXrdf8/P36C8uEsL5/67nL4xM8hyvn1v///9f/r///v+P//vPT////f/h+sH///Zp+f//7/////+vWJ////+m//376x+f//9P/0+P///+/+/ff////y8vT/b/r///Xf+Xw2//7/9PbzmM////vQr/rI8///L///4l9IT///eq///8X/5v/w//f+/vP08oz/9//P///1//g/+oM/8FzNaP9XT///GK9O//b5z////0//+P7//8/////8r513n//575///xX2P8////LyL/9H//v89Np///L/Hylv//yq/////3//7/+P/zn28f//T68lf5aL8v////+h9KP/+/9f/+H8+i/0///2L///86//b7/////89S8f8k/SH7/////P//+z/3/8//T/9fX8Tt/V+S////XyLv9Fj/Yv//pq//P7//fx/w8/9Pz//zb//Dr//w/y76n/+Y/////5//9v/ljz//////X/9////90v/y7//++6m///H3j/X///by////tP////v+/08s+P8m/3//h39XX/+Q/6w/D//fb/////8vAv7yz//8/P//Jo+mX5df/3//R3//////8//x+/bvv/n//L+f+f/z////z///u/r9/3R/////2q/0UZv/+f//+fqz////z///v////P/zzyn/87///z//9f//9F///0/x/f///////43/Sr9f///0L//6/P//z/////9v/f9f8v///6//z///9P+///j+//9/VO9f7/Jf/3///08//23z7/Y/8/X1/Gj/TyiHz9//8fP//////2L3tVGdw//fhh//78//9ff68v/4///38/81v///f///80/4P/Ly//2v/y9P///v//+f//P/X445j///8///8e+////3g+//+vb/D/2v////+n//9v8s+P6ln//8gvP9n/z//y//RFX/L6+X//z/f/X5j//f///fj/NfrzJv9+Io/oj//3L1vZ9Pj////zLyjxn/9/D//x/7//T/iU//cv///6Nv3//////5///z/6//r/3//v/78/9f+vP/T/8f/yj7+v/z//j4Yv8v/7zf/18f//+h//L/7//1/P//////9Z/P//L/3/9PPP//n/j//4/7//89r/hf//Z98//x84YwT///P/8fHy/f9vrz///y/+/x////Ef/y2P/z7/3D/8X/pi+i//KP//n/9q//+N///69vH39P8P//v8/P/0//j99fz/r/8q9P///x/0////71z//5b/z/rPn/8u////f49P//9f8f9P/8j6T7f/////9v7/5e//aS//oPr5Lkr///////pP/y8d8X///+/09V9f///99/////8/+fOvv//59vj69f+U8//w/8cp//X/9t+/9Pj2/////v//+/+Q9P///EPz//////lfj///v98/L///T////8X/rv//U1v////6n/L29fjqaf//9vKf8i/78Z/j/////z/yT///T///j/L/T///4vg/L///39zCUP////T0////f/9//SL3/fb///+P8vb89fM/P/b/f0LzD////09o9//3+v/////6r8/y/xb/////////+v/39fjz/z/v//D////4b/df/3+k/08f/4+r9f/4/v//+vfyP+///1//j/b/7/7/////b//////////3f4////sv////v///////eY/////////////y///W/z9/3/////P/7/b//+Jv/f///////P85r/f/P/zP//X///q///n/////L/mv/5/9/////+//9f8//+//+P/4///////yP0+v/f8m///7//3/+v////9v///P/+9P/9b//////////////49P//b7////f///r5/////0////8///9Fef///xj///////L+/7//+//////5///////0/1/8/////+H/////////////////n6/y8/7f//f////////89P///////58v/////4//7+Uf+vT///8v9v+v//fG/vMvWP+/8v9v////9P7//9/f/z//8v9f//H/////////z8j/X/9//v//////8v///////M+N8v//b/j/n/8/f//8///0/x9v////mP/1nPqJ///P/9////Xz/7/4//P/X//3////L//6nv////R/iP////f87//7////+///+P///2v6z7Pv9P/z///z/////////q///1+fr9///x//8S/4//////////D////CX/d//+///f///0geL///f//////9M///9v///f+J//r6//////////9/b8+v8v//15//iq/vz//////////////4/////////P//P////////0/1/+//n/8v//9f/1/3r3//SP+P/////////////////z//////3////2vvT/////////9T//P6//pf/////v////Vf////v7//////9v/2//+//////////////////////+9q//z//8/5//b///9//17/98ef9Phfj/mP8v////////j///9fevJT+E/////xT/2v9p/4Zf//D/H/L5D7//X5+PRfSP/08//4+v//9v/////1/8n7z3///y/0+/f///NP/3//f/+v/6//////////bWf/+///P6/29G9P//Yf/////7v///Ov////+D92P/d3+X9S/3T1//9Nj8PzH/+xePQH8///r//////9/P/////6q/v/////0f/1/7T09P//OVyf7//z//Q9///2yvr//5/x/59P8f//9Pn///v///n/9k/y//w/T/f7/v///9z5///19v//n2T///z/8/jfdD7/z8//b/L/H0//7/P/z/X0///////////////////P//////Jo+P////////j///f///Vj/0//P8////+J9//0////////av//v//3/fr//y/x/2+fz////39fX/9//5/9X///////////////r///+f//////////////////T+/////7Bv9P////T/+f////////r//5///////////z//+v////////9v/9//H////8////P/////n//+//9ff4/7/4//////j////z////X///////9///////////z/r/D//P////9P//b//////v+/z//////5//8f//////L//////f+j/6/2//z//////2///5/5//////9Pb//59//f//X//////9////+vtP///0////////9f///3////j/+u//////8/Nv/3/7//T//1/f/////8//////9f/49v/19v///4T/+e///////v//9///+P8////3///2/Y//837y//bv/+7///////3//8//9v9P/5///7///////////z/z//8v////////9vT/9///8v////p//P/4b/////+J+b////////8/7t///69///v/9f+P////7//////+//9f//3///////+o//8f+f////L4/6//////////////////////S6//9WLf//////f//P///y/v+////////////5/////////////2L/////+v9fD7////////n//////////8///////////////Pn//v//3/////z///9////zX2////f////////////////////6////t///b////////////////////////////////3////f////7///////////////////98v////P///////////////////////8///////j/7/////8v/////+//////////9v//////////8v//b///////////81//r//1///4////b//7////Td//////////b///////9P////////////X/////9v/z//8f///////////9//////rU//////////7///z////////8b///////9P//3///qv/////P///f///////4//////////////3////////////3////b/+P/////f/////3///////z///////////////y9v////T//////////5////9v///4//////////+v+1L/3/////////f////////////2/89vn/////bv/////////z+v////////j//+//////////P///////z////6///6//////3/////jPb//////0////////////L//0//89///////////z////8P///y/r////////////////////////////////////////P////////////f/x//////////////z///////////////////n//+//////P///////////9P/////////////////////////////////2//////////////////////////////////////////////////////n/////////////+f/////////////////4//////////////////////+f9P/////////5///////////////7//+///r//////////////////////////////+/////2////////////////L/+//////////////6///7z/////////7///////////////X/////////9f///2////////////////////////////n//////3/////P/////////+/////////////6//7/+v//////j//////////6///2//9W////////v////f/////////3//////////////////////////////v////////////////////////8//////////////////////////////////////////n///3/////////////eL///3/////////z///0///8////////r/////////////+v//9/////////////////////////////f///9v/////0////////////X//////////////////////////////////z/////////////1//+vr//////////v/////////////+////////////////f////////////////////3/////P////////7/////////////////9v/////////3/P////3///////////////////b/////////////+f////////////////////////L/X//////////y////////////j////////////////4//////////////////////////8///Rv/6/2///////////P/////9/////////4////////+//////////9/////////P//3////////////////////8//////////////////+v////////////////////////P/T//1////////////+f///////////////6////3//////////v//////37/////////////////+///0////////j//////6/////////fT//////////5////////////P///////////9/////////////z//////////3///////z////T///////9P////+///////T////////////8/////////z/8/////v////////f////////5//+v//////////////n///////////////////////////3////////////////3////////////////////8v///0/////4//+P////////////8v/////////1//////////P/////////////8v/////////////6///8/f///////O/////P/9///6r////////f//9////f/x//8v/////////9//////////////////////////////////////////////////////////+P/////////3//////////3/z/3//9//////+v////////P///z/////////////8v//v/////7/T+//////9v////////8///////9P///9///////f////////////////3/Lz//////////////+P//////////////////b///////////////T//////////782//////////////8///////////b//////////4T///7///////9K/P/////////+//+v//9P////f///+f//////8/////z/f//6/P///////////q////9P//f///L///3////////////P////////z//9////9P////z////f///////////P//////L29/////////////L/////+f/v////////L////////f/////////////5///////////f////////+/////+/////////j///+Pj////////////////3//////////////////////////////////9P//////n//////////09v////////////j////yKv///y/////////z9/////+f//9f//////X3+P/P//////T4/////////////8//+f//////////////f///z///////////////////7/////9fz///r/////////////////////////9v/z+f////T/9Pz////////////////v/////7/6/0f1/2///////////////////////////38v//74////////+P/////73/////r//////////////////////t////v///b2+P///5/////////////5///////z/v////z/////////////n/++/////v///////////z//9////39///r/////////////////+///////////////////////7////1/P/z8v//9PX////y///3/2//L8/6//////Mv//////D///////////j/////////////T//////2////////////v/////bv////+j///////////0//n/////////////9f////////L2/7/////////1/////////////+/7/////////v//////////+P/+/5//////P/////////////9v9v///////////P///5//8//9///7/////P///////////5////////L1f//5/////z/+//////////r/////3y/////0/////////v////////////7////////v/////////4//////8/X/f/7f9c////Jv//n/9//////////9//////X/////9v////////////f1/////////0///////1///////////////////////8///z///////8//////////X////7//////////7///////////////9v/////v//8f/////////////////////////////4////////////+p/////////8X/L//////////////////////////P/0////8////////6////////////////n//////////6///////7////v//5//////P/////////////n///n/+P//////////////////////////////////////////////////+P////////8///P///////9P////////////////+v///////////8/9////b//////v///9+//////4/5/v////////7//////2//j////////////////y/f/68///Pf//////////////////////9//////////9/////////////////3//b7/4//////3////6/////////////P//n////////v////////////////////r/j/P///9v////////////////////X6//8/9/////////////////////T///////////////8///////+f//+f+Pz///8k///f/9////////////////v/////rz///////1///////0/////1///7///z////+f/7/////////////8///////////z/////z//////////r/f///////////////+/qvj////ff/////+P///4/0/////vpP/2+/j////////////////0////z///////////////////////////T//////9/f///4////9P////J///////r////z///+///49///z/////9P//////+fT///////////////GP////P///////f///////////T////2///+////9v//////////////////////P//////5/0//////////9/////////+f///////////////+/1///////v////X//////0//r///////////////////////L/9b//////j/////////9f////////8/pv/9/////6Jv////////////L/n6/////////////z////n/////////////////////9P/////////+///8/P//////q/////+k/9/9///1+f8///8/////////////////////7///////////////8v8/f///V///P//////v/////2////Wv9P////r///////////////nv//////////////9P///////////z//9P//+/9v////////////f+//Zv//////////////m/////9f//z/////T///////b////////////////////////7///////////z//////+f//////T/////9P//////n////////////v9P/////////////0O//y//////z////////+P////////8//83/////////////7L/9///////j//////x//////P9//////////r0//////9P/0////v/9//////////////v/2//b//3//9v//f/z///////8v////////9f3/////Ty/Pr//////////6b////////////////2///////////4////8///////7/////8////////+////////////////X////y//9f//3/T//58/////N//5//////+f///8//////9v/////////P/////////0//////T2////////9v//////////9f//95L/////////j///+v/fj///////t/9vqv//+v////n///JvT//2r///T//////////////z/89f///vX14vb//7///5r//68v/vz/////n/9P9f////9F/5n4//+///P///b0/vb/+vKt///8f///z5/2/2z//vP9f/f/qv//hTv/+P//////s//////////y9d/y9P9/Ki///z//T//9//j/////9P9Hb//a9ff/+f//9P/5//P//6//////T//P9L////1a//9Pb/7////330//////8v/88v//37b6//9q///539//72f/v////09v/fn9////0vn//4////L//PNa////8/X/s///v/////////+f/P9f//+O/P////+F/v///+//////f/8v///1/7//7//H//j////////2//f7T//5/19/e/+v/P/4//v/+//+1//P+v8//09S//v/////+P//7/KfX/n/j///xP+48kPy9Pf///fv//X////3/f/i+fz/+v+v//Qv9WL//Sz5//9//9n7/6b//+9vX////7T///lf//////P+//L0//b/P///8z9y8y//////f+9f///f8//8//////8/r//M+/v//f///1+f/5//f///7/+fz7///8PP9/+f///7//////9P9v9U//L/8/+v8mpfTf+vr/7/L//8j//3////f//5//8v7//8/+////8v+/Gv9iXv8m/9z/////L///8//v///vn//1/3//X/9fX//0/7z/q///+/+ZZP///0v///8////0+///L9//T//4//b5///8qPP///9ff/7/8/95////j7////+k+P/u/5//////7/z/1J/9/fb//49v/5//r1P3hP/5//9Pf//////7//P19P////N/9v///1/6////8//773//n///+///jz//////j//yn///b/T///9v9JP/+N///////vb///P/+6////z/P///f////////2///8/2//f/r/n3//xG3/Ty/x///8/f/N////b//////+f+//+f7/T////5//////9f/8//+3jUuvT///////+FP1v/8vf/L0///3z///v//8////Of/9///5//X//////fT///3//y+//+b/73/x/3//+Dv//877n//+////8/r//////6///3/////5//+Zn/vysv/f+/9///8v////+//////8/f////3///8/T1////b//8f/3/T////9////7/////7//f////////////////z/8////9/L//////P0/////0/////3/PT//3/////7///y////////j///T/b/r/9/7//////4//////7///////////////7/OP7/b1//+2//////////9P///////////////////////xf/v2//+v//////v/////////////+S//+v/7r/P//fT8/////4//9P//////////f//////9////lv////9/////9P///////////////yX////////9//3//0///////9////X+T0//////7/3/+P//3///+f8/////9++f//+v/////P///////////9////v///////9////2//////N/////////////3//f///////+//+P///////////////////5//////3/8///////L///3////6///33////y//////+f///+//////9P+v//////////b/T6/////6////X///////////////+P/////////////5/1/////8//////////////////////////9D////r/L/////9f/+/////////////////////+/////////0/yf/+Y////j///P////f///////5//////////////////////9f9f///////////////9//v/////j/////////////X//8ny+/T19c////////////L///////////v//////0//////9v///////6L/////n//2/P/2////7////////1///////P//r/+v/4//r///////n//P/6///////////3/0///////////////////9/////0/fP///////vz/3//j///ufz//////+n3///3////L///////L0//////3///////////T///L///9/KP///yX////f/9+/H////P////9v//9/8///L//8/0//////X//+/F87//T/9///L///b/e7hP//dPL///////aP////P/ev/////1//////b///74/////4///0////////f//f/////////6//////////T/9f+f+v/P//z//1pv///y/j//94//////8///z//7/v8v////n//4////9f////+P/7//////j//////////////f9v/////////8/2//T5/////+///7/////0/v///////1/f/09f////j/Wvn/v5/z///z//96////84/4f/8vX/////+/7/3/+v//+fnf//jz//9f//0vzf///f///////v///0///2///////////K//j99//v//3/z/////////f/8/n//5//9v+f+8///////+///P//+7X////P/7P//P/P/0X///9P+v///5P/L///+P////j//z////9v////b/9P/5/1/P///D8//f//////3////////z/////8///5+P////7/////T/Zv//P8j///b3////n///89//95/6v/////8v9//2/v////3///////xf/6/y/////y/////////////9/97//1z//1/2//+8/+///92/0/X+//////j///////L/+3//7///8///v////7///////75P3/+/36//8v////////z/////////mP////7//fX/+/7//vhfj////5P///Rf/////7r/////////P///f//////2//H3////+v////9/+f+/9P//8///94T5/3///zX7///y///a/0/7j//1///1//////v/////z/////X0/P////+v///z////////rz////Ty/////7xv//+H/5//p////P+P/////////////4/9+v/7+/9P///fz3//////9b////////Zf////z/9P///f/////v//////////v///////////n///f1//////+v//////T//////y8v//////r3///////////f////+P///0////9P/y//v/////////z//f///+b/9vz0T/b//////////////7+/9f////b////0n/9v////////////+f//////////9l//7v//+P//////T////////////////5b/v//////2////9vv5////j/z/N/f////Mz3//////L///rzav/0//v///Lz//////////3/r//f//////////////8/8v/////f/1v0X//z8v/f8t////v//4//X/////X88v////+///////E/b42H//8/7//9+f/0////t/9/+MTy////////f///j///8kv///////9J////X/8/T/b/////9/P///n/Z///j//4/7//////S//////4//L////3/f8n/8/z/////////y//////9f//L/9v8/9P8/f//z//8v////////8///P///////9/l///9fbP///39Pn/////v//f//9v//3/7/X7//////9v////+P///////33/l////4///P//+v////r///uE/z/////2//f7///6/4////////T///////L//////2////+D/////////////////////////9/////6/////y////8v+v//////9v3/Pz/y/5/4///P/6///////////89P////////f/v3/3//9///9////////2/1/P////////////+vP6////L//5//Xv/0////////////9P/5/9+/////9v//+1/////////v//////////////////////9v///////////////////5/5/////6//3///+v///////////f/z/9////////////9v/////////4////////////////////z/zf/////7//3///////86+q+//2/////////1/z/6//7/P/9P/5X//////1j///9P///v//7/////9Zb///j////0//8//f/v9/////////7/rz//z1//P////4//8v8////1/////4/////+/v////7/////////9v//n//y/////////4//////y//////////////////////////////8//z///////8/////////L+///S//xf/zL+/6/y//9X/P////85////////v//y///////////////5j+P///////////L//z/Gz/TP/////////1bP/f///////////////////4n//////f///vJ1///////v///////5////38///2///////////////1//n/////+v//////////////r////////////9////+f9///+O////9f//n////////6/////////////6/////1//T/////////////T////////////////P///////58v//+v////////////////+////0//8v//////+v//j///P///Wv//////v///////+P//P//////8//////9/L/3///L///P//4//////8v/////3///////////6+//3+v///8///////2////L//////f+vf////2fP/y/1//X/////////r2r///9P/////08vYv/////////////1///////////////////P3/v////2uf/////5///7r2/////v/+//////X////2+P//////+///////83////T//Pz/////P/X/z/////L/////9/+P/////7///////2v/////////b///////////9P//f////5/P////////7//////////////9////////////////3/z8/5//9v//////L//1///////3///t///r/1//////Nf//9/////3//8//X9////9v8v+///9f////////8/////////+f///////3/6/7////T/n/X/nPz6//+P//j/+/9fqP////3P////n/8v/////////3//9P/////f/3/////////2///P///F////yP//////9fn/f///////L////////P//+//7////////9v/P/////9//3//y////ff//////////////+P/+b///+f/2//////X//////9//////8v//+v////+///////L/9V////j///f////v//+/r3///////9/57////////////+b///z/X///f///////72/+/4/////////////////P////////j///////////9f3////Pr5//r///7f8/////T///////////////////P//3n/////v/+P////////////7fz///////////9/z/7///////r//2/////////t9fn/9P////////Vv////////9P//////////////7///////r99b//3z//r//7//zf////////9Pf///////////+v//X////////6///4/6////////////9P//////////7/b///T////////////////3j/////f/////j///X//////+9///z/9///L/v//3///////////////////4/////v/PP////////////0/////////5/1//9/////////v////////7//////P/9Pr/8v//v/+vb/f/////3/8///r5///7///////1////////+f/y/////v+V7/////z/dP9P/vn///n6/////5////////+////+/////z///N9/////v/Tz///+//9P////////////9P////+//+//8v/v8////3+v//7//////yr/+v/////////////////8/////qj/m/gv/Dz//7r/T1///7//P/9v//T///////b//////z///////////2/////////////4//+P//7/////////z///////b/////3/////////78//Xy//n/+f///y/////////fn////////////P///7/2v//////////////PX/PX//////9P///8/Pr//f///7/+//////8v9v//9Pb///////ev//L/9P////+f//9fb//////0P////////0//L8///////x/7////////////+P//f//2/fT///+P///4///9r////0////+P//////////8+//v/T1v///////////9L/////P//////////7///////////L7///////z//////+v////z/T3//////////v4//z/////////////j/9v////////3/L///////b/////7//yj////5//////////9P///1SM//P////3/////fn793/8//////////////f///////9///+///////X////////P///57/j/X/r83/+/1v/3//////+f////////////v1///P//////8v////////z/T//////7r//7////+v//////X///+f////L////////////3////////+P//T///////////9f/////2////9Pn///9f/////1/////5///z//9f9/8//////4//+v9v+///X///81//3z8f////////+v//9P+f/////////v////////9a////////////////////////z///////////b+//1P/////1////8//z+l////////f///8+p/////+K//L///////////8//7///////////////////1//r/////////T//////5/////z9f///////Pf/////////9v////////////////9vP/////////9///8v//////////////j///////+v///fT/////2v////////////////////j//yT/H//z///////8///4///7//9///P/z4/2////////9fv////////y2v/0//////r///+P9f/0//9////////////////1//8/+P//+v+P//////j6+f//+f////f/////T3//////////////f////////////////9/////z/48U//////b//f//9r//85///37///////////9P////j/f/X/o//P//////9P///f/1///2b///f9//T//9//n/f8////L/////X////9/////+8///7///////////3////P//f///9P/v/1//////////////9P8//////////8T1///////////////6//////////////9vv2P///////////////n4/////3f///+P//////+9//T/////////9j//////////T/////P///n/+0/6L9/////1T//8////////////z77//+3////fH///////P//z///8////+vf//4/////////5////////////9F/8////+/////////+P/////////////////////////7//////+v7////////6/////1/////////y////2v///49vX///8/f/z///7/////////z/////////+P//T/////////////+fr8P///////r////////P/z///////////7////////+///z//0/fn/////a/P//xfz/////////yNPf6/z//////8v//////mf8/////+////6////////H//4//I5/z9Zb////0+v//b/kv//+P////L////z///+L/9j/0////////////////f/////////////z//f/////////2//jz///v//////u/3//////5/3P///r1///////////////////2ZP+///T/////T////////////////8//////////////Lf///8f//9//9/9vH084////T/9P////+f/7////35///3/f+1jxjz////9PeP+L////ef///v/4//z9T//1////n///8//y/09P/x/7tP96/////P/9kf+p//z3//6fsv9+8v//+P8/1v/4mP//X/+H8v//7yPP8vb/f/v////99Pv//w9v+fb///9M//Lz+vI5L/9v8/iv//8v/y//r/T//P9P////9s////9X/3//L//+U/9xj/+P9L/xZH8f9vb/P/yi////n//5+rL/8vX/8f3/8xT+9PRv/ycfvfX3I/8+/U/4+vv//f/wp///jv9vL6j////y//////+//58v9O/v/1Lv//////+v+rv/////n///T/T/L/8v0/9f/9//J/5v8//3Fv/vP6yv/1/f///z/4/1/0/4//L19O//X/X/+P+/+P/f////+fT///////qvX//6dP/2/E8vgv////////f4H//zXP/Pj///bzPv9Ejz+vT/X/d/n/T/+vb//0h1/9L////2afj/P4+f8v/x/+P///n/tv/9////+P//Yv/+g/pv//8f////8//P/y//L/Mvb//vr////1+P9P/08t9PV/f///n/tf8o79//8n8/////9v//9y+/+f/////2///48v//71///////P//8v/1/x8/////+/////////hP//T1b/9P///2///4n/L///8v//8z//r/LF////r/P+v8+P////L/f//zv/9f/5b//////x///y//////8/qX9zT//vf/z//////2aP+IJP//wP+P/z/z8f//9v/z//r/6T8b//z/////+r/////3///1g////6//+/PP//9v+I//jP/PRv////9f////91////n//////2//5v//9////////8//+v9f/z/0//T///n/////////8////////f//+t/yj/b/+v8v/y//X//y////9v//n///5+7//9j/9P+n//7///H//6///0/zT0//////7//5//rz//n/mv//8Pn9fz////j7////j0/f9fus///P+8z////k/48v32/46P//////fDP///j2/8Lyj//28fL//4///9///fI///+P/vH/H//////////fz1j//yNf//P//z//9P////77/1L/9Ij/+39e//+v+v/////z//f/7/T///3///P/////GvL2g/9vP//////yr/9P//H/b///3////5r//03/v67/n2n1v5/7//+oP/3//2/19t//3/////X/7/v4X/8f8jD//3/v///yXh/////7///f7/vzKv//v///////gf///4Hz/x////////r1///0/+8/u6////+f/+/zTz/////////9+vX/////X/8f///////////////b//mv/8//3//vj/b//////5+P/48v//n9DzXU////3///L+30////////8P//v//fT/9G/y/8f///+J//hv///3f/3///8//3/++/8pP/////9u8v/x283//v/w//9vn4//8/L/Px/////v/y/////5////+P/09P/y//8i8zjv////P/7o//6f7/////8Hj///X///9f////X/////z///ZdL////f+v/////+/+//7///////2f/6////n/f///////+H////3v/F/+//3/////H/X/wkH8////X//4/z9PP/9E+v////b//1///1k/8t//r7//8v///+//9v/48I///////+//b/f/8v//8xv////////2j//63////xb/J2///1//9////7///y///a/4+f/4+v////SBX///RjOv+j/////P//9f////1L9//7//f//////z//v/f//PT/////+/n//v/yj/Qv/2/////1/8z1/1//3/X//1/z/////6/9T//5/z////9v//9v/89////m///C/4////YP////8vL/H////5//9v////n7////3/Nv//j/v//8zz//vz+P9v////lfK5X/bz/28v9mL99P9vf//y8//0/f9v/9T3///z/3//+PP/8P////////f///+3gv////////////////zP///////8//z/v9///58/8vvP//9Pl//y////////SP9v///UKy/+/////////9///yj/T////P////9/9///+K///2z////7Wb/////0///4/////////f///z/y//5Pzx//L7//8/T3L///+/8p//9P+/////9P8f//P6/9L////9//XW/2/+j///L/////9P/1/////z////+//2/5//////32mPV///94///y////X//////1//////f///8//t/////////4+P/0//+f/vhP/////6v/9oK/////D5//z//1/9/2///v//+v///3///f/////3//n//z/9/0kv////////q3///f9b96/Pf/n0aP+v//////N0///0cf8n+P+///Fn2H8/fwL//2//z/z2+/9PP/9v2W//L///////Sv//8n93/9///2P3/9/v+P//j/P0/84d//////Mf//r////D////n//2//v//3/////4+c9V/fz+///0P1/2//Hxov//WPnx//////////9/JERP9P///8/1///3/y/z7///hr///0/////0//3//////7H4/zQe/+9vfvz//593H/D//6////9T9f/4/1+/9P//f//z9/v4/8///////9///P//nz8/j/L/xP//f+/9/4//ov9VuP/f/f///6Rv//+fr/z//X//yl+P/P//+P8j////9///+P//Pf//+/i/KJL6//z/b1j/+v////8P//ZP////6vj/T/9q//MSX/92r///SM9//5//b///+f///7P//8//9qt/P///U1/4L9wf7//5/6/f/2/x+P////8v1+///9jw////3/X//9/8/P8fH////////x/5X//7/yX//1//79/1//GPL6Pv///8+f//////////8k//9U/vfP/2//Vf/f/3SO/////////7//9t9o/zm2///P8////0////72//pv///x/y///L///2///xr5L/P/H/z/n//////y9B//////8/3/z//w9///f/v///////8v//////////L/////L4/1+vOc//32P////7//+//4/y+v/y///9///y1vH1+Ps/T//8/r/2r/9v///y/4/5/5Ly//T/////96/0//8Zlvc//8///y////3//P////f/bwK4rx/7//X9j/8+/1+m9y3/T//18Y3ZjnYs/zLv/2X///f6/3//3P//3/8f/+////P6/5/3L/8vD/QP/y/9///////1+f/z//8w//////9U8GX48ilf/28P//v/O///8j//8/yfPi+v/P////8v////L/j4////O//1//Uvn9mfL4///////4L5/9/+//uv//9s//fxr4//91/1Xd//n//7/v////9fNa///5//////3//98v/////v///58tj+//+f/9+f//8rT2////X/b/Mv///y/zj7lrDv78/2L///8f/vv//z9P3//6yo////+5//W2//j1z/8v///1/59PL//X9vP4//+fT////1b///+f/23/9/8h+o9O8l/fZ//3/////y9PtET//////+8//////////////////////3//////T/////b/////T///////////////////b8///6///7////+f//////////////L////0//////////9P/////////4//T///////////////////7////5////////////////8///////////////////j///////T////////6///1//////9///X//////2/////v////+P//P//////////////+//////////////////////3//////4/////9+P+f////b//P///5///59///8v////////////////////////////n//////////////////////+9/////////////9v/////4////n///////L//f////////////////////////v///////////////////////////f/////////////n//////////////7//////////////////////////z///////////n////P/3//9//////z///23/////////////////////H/////9P7//////////4////////T///+P////z/////////////////////////v////////5j/////8//9////L5//////////9f//////////////n///////////////////v////////////////////////////////////////////1//8vA///f//2///2b//z/PX//9/x//v/+P/v///Pn//3///3///2jz////3/Zv3//////6n/f0b89P/6//9///////7/75/x/////////////5dP////P//6//+PDP/v/P9f//b///tq+k/0//H////1/v/18fX/+P////+vLw+/9v9P/+MGr/b2f///+qTv9v+P9/////9PtE//X/////P3X/Xz+h3//////P///+//+/7///pPGf4P/2//7/8/9//y///f//////9v////f///9Pnf///0////+J//////////////+fT4//IPj/85//ZHLP////8U///7r59v/////6///2////U5/7/5b/////L0///y9l1///////98+/L/////+v//////9///3/T//////M/+//L///X/+v//f/+G9n/w////7//w//////H+//f9b////6bx/5Y/////Sf//X///j2//Iv//P2/7H/9fmv+P/7/6P/////39Sf+K/P/7//9P/////zT/3/X+//Yv/f//X5+P///////9///1+v/0////+j/z8FP///v7//9v/0/////08/////D//R+//x93///z//Ly8n/vv///////+///9/r/////iPf+9c////bw+/4P//+P//9PGv/3K/9z3d/9/4q/92KfUY86vv9j//xXlUmI83/zj/9fci8g2fCKN3I/dkr//2n7M//w+/9Xq9/3v8+F8uUJ//j3b1//rz9v/7/f78UP9Bz+NSSm/7/vHw/0//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////L/r/+v//T//////////////3//9U+f////3/3////////////w9P//////9///////+f/831////////////////////////////////////9f/////////5////////////////////9i/////////8////////////////////T///////8///////////////////////////////9v///5/////19v+/////b///////////L/////////7///////////r/////////////////////////////f/////z/+P//////////X///+fj/aP////////////////P/////v/////9v//////////8///////////////////f/////9P////////8///j/////z///////r////////////6//+f//9/////////////////9v//////b///////b/////////9Pr////7//v///z/////////////////9/////////////////+v///Z////////8v///8//f//////+///////////////////1//////////8/////9Pr//69////////4///6/////////////////////////////////////3/////////1/////P///////2//8f/////////////////////////////////////////////9////////////////////T///////j////////////9//////+vj///////////8///9//////////////+////9v/////////////09f/f/2/////////////////9///7+v/8//8/+/8///X///////////////////////r/////////////Xv////////////X//////////6//9//////////3////+v/z//////////vz/9//9K//T////////1//////+v//+f/Hz/T9///////////f/61v/////8///+//////+v/8/4//8v/+///9////X2///P/z////9//////4//n//7f/////////vV//////8/T/b/////yZ//Ov78+f8f/////57/////P//6/v/////0////qs////VP///z//////////////r////////7/2/v//////n5/////x///f//////f/T/7/////+f/8KP/zv//zj3TJ//9v///f//z/X3////////+j/////3/2uv//////8////////2/+7z//j//z////+n////X0r//0lv+///9P//9fr/9t////f4LzT//0Jf//f/////9P/////2v/////9///////////+vb7/z+vv//++7////9v9l////H///b/+Go///+P/y8l//L/LzY///L/9u////nfL/97P/hf///+8f9/9v////n//////7+v//////////9/b////vP/T///f/////+fz/////////////////+v//////v/PfSfv//////1///z////////3//5rwX///j//0+Gr5////7/8v9/9Pz///3/b//0/////////////////////0pf/y8r/f/0///y//L/P////////1///8+f///+9f+/X//0//8v8v3/7P///6////T//hhf////////9Z//////T///////9f/v//////+/////////b/P0///8/////f////9K/8T1///////2/+//j/f///9P8/X///2v+m+P+///b/////b///v/////9k////8////y//97/2//f/T/84/5/////////2/5T/b/9v//Kf/1/////////zH//4///4+v//f+///1/z///v////n///+/zz+P////+L/P////////////9fmP//h/L///////////3////zn/JP////84////////b//t+v//f/T///+v////v//y/////y/4/6kY8+/////z+v//b//+//P3//P/+P/////5z/+f+2/v/4//9///+v/v////v3//////8f////9///31/+////n/////P/////j///fy/5//n//6////8//////f/3///5///7//9f3///jv+P/z//9v/yn9//////Qf//Lf9//5///////////////P//////D/85/c////r+i/9f/2L////4P/v/9f//dWny/////////////f///6//+///8///Tv//9v////7x//ZP+/+////0///yo////69V//j/////j//////////v////8e///////1j/9a87r3/j///5/////28v9f//f///r////9Q///T+//8v/8///f//9vz/////8fX//3/0L/////7/+P/3/////6v////////y/P/2v//9//9f//3//zxs9P9P//v/f///b/////+//2//+v///Y////+q///6///19I+eKO/4//xNbP////H/////////39////7+//p/+v97//+f///fb//9T/9//z/8//////////////n/+c+v////yo9s9P/8/5///zJP/7/3////+////////8//9to/T///rx//////7//0r////P//////OI//j/3v+P//v//2b////z/9+//////vVf//9f///6////////7f//+/////9c//z///xv////TvL/9u9k86/////P+P+0L+v/z///3/8vf//////+//wf/////w//b2T+v////5f///T/8v///Pb//5/3//Xz/0L/7vf/1u72//f1r/9vT/////8/h/+v/5//////X/n/9/9fP/j//z//L/////9P///////y//P/z//v/y80/5////+c//9fv///P/8//6P/8Pz///9fdvv/IWsWVhCH8Vb09P/0mv8fZv9R7/9k3yf9f/z3+BMhG/6v8v/yWvf08fT1Vfdf9yjr9Fz/mf9V/1+/NPFj+M+vKKD/9jeC/u83/1H/v//S34gh9iKv/1j//5c8Jv/z/f+PX1+yD2/0FYIasued+DT38yZfkz/zXsE/9D8VfvOlT/lT+5T/b/TlqZEhXxb/GLg/M1+jHSK6ZiyO0h///1M/+s/00/8h9tv4Mz7y+PE/9V/yWtov+S//9//f+XWv9D/5Ohz/9nYzVvz5L/ImeHMv9Wg/8j3zP/9p9YIx//9kf8ox/yn/2Pzw/1P/9gt/+W9f/v/yFoluvy72v1+r/7Ev8t0Wv16v/09h70/4/8f5UvX0IPHvuPcvQv///5n/+/zy8m/0QzGv9fb/8v+f//+//0zH/9+F/2L/dL/v/09//0///3//9/v/7////39//PnfL/6///svhH//86/688b///f/+M+//v/1zz/+h4//P/+vL8z//67/9d8l/PGv4/8//7vx/59/bzLP/w////+vd3X28///Jf8//0gfX/lv/z9NJU+v///v///x//9K/3/3Lx///8fyYv+T/57/+v8/z59fP7//b/P8358f///D//9f////P5Ofj////z/v///yf/Tzqv//XPQx9f//7//y9f+PL8Xy/4+jV3Ivj2r89fPK/U///fP/P//P9vH/8///n68/9P3/v/Pw//if//p/X/D/M/9////9/3//f/8v9++WH////3f//6//72L3/w8pv38//6v08/MP//////X/s/n+//008v/w+PT///px9df2//1P////3/L9rz////tv/P+/Tfj1///2///2++/3/y8///92//j/j///ovr0//Kv9N///6///0O///pv/29i8v/vTzL//////3/8///48/xPX6Jf//f///ov8///lv///z/1/f/v32/8bf/6//P3/N///f//X3/zL////EL/9G94v/8v9Prz///zocOv//9P///x/P+///P0Of/1Ki/7/R//+Ps///8/8MD/v//5c/9Pnv/2Mv/P/3//L///QvJnL/////84L/36//jz//8v/cP8//+P/y/0H//4aI////z///z/9f/y3/j/8t8S99///fRv/3P/v2f/30bf///0L//D/++POvf//9vf///5/8///3+dP++4/3/////6//8v3////7L/L/Ft/////z/PPNj/Uo//+/j//V+v///5/v//+////39nn9T/P///9fUv/0v/7//////////w//n/v/8Pz9T/6a8f/0///z8Lnf/2f/f8afl/+P//b//zb//xnU5d0j//9f//Xfz2++lP+v//+P9v///1x0//RU//Xy/pjy//Hz//Uvj///L///gv8vz/X6///yY//y//////z7Ufz/888///kvlnr4X9Ef//9zz33383+vb39vP/T/8V+v/0X1//n//zZ/8v/2lL//9vKP8P//7/////n/z//3+F/+/x+f//9PWP8//////8//bff/b///z93///33X7jz/2f//6///89v/P/3/ju///G/X////yj/f///JvPfzz//30//L/q///9j/7////+v4f9nr+L///9P7/v7hf/+T/+a9/fv/8///vt/h//5//T//0///J//T7/49f9Pn//Fb///ON///yL////4/9PPz1m//////9////n3+If/+fP9////9XQG/9//z/X1lP9n//IJ+D/y/9VX/y//9P///3UvL37/9Ptvr//07/jP8vfP3//5//On//8fn///W///ry94////+vr1j/H////6/+fP//9/E8/+//8/X9+eP9n/eW/2/vX/b/////JP///////9//j///tKr//////6+voy/i/fn9+T/2n//J9P/wj/nv/SK/Wi/8+P8f////r/+K3//6/v/0/1Q/j/+vr+z//7////+vz79f9PL/+fX//5+f4I//T/tv///0L///l3Lff/4v//Yu92/68l///1////j/9Jj/T9/Sf79G///v////xfn6///2+f/1+L9f//Kv/f////v//////38///9P/0//////9f///////////0+//////y//////////////8c//////////T////////////////////7////7/T8/////////8//////////////////8v//////////9f///////z/4///////////8/f/////////59P//P/////b///////L//////////////3//////////8////1////////////////////////////+f////////////////////////////////////////8///////8v//////////L////////////////////////////////3//////////////////+PX///////8fj/////////f//3//////8y/////////////2///z/////0////////9f///////////////////z////j///+P////////+f////////////////T/8v////////////+///////////9v///////////////y////////////////////9P///////0///0//T///////////////////////L///////////////////////////////////////////////////////////////+5r//8//////////////////////7/////////3//////8//D///////////////iP////////9I///////////////////////x/7//////////////////////////////////////////////zw//////////////7//////JP/////////R1+v///yz//99/3fb/3F/v/y9s+pX/j/fa//n//xhP//9i/OX09JTvBDT///L/9PnjSAb18Y9PMf6H//+i//r/FPH//xX1iGr1qxuV8v/1D2/z///Tz5+qJ3lP3vX/T/8dL5FQ//Z07DDzP9r//F//dfuv/8gu/0XdL3Px/f//TEL/r/f3JKT2//92v2/7j2k+8v+PzLyrET/4f/r9Gv9r/3//+c+/P/VP/8X/9vfP///6//gS//b2X/9//y9Pvv//q//w////dv//QP9vf1/////0r0r3RUQYL/j2r19Gzw/3//9fnhT4X6//4n9ELy/w/1a/9vY+Efr/T/n/Hvgz/3/7Ivz0T/mfT/9j8/9v/8L89B//z//d/9T/8nWU/3/5L/H///L//9H+f/j/3/84sf/z//X/jCGfnzTy////I/f/v/P0jy///1kv//9f//Zg81TCRlr//0///x/2T/9f//b/+P9ff/vZ///7//+F///fcw+PhvL///r///Hw/Ezxlvb9+PH1X/7Vj///r8wjT2/29/7/8c878m//aF9k9I//L/s/j/9pwkUeP/YuP5KtP/A08vif8y9TNv40v/+vUb6p/x77v/+fa8P/9Kfyw/+f////02/fVP///v/b1M/08kPqKP70v/Tz9v/+/S9oBG79WL+////i///+/x/89B/xT/9//78vfyT2dw/5/8/w2i+chs/9L//082Y/30kUHi+/Pv///8M7X/9/+nL///+ZL/OiX/NfaY9//0/5f9+r9Y9JTy//Py/2/8/EMTqf/+8fav/U/89X8bFfpt+C/+M6z/+PX/Lf9P/tOf/2Xy/+9ff/9w/0Nv9/9/Sv/4j/YY+PT+z/n+9PT2///x/5NIX8T1tDQzRScP8W8T/qVv7/oy//h1RPZaVf/28/h5+r9Xfy//p/L5/28lxv9E32L/Iff/qf9yX///z5S/o//4/xL///z7v/P/70/x//M1T0tPdV8rP/OSX/JV3/JfyvFf+v8fbC9v9z/msSP//4ORo8+cX7vF//VfRV9vTF/f7//+b/j4r/8/r/Ivf9X+c+9HyS//+TQv9P//QvuPun9Pgv/vI8L/85b/+fQPPdI99fL4oi9C8/A0v3Hz92pTx1dPdvZFRnFAZVhPokMv+H8YOPVJL/E/9Jyf+6amX38/81bvb080r1+B/R/8T/AW/DRZ/5739/8i3y//X/d/A2//a4gX1fPvG/P88v/13/T//0Ly+J5v8z//h98///+P9MIoFPX08WyCdv//dv/y/6//Yf/yTjP2/0+3aJI/LxX2s8///yeYRkfuz2UW9y9H+ET+k/8oJfFZ/zIj//88dd/69/zxo/T///b/T/V//3WfFCb/Y20rRv8flr/9d7By9EBvGfb/r//wQi9f/M/zRvHv/19Y//mqf//094//o59fLoQ/6f+fT/8RePG/+hWvf/80P//39j/1//L8LySfT///P/8h/z///7JF9M9v/2+f8S8xP1v8P/Ff///4f1/6f/9/6vr/n/9f7/9f97b/7Pcz//L7////////////////9f////////n//vL////z////8///////////9v/////8/////P/////////////////////2////8//////////z///1///////8//L///b////v+fL///c73/z////9////8vL/8/7/4v/f///1/5//9P//////+///////////////////f/z/+v///////4/6//9P3////4+f//j/////////////////+P//+P////////9P+/v///////////T//////5/1//////+f//f/////9P/8//9//////67///////L+///////2////3/79////////////+fnz///7///5T///9P////////9f/////////y////////n5r//0n/////1f//9f+//////f///1+v+P///////2b/3///////7/////p///L////2//////////9Pr////f//9bR4j/////b///////f9L7/29f/8X//3/////////v////////b/9f/////////0////////X///dP//////z//5///////9P//////9//f6/3/f////9f///+///2+P//////9v/////L9f/3//////////f//y////X/z//6//v/8/+v////9v7//f///////y////////v/////qm//+P//9M7z//////9c///////9/////8//X9//////j///////8f/P//////9i//////+////2//Vv+f+v9/9fv/////+P9P////8PP////9//3/VPb8//////r/T////88/////8//////v///////yz//////6//j//y//9D///z//f///9P//8v8///////////7/b///f////5//////////////9f///////0///////f//v/T/n///L///////+v////////pPn/q/////////9f//b+/t////////////T0/6/P//////////////v///8//f/3///9///////8////////////n////y//n/j/////T///L/////j///v/9v/+//+///////////////3///////+v////+C/////0/////////492//f/+v///4//r2L/////v//////+////8v//+/v/////L6///////////0//b5/y///4////Wf4j/////3/P/////8///8////+v//////3/9P////T1T/+/yvn/T////////y/P/////h+/////v/////9k8v/////4////////v9J////////33///9//P/5///////v9Pr//f////n/fz9E/f/////3//z///v//8L///9P/y///1////X///////////9/7//y////8v//////tJ9v//////+29v///4/9///////2////////kv//////9/////////////////8f//+f////////+vT///////////////D///////////P/7/7//7///////9/////////z////////9v/2n///////P//4//93/2///3////j/////Vv///0///////////////////////////+Tzy/H///////+Y8//////f3/8//7///////v///////////8/////////8j/X/+L//////j///////9f+f///6//T/3/n//////P/z///1///v/P///////f/f/////2r/r///////z7X4X//8/4/v///////47/////D//y8rb/NP////+f//7/9/////1v///8/////L/////y///////PX//////8/79P6j/Pdv//Qv////n///////aX///P////b/OPLP//P//vyfU/FPpf/+P390r/L+////b//////z0v3z8x//+///hv///////k//8//0yp//L1Kf/8+Pb/z///P4//3+Dz//r/+///rU+POPb////18vT9///2v//2z//68f9v/z//81/4f/+v//j////1//H3//////+jP/4n/////5Op/+///y/z//tP///1np//Py+p8///9vv0//lPL//P//////f/fz8f//T4/48v////////CP//b+///97U//8z8/8/7////PL5///6X08Z//Jn/O/E///v//////9H///1/3//+l/zz3/K8//3n/+v//+fP/KvJ5V/Xy+P//8/Ly/y/P////Gv/////2/y8yr/NPnyz/q4////hPnf///////39PP0jy////uQ3/J/5/X0+f9P/2//+7H7j6b8/9////////+/cvr//v/z//u/T68y/4//v////xz/3y///5/5/p//f7f8+jNPv/+Pv////4+P////+P/z+/v/9P/PX////////46v/4///8//jf9v8fL/L//P/////6///f/vnr//93///0/2/a+//3//Ib/////0//+///N2+y/3X/83/0T/91//X9rz9XL5+/////+//////78h+fX1LG//+P/5///1/1//7/+r+P//9P9tL///f/////T2rQ8/P//y80v/////b////w9ff9/////7/yVP9Pr6///v//8/////9v8/P////y///w//X/////X/vfb/zv/4wv9f//+N//9P/8n4yv//9t+7/4z/9TL///L/9P///6//r/v4/3///9z/RV+v/8/y//9v/1ew///1mPYf8//0/676/7///y9n3f2v8v9P/ZH/////8P////////9f//Y/8/////if//9v93/2r/T5vzt/8v8t/PS/b/f/////8Z//b////9//76//+f//r/o///Sp/////w/P3///9P/5L///9/L48/j493/+/////3//byn//z8fdv+f//O/+v//TE+fo/Z/9q/SB/P3Q9H///8/L///L/9/X1//z//4/3//P///////////X/I1////9//fRv+6f////v//L/f///8//4n/fy/////xv/PP//////8/b78f//j/Qa2/X//9o462/1c/X///f2/9/xr3//rf7//2/4+/+a/fP//2ryKPr//1//8+X////2////n//y9f//3/T///v/b//+rf8/Mqxv//+f/3r/b/8Uz7/////D///8////P1///////0e/+f/1XxP9///0//Pv/1/8SR//Nf///y/z///8//L////P/++//+X/z/WZ///0+///f/Wp//P///f6j+Rf8/+P//+ffy//sr7///9P//+l88/P/v//T/////////9fd//6v//////////v9///Ly//Ty////P//7//////+Y//L////0///////3////////z///////////f/////b0//8///r////+//9fv5/3///+/6n//3yO//v//09P9vb5///////P////+P7v////b/n///H/9h//////z+////8/+azP///////8//9F//9P////////9Kj///////9////2//76//90///+/9//af/PPf/f///5////////////+r////L//8P3/2//8v//L5+f7/+v9f/z////f///////ZP/yb///j/9f//////3/r1//n////////3/////f/6v//P////zy////9P/0/x/2//+v8v/4//////+v////f////+///8////////r////////////99lnf3/////lP5F//r////2////+vb+av//8v8y////+P9pSU3///////9f9O+Pj//2Nf/L/zT/b/7/P3//9s+P//////T/z//69vL/3////++P////b53/b3///48vL///////95///////f+8//f//39z//T///T+V/+f8v///5///0/7X/+P/y//////z///////X/////9PP////y+Cb/9S//f7H6////328f/+////f/9P//9t//8f/1//dfg//5b///95/P9Pv8////////X/b//v/3n/////////z/////+P////K///////+v//nyb/L9/4f//////0//////n/ny////////9v///7f/9v///v//////9v////8Pr/n/9P/////P/0////vi/9//nzX/////v3////n/8f////979//7f////v/8/8/9P////5////+/////////+P/7///yb/9P///+//b///pf///0f///mf/////0/2n/qv7P//9+//K/tP//pvM+////+s//j/+P/////0////j///7///9f///y9PUv3/v/T///f/////L28vbfj/87/z////+//y///5/49//f9P9vb/v9////+8v/j////////////+7/4qnzT//+//n2///1/e////9v///29vX////////////57/////L/////z///+ab//zf//////H9CZP/////4/////2Qv9P////+K////PzD/9//////+//+P/1j////7//////P////z///////5/T//f/r//P//n/////tPT///9M/3//3//////69P3//5///89/v//+/5/f+P/9LP//ny////+fv///+5X/jfP/+v/////6//////v1///1/f9P/zr///n/9fk//5///49fT5////////X///9P////////xv/9/z/////////zS//5/2//+E/3///0/3/3/////+3////y///////////v////v0/////////67/f////////////v/7//////////W////////////////////m///z////81////L1/2////////z////0//////8f///f8/9P////T3//////8v+v/////0///////////////9/x/u//X///+P////H//0+v////+P8/yP//f/8N/////2//////////+/hvT/v0////////////9P///////0//8/9f////X/////////b/+d9///////D/9/////////rP///P//+O/y+n//////////////9D////////r/T////8//////3/7////////2/////0//////b////5////5f/////////4//////////j2//////////////////P////4/////4//j//z//+/X/7//1/////3////X/////////+v/////5/////Pn////////4////+P/4//+P////+P//////////8v///+//////////////b/+/j//////////////6L/8////0r/////9v/////0/6z////////7+////////8//9k////////////////9f////b///////////8v////8v8v+//+//3/+f//+f////L/+i/7/////////0///P////////////X//////z////////9/////////8v/////////+//H////5L/////b/+Pn//7+v//////Q///v//3////////f/8v9v/////y/5L////5/////////3//////9//zX///////b/9P//////////ry//////7///////tP//////X/////////X/////+//2//////////+P/O/f/6//9/9////3///79PT/////////P//4////////+f////////89///+/////y//////8//////9//j/f/7P///4v///8v+v/////////5//8//////+///z//+a/Y/////////////////0ZP////v/f///1P+////////////4//r1/P////////8//9r/sf//////9///////9p//n///9fz/8/+////////////f/9+f/5/v/zf///z////5//n////7//+/////////+v/f/////8/////////////f/////////5///5///f/4///lr///////+P///////////f9////////////////6//+P////9v/////////6//9H///////////////zO/////////////////b//////5//8s////////r//v//9f///8//////////8f/9//P7//b////5///////////y/2+P8v9t////P///////+Pj///3//5/y///////z////3/9f////n/n///////////////36////L///3/////////8vn////////////y/2///////9//////+PL/+f/1//Sf/z/7/0/PX//0////7///////9//2////////9v///6//+F/////6//+/Qv/v///////y//9n/////f8/////9vf//////+/63///X+/////P9//+//T2/+3/P/n///////j/L//5////////v/////5v/////////+/////////5/P//////+f////8//7f///z/z//P+P+v//+f7//////////////////28//////7////////////////9j/////z//9fKi/v/////6////T//93f/f/////4//8f//+G////////////T5//j/////j//3////+//////6X/8v/z/0///4///P////X/////8//////3/0/////2P//2/////7///////7////T///iy////////+f/////3///////2/////yn8////+/v//4/////2//z/////7//f//////////b/////9P9/10///f////9P////SP//////////9P////L/3/f//z/3///2//9v/v////////n///T//////////////////////6//9/r/////////////////74//Vf/////////0//r0////9/////8v/z//////////z//////////9/////////f////////D//////1///+//z/T/////z//w/+////z//3///x//j///////f/////9P/z///1/7//L//1/////z/+///z//8/j//////ftvv/x/+v//////+P/////8///////////2P////2////////b9///z////T///////////////////+P//9j////9D////8vn//4////z/OP/f////////+v////T/+f/////////+/6+f+f/1//////////////+f////9P/6+l/+//////////////////9Z////73//////+v//////+/////b///z//y//v/q/9f////////9v//9/33///88v////8v//////////////////+v////+S////9f////+f//9f/////////////////+////7//3///////////x///f////X/9P//////////+///8//////f//////FPX/r///r///////////j/////////////////f/8vT//1////+///T59v//3/f//////5/////5////////j//zP/////e/Rv////8m/////////////2////v1////+v/7//9v//9f///+rP///+////9P//pP///8/////////////////2r////4r/////n/fP///////////////////////////////0////////////+////6////+P//////X//v////f/T/////////9f/////4/////////v8v//+P///6//8f9v////7/////r///////////////L//+//80f////2/f/1///////////////+/////9X////0////////9/L/////9v/6////n//////2///////+////+v/0////3/m///+///9v/3//////////////+P//////+P////+f//T///////////b//////5//+P//Tv////////L/////z/////////////9P7////////78/9P/////3///////////P////////////5//9//b7/f////////8v7y///9v/////T///////z////P7//P//9P///y//////////////////f/////f///j////////5////////////v/////////////b//99P/0///////////1////n2//////z/////70//v///////////b/+v3///////////hP////////9/9v/5+P//////+v////9f//+f//+f//8v///0/4/6//v9////////f////////9//9v/////2///7+P///////////JL+/y/8/+////////////X////z//+P//////////////////X////6/////////////+z///P///Xz//8v//+P/4//7//0//////8/9V///P+f//////9///////Zaj////y///////0/1/f//b/8v//////n//z///////////ab/////T5///////f//////+P/5////z///+f//////H//////////93//////9///////Tz////////////1/0//pf+v7vPf/z////r///r/////////z/RG//r/+//////////y////8///////9P//3////8/6///9///P////8v/////z//3////9f///////3/b/////8qv//1r/X/////7///v/////////j//////9/7////7/8v/0/////////4///3//9P//L///////////////r////+//+P/P+f//9l//8/////b/+f////X/9/7/////v/////L///919f//T/+4//+f/4////////ev//T/8v/////////////1////7/+////8/5//+fn/9P//////////Vf//8///9P9f/+3//////3///////6/////////4/////K////z///b/9P/////z///////0///P/2//////////////Vb+Pi/////3////v////////////vy///0//9f/////////7/////////2////8v///////f/9//j/z///////+P////90/////////////P/z//8v////8v//////////9vz/P////v//7/////8/7/////j/////z///T////////////////f/////7////////3/r/v489/////1////+///////v//+//////////////f/7///j/cv9v////////xP////////uV/4////8//////////57z/5//////X/////////b/7+////+f/5//////////////////+f//9v+vn//////////////7//////////////////////////////z/8///r/v7//Lv/93/7/////////////r/L//8//////L//1//////////////////////////9/////////T///9f/////////+/v///y/6///////5/7/+////////////////+///////3//3/////////3////////////9v8//////v9P//////////jv/////3/8////////////r/K/////////////+P//+f//////////z//v//9v////////n/f//////2////////X/j/////j////0////9P/////f/////7////f///////////////////+f////3////9////T////////////7////////////////////////////n/////////////////////+P////lv9PX////0T////////////////////6//////T///////8///////X/////8v////+////5//////+v/4////////P0L/f//4//////L//4L////////3OP////8///////////3////7/7+v/z7/R///v///b///+f//Mv////////P/////+f////////////////+P//////////8v////////////+v///////yz////////////////////5//P/+///////8f///v+f//+v//r////0/////v////f///f////4//////7////z////+///+5////7///////////////9f///7L/////9P////8a////////9vj/////9V//////////////f////////////7////////9l8/8/////////////v////////////w//9v////////j/////////8v/+/7/u8P+f/////9///y///P///////////2///////z8uj/////////z///////j/f/RPT//////1//////////+f////////////////iv////+v////////8///////T///9v////////8////////z/////P/f//P/8v/////8//////////9/+//+f/9v//+f/P/P////n+f////v//////////////9P///////5/7//////7/////////////9P////////7/////////3////3///1//T///T//1//v///+uf///////+////////8//tf////////b//5/////3//////////////////////8v/1/z////////////////z/////f/9f////////////////////+/////8///9f//////////////////////n////////z///////39P////X4/0///5//j////////8///6/////////5/////f////P8/z//n//////1////////+a+f///5///6/////////3///f//////8+//WfT//0///////////////v/////////////+83v8/////////3j/X7X6//////L///Z/P////4//////z///////////+P//b4lf///R/z//7///8v//z//m/4////g///////////////f/9f//////T////z////9f//////////+f///2b///xPJP//+PT///////P/8/////////////8/8v/v//8/P/T///////////////+Pn/+P///////2/O//+v/y///0////rP////////j///zP//////b/9v//////NP////////+P///////38////////0/////1P6/C////tv////pP//jz////////X/////////9t//////v/P////////////////7/4////////////V///TF//////v/////9P/////4/////////////////3////T/////////9///f////////1//2f//////////b///////////////////+6//r//////////2///f///////////0//X///////8//+/7//T///T//////0//wv///////////////////6//////////////////j////////////v//////+f////ZMP/3//8//b/////////+///////+////7////8v////P///////+p/3/v//////////////ry////3///////////////////T/9f/////9/f////////3/+u9/Q/z///////+v/6//////Kr/z//zP/0//+/z///+f////////////9v///f////r///r///8v3///7/+v///x////f/////////j///n//////////33//////K/////////8/0/////////0+v//ny////+PL/9f/////////8////+/c9/z////j5///3+P//9//////5/////z9f///0/+////////9//////2/////////////////////7//////////+///////7/f///+f/3///8////3///////P//8//jv////////X//////z+vj/n///T////8////////r///+//5f///X///////T/////v/////n/////f/////9v/0/+//8///z/P/////////////9v/////0v////P///////////////5/////zv/////////////////////2P//v//////////////////0//n/////////n//////////+////////8/L////////3/////////59////////f////////8///////////////////////////////////////////////////9///////9v9P/z//9b/5//9v////////////////////z/////////v//+//////+Y//////////////9P/f////////////j////////////v//////////f/f////+/////////////z///////////6////////////////////////////T///////////z///////////////7/////X0//z/9U/0//////8v+v////////////8v////////////9////////////////////////5///////P/////////09v//////////+v7///////////////////f9//////////////////b/3///b+////////////8/+f/////1///////////8///////////////////////0////3///n////P//9f////////9///8/////2H/////////5/89/////////////+f/Pj///9f8z//////9///8/+v////Y/////7/////////////////////9/+5/z///////8/3////8n////////T////9////////////v/////////////////9vP//////////8//+P//b//////f//////sv//////////////jf/////////0/////////z//////D////////5//b//z//L///////////L/X//v///////////z//7//4///x////////////////////////j/////////////////////////////r///////71b/L/9v///////////////////f//9fz///////////////////X/+////o9P//////b/////////X+/0/////6T/////X//////2H//////9//////+Pf///////9f/////0/8/9//////+P//////////z/+f////X/P///////////9v//H//f//XPh////////////////E//////////////9////5v////////f////+P/////////3+v/7f1///////y//b/zyT///////9/////8vX///////+////0/////////////////////////5//zz///zf///L/8P//////8v//3//z/////7///2////8///8/9P////L////+L4r///+v////+f/9/47/8v/7//////8v///8//X////////z////v/L//f//f3///6////+f//9v+f8i//////n/n///////8/////////n////////////v//L////0/+//8///9///j////////+//+f//////////+v//8v////////9fvz///////////v///y////v////////8//////r4/////////v/v36//z///////Zv//9P//+///////+v////////j/kP+/////////////9P//8/P/////2//////89fb/j//4//z///7////+////////////////////////+P//////////////9v/////+///////y+S//////3///n////////f9f//9f//l/9v//////+P///////1//9f////P//////////////1/+b////28v/////////////fpf///6X/X/T1+i+c/8//j/////+P//////////v/////j/7///W/f///////9//////PX//////////v//b/9/uv//n5////////L/////////+c///////P//7/v9////gv//+m+Z/////7//b//////1////+///z//9/4/////2/z//j///T////0//////////////T////////1T/j////k9///////r//////2//////+n/+/5//j//z//////////////////9//f////+P/////y///5///2+P/6/+//fzn/////Zv//9//78////+////7////29f///4/z//8/////+/////+f9f////9Y//3//69P//+4////////////T/Xx//8v///5v1j/v9///2//P/8/zz///4//////8v/P///6T/////9f/y8f9P//8jse//r//2///9/+//////H///80/7//n/9f///////1+l//n/////////D9/3/3/17/8P////9u+/f+/x8///9P/2/ynw/0r////////++v//+P//n///v/lv//+f///48///+//z//j2////+//////z////ZP//////n//7/F/27fb9//909P/1bPT/v////z////X0f/9f/3////9v89/O///8+fT/+P/1T5+f////r//3mf/////////8////r59fj/j/r//1//f//4T/P/j/P/kv//9//+8v7//7////////P/P28//z//hPf3D+//X/L//P//j/+v92//+vD/+v+fX/L////z/L//+P/7//////////NP///7mN/0/P//////Iv///P//9v///x//v//1/9+v0/+v/48///O///zf8y/+//86//9o3///////8vnw7/////////////8/////r0L/+v/ZT/9rQ///L//////////0///P////f/H///9U/08v/4//b////////PSyMf/5//////bf//b/////////fyr/8f/////////////43//236/8///////y///z9fOvP/v/8mV//6//P6x///////9f/5/2//7/P/////H//2///////n/////18U///68f/9//////////9v/5/4/98vT/c//5////cvb/G/+89P/nP/c//2//XN8P//9vT/1P9v+6b1P/7/V5///3////b3/y//+fT///////+P//////////////v//flI////9//5//+//5+J//j//3//NP//////el//T//////zr//z/P9z9/+f9v///+/v/5r//2/////6/1W//4////j//v7v3//5T//8Qo///1P//+/8//T/n//vj2//L/T/9//////4uINYiIiYiIiKqqzMzMzKqqqnp3d3eHiIiIqqqqqqqqqqqqqqqqtt19cneHiMnMbGZ2u7u7g92ZmZlmZmZFiLublpmZu7srp6qqamZmZmZmVaqZmlhUu3x3d3d3u7u7W9paVkU0I4KIiIiIuLu77oyUaDIzQ6qq2t3dZqaqqt3cnZmZmcnMzDOFiIiIqKqqend3d3d33d3d3d1NWYM4MzM2M5Tdd3d3Q4iIiIiIR0RUREVERERERERERVREd3d3iIiIiIiVmZmZNKeqqqqqqru7u5mZmZmZmZmZmZmZiYiIiIiIiIiIiDioqqqqqqqqqoojdkZVp93diIiIiEh0xtxrhIw0QsfMzMzMZnZmiIiFiGjISXdnc3eHVUWZmUk0M0STmUm5mYvT3d3d3Xd3d3d3qqqsRKnZfbu7u7u7d4cydHd3d2Y2ZGZmRoiIiIh4d0eIiIiIiIiIiGhmZmZmZma7i0iXqqp6d3eIiENUM2dWdHeXiVcmM4OIiIiIiIhlZmZGiIiImMukTFTIzMx8R4SISKpz3D0zM3enmoiIiKiqqpqEiIiI2N3dUnd3J5aZmZm7u7uIiIiImZqZ2t27u93d3ZmZmbtLund3h4iIeJWZWczMrKqqanR3d3d3lLu7u4iIhtxNmUnd3Z2ZpZpEd3d3d5iJd3d3iIiIzMzMzMx3lJmZmZmJiYlkZnd3d3d3srurqnp3d5mZqqqaiZSIqKmpg4uIaHdHdsh8zEl3h3d3d3d3ZmZER2SGzLy7e3d3dzeIiChkqEqpmoqIiIiIiEPIZmZmZmZ2d7e7u0Uz2Y2IiGglIiJUlZmZhImImdndemZ3IkIog6qqqqqqmZnJVWaGiIiZmYSYmZmZmXmZmZm7u5uIiGRmZnaHiImqqaqqmZlpd3e3qqqqekeIiIiImJmZmXd3193d3aqqend3d1NVNbibRNlrg4i3u8rMx8zMzJyZmTkj3u3d3d3duquru7u7iEOIqqqqqqqqqtrdnJl0d3d3rbW7q7vLOWZmZohYyszMvLvb3d2IiIiIiEN1d91ZmZl3d3d3d3eqqqq+Z2ZHqXd2l5mZRrhrhIiIiHh3h+7u7t7d3U45iDgyM0NEd3eHiIiIZmZmdlnMzKxZiHV3V9rNzMzMzMysqsrMzMzM3N1NuVhERERXiN3dpczMzMw4pb2reHR3d3eGWFVVVXd3lLtmZmZmqqozI2ZmZt3dc4iIeId4R0eDiIiIeGZmVlVVjTSUu0mUmbu7m5mZqaqqqqqqqqqqamZ3d7u7u9nd3d3d3cw8p6p3RoiIqqqqWjJEVZlHc3esyKwkZ3Z3d3d3mIiqqnm0q7uLiKRrMzPDe1VVZWZmNlOXy7wmMpSZhoiUVyMzRJmZmZmZmZmZqqqqu3p3d3d3d3dmZoeYqqqqiIiIzMzMq4l3qqqqqoqIiIgzMzMzIyKIiKiqqqqqlJmZmdnd3d3dqpmqmaqZeXeH181IkpmZiai7u6uqq+7u7u6emZmpqqqqusvLM0M0RJS7uyIiMzNDg5lpRERmiEiUvLuMqnN8g5pE2d0yk5klhoiIaLnu7nd3d3d3u7tH2pc1qKuqhIiYmZmZmZmZ6e6Mg7trZmaIiIi4Sru7O6i8vMuLSKeqd3dXZHc2yMzd3YiIiIiIqKqrlKqqu7u7hIhYd4e4u8zMzMxrqqqqOHWnq1iIiMzMZsbMMjNDZGZmZqWqqlY0ZmZ2ZnZ3dzen3d19d1ZFM6OqqldVY2ZmZmZmZmbMvEeIiHfXrYWqqqqqu7u7u7u7u8vMR9i9m0SZ496OiIiImYm3u7uLzIRFVbo7NGR2Q7m7u7tG6d4nIyMzmWlWVVNVeGY1d2Zmh4iqqqqqqqqIiIipqoiI3XyEiKiqmkSIiIhmZmaHeGdWqFeZeFbMzMysqqqIiIh4mKrNzMzM3DNjmtt4d3d3d5eZmZmZeXd3d3d3d3erRMmqqqrunkR3d3dzd4eINFPKvMjMzMzMzMxWVVWZmVTJvMzMzMzMRERU3e18hId4iHeIh3O3u7u7u6S7ZmZmlKpVVXd3zMzMzGdW1VqUmTJDdGZmdnd3ZWZmZmZmVojMzEeqbFWUiIiImZmJuFp3d3enqqrKzKyqqqqqqqqqu7u7d3d3d3dXd3dHRESkqrszM4OISETHvMy8i4jIzId3YpqpR8nMN6qqqqqqeFWIiGd3ZGdHc3d3Z5l5lJmqRLm7m8zMjNvd3a2qdnd3193d3d3djVVV1d3d3d2ZmZmZmTJzqKqqqqqqqqqqqqqqhWxmVVWlqrqZmUm5mZmZmZmZmblplIszZmZmZmZmZmZmZszMzGZmZ4Oqp6pkZpaZmUlEd2dmZmfd3d2ZmYmIiGhmRFRVVVVVJTVTR0RENGZmZmZmZmZmu7u7u7t7NDMzM2O6qqqquidUZLu7a5mZMzOKeN3d3bu7u3d3h4iIeHiIiMjMzMvLy8zc3T13hJs4Y5hZMjJFZmamqqpERGSZmZmZmMyqNnWIiIiIu6tHmZmZibu7u7urppmamoiIiEV2dne3u7urqqq6q4iHubu7293NiIhIiIiYmZlziIiIiKuqRDMy2N27u7tmZsbMzJyZRoiIaHZmZnZmZmdmNpaIOIiqqqqqqmWEiIiIiKiqqnd3d3eXmWkzMru7u7vb3d2tl5mZmYmIeHeIuKubeaqqqsw3Y2ZmZmaZmSkzM4OIiDczMzOzu7t7h3d4N9jNzMysqqrMzMzMzMysh4ioqtpJlNzd3d1KyWZmZlZjZmaWmZl4iIiIaGZmmZmamYkkwsycmZmZmbu7u3d3d3d3x8zMLHenOMyo3d3d3d1NpnylmpmJiETJd9bd3d3d3bu7ZqaqqqqqqnNEmcnMzFhUOENGd3fX3Z0iM6OqqoPcSYiIiIhXNDNDREUyZXd3dyRERERERDMzIjMzc3hHhO3d3aw1yCdkRHd3d3d3qnpUd3dnVUQzdsfMzIiIWNvd3YWGiIiIiLu7m5mZmZmZybzMy7y7u4uIiIiIZmZmxszMrHd3d3e7iZjJzMysNsPMzGZmppiZqqqripmZdChmZmZmxszMd3d3qqqZmZmJiIWIZNukfHd3Zie2qZmaeni7m9Pd3YOYmZmZmZmZd3d3d3e7u3XMfHenqnqF293du7vb3d27u1u3u7vMzL12d3d3t7vLzLy7OciqmXl3d93dZmZ2d3d3ViS4d6d6NENEVVXMzKyaqqqqmqrMzIxnZlVVlJmZaWZmdHVmZnZ3yMzMLDIjmUTJzNedRKp4WFZVlUmUuziI2J137u7urkXZvsvLu6qqqnp3d3d3t7u7u4Sq2t3d3czMvLyLN1ZViIiYmZmZmZmJd93d3W1nZ2dnZ2c3qLq7NdjdfHd3u7u7a2ZmxszMu7u7u3t3R5mZdLe7u7tVVVVVVWVVu7u7g5mYmYljZoeIiGZmZ2ZmZmZmq4ollyR2lpmZmZmZiXhi2t3d3d1yeHdXqnpyd3dkZnKsqqeqqqqqVMbMrDenqoiIeMPMzHd3mZmZmbm7S7m7u5mZmaaqqqqKiIiIMzMzkpmZmYiIiDiVu7u7u7u7u7u7zIyIiIiIiIiIiIiIiHh3iHjd3Umqmru7u7u7d3dmdnd3d3eXiIhId3d3d7e7u8vMzMzMd3d3d2NGRESkqqpKlmhmZmbdeWd2ZpSYmbm7u7tmZmZVRDNENMzMvLq7RqdndmaTqqp3d3d3d3eqqKqqqlpmZmZmppmZpbtndnd3d2eHiEjJnJl0d5mZp5mpKjJD3N28g5mJk1WZVEZE093dTalqlKqqiHd3Z8PMfHd3Z3d3d3d3p6qKwszMzExTh4iIiHiDh4eIiIiIqKqqqszMzDhmdXd3dmZ2Z3aZmYiEiEi6u7u7nCQzpbuquququ6pqZmaIiIgox6qpmZqZdHd3Y5kmUptGVVVVzMyIiIiI2N3t7j7Y3YKqqqq6q1W6u7uLiJmIlJmZiZmZiJmZ2N3d3VVVVVVVt4yIiIhUVZSZmZmZmWaWiJmZSXdnZmakSndCmUepJneHiIiIiHgnQ4WIuLu7u4g3Y4WImImDd5eZmZmqqqqEiIiIaGZmZmaImFdndqaqmXd3d3d37u5+dmd3dneIiIN6Z3eHmYmYmaiqOnd3d3d3dJeZaWZmrESpqprJ3M3d3MyrNiIiMoiIiHXLfHd3d3fMzMzMzMzMzMzMzMxch6iqqqZGmWdKiIiIRJmZmYiIiFhVVWWUapSqQ4ZGREVUVVWFiIiIOMhaqqq7u7tqg8zMzHd3NCOCiYh3d3d3d3Onu7q7ZMrMzN3MjYiIiIh2yszMrKqqdHeHiIiIqpl4d3d3d7fLrLpKZmZm7Li7pczM3d09d2e2u7u7u6vMzMuZiERXx72GZnZ3NjQzMyKVunZ3iEmZiYiIiHh3p3rMzMzMbGaDiYi4i5VqZmaGiIiIiIiIiIiIiKiqqjeqqqraN7tLpqqIiIiIaFLX3d3d3URERDMzo6qqqoiIiLrKzMzMzMyb1N3d3d3dnZqamZmZmZmJeFeTaUPJ3czc3c1M2d3d3d2qmZqpmpmZu7tb2u3dVzhjZmZlZmZmZnZ3d4iImJmqd3d3d4eIiKqqqpmZmd7t7Z6ZmZm4l4lmdru7u6qqqqmamZqZdzeFiJiZmZmZlEmU7J03ZmZmZoaJiMjMzIhEd0dEQ5aJJ4Z3tnyqinR3t6xEuLu7u7u7u7u7u7u7u4jMzMzMzMzMzMzMzMzMzOze3e7d3WR3qKrd7Z0miGg0VkQzZWd3d3d3l5mZmYiXmZmZmaqqqnc2yMylTbq7d3eUqqpqZmaUqqq6u7uU3d3dbWZmiIiIiIiIiIiIiHh3d3fXzUjMzMzMmZlJZmaqqpqZmZmZu7rb3X14SIWq6r1XVURVVVVElJmZend3R+7OIiIzd3eHh2dmZmZWqqqqqqpqZmZmZqqqqqqqioiIiIiZN6mamYmIiIiIhmmYmczMzMysqqqmqqp6d3d3d3dmZnZmZ8fMzLsnMkWZzMy8N91qhIiIZmd3d2Zzd8jMzEmkysw4MzMzx6qqqmOomaqqqqqqmru7u7uZmZmZezV3d3d3u7t3d6KqqqpmZmZ2d3d3Z1alvLu8u9yNRnd4aKTdVUVJhIiIiGhmZmZmZmZmZmZmZmZmZmZmZmZmZmZmpqqq2t3d3ZuZmZmZiUN3NLqIiIiIiIiIiIiIiDiDu7u7u7u7u7u7u8rMzMy8RmaUu3t3d3d3d3d33d3d3d1rzMzMzdzMW7u7u5mZmZQ6tmJmRt7d7VVlZoaISGSUSaq6e3dGeIhmZmaISHd3R8jMvGZmVTVVRURURUQzmJmZeXd3d4iId3e3STN3d3eqqnp3x8zMmIiIzMzMzGxmpqqqqtrd3d3dqkfJzMzMzMzMzMzMzMyMiIiIiIiIiJiZmZmZmZmZmZmZyczMrJp6iIbt7apqg4d4iN16g5h5mZnZ3a0mhWlThzZ3d8OMZUWjqihzN0SGiIOIiO7u7u4rdXd3d3eIiHhUVTWmu7xJd8xrMjMzs7u7u7u7u7vdfKOqmrqrqnd3d6eqmpl5u7urqnoyqKrKzMzMiIiIiIiIiIiIiKiqqqp3d3d3d3d3d3d3Z3Z0VkWDR4mqqqraWZmZmXd3d3d3t7t7d3d3qqqIiIiIi4ioqru7Sbu7u7u76+5rhLu7u7tmZmbW3UmUqqpml2l3d3KsqpqJiHdnc6qqqqqqqqqqqpqZmZmZmZmZmZmZaaeaqqqqqqqqqiIiIjMzMzN3dnd3dnd3Znd3Z3ZXNKS73d09JYeYmZlEVbW7u7u7iIiIiHeHiIiIiHd3d3d3p6qqqoiIRnfX3Tmog4mYJ7u7uzuXOUREVJepqqqqqmSZmWZFNJWqqjJDRIiIiIiI161olIeIiJiZmZmJiIiIiIiIiHl22d2dmZmIh5bMhMlrlLuIiMjMzMzMzMzMzMzMzFVVVWV5mWijqqqqqqqqqqqqqpqZmZmpqqqqqqqqqoiJOXp2d0czdHdHd3h3p6qqqpq6q7uKh2hmh4hEuZt22YiIiIiIiIiIOKi7u1s2mZmJRpiZiIiIaN3d3d3dY8bMzFy6u1mZd3d3iIiIiIiIiJWZRERUhIiIiMjMy7zMvLy7O2RqyXx3d3d3p6qqmZiJNtPu3c7MzMzMzFxUZTJ33d3d3d3dfXd3d3d3d3eIiIiYy2uTqqqKiJXtvbu7i4goM0NEVKVIM+POR9mdmTmYmIlGyt3dPTPd3d3d3d3d3d3dqpqpmqmZiWiDiFhEVIXdzczMbHZ3d3c4qTcjQndIZnh4d3dERDQziIhHyYR4hHdYd6eqqqqqqqqqNENEujLEzMxmZmaHiHhnZmZmxszMjFKZmXl3d3d3d4iIWGbMnIhIRVVVZbu7mEmUqZmpmZmqqjrHvLu7u6qqmZmZqaqqRpmZabu7u93d3d3MzMzd3czMqpq5u7uruqo2mZm5u7u7u0REQ2ZmiJmZRNlLWjIzQyR4iIdnZoZ5l9zd3d1tZkZVZbtZM92tVVVVVVVVVYiIiKq6u7s7d4eIiHhmJiIiZmZDVWaHiO7tWXWHSLe7SzQzIt3d3d3dfTe8qpqZWHdnMzMzMzMzM3d3t0mamaqZmZmDqjJzd3dHRFVWVGV23d3dzUuEaGaGiIeImJmZmdXd3d2ZaSIiItTd3YhIqaqamTiYmYmZu7u7u6uqu7u7qmpEREQ0lbuZmZmZSZiZmYk5RHOmqqqZmZnd3b27u7u7mZmIiJhJhd00Mnd3d3c3pqqaNESUmczMzIyXqampqjiqqqpKqYqImKmZysx6JJmZmaqZqqp3d3d3t7tmlJmJlpmZhIiId3fEzMx8NndnuHd3d3d3iGd3d3d3d3enq7pZiHhzd0dmiIh4VXd3iHeqSMmrqpmZ2d09VLeZmWZmZmZmZpaZeZmZSXd3qqqqqqrd3d3d3Xtyd7e7u3t3d1dEZGZ2dpaZmYl3JzPT3d3dlLuLeCS7u3d37d7d7t3dbci9u0mZmZmZiIiIiIjIzMzc3NyZmZmZmZmZiYiIWYapmqmaRzKGyjyYmZnMnESZmZnMzMxWVVVVZmZ2d3d3d3d3d3ellJmZu7u7u7u7hnp3d6Z6ZmY2iIiIzMysu0iqqqq7u6s2MzNkd3eXeZmZmZmZmenu7u7urqqqqt3dvUqUWlRmVlVVY7S7u7u7mZmZmaqqSpmqqoqIRIjY3Z2ZmczMzNzdjcTMzMzMzKyqu2Z2Z2ZmZt3dlMzMzEmqqrS7u7tmZmaIiIiYmZk5h4jd3e3d3c3MzHd3d0SZycwsM0OUmVaq7t7NSTMzhqmqqqpaRDNTh6qqqqqpSnl3pbu7u6tWiIhoZmaq2luYiJmJiIiIiIiIiHd3t7t3dzJUZmZnZoaIiHd3d1OYR3NnVlXd3d2NmSRFZjTt3Ul3d6nMzMzMYnd3d3e7u8vMzEiEiYnq7u7MzMyZmZmZZmaZmdfdu7s7M6Oqmsq8u8u8u7t8d3d3qqqqiIhIiCinq8zM3N7NzMzMzMy7u7u7lKqKiIiIiCR3d4eIiJmZqpp5d7u7u5mZd3c3lKmqqmpmZmbIzMyqqqqqSmmEmJlGd0QzM2OZSVKYu7qLeIiHzNxMmZl5iIiZmapKubu7mYlTusu7u0t3eKiqqqqqZmZW1e7dqzW43UdmRkQ0M6OZmZmZh4eHu7tmZ2Z3d3d0h6doU4iYeXR3iEi6u7u7lJmZmZlnZmZmmZnZ3d3d3t3tmYiJKbi7zMx8d3d3qzXd3buLeFWViImZ2d3djXeISGZmZmZmdnd3d9Td3d2NiIh4d3d3d3d3d5mYiXl3d4d3d5mZmampqamqmma2u0h25+3d3T2IKGdnd3d3d9idVjOEc3fNrbqrl7m7VGVmVkJ2qqqqu0d3d6qqqsrMzJmZmbm7d2ZFs2dnd3i7u3ySmYmImN3dLTLD3d3dzMysIjMzY7u7u7u7u9usmsrt7e27u4mpu7u7e3d3hMzMzMzMzMy8zNy8izOoipmq7u53d7i7TGbd3d1FRDMzd3enajSqRKqIyMzMzN3dzczMzKyFl5mZadvNzKyqqoqI2N1tVoVIyoiIiIi7u6uqqnd31929c3eHRERFcyO5u905mZlpRUSN093dqqqqqqqqqqqqSoioSoVYmZnJzMzMzGZmZmaGy8x8d3fd3V11hqprVUQzu7urqnp3d93dlJmZmamqqtrd3d3ddsvMrHd3mZmZmbu7u7u7u7uIiIh3Z3eUqqjMzMzd3d3d3b2IiIiIVFVkZmZWZmZmqd3ddpiZZmaZiZmZqqru7u7uiKiqyszMzMyqqarK3N26u6qqS0REeXd3d3c6lczMzHx3d3enqqqqqqqqqqqqqmqGe3d3R7qriIjY3d3d3WrEzMy4u7u7c9dZ3Vl3d3d3g8zLzEypSohDZZiZiYiImJmZ3d3dZmZ2ZmaZmatEdkdENKqqqpqZaFREqEl3d3d3iJmYu7u7q6qqqpOlqcrMPLh7pqq6e6Kqq4iIODOEm5mJylPIvMyIiN3d3d3dmZmZmZmJiIiIiHh3d3d3d3d3d3d3d3c3qJqaMzMzs6qruqu7iESHx7yreHdnZmdmZqXdPcjc3d2dmZlnZ2ZWRVVVRWhFRKS7qqq7u6uqqqqIiIiId3d3d4iIiIjMzMx8c2dmhoiIiMhapKuqmXl3dyczM7u7u7tmZmZmZmbd3d3dZmZ3d5lZY0UjU2Z3hoh3u7u7u8rNfXd3d95sg4ZHmpmZmZmJSGZmh4iIiIiIdkaUSnfX3d3dzd3t3oiIiCgzMzNmlZmZiZmYmd3d3e7u7nd2d3d3J3WpRri7u7uIiDXDzMzMzJyZmZmJiIiHh3h4eJh6d3d3d3d3x8zMzLu7u7uEiWg4MkRURri7dHfMzKqqqqqqqnh3d3d3zJuId5eZmdl8lKqIiIiompmppczMzJQ4tYWIiGVmqqqqipgyVN3d3d3d3d2NiIi6u7uquru7e3d32t3draqqmYWHeIg3M0NEVFVlZna7u3e2u8zMzJi6zLu7h3iHiIdmZkaIzMxFNDOSmTl3d3eUnUSZmZR5d3fX3d3dzMzMzMzMzHx3d3fJ3d3d3XdHmJjdTbeNmJmZmZnp7e2IiIiIiIhmZpaZme7t3u19yWmZmYk2ZWa6undHd3dHd6eqqqqqqoqIiIiIaMxqY8rMZkaIiIh1d3d37e7d7plF6ZmZzMzMzJyZmZmZmZmZ3d3d3VuHiJwzeYiIiKqqend3d3d3R5mpmbvH3d12ZsfMzJmZuZtEiGhmZkVmZqZqhIiYicjMzMzMbISIhZm4u7uY3e3MzN3d3Z2ZyczMzLu7qrqqq7u7u7u7e3d3d3djlLq6qqoqQnd3N0SFu8vMzDy3u7u7iIhIRDMzIpQ2mIiIiEh3d3c3mZmZQ0R0d3d3d3d0d3e3u7t7d3d3qqmpqqqqqqqqqqqJg4iIqKqqaru7ZlRmZmZmZra7d3eHeHhDuLtHqpmZiIiImZmZmXeGiIiIiHOsqqqUiYi7u7u7u6qqqoqIiIiIhIhHyYyHiGZmVVVlyJmZmZmZmZlZVt3d3X13h4iIiIh4d3e3qzbe7u27u7u7iIgzMzNVVXVXp5pkZmbb7p6ZSaRLiJmZmZmZiYiImZmZmZmZlpnZrUVEOLd+d3eIiXh3u7tKubuHeHd4d3inqruU3d3czb1GyczMiIju7q4mp6pq3d2ZmaqqqmZmZiYisqupqXrb3d3dg5mZaWZmZmZmRkM0M1KHmZmZmZmZmZmZmZlJNYiIiHd3d3eIiIh3d3e8zLxzKzRTdnd3d3d3d3d3d7trdmZndmdmdmZnZjSUmZm7u0t3d3d3l5mZzMzMeczMl62ZmamZmXd3d3enqppEmZnMm2dkZnJ3l91dVVW7u7u7y0l1eIeDd3d1mcjMzMzMvLu7u4uIiIjY3d2ZmZl0d3d3d3c0M6rEzMzMlKqKiFiZOWW7u3dXu7u7u4iIiIiIiIiIMzMju7u7lLu7VVVVRLu7W1q7u7u7e2ZmZnZ3d3d3t8x3eHd3ezR3d3d3dzSYmZmZmXenqqpXyqqqqqqqqqrMzEx3d3dH2d3d3b27vMvMSszMjIileaiqiVd3d3d3eIiHqKqqqqW7u7uZmcvLy5tmZmZmZjR0qtrd3d2k3N3d3d2Js7ureFZEpao2iIhGSoSIWKTEzLxWh5mqqoiIiIjEnES4u7u7u7u7u7u7u7vb3d29g6qqeqWqqqqqN4WIu7u7iMTMzLu7e3d3d3d3d3d3mZl5pLu7i4gkIiIizMzMzGp0d4eJiIiI3d3d3WZmZkVkZmY2ZIiIiIiIpu7ud4eIqqqZqqmp3d3d3c3MV6qqu3re3d3d3t3d3d3d3ZiZWFVVVYaHJ3d3RHd3hHhFYppEmUSIZnZ4dduJiIiId2dmNZeZmZmZmZmIiIh3NJiZmZmZN2VmZoiIRKllZqaqqqqqqpo1VWZmdohoZmZ0d3d3V1NVRckjM2ZmJpXMMyOIRdprZGZmmZl3d3eHiIiI2N3du7u7arbt7p6GZ0RUc3fMzMzMzHd3VkU0o6qamZmZN3J3d3eniZNZzMzMZmZm7t1Nd3eYmYmIiIiIeHhmZneHqqpqZmZmZjVmh4eHh4WIeHd3d7e8vJiZiJlndmZmhbvMzLu7u7u7zMzMzMzMzMy8SplEZXd3x8zMdHd3d3W7u7t7d3d3Z2Zmdnfc3d13N5a7d0e37b6rdXd3d3d3d3J2qqqahFhERURElImWmZmZmZmZmZnJvMu7y7urqqqqu7tbI4OZqpmaSamqqqqqqt3d3d3d3d2IiIeIh5mZmZnd3d3dmZmZZnd3iCeZmYiIdHd3uzh3d8zMOjOEV6dJMrS7u5mZmZmZmZnLuru7e3Zml5mZmZmZmZmZmbu7u9vNvbu7u6qqlJmlO9jd3d3dmZmZeXeqqqq6u2VzeLu7u6uqqqqqqoiIiIhIVLbLvIeId3eHeGZmRkel2d3dTZmZiIiIKGVXUqq7d1eIWLu7u5uZmZmZmczMzMy7u0t3d7ebpJqaSoiqqqrczXyqqrq7u7u7u3N3d3eneLi6u7u7u7u7u7u7u4t4h4iIeIdooqqqqqqqzLw4eGZmNnh3d8fMzLzZ3b3GzMyrqkq23d2pqZlJyKzGzMy8u6qqmmmZmZmZzMx8dzczY5ipqpqJiIiIiIjLzJyY2UnLzJOqd2ZmZmZmiHdWaHZouHx3t7u7y8u7qqqqqqqUu7u7u4uId6pHZmYztpyqqqqqqoaHeEZERJmZVVVFumZmdKhKiMxMmnR3d3d3V1N3d3enqqpqZmZWt7t3d7ervKqJZ2ZmRpeZaXWDeYNEdWtmZmal3by7u7u7rkRmxs3d3bu7u7uUNIhmZmZmpqqqhZiZmXl3d4jHjLW7uzholJlZu7vb3d2dmZnd3d3MzMzMzMzMqqpau5qZibO7u7u7WpTdqjXYTXd3d3eZmZmZmZmZmZmZ2n13d3eIiMicqLqKmZmX3e7t7YiIiIiIeJiZmTlDRNXd3d3djYiIp3oyqKpqhKqIiIiIiIiIiIiIWEUyMzMz3czMzNzdzMzMiDiYmImJmMjMbGZmZla7u7u7i4hIcpmZmZmpq6ra3d3d3Wu7y8zMjIiIiIhGqczMzMzMzHdmhEiUzHx2Z3d2mZnNN3XLfHd3d3d3d0dopaqqqsrMzMzMrIiI2M3d3d1Lqaqqend3d6qqqjiEiKo5zEqUzLyqqqpERESkWnd3d3d3zXl3d8c4dTpEVFWGiHh3d4d4M5jp7np3t8zMzMxMd3d4d3d3d3d3d9fd3Y2Ih8fMzIiHeHh3d3enqqpmZlY0gpiIiIiJiIiEZIiIiDeFyszMzDymuqqqqpmZqtrdrJqJaEaIiJk3M0RUZYiIiIiIiFiGw8zMzMzMVWbGzJxEumt3ZmaGiUlyqip3VmS33VqSmalmZmZmJiIicnd3d1eIRMlrlIyJmUilu7uImKqqqurd3c28qqpKSpSZmZmZaWaXu7u7u7u7u7u7u7tnZ3Z2dra7u5uZmbm7q0Z2d3d3d3d3l1cjZJmHd3jNJ5iZ2N3M3d2tqqqrhXh3d2aZV1WFmXd3d3d3c9zNvLyreXdnZru7NjMzdXd3d3e7uszM3d3d3d3d3d13d3dWNJS7u7u7Sbo2VlVEVWZmZmZWVXd3d3eINGY2MyJTyN1NyczMzMzMzMyMg4h4dXd3N4OIeLO7u7u7q6qqqqqqqpo0d3Kqqqra3Z2ZmZmZmWlmZnZ3qqpYMzMzllnalKqrnUR3mZl4d3d3d3e3u7uTzMy7u7p6293d3d1JiIhIyYN4iKqqqqrdmzaVaYiHh3iEqqqqqqqIiIh2d3d3dmdHubvMmnd3d0eUzFqaOZeZmZmZmZlnZmZmZnd3d4h4RpOZVmZ2d3d3iHiIiLtLZmZWiIiIqKqaSHd3ZnZ3MzMziEiqqqqqqmQleN3d3d3czIiIiIi4vLu7qqp6d3eZmXd2x5qZtLu7u7u7u5mZmbXMzKqqaja7u7u7u5mZmZmZY8lmZmZjZoaIOJmJ7O7d3XdHhoiIiDMzInd3Y1ZV5u7unplpeIeIiFi6u7tIMyPd3d3d3U13d3eqmqmIiIiIiIimqqpqZmZ2NDNjqkqJiHiIiGhmZru7a2ZmhIiIiJmZdNu9ecxcVTUzMzNSVVUzyMzMzEgzcnezu7u8m4WISN7u7nV3Znd3N7vr7u6DmXd3d8u8jIiIiIiIiJlYRMN8iIiIiIiIiIi7y7u8a2ZmhoiqqqqJmIbczp10Z3bX3d3d3WZmZmZmhojIzKxnZkOIiIh3d3d3d3g2qLq7u7u7293d3amqmtTd3c3MzMzMu7u7SZqZmamIiMfMiIiZxFu13b27vN3dapOZubu7u7u7zczMzIiIqqqqqoqIRIiIiHhHlMvMLEVTmNnd3d1DUyi7u7u7u7u7u7u7u7uqSohHyczMezKFiIiqqru7u7u7qqqIiIiIiIiIZJl6d3d3d4eomWqIiIiIuLu7u7u7u4uIiIioqqqqqqpqZmaqqqqqqqp4eHh43Wqjqnq7u7tJmZl5d3d3d3d3d3d3dyYiMkNVhoiIzEp3dndnd3ZmZmfW3d3d3Y2IiMt8d3eqOrgomGZmVqbMhVW7u7s7pqw1yEy3u4OIZ3d3Z2ZmZsys3d2qqqqqzMzMu7uLmZl2d2Z3qqqqaFWpqqqqqqqqqqqqqqqIiIiIeFdVxczMfHe7u8vMzMxrRDNjd3e7u7uYmJmpqru7u2uZubu7u7u7uziYmZk5d3d4ZlWVmWlkhohIiMjMu7u7NliIiIiYmYiIiIhHZGZmq1SZiYiIiIk0M5qqend3d3d4d5WZmZnc3Ny8y7u8qqqqqqqZmZmZQ1VEMyKqqqqqetTd3aqqSKl6k6o6dtftToiqqqpzzJo42SgzMoiompmZiEiZmbk4MlR2uszMrKqqqqqqqqoqZma7u7u7u7urd3Q3RER0d3dng7u8u5Tc3d3diIiDqpl6d3d3d3d3d6eqmlN3p6qqmamqqpiIiIiIVHd3d+7e7u7utZyZmZmZmZmZmZl3d1eIp6qqinh3iGNmZ2ZmZ2Zmd2Zmd5S8u5slcqyZqpmaJ6aqmrS7u6qqqqqqqqqqg7q6eXZzzN3d3d2dSczMnJmZmbu7u6uqqqqqNTMzqqrd3d2dmYmZaaS7qqqpqpqqqqqaqqqpmpmZWapoc6qqqqppVWWW3d2qqqq7u7trZqWqqqqqqqp3d3eIiIiIiIiIiGiqtLs7pt3dWpS6u7tVZWZ2h9Pd3d3d3d2dmZl5d3d3d0d3d3eZmZk2d3dnloo1QpaIeHhHttzdvLu7y8zMzczMzMzd3d3deFZFNDOUiXiEmJmpd3eHiIiqqjq4q6qqqnd3d3eXmZmqqqre7c7MrLm7u7tJlJmqqqqqqqqqqqrKzMzMzNzd3d3d3cw8d3d3Q2VmZma27u7NzMtjiIiIiIiY293dTamaiIi7u5t3dzdmZmZmdndnQzja3U2IiIiId3eIiKiqioiHeJiZmZnd3d3NzMzMVjSkqqrMzMzMzMzMgziXmdruzIp3R5nJzNzdTUa7u7urc7ukq6qKiIiIiKqqmZmZmYiXmUndbWZmZqaqqqqZmZmZmbm7u6qqqjozw8zMzMyqqoqIiIiIiHh3d0eHQ6mqqqqqqkrKPCJDVVVVNDMjd3d3d3dXNDMzzM3s7u7uiIiIiaqqamd2Zmd2Rrq7u6u7m5mZmZmZmZmZmaqIR3fd3d3MzMzMmZmZmamqeneHRZiZd3d3Z9zdzd2ZmZmZd3d3u7u7hSgi042jepmZzMzMzMy8i4iInIWIiIiYmWm4ZlaIiIiI3d29mNzd3d29u5uqmpnd3d3d3YiIOJWZzMxsdneaZzW4uztmRoPMzGZmlpl4NsiqqrtqM3dnyczMzHuIiIhIVFVmqqqqqqrIeoiIiIiYusvLzN3d3d3d3Y2Ig4iIiIiIiIiIiEhmxszMd3e7vIpWtKu7qszMzMw8iJipSZmqqlq7q3S4u0upd3d3V3d3d4Szu7u7iIiYmadIM6OqqjgyQ2WHOHd0daurq8tqhXhnd6qqNlezqnoyaXd3l5mZmZnMSHd3qnqTONrd3YjW3d3du3ukq6qqqqqqqqqqmZqaiXqkOqZLNIOIiIiqqtzcXOrtiLi7u7u7u4uIiIh4d3dXqjV3d5SJiIjCSd17iGiqRNnMjIiIiIiIiIiIiIiImJmqJ0J3d3d3d3d3d3d3l5mZmXd3g4iIiGRmZmYliIh4yX13d3eIiIi4u7ubmZmZd2d3u7ubaXd3d3d3qqpViZWpmTm2ubu7u3tmZqaq3d3dvby7y5eJmZiJlKqq3d2tqoWImJl5d3e7u7u7mnhWNDKXSWRWRLO7u7u7i4iIiHd3d3d3d3dmZru7dnd3d6eIiEi5qpqHiIiIh4hIiHd1zM0zMzMzMzPT3d3d3d2ZqZmZR8XMzMyZmamqysybmdnd3d3d3d3d3d2Ndnd3iIiItsw4pczMzMzMmd3dzczMzMzMlMtL2d1aqqqq3d3d3d1aZYd3Z3d3Z0ZybGekzMycmYhid3d3h4iIu7u7u3t3d9fd3d3d3aqqqrtqmZmZmZk5loqId3dnmZmIiGh2d3R3iIiIiIiIiIiY3b1HMyNmZmZmQ3dXmWmUmUmIaM1HZZiZqbpadId4SqTarWZ3RjMzzMzMy7y73N3du7u7qqpquLu7qsx6iIhj292IiIhId3d3d9Td3d3d3Xd3h3d3RszMzMysu92kfXd3p7u7VWWouolnZWZEd4aIiFh3h3d3d6eqqjMzmZlmZoaIaEUjuLu7u7s7M7tr3d3dqqqqqqqqd3d3u7t7d7e7u4uIiIiIiIioSby7VUTLzHd3d4N7d2dmZqaqqjk2zMzMzJyqSoiIiIiIiMbM3O3dzOyMhYjd3d18ZmZmZmaIgomZmZmpqopHRFRVJZiZY1ZFqVUziJmJdTVmZmaGWt3dbWZmd3d3d8dqVUU0OHd3mZl1d3fMfGSmqpqqyszMzDMzZGaqqqqqmoPMjIiIlLtrdnZ2zMushZmJmYiIuLu7u0RU3d3Z3d1CZWaWmefdSVVFtzOIu7t0dyfZQ1RVZpTdlN3d3d1WpsyciYiIiJmZmZl3NDMzlpljs7u7u7u7u8vMzMzMzMybmZmZeXd3d6eqqqqaRmNmZnc3x93dmZmZmUkjqkXKc4fLzMy7u7u7y5uZiIh3d93dqqqqqpqZmaR8WHd3qqqqqrq7u7u7NDMzQ3R3R3R3t2l2d6iqqjczY3S7ZmZmiHiIiLu7u3t3d8jMzMzMzIyUmZmZmZlXZmZ2Z3ZnmZmZmXl3d3fd3e3draqqu7u7u7uZmZmZmczMzMzMZnbFzMzMnJm5u7u7u7vMzMzd3d3d3c3MzNzd3YiI6O7u7u6OiKiqqqqqiIiHiJmp2t3dncbMzIiIiDioqjpVRIOZmbuqend3d7u7pqqqqru7eEbZmZmZaFVVqpp2d5eZmZlmZ2Zmd3Z3d3eIiIiIiGhmZmZ2ZnaWmZm7u8vMzM3MzMyru7qZmZmZeXd33d3d3d3draqqamZmZsysqqqqqmZmZmY2uMyMQ9m7u7u7u7trZmZmxszMu6tqdmaqqqp3d4iIiMzMzMvu7u7t7u7e3a2qqqqqqqqXqqqZmZmZ2d3d3d3d3c3MzMysSZRJZmZmhoiIiN3d3Yw1IntmN2Zmd4eIVVVlxszMq8rMzN3d3d3dfXd3d3d3d0fKd3d3Z0NVhoiIaIiIiGhmZqaqqZrUjYPdvbu7m0SKqqurqnqIiFhVRERERESZiaOqqohIiIiIeGdmZmZmZmZmZnZ3dHe7u7u7u7u7u7u7u2ZmZqY5iIiIiIjY3d2IiDi4ZmZ2d93d3czMzO7umZlUR0KGSXd3N6dy3L2pvLtog+3uSXZXp1pmVVVFhYiISIPMzMzMzLu7u7u7u7uIiIiIiIiIaIOIiZiIiIiIiIiImIiIiGdFRFRWRcxrZ0U0pMzMzMy8RoiIiIiIiIiIiIiIiCMiwszMzLx5dnd3d5aZmZl5l8yqqqqqiIi4u6uqa2Zmc5t3d3dHuUt3tru7u3upuqqqutrdraqqqqqqqqqqqqqUzKqqqkmqqqqqqqqIiIiIiETafXJHqZl5Z3Znd2ZmdoeId2dmu7vLrLq3u7tmZmaZmZlGU7q7q6uqqquaqKqqqqqDiDiIU2aGiIhYurt7d3d3d3eXfFVVVTNERJWZmZmZmUaZmbu7mZmZN0h0d92tqpmZmZmZiZmJd3d3d3fHSpSZqqqImO7u7oh3iIjMzMyZiHe5utvdvaprmZl4x8zMzMx3d4iIzFvMzMy7zOuMy8zMzFVVdXfm3p15VVVVRUREdHc3M6OqON3d3aqqqqqqu7u7c9xrZmZnZmZmrUS6uqra3d3d3Yt2s6s6yN3d3d3drcjMzMxMRERTd6e6qprZ3d3tnoSIiIaIiKiqend3d3fHzMzMh4iId2eUzMzc3d2IaO6+y7yIiNjd3d3daVVVxcycdXd3u7vLzIyImYOIiIaIiIgyMzN3h4hmZkRnZ5mZ2e3d3YiIV6qZmZlZOHdX3NzcrbubRzMzRURUVVVERJmZZ0WIiHh5RmZmVaWamZndnTR3u7u7iIiIiCi4y8ybg7u7ZmZmZnXLd1ZV3d3du7u7u7u7u7u7u2t3dzc33d3d3d3dhIlImdzdfXd3d1diqqqqjCPHrKpad3d3mTYzI0NUVWRFNN3d3XwzmJp3d3dmZnd3d4d4d3d3d7eqxcysqqqUmZlFRHN4iIeHiIi4u5qammM2pbtERMTMzMzMzMyqqszMzNzdrYqTmclKlIm7qrrLfWdl191YiIiIiHg1qtrd3W1mRoRKVWZmZqhax5mZ3d3d3d3MzMzM3N3dfHdjQ0RERLi7qqqqxt3c3N3N3d2qqqqqmpmZhIi1u7u76UrMzExERKWqqrq7u7s7d3d3M8jdhZRJu7vbjFZVxszM3N09l5l3d7m7u7u7S3fISVVVREQ0MzMiiIiIiFgzRERUZYg4lMzdfXd3dkS5u7t3d4iIiIiIhIgiIpl5d3fa3d3d3d29h4iIqOzu3d3d7t3ujYiIiHd3d4eIY4iIeIKIiEiqqrq7u7uqmpmpmZmZmZlVVVVVl5mZmZmpmYnMzMzMvLurNmg1dneZmZmZmZmZmZmqqqqqmZkzQ5mZmZmamZmqeUQ0M5aqmaqZ2t3d3d2IiIh4iHd3h4iIh1W4zMzMfHd3d3d3d3d3d1dld5iZiaiqqqqqq6pGZmZmZmZmZoiItLu7K1eIiHdHqbq7u7u7u7tzRNk9QzLIvLsmhYiZmZmZmZmZdEdEM8zMzIOaaVOZyczMzN3d3Ui7u7u7q813d6qqqqqqqtrd3d3d3d3d3apEZmZmZmZmZohJiJiZmaXMnGdmRonp7s7My8y8zKqqqqp3d93d3d29y7vLy9vd3ZS7e3d3d9edhNvd3d3dWWZ3iJmqhoiIiIiIiIhWqqqa2t3d3d3d3Xd3eGdFNHd3mYiIiJmZmZmZmZmZmamZmUNVZlZVRTNCyMzMzHOXmcw9ZzZ2Z7u7u7u7d2Z3uziqqqqqend3d7e7u8vMqqqqqqqqmqqpmZmZmnp3d5mZmWlmZmZmk3l2ulfd3d3dzcw8t7u7y8x8dmdndnaru7u6q3t3597ufoeHeIiHmJmZmYN6VVVmZmZmZrjMWoWIiIimqnc0M3PMzN7t3n1mZmZ2d3d3Z6eJZ0VpqqqqqqaqeneHeHd3iHc3l0m8R8zMTNnu7u7dlJmpqsrMbJTMSITd3U2IiIiId3d3d8fMvMzMzMzMzMzMzIyIiIiIeHd3lMzMXGVmd3d3N3R3mpqaend3d3d3d3eHiIiIqKpJmZmZmZmZmYd3R4i4u7uqqqqqqqq7u7u7qqqqqqqqRyIzM5mEiIiIpKyqqpmZmba7i4jX3Y2IiIiDiGinmqSIiHd3ZmZ2Z0RkZiYz2N1Iu7u7u7u7pe7tjoiIiHKIZmZmq7u7ururq2tmZmZmZmZmu7u7u4WISEV0d0Z3zayVmYaqJt3d3btqmamqqqqqd3dHlJmZmSWIiIiIiIhjnJmpqpmJmqrKzKxKlJlJqaqGend3d3c3RDN112p3iHeHeHeId4d3h3iIiIibpIo1iIiIqJp5iEWpmpm6d3eqaplJubu7u2Z3ZoR4IzIiwsxqMzMziHeIiJlJdHeZmZmZRFRlhoiImJmZmZlWNINYnaWqiTOoqqp6VjTi7u7u7u7u7u6+ZmZmZmaIiIhIiIiIiN3d3d3d3d1mZmZmqqqqmZmZqqqadnd33FqISMlsZmaIiEiFiHPMm8zMbHZ3RrlVhYhIzNxitro4dnd3d5eZmUnJzMxkZmZmVUSEiIiIaDaIiEiUu7uZeFalqrrt7kVEM4ScmZmZmTlmdnd3h4i7u1vKrHl3N5mZmZk4hYg4M8zMakREiIg0SFVlZmbm7u7u7jIzRKqqijNmVpSqWpSZeb02mZW6urvLvCYymZm5u6u7q7u7u7u6iIhVZGZmZoaIaEQzZzXGTpmZyUdmtru7u93d3d3d3d3dZma2e93d3d1tdoeImaqUqsfMzGdmmZmJiIiZmamqqt2d5+7d7c7MzFuUqao4ZmZnhoiIeISZmZmZmbuqq4iIiIiIiKqqSneIaJREd2dmZlWXmcxHd4iIiIiIdtzdnaqqRUREZmZmlpmZmYmYiHRmmZmZmZmZmZmJmImIiHiIyMzMjIiDiIjd3aqqqpqZqcylzKypqpqqmqmqqaqIiMXMnJmZeXenqqpqZmZmhjMzMzMzg4iYiUZTiIh4iIiIaGZmZru7u3uImZmIiIiYmZlzqqqDmWZmZmZmZmZTJXeWmZmZmZmZd2fTzMzMnJmZeXd3RaqqVVVVZYjczM3MXGqDSHdWxMzMiIi7u2tmZmdnqqpJ7u7u7pxyR7m7m5mZmZmZ3N3d3d3d3d3dakKZqXrEOpmISHd3Z2Rmd2dmhYiYmZmZiUh3d3eXmZmZmUYzM8zMu7vczd3d3d3d3d3d3X12ZmZnqqqqqmqIiIiIqKqKiIiHiIiIiIiIiIiIlt13d3d3h5mJiIh4iHg4qKqqp6o6qKu6urva3V2aZFY1ZmZmZrbdbWZmhoiIiIiISKmIiIiW3ieqqoiUmZmZdXd3zMzMzHx3d4hDmZmJODQiM8zMzJuEmZmYiKqqyszM7u7u7t5tZma7u7u7u9vd3c2seHdGyMzLzMucmZmZSUVVI1KIiIg4ZHR3pK1Eybu7u5s0mJmJSLu7i3gzInJ3zMzMnOjevru7u7t7d3dkZkZ3d3d3WTNDRISYeamqdHeIiIh4iIiIiIiIu7u7u7u7i1VVZWZ2ZneISJSqZlVFRkREmZmZmYiHSLi7u2ZmZkaWu7uIiIjIzMzMdHd3192dmUa7u7t3d3eHiJiZNZd5d3d3d3d3d9dahZiZqaqqqmp4d4d4N6iqyszM3e2dRKmqiIhkZqa7qruIiNjd3X13d2dnd93NjYiIiKXMzMzMzMzMzMw82N3diIiZaVRVxd2thYiIiIiI3d3dnba7u7vb3M3NmYmDiYiI3d3dbXhWdIi4vLx3d3d3d3dnNnd3IyLMmjQzM0OIVVWXq3p3d3fd3Y2IiIiIiLisNZmZqbu6maVqQ5WZeXd3d3d3d3djZoiIeHd3RlWlqqqZmZmZqKqq7u7u7p6ZmZmZme7u3t3d3X13d1dFusvMM4KIiKiqqqqD292dmZmZmXl3d+fd3d3dvru7u9vd3d3d3U2ZycxM2d3dhsy8q7u7ezOzu2tEpKqqmUhEVFVmuMvMzMzMfIeIqqpaZTdmZnd3d3d3R4iZmZmZmUlm5t3t3Z2kzMzMuJqpqszM3U233cyMImJVejMz093d3d3d3a2qqqqqqqqKeHh3d3d3d5mZWWZmZlZVd0VXhjWIh4ikfJQsd3d3pHqU7n53x8y8NbjMzMzd3d26vHt3d3eqqoq2e4iIuLpq092ddHV3d3d3lMx9d3fd3WaI2N3d3d3dnUYyVGWIiJaUmZlJMzNT3b0nl5nd3d27u7uL2pmZmXl3h4iIiIiIu0WZmZmZlpmZubu7u7vLzMzM7O7u7nd3iIhkutvdzc3czM3MzXyIh6eqqqmZiJiYiO5rhoiIiIiIiKqqqu7u7j6Eubu7a2Z2d3d3qqqqqoiIqqqqqqqqmplIypSqqqp2d3e3y7u7u7u73kepqtrd3X13d3d3V3THzMzMzMzMzMzMzMzMjIg1d4eIiIhyiJiJmGZmZoaImJk5ZKiqqt3d3d2Ipao4u7u7OzNERISIg5mZmXl1d4eISKqqqqqKiIiIiJmZOYeoqqqqqpmZu7u7u2t2h4jLzLxr291tZ2aG3JqpmZpzd8fMzJyZubvLy7zMqqs2vJaZtrrb3d3d3YiIiIiIeEeIiIh4d3d3dIaIiLi7u5mZmVY0x9zNTSTMt7t7d3enqqp6d3d3d3e5u7u7pqqqqqqKiIiIurq7u2a2u3OHd3enqoSYmJSIp6qqqqqqqqqqqqqqqqra3d2Nd3d3t8u8zIx4lMzMzJmZmbm760mUqqqqioiIRsoiIiJiZkaUmZmZJZRjd3dldoeIeXdHmYNJ2e7u7r43Y8ndiIiIiIhkZmZE6e7ufneHiDeIiIiIiIiIiIh4ZkV5IpeZmZmZmZmZg7u7u7sig4iIiIiIc3d3u7u7m5mpd3eXmZmZd3d3NyJjZlZVmZmZ2d3d3d29u7u7u7u7u6Tdu7u7K1RUdoiIiHh3193d3ZmZu7t3d3d3M6OqqqqZmYTYzYeI2N1mdniHmZmZg8zM3d2tM3M5M1RlhIh3d3d3zMyMiJnJzYiIhUgzhZmZyczM3Mx7d4S4u7u7u7uIiKiaRoiDmZnt3Y2IiIiIiHh3d6eqqqqKiIh4d6qZusyMiHi4OJmZmZmIiHd3d93d3ZmZmZlmZnenqqpVmYiIiLi7u8vMzMzMzMzMzMw7uDfMzDxjd3c3yIyZyJ1lZoeoXTO8aXR3d3eququIiLi7u1p0mbe7u7u7u3eHd4d3d0eUqlpVVVWZiWOIiIi43d1qU4eIiIiURmZmdnd3l5mZmZmZmXd3N0RUqqqquJqqlZmZeXdEmWlmiJhjiEVEMyNyd3d3d3d3d3d3d7O7u6uqurt7VaXMzMzMu7x5d3d3d3d3d3e3mzSpiohYVZUz061EmdrdzczMzGRmhruamYmIiIiIiIiZmZmpqqo6iIjY3d3d3bu6urqqe2d3d6qqmqmK1N3d3d3d3bvLbJl5R4OHh+fu7u7u7u6Ih4iINoiIdHfd3Z2ZmZmZmZlmNsfdu7zLu6uamUSq3d3N3WxmZmZ3d5eZmZm33a2qqoWIiJm33d1zN4iIiJSZmWlmZjaoyczMzMzMmJmJmYl4d3d3d6dXJEKGSohIRKadJCIzM93d3d3d3d3d3d3d3TxmZsx8yczMzMzMzMzMzIqISKl6d3eUNXd3d3d3d2d2ZufdvnZ3RjiEZpaqmjnHV0Wm3d3djYjo3d3dnap7d5eZmZl0pYqFiN3c3YiIiJiZWZlmZmZmlplJZjMzM5ad1d3dNDPT7S2FiJiZZmZmZmaamYiqSbu7u6iqend3d3eIlJmZmTR3iIiZmalJd3c3M7bMzMzd3UmUjGiVmZmZmZmZd2bMy8zMd3dXc3d3d8zMnJWZRGbdm5mZmd3dTamqu8uZmZmZmZl3d5mZmpqZqampRpmZmWlmViMjI5mZtSuHiFiIiIiIiIjLq6Wqqqq7u7ubmXR3l5lpZoRIZmZmZpiZmVdUVVV2mZmJRVVleWVnZnZWRczMzMzMzLu7u3uIiIiIzMzMzEyZaTRyd3fMzNzd3d3dnZmZmZmZmZlYM0Uzc9uIiKSZhIh4d4jY3a2pmVpEZKqUmZm7u7vu7u5EVWVHdTYzM5OZdHd3d4iIiGiDmpmZmTm4qqqqqnd3d3d3R7u7u7uEiIiISIhYREQzU0VEmIiIiIiqqqqqqqqqqoeIiId4iIjd3czMiIiUa2Zmu6vb3d3MzO3ed3eWzLu7a2Znqqp6Z2ZmZubd7t2IiJiZaXa4u7ubZmZmZlNVZru7u6s3IyIiIjNVVZaZmZmZmZmJiIjd3d1slIuzu7vMzMzMbHZkVVV3lbu7u7u7u7u7u7u7u7u7e3d3l5mZmZmEiYiIqqqZmUhDRGSquqqKo6qqqjpCqKpmZnR3N5iZd3dnlGpnd3Y2VHd3d3d3mZmZmbtbiIhFiIjM3b15NYeYmZmZmXOqqqqqg5l5iKi7u8zMLCIzM4OIiIiIqKqqqqqqKjJDRFVmVlPV3d3d3d3d3d3dSpmJiIinqqqqqaqqtmrMzKqqWmZmpjmCu3KZmXnd3d3d3V1VREQ0Q8msqqqqaqu1u8vMzMvMvHxXmbm7WmZmZmZmZmamqoqEiIi7SszMzHVnqLrMiIh4d3eZmZmZWVU2qNxdt313d3d3d3eIiFhVVWZmpt3dLDKD7XySmYmTqqqYiZmYiZllVVVVRLl7d2d3mYmUu6W7dFd3ZGZmxszMzMxEMzR3d3dHmXhm1lnN3MzNzMzMzMzMrKqac3d3d3d3d7e7q6u6qqqEiIiIiHd3mUmqqnd3dWfKzIyIiKSLiIhmVoWIiHja3d2lu7y8dXd3d4hnZsPMPJeIiHV3d3fe7S0yM0OkqqpVRbu7mppmZmZ3Z4a5zczMvHeZmcm7zMzMmJmZOYgyZcbMzIi4u7u7iziYiIiIuHs0hIh3d3eqqnR3s6urY2ZGZmY0iLu7J2RmZYV4Voh3R4dF2czMzIiINTWqWmRoiIiIiIiIiEi5u2iWmZl3d3d3t7u7u7uIiIiIVVVVVd3d3d19Z0a7qrqqaYVVVUSFiIiIiIioq7qqqjqHiGQlsru7u3t3d3eDOTMzU8bMfHe3u7t3d3N3h4iYmYiDSszMzLu7q5iZMofZiIiIZ1VEM5S6u7u7uzlkqKqqy8zMzHd3d4OJaJmZmWmDrqqKiHiIu7ub193dfXd3d3d3d3eFeHd3h4iIOKi7u2unRnmDa2ZmZnd3h4iIiIi7u7tlZmZm1t2tRZnZ3d3durqrq8zMzGyEiIiImZnZ3d2qqqqqqqqqzM3NzMzMzKqqqqqqqqqqqqqqmZmZmZlJZmZmhohzu8uamanMdmd2pqp6Z3hnRTNDNabMzJmZmZmZiZiZmZaZmZmZmZndzd3N3N3M3czc3c3d3KyqqiqHu7tLp5mZ2d3du7u7u7u7u7u7y8zMzEJ1qHl3d3eIiIiIg4hoZmZWZWY0pd3drCQydNuKysy8u4tzd0dEiHdHqTOCiIiIiDhEl8zMmZl5d3d3d0dVVVVVxMw3mZk6MzMziIhkppp5d8fMvLu7W1eFiIiIiN3d3Xc3d7e6und3d3eZmZnZ3c1nd3enqqrKrEaIiIiIiIiIKDNEhWZmZoaIiESIzNyDiIjY3c1rq6qKmXh3pKqqqqpnZmZmZra7u3RnZmaIiHh0eKfdWpRdZpS7u8vMzMzMzHiIiHR3x8ysqqqqqqqqzMzMzMzd3d1FVVWVmJiIiIiIiO3d3d7d7Xd3d8fd3dzdu7u7uztDpt5OqmpmZmbW3U2ZhNjd3d3d3dzdrKq6SsnMzHiIh4iZmZmZSXV3NjMzI5hGyby7u7uLuru7SUSFmZmZmWl3d3d3Z3dmd2fd3d2JmZeZmdnd3d27u4uTmZl5d3dXd3dERERUVEVERJmZmZmZmZmqmYl4qqqqqqqqiIiIeHJ3d3dnd3dHycw8prvb3d2UmZndSnd3d3fHzFdmIiIztsxsZmamqqqIyMzM3O7t3jMz2N3d3d3d3d3d3d3d3d29u7u7u2uUSYfb7d3dvbs4qFqUmbm7u2tmZmZmiMh8Q4iIiIhoiIhoZmaWqqqqqnLLzMxqRFRVZWZ0Z8LMzGSmqqqqmYiZg8u73c03iIiXmZmZY3Znd3eWmZmZmZmqqTZ3d6eqqqqq3d3d3XuDqqqIiIiIeMjdqqo6l4hXd3dzd3d3d4WIiEa3q6qqu7u7u7u7u2ZmZmZGY7m7u7uLyMxsiIhIycy8u7u7u7u7u6qqioh3d3d3d4iIiCjHaJmZiIiIQ2Zz1929ZoaIiHh3d6eqqqqKd3d3d5mZyUmUyWyIiIhEd3dnZmbm3d3d3Y6IiIiIiIiYmZOqqnoyyN3dvcbd7o3MjFRVlZmZSUQzM2ZmZmZmZmZmZmaZmWRXgyeUubtLd3d3h3mIiEepSpmZmaqqqszMzMzMzMzMzIiIiIiIiJSZmVnKy8trZmZmZmZmpklk2927u7t3d8fMzKyqqkI0Ind3d3d3d3d3d2dWiIjc3Nzc3MzMzNxsZmZmtrqbQ7rc3d2dRpeZmczMzGRGZmdm1s2EiNjd3d3d3YiIiIjme4eHh8zMzHOMiIiIeJOZme1tdneXmd3d3Xd3h4iImpp6d3d3yczM3N29lJmZmZmpqqqqqru7WFWVmZmZmZmZ2N3d3by7zMyMiNitZGaUqmiUZWZ3d3eIiCSVbGZmNmRmxszMzMzMzIh4uLurqqqqqqqKeId3iId4iIeYmZlGiDiqqqqqqnR3d4iIiIiIVZU2VGa2u7u7iohIu7u73N3czXd3d7u7u7uqqqqqqkm7mzWqqqqqilh02N3d3Z2Z2d3d3VqpenN3d3eHiIh3d3d3d4eIzMzMzLy7u7ubmamruqqbmamaRNl9l8zMfFdVVVXFzMt3d3czMzMzRESqqqqqqtlKiIiIiMxadXenqoqId3eqqqqTraqqqnd3dczMzIiIiIiIaGZmtsuctrt7d5eZmYmIiKXMzMy8u7u7iIiIiIiIu0lVRGRmZIuEiIiIiOjufne7u4iI2N3diIjYjFVlZmZ2qqp3zMzMzMxkmZm7u7uquru7u7uGzN2tqqqqN5mZmZmZmYiIiIiIiIiIiIiIiGZmZra7u7u7a5SbiYiI3d13d928cneHd4d3d0dm5u7eiIhHund3d5mZmbu7u6TMMkNEVUVVZneIWVVVVWRmZnR4hohIzMypNJiZmd3d3d3dzczMzMzMk6ra3d13d6eqt7u73d19d3d3d3dEs7uVmdnd3d3dd3d3d3d3RERnZ8zMzMy7u4iIiIi7u7t3d5eZmZmZmYh4V5VJlJmZt7uriMjMzMysR3Z3d3edNVR2h6l3R4eIiKqaNCK8tbuIiIiqWlVVtZvFzIyISGZmZpyjqrq7u4iIiHd3d3dSd3c1VWZmVszMzMxkZru7292dmZmImbu7y1p4eKqqqndHmZeJmZmZu0d33c3MzMzMfHeG293d3btalKpjiYTc3XtEVVVVd0fMzExmRERyzJyZmZk4grp6d3d3d3d3NzMzI0K6mpmZmXd3d3dmZmZmZrhrZja4u7ubmZmZu8zMdHeIiISIeKqqilZEREREVZmZmZmZiIiIqKqqzMzMzNzd3XeIeHd3d3d3qpmZusu7vGZmZlaaqaqqioiIzMxrzMzMzMzMd3dHlN1dmmc0ycu8vKqqZGY2d3dlNog1iMzMzEmEiGhlZmaYqZqphESYiIiIZmdmd3d3d3d3JzIzY6q7u8vMzEiFiIg4uFtVZqZJu7vLq7u6urqqqkV3l5mZmXl3h3d3eLO7m3mslZmVmVm7u6qrx8yLVVWUSbm7u6uamqpaVUREiFSaiYOIRqqqqqqamamqqpmZmZlZRKOqqqp0d4g4pu7umZmZu7u8uztXqqo1Q1RlZt3d3d3d3d3d3d3dIjIzM0O7u7vb3d3dvbu7u5mZmYly2727rMXMzGxmRohDiIiIiKqqqqpKuVZmdqXc3dyZmbu7u7u7u0q5u7u7q6qqqjpE1K0zk2l3d3d3d4SJiXR3d3dmZpaZmTiqqkpm3d3dnXOY2d3d3Xd3d3dju4iIiHh2dre7u3t3d9fd3d04d0emzIqZiJmYlZmZc8zd3d3d3d2UiDeqqoaImZlpdme2q4SIiDgzIyJ0ysw7dWgihnh2d3dnmJqamqqqqqonZmZmZlaUqopolomId3d3h4iIuLy7S4eHdEM0o5qqqZqqqqqqmqp3dzXIu7uEZ0UjQzWGeHd3d3fM3N3d3d3MzMzMmZmtdHeIiIiIiHh3d1fKPJiZmaQ23d1j2t1NqaqqiLS7y7u8u7uqqqqU3d3d3V23Z2d3R6W8uzt1d3d3xMzMzMy7u7t7h0eXiIiou7u7Wru7u7vr3t67u7u7u7u7e3dHqqp6d3dnd3bHzMysmIiYmEd3d3d3d3d3d3d3d3dny8zMzMzMzMzMzMzMd3cnx927ezMzo6qqmkSZqYiIeHd3d2eUmbbMrEV3dWamqmo0iIiIh2ZmZmat2N3dd3d3dzdVRUQzdXx3d1PKzIeqqqqqqqqqqqqqzMzMzMx8cruJZ8zMrFdTu7urRYi4u4uIiIiI3d3dd3d3d3d3d3c3ZsyciIiYWYhIpru7u93di4gzhndWhYiIiIiIiIiIiIh4d3d3lDh3d4iIu7u7mXl3d3d3d3d3dzOISKR8l4h5d3ckl5mXjYiIhN2ruzeEt7u7u6q7u7ubmdfd7mNJc9vd3d2diZmY3d2ZI3dHlKnMR7m7WZSZqpqZmaqquru7d2d3qqqqu7uququruznIzMy5vMvLKJo6yczd3X1WpaqqmdfebmZmd3eIiIiIiIh4d3d3d4iIR4ioqqqqqqqqy8tJlN19d2Znd0czlTR4ZmaWN4iIiIiIiIiIiHd3zMy8q7u7dImZV0RE7UlmZlZmg4iZmZmZmbm7u+3uPXd1qkVEZnSY3d2F2GszQ5Ssqqqqqrq7u7u7u7u7u7u7u7uEiITcqqp6dId3zMzMzMzMzMzMzMzMvKuqqnd3x8y8u7syMzMzMyIiImRm652kqqaapKqqy8zMzMx8u3uUiIiId0dVJTMiIiKDd3d3V4i7ezLIm3R3ZoR4VEWUu0mUy8zMzMzMzMzMzMzMzMxcVUVEMzNEMyMyhItFd0fZiIiIaFOImJmZuqtZqqqqzMzMzMy8ZWZmZmZmtrtLqmpmZtaamZl3eHdoZmZmZmZmZmZmd3e3u7u7u7u7u7u7d3dndoeIeXeqqqrKWqqqZmZjmWRlZkYzZGZmZoiIiGZmZmZmxsxolMzMzLy7e0Q0ZESIiIiImJmZd3d3eIeMg4iIqqqqqoqIiIh4d7W8vHd3xcxad3d3ZmZmZmZmZqTMzHd3d3eqmjJDt7vr7kmlfHd3ZjbY3Y2IiHeHiHh3d7e7y7zMzLzMzHhEeLuaikZDupuZmYmZmJlpurqqe3tkZru7pI2IiIiIiIiGmIlYu7x7MqiqdXdnZoaIeIioqqqq6s5XmZmZyczMiIjIzMyUmqmZmbm7u7u7e3d3d3d3d5k5iEiGiHd3d3d3d4iIiIiXmYmZmYmIiIiou7uIiIiIiMzMzMzY3VOlfDNEdFdXMyNit5zMWSKWmZlGzMzMzIyIiJmZZWZmiEhmZmaZRTMjMzOUmZmZZmZmxszMzMzMzMzMTJmZZ0fd3d3NzMzMzIyImJmZmaqpqpqZiZmZRkREzIyIuLu7vMu7u4uIiIh4dDWZqqo4u6t3d1dENDPD3d3M3cvMzLu7upqZmZnd3d3d3Y223d1MqYpXNKqqqqpay8vLzKxjiJiZmXd3ZmaWRsPMzN3d3ZmZuct8d6eqZnfHzMx3d4eIiHdnzMzMZmZmZrxHZpiIiJmZg3iXmZnIzIxDRTRCd3d3d3fX3d3d7Uqqmqtmuru7TJmkuru7aKSqqqqquru7u7u7yczMZCZDdpmZSZmZmZnV3WNmrUSpqkp3t7uIiIhYZJaZuaq6q6q7MkNVlpmZmZmDeZRGZjaWiiUzM5mZR4iImZi7u7u7u7tHd3eUqqqaM6iqqqqqqnOovLu7u7uIeMzMzMzM3d3dzMy8NqadmZmZiIiI3a2qlJl3d3d3d7e7u7uIiIiIiN3d3d19d3dHubu7d3d3RTNUp93du7taRERUxMzMmZmZmbm7u7tJu7u5u7u7u7tbiKqqamZGlIiIiYjMzMyMVnOIiHd3h1i7u6uqqqqqqqqqqqpqVVVVmZmZme6tNru7u7u7u5tEmZk52YiIiIiI7u7u7u6OiEh3d3d3d3e3u7u7S6bd3WqDiIiZiSNERDQzk5mZiIh4d3eXmZl3d3d3t7u7u7q7ZmZmiIhIzMzMd3d3d4dnyMzs7u3tqnp3d8jMzMyqqqqqury8fHd3qqqq6u7unplJiLureVY0iIiIZmZmZmZmZma2u7uZmZmZ1t3d3ZmZ3d3dzczMzNzczamqqlOzu7uUqqp3d3czM2aIiIh0d+7u7szMzIyIiIl3d9c43d3Nq2lVRDSEi4hoZka6S2a4u7u7emZ4iIiIiIg4uNrdmZmZUpmZiYhIZ2Tb3Y2IiHiImqmKmJmZid3dzczMnJmZmZmYhYiISGQmInR3d5mZmYlmZnd3d8uNhIiIiIiIiIiIiJRbZXaXmZl3Z2dnZ2el3d3d3d3d3aqpqjVmZjY0U3d3d3d3d7e7u93dhIh4d3enmamZZlvMzJyJVVWZmTlWRUREg4uIiHh33d3diNbdSZSZqnaIiIiIiMjMiKW6y8w4y8yshIhYu3RGNrtr3d13Z2Zmht096Kzd3apag6qqu6qquru7hHlkysxkV8rMzHd3d4eIiIimnTima9rdvZiZmYmYmZmZiJmZmWlmZnd3d3d3eUOIuMzc3d2qqoqIu7vZ3d29u0RCiHh3Znd3d3ejqsrMzMzMrKmJmIiJmLi7e3d3d3eHh4ioqqmqeHh4qqqqRHd3t7y7u7t3d3d3d3d3V0RVVcXc3d3d3d3d3d1tZmaqu6t0d3d3ZmVldnd3h3dTOLu7Wt3d3d3dmYlDqqqqqqq6u8zc3d1mZmaHzMu7u2tGmZmZ3d09I2RmZmZmZra7u4qIqKqqepTn7t6eiWeqSqczMzOEiIiIiIiIiIiIqKqqmZmZmZk4iIiIiIiIqqqqioiI3d19d3d3d5RdZlVFxIl4ZlZFRIR4h0WZmZmH1lqZOHd3d3d3dzJ0d2dDNYdEZXeYmYiZmdXdrKvX3a2oqke5u9vd3d29u6uqqqqqqqpYlJmZmbu7Zka7u6uqqqrq7u7u7q6qqqqqqpolp2dnh4hU2t7tmTkiIpJWRLq7hohkZmY2M0KZmUl3Z8zMfHd3mJm4u7uqqmqDu7u7u7u7u8vMzMy7u3N3d3d3h0iIyMxslJrEzMyIV4aUmdfdzbw7M7ZNqnp3iGhmdre7uru6u5tid3d3d3d3d1NmZpaZmZmZmZmZmZm7uzMzQzOZmUmIiIiIiIiIiLu8u7tWNJWZycx8d3d3d3d3193d3c27u8vMzDkiIjPd3d3dZmZmtru7u5uZmZmZzIp3Znd3t7u7u3t3d5eZmZmZmZmZmZTMu7u7d3d3d2dmZmZmZmZzd3JXNmOZmZmZmXd4g4h4h1el3d3tnJmZmZgzM7W7u7uZmamqSkek3e2UqqqqmsPMzMzMzMzMzMzMzMzMSIR4VjZ3d3d3d2ekRHZndmdmd6qqqqqE3d3dmZmZmZmZmZmZmZmZmZmZmZl0u4tIl0R6M4aImMzMZara3Y14dId4Z9bd3d19R3Z3d8fMjEh2d7ur1d3d3YiIlLu8vMysqtrd3d3dbWZmZmZjpqpKI4iYq6u6und3193dmIiYOJSqOnfMSbvMm3cniNzMzdzMzdzMzby7u4iIiIiIWHd3d4g12N04qqqqSpmZu7s7uKururqqStnd7u3d3u2NiIhImZmZmXd3qUpkNqi6d3d3zMzMd3d3eHeHd3d3h6eqqqqqqqqqqqqqqqqqakVEZmZGd3e7u7ubmenuvrt3Z5SZcpnJzIuIiEiqand3hId3eHdmZjIzMzMzM8zN3GxmVlVkd3d3h0Q0M0OHiIhISZl5d3d3d6eqqqpJd3d3d3d3d3d3d3fHzMy8u8zc3ZQtVHaI2N2YdndEd3d3h4iIiIiIiIiIiIiIqqp4h93dNDPHOERldpeZc6qqat3dd2c2Z2ZGpapJuziDu6qqqqqqalVV3MzMZ3ZmZ5iJmIgzREREVVVVZlVmdXd3dneIiM3cjZmZmc3crKqqmpmZu7u7u7uZmZmZmXOqmZmZmZmZmZnMIlR2eJmZiYmJzEfaZmZmmZmZmZkpZmaWmZmZmZmZmZk3VHZ3d3dDSISIiGNmhod4iIeYmZmZmURkdnR3tru7a3Z2ZmZnZ2Z2ZmZnZ2Z2mZmqqrp4ZWZmZmaWmZmZqZqZqaqqqqqqu7u7u7u7u7u7e3d3d6eqqqp0d8fMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMjIiIiIiIiDh0d3d3iIiIiHd2dkeUqsx83aiqWoh3d3dXRVVodJmZmZlmZmZmhogoh4eJiIiJd3d3qqqqqnp3d8fMfHdmd3fMzDy2u8vM3d3dmJl5d0d0d3cnMzMzMzOjqoq0q6ururqraGZmZmZm3at4c9fdPcfczMzMzLzMiEfIzMx3d3enqqqqqqrMzMx3d3fn3t1uZ2Z7ZlVl3s43yIiI2I1Dd0djdnVWVXZ3d3dGhoiIiIiIiHh4h4iIiEaTyczMiYhGmdnd3b02gnd3d4d3d4t3d2Q1ZmeUa2ZmZmaUu93dfLjMvHhmZkZ3x+7uTnd33d3d3d3d3Zt4d5aZmZmpmpmqqqqIiIiUqnd3d3d3d3d3dyd1d3d3d3d7ZHZmZszMzKqqqpmZmZmZmZmZqaqquru7u7u7i4hIhIh4d3c3ZmaCiIeIiImIqKqqqru7W5lmRsmcSpSZyczMqqqKREeqqqqqqoiIiNjd3d3d3UnMzMzMzMxsZmZmZmbGzJtXiIiId3d3d7d7qru7u8nMzHx3iHdnZmbW3d3draqqiHd35+7u7mOqmN7tu8uMp6qqqnp3d3d3d0ekq6qamZnm3d3du7u7u7u7u4Q4psvMzMyMiFh3d4doVlXHMkR2mZnZrSaU291NubuLiIhEJHRXg6qqalVEw7vLzMzMzKSKiIhog4jMzGJ3N1OHOWa0u7u7u6a7u7ubqqmqqnTX3d3MzMzMzJmpqt3d3XRDZWW4WURUU2aWmZnMzJx4d3eqqpmZmZlmZru7u7u7u6qqqtrd3d3d3d3d3d2qqjp3d0REdHd3d3eId4iJiYmJqJlIc3h4ZmZmZmd3t6s62L7MzLxZiIjY3d3dfXd3d3d3d8fMzMy7g7ubmZmZmWmoiHhyiEimu7u7u7u7y8zMd3d3dzemu93djXd3aHeIiHiIaFZDeEYiMnN3d3d3qnWYd3d3d3d3d6aqqsrMzMzMzMzMzJmZSabMzMzMzEk0QneqWouTWTMzmzSm3ru7u7u7u7u7q6qqqlVmd3d3dzdEJ0ZyiIhIiHN3d3eDnpmZOTOTmZSq3d3dnSQzRHKIeFWVmZnZ3d3dcnfHzGuCaGZmxszMzMzMzEmIiKiqqqqZeaqZmZmZmZmZd3jX3d3Nmd3d3WZ3ZmZ0d3eXmYiImZmZmZmZmczczXzJ3TupzMzMzJyZmZmJl8zcbEa2aUWZaZpmZomZNphmZt04g4hIQ2Wqqqrd3d3d3Y2IiIiIiO7urqqqqqqqqqqqyt3NjXN3d0em3d18lJm7u5t5NYSJiWmjqqqqiZmZmZmZmZmZmczMvLu7u7u7OyKqqqqIhIiqqqqqqqqqiIiIiGhndmNq3a2qqqqqu7u7u7u7iYiId8jMzCcyZJiqqqqrqquqq6qrqquqiIiIzMzMfHd3u7u7u8u7iKSqKmdUNjODSbtrZnbE3d3dZmZmu7u7m6qKiIh3Z2NmZsxsZmZ2d3d3h4iIiMzMzMyJmXWqqqqHeLubd3d3pbvu7u7ubojY3d3dzcyMqnqHd4iISIjMzHx3d5mZmZmZmXl3d6fMzIyZmZmZmXeYu7u7izTDzdzMc3d3p6qqqqqqqqqqqlOXu7uIiIiZmWl4IjMjUtrd3d27u7u7u8u7u7u7y5uZmZl5ukrMvIiISHd3RERERFSJiIiIhNjd3c3d3d2dusvc3X5FRJRZVUV0zMwsImZWVbsnRERmZmZmhoiIiKqqqqo6hszM3N3djWZmhojZ3d18g92dmUfJzGZVVSUzM7e7u7tqu7u7u7u7m5mZmZmZmd3dnZmZmZlkups02O5JhkVFI1O1u7u7u7zLvLvMzMzMzLy7u6uqqkq6zEmZmUm5vLu7q6qqqqqqqqqqqqq7u7u7i4iqqqqqqqqIiIh3d3czY7vLS9jd3c3Md3d3NqhEd8zMjIgmMzNlRkRzqmq1e3e0u7uqSbu7iIiIiGRmZmZmZqqqqtrNV5mZqqpmZmZmh4iIiIh3d3eZmUiIiINIycyKc3d3eHd3d3iHZ3ckc3d1lt2dRHdymXl3dze2pbu7u7uZmZmZqqqIVpmZqburqt3d3d3d3X13d5eZmWlzmZmZiEfqu6p3RERVVXa7u2mZmTl2ZlYjIiLMzLvMzHx3d3eZmZmZmVlZmZlpVXV33d3dc3c3Q3eWmWbcmYk1czdiJ6qqqqp6Q3eZmZmZmWZmhsqZmXNmd3JZlKpHmYdHp7q7e3d3qqqqqlNVdpmZeWZ2ZmZmRES5zCx0mZmZiIiYmZmZmYMzp9Xd3d3du7u7u7u7u4d3yMzMmalKlKpFlqplZ2d3h4iIM2ZEhohkd2d3Z1akjYioqpqZh6m7u7uLh4d3iId3iIiI3d3d3d2tqqq6u7u7c0SIm6aqqoNFRERERIiIMzNDRLa7u4iIiIh4h5hZVSaIiJWZmdzNvbvLvMzMzM3c3Y13Z6aqqqqKN918goi7u7uqd3d3d3d3d3d3lMyMeIOqqnp3d5eZmZrMzMyqqqo6ZWZTh5RdVVVVVZaIiJmpqt3dSYiI3d3d3d3NuUlmZ3Z3h3iXmZmZaWZmiHdW5e53d4eIiIiIzMzM3N3cSZTMzHxkZpd5Q5cpiHiEiIiIiCIiQ5qKeHd3d4iIJ1XSfczMzMxMqaqJiIhmZmZmZmZmZmaIiNjd3d2amqpJZlZFRIdnZoiId3d3qpmaqpmqqpmqqpk62M1pVURENJO7ZmZmg7i7u2TK3c27u4uIqKqqqtrd3c2IiIiIeHd3d3d3u0mUmWlmZqqqqqqqqneHiEnpzdw8ZmZ2Z2ZmdmZmhHlFhEiIiIiDmZmZmZiJmYmIiNvdu7u7u7u7u0nMzMzMzMzs7j53d3fMzMyISDQyZndmZoaIyKx0h3h3d3d3d3d3iIh1567V3U1ENHd3d3dG2Zqa3d2tqqqZmYmIiJWtVzSqabtjxszMXJbMzHd3d3c2d3d3hoiImZmZaXeHSHZ3mZmZmZmZmZmZmczM3d3cvIaIiIiIiIjMzDyl3N7e7e3d3nqTmZqpg6qqqqqqusvMu8xsZnZXzd1Nqpqqqpoz093MRXJ3RzRmdkeZZ93d3d2ZmZlpZpaZmTJDzMw8d3d3d5mZmZmZmUdERMjMzMyZmUnLu7zb3byIeIiIiKqKmUXJh4eHh6eZiHdHc2eIiIiIiIiIiYh3d3dnmJl3d7e7eqSqencnNohIuXd31N2tqqqIyMvMrKp6d3eoqmqYmZnd3Y2ImYh4iMzMzMzMzMyqqt3d3WZ2xs3MVWaUmWOZmYiIiIgyM3iYmZmIiGZmdYeYqaqIiIiIeEfd3d3dWbu7293djcvMTIiIqkqph6qalLubqrq7zGyoqsx3diIiMrzLnHV3mZk5d3d3d3dnZneIiDbMzMzMzLy8u7u7i93dd3fX3d2IiIiYmZmZqaqqqt3d3Tdzd7c5mZmZKJiJmXl3c3fMR8psZmZmZra7u7uLiIiIiIgoMjMzQ4iIiHh3d3d3d1czhIi1zMw82N3dzcxmZmZmIjJDRKqqqqqqalOZmZmZiYiIuLu7u5uZmSlYd1Z6zHx0d3dm1t3dzEfJN0O0u7qbmWlmZsbMzMyKmZmZmbu7vLu7i4hoZHZ2d3ZXZtbdzGZmdnd3zczMzMyIiJiZmZaZmZl3d3d3d3d3d4fMzHx4d3dnZmZmZtbd3W2W3N0zhHd3ZmaVmZlpNFM0YrvLd3d3d7u7y6qqqpmIiDjIqqp6dnZmu3uIiIiIiDIzc5i0vDdmZmZmd3d3d3dE2e7uuaaqtqprZma2ee7urnqU7n53d3d3d3d3d8xKhM2MxKyrq6uriImJmXh3d3d3d3d3d3d3zM27zN1JQ2VCZZiZeam6p5qZRKmqqqqaQmWIiIje3n26urq6u0WZdJmZmZmZmXl3zMzMY2ZmZ2d2dmY3iHd3d3dnZqTMzMzM3N3ddzfMzNzN3dzN3M13d3dC1d3diImYqpqqqqqqqqqqqnd3p6qqqmqqqqpKp6pmhop4paqqqqqqqqpjaqqqqqp2pqqqmpmZye3eu7u7u7zMnFSqp5qZmZkpYouZiZlZmZU4d3d2d3d3h5mJh5mZmVRVZnaINpSqqqqqSmZmZkY03d3d3d09x93d3d3d3YS7u9zd3YuGfWZWqqpGmYWIiIhIRDOUubtrZlVVZGaaOcecmUmpqqqqqsvLS0REdGaWmXl3p6p0d3fMzMxymaqqqqqqqqqqqXmIiIhmZmZkmZmHenV3V6eqqqrWzcysh6m6OzMjIryK3d3d3d3d3d1tZod4d2hmd3h3iLtpd2dmd3Znd4iIiIjY3d3d3d3d3Yh4V0REM6paiIdWqqnKzLxWuru7u6vb3U2JI8h3ZlaZacvMzHd3g4iIRnJ3d3Z2R4R3h2dmZmZmVmZmdnZ2xszMzMzMzMzMzMzMzMzMlJmZmZmqqqp5ZnZmpatKqap6d3eHiIiIiIiIiMjMzMxamZmZaWZmdnd3d93d3YiIiLi7OFU0ZnZ3N2NldodVVVVVh5mZmZmZmYmIiMyriTdzd3d3l5mJZ2ZmZra7u7uUemZmZszMfDMzM9jdqampiYiIqqqqmpmJd3d0mZo6mJmZeYd4d2iDiIh4SHh4iIeIiDNEVWVmZru7vLt3Z8zMzOzu7u5mZmaWmZmZmZmZmZlGqYqIiIiIiIjIW4iIiFSZmZmZmZmZmZlGqszMjIiImamFu7t3Zt1s3d3dvbu7mZmZOaiqqt3dvKqZqN0thYuIN5REZman3WdWpapYZra7O0MyVJmZg7u7u7u7u7u7u7u7u7u7u5tFeGKGiIiIhpiZu8u8u6qqmZmISKQ6uMvMmXl3d3eXmZmZaZmamamZmZmpmZmZqZmZmamZmZqZmZmamZm5u5tUNTQzmZmZR4hGmLu7u3t3lru7u2ZkZmZ0d2dWNIh4NYPLa1ZE293d3XdEiIhopUqUu7prg1nMWoSTmZlERERERLOrqququqqqqqqrKCIjMjMzMzMzMzNTN0RERJhFd3Z3ZsjMzFxIZmZmhImJiYhYlMvMZ2dFUyUzM9Pd3c2YmZmZmZmZmZnE3d18MmWnzWZmZmaZmZlZuN3djczMa7qrmund7d3t3e3d7d18lLu71916d3d3d3d3d3d3iIiIiIiJiIiIiIiIiIlXhohoZmbW3d04NEKIiIiIiIiIiIiIiIiIlZmZmczMzMzMzMu8vMu7vMvLu7zLu7y7y7u8OMfM3d3NiIiIiIiIiLi7u7u7e3ImdHd3u7ubNYOIiFVVNzNTZmZmZmamzMy8u7u7u5tml7u7u7u7u7u7O3d3dyd3d5mZxcxI7t3ufXd3RMmMiIiZmaeZmWpmdndnZpSIiIiZiGiZmZmYmZmZOFVCiFZ1d1OqN4imzMy6u7w7mZlZRUREVWUmVndHg1hEtLu7u7u7u3t3d3eqqqqqqqqqd3d3p6qqejOHiIi3u7u7u7uUmZlJyczMV2aIiKiqqoPdjXii3d1Zc7oiMkOpllgzM5h5h4iIiIiIiIiIiIiIqLu7u4iIiIiUu7u7u7e7u7u7u7u7u7u7u4tnVTWZmZmZmZmZmZl3d3d3d7e7u7u7u7u7u5uZmZmZmXOpqqqqmZmZmZmZmZmkqqq6m7grIiNjZmZmlpmZmczMzMyZmZlJRDSzu7tLMzOCrKqqqop4iN3drZq0uzuImZmZ2d3dvbu7lLeqqkQ0I1ZVZmZSw7u72d3d3d3dvXd3N8hIhMyMQ6aaiXhmZmaVmZmZmZnMzMzMzNzd3d2U3d3dnSRDVGV3VlRVRDMjNkOpqpmZmZlmZlUzqKpmZmZmZjczM8PMa2ZVVVhVVVV2R4mZmZlIR2RmZmZmZmZmlaqqqqqqqqqqdydmZmZmRERENDNzd3d3NDNTVVWDVlVVNENHg8zMmZmZmYuIeDMzM2Z3Z8bMzNzczMyqqqqKiIiIiIiIiLicRSN2ZmZnZ+fe7oSIZlbd3d3MdnV3d3dmZnanmnR3d3d3d3c3SINZiIiqqsd8dHd3d3dUl5lERDN3d0eImLu7u2dWRENXqpqZmZmpqoK4u9vdp5mp2t3NTJl0hmmkand3d3d3Znd3d3d3h4iISJhJeUR3N2ZmZmZmZmZmZmaWmZmZmZmZiYhTqkWpqpmZmZmZiZmZmaXMzMyIiLi7q2amqqqURoSIeHd2ZlZVlol4dnckiIiIOJiZmJiEiFhVVd3dXZmZeFVFRDQzMyJVRKRpZsbMzIyamaqqqrqrxczMdnfGvLtrVqdTiFhmZmZ4Z1WlWlNFNJOZiVVVVVVVVVW4d3dXQ3d3d3d3d3dmZmaZZ0RUdXdHdkTJzd1rzMzMN5eZaYepm0R5dnZ2dnZ2eHh3Z0UjdmZnt7u7u7p7d3d3N3V3h4iImMrMTDTD3NzM3M3czc0zZkZmZsfdzbu7u7u7iIhGh5eZmZpExMzMLDK0u7tkQzQziIiIuLurhYiIiEfZ3d3d3d3d3d3d3d2ZmZmZSXd3u7u7u7u7u7u7u7u7u2ZmZmZmNmZmZmaWmZmZmZmZmZmZmZkph3iI2K10d3dGqat7d3d3d3d3d3d3d5mZmcnMzMzMzJmZmXlq3d3d3d3d3d3draqZmZm53ZmZmZmZmZlGmZmZmXZmZ3ZmZ4h3Z2ZWlKp6dXcnM1VVVap1d3c3MzMipKp6iHdE2qqqqnkzIyJCqamZmmd2Zmd2Znd3d3d3d3d3d3d3d3d3d3d3d3d3d3c3M0M2x15FRIa7u7u7u3tXmO3MnJmZiYhVVURiZ2ZmZmY23d3d3d3d3ZjMzDMmMqdXIzV0qlWFqqqUmYmIiIiIiEZVVaU1I+7u7u7u7u7u7u7ubmZmVXR3t7u7u4OZmZmqinJ3d3dnZlVENMPLy8yqu6uqqru7qt3d3d2NiIiISMzMmJmJmTi4u7u7u7u7u7vMrIh5h4iHh3uyu7u73t3e3a2ZiXh35u6OiIiIiIjMzGxmZoSZiJmZmUmIiHe7u7vb3d3d3d3d3d3d3d3d3d2Je4WImIhpqqqMNJaZmZmZmZk2ZmZmZmZmu3uku7u7u7s4ZdbNp93d3d3d3d3NWImIiMjMzMzMzMzMzMzMzMzMzMzMrEbKqqq7mZmZmZmZmZlVVUVUvMzdPZiZmYaZmImYWYQlMzNDRFVFZ2fu7q5mZmZmZmZmZoiIiIhYI5iZmZm5u0szgt7d7U2YmZmZOXd3p6qqeoiYmYmIiIiIaGZmRpTMiIiIiEiDRNmNtbu7u7u7u7u7W1VmZndndmZnmZmZmXl3mUS5u7u7u7u7u7tDREQkh4hYqKqqZzVyd3fHzMxHuLu7u7u7u7t7d3d3d3d3d3d3d1erlZlIVVVVmZmq2mvu3t1EdUdERJSZmZqZqZqpqoiIiKqqWjNDlplJREREu7uqiIiImZmEZ0V0u2ZmZmZmZmZmZowku7ulSURERIdIZWe7u7vb3Z1EmZl5d3d3d3d3t7u7u5s3ZmZWVVV0p6qpqpqZWXZzZpWZaWZWhbt3Zra7ybzMvLu7e4iIiLubqiWmRnh0dzRWdpmZyX2Uu7ubRIhEmZl0d3dVVWV3d3d3V5mZmbuqu2p3V3OFmZlEl5pmZs1H6e6ZmZmZqqqamalqZ1baTdmNiIh2dlY0I7u7OyNCZmZmZnZ3d3epmpmZWnM3p3hnVWRmRneTx8xmh5lUuleZmcnMzMzMzMzMzGZmZmZmZqqqqt3d3aqqqiMiMzMzMzMzMzMzMzMzpapqiJOIZ1c1Q6i7m0RVVVVVVUVEhIiIg5mZmZmZiXQ2paqqqoqDme2eRMnMi0iGeDRmZlZFRFNndmd4d2ZmiIiIg6tnZqqqVjgzQ1XLu8u7vJiIiIiIiIOpeTV1d2eUu7ubREREREREd3d3d3eIeHd3d3d3d3dENDMzM2RmZmY2MzMzM4iEWMzMVVVVZGaGu6tkd3arVGdnld1aeHeXmZlVVVVVdYiIiImIiIiYVkQ0ZIaIiIjM3c2UjIiHRUREq6qqqrurpaqqqpmZmZmZmYiIiIiIiHd3h5ip293d3aqqqqqqqqqqqqqqqqqqmqqqqqqqqqqZmZmZmZmZmZmZmZmZmZmZmZmZmXR3d3d3N3ZmhoiDSKSLy+10V6qqqnd3qqqqqqqqqqqqiIiImJmZjZaZmamqand3d3dndndnd4h4h4iIRYOImZmIiIh4RNTd3TNEdIeIWFVlu7uZmWlmZnZ3d3d3zMzMzMzMzMzMzMyMc3eUzHXLzMu83d0jcndmNyJ5ZkREM4OIqKqqqoiHd3d3d3d3iIiImLm7y7u8uydjyMzMjHR3d4d3eIh3zMxmp6p7dyOXmVnMapmYzDiaY1ZVpJmJeN3d3andjYh3d3e3u7u73d3u7ohEuZmZWd3dRTSCiIiIU5eZmZlzd8fMzMzMzJyZmZmZmZmZmZmZmZSrqqp6d3d3d7d7REQ0MzNkeMLMzMzMzMzMy8vMiLTd3WpmVWVHQzNzVkWEiIiIiIiozMzMzMzMzMzMzKqqqqqqqqqqqqqqqpR5d2e1u2PLzGt0d3enqjYzIzKnqqqqiIgoQ1R2dWpmZnd3d1ezu7u7u4vMzFiZmVVVNLK6urubmWRDqapJMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzM4WIiIiIiIholJ2TiJna3V12mZmZme3umZmZmZlZVZaZeWZlZmaGiIgoZUR3d4iIiIhoVVVVVNVpVUTMvKqqqqqq7t7d3d3d3d2JiDgzQ4eIiFVVZYiIiMjdzMzMzMzMzMu7u7uqmYjMzIiIiIiIiIi7u4h3iIh4iHiZmZlZRUSUmZmZVUV0d4eYmZmZeWZmZnZ2d3eXmZmZmWmEmXKbmXmIiHeHiHh3iMhZd2dmdpfc3Xl3RWZmZlZFRJSZmZnMzMyMiJmpiIiIKJeZmVlEdLu7u4tFzMzMTFRU2t2UzHZmd3d3d3d3d0eZmZmZaaSquru7N2iZmZmZmZlpZmaGiIjY3d3dmUk0M8fd3d2Id3Z3t7urqaqaiIiId3d3d3d3d4iId3d3RzMzM3d3d9d9lM3MzMzMPMZEREREdTLYVZSZebu7dndnZmZmZpVHZ1Y0Q1SUu7tVJmZmZ2ZmqqqamZmZmZmZmZmZmZmZmXd3d3d3d2dmZmZmZmZmZmZmZmZmZmZmZmZmlpmZmUgjVWZ3d3d3d3eZmZlVZVZFNCM0M3J3VyO2eJk3lZmZKUN2mJmZmZlEV8fHrISIiDNjZmZmd3d3d4fLzMzMd3d3d3d3d3dXVVVVVVVVpaqqqqqqqrq7u6uZmaqJd0Mnt7yrqmO6S9rd3d2ZmZmZMzMzMyd3d3d3R0Q1lJ2ZmZmZmZmZmZmZmZmZmYiIiIiIiIiZiHdmVUQzdGZVRFSIiIh4d3d3d3d3d5nKzMy7M5LMvJp3d3czM7O7u4k2MyNC2d3d3UmqRYhmZlZVhd2NiJiZmZnY3d3dLaVbptXd3WxVRDQjd4WIaNvMzXyId4hoytycIiKDiLu7u7u7u1VVRUREM7O7u7u7u5uqqqqqeHdHiGh2Y8vMzMzMzIyTmZmZmZmZmZmZeaXtmZmFe6qUu7uIRkNEVWVGdXfo7u7u7u6+q1pEZVZmd3Y0U1Pa3c13RkQ0M2ZmZkdmRTOiqjq3u7u7u4iIiGRmZmarm5mZmZS7u7u7u7u7WDMzd4doREREZISTmYiIiJmZmYaIiMjd3d3d3Z3FzMzMzMzMzHyDzMzMjUOYmZmZNKi6u7tGqKqamZmqqnpmZmZVqqqqqkqIeJeZmSemqqp6d3fMzHV3d3d3d7e7u7u7q1gjMjOljSQkQnfax7uUiYhFiIiIaGZmZnd3dzczQ4aId1a7u6qZmZmZmZmZmZmZu7vu7n6qqmpSVHZmdneIiIiYd3d3d5S7u6qqqqqqqoOIeHd3N8fMzMycmXeZmYlWRUSHiHjMzMzMvKqJeMfMjIgnhIhYiWZmZmZmZmaZqUdERFVVVWZml7u7iIl3d3eIiHeHiEhzmZmZWETdSYSIRERERERUiIiGiDiFiIg4iIi7u7u7d2ZmZomJqKrLy6yZg5mGZ0VzmZkniIiIiJi7u7u7u7u7izMzM3SIiIiIVWZ2pqpa2mhkZmZmZnaZmZl2Vru7u6eqqoeHiIhmZu7u3Xyoqpp0mJg4ZoaIiHiYiHm7u4h3iIhFRCQiIiLMzN3d3d3uiDaIiIiIiMjd3d2IiHhGREREREQ=");var Ra=new Map,dh,fh=i=>[Ra.get(i),dh[i]],uh=new di({vertexColors:!0,roughness:.62,metalness:.075,side:Lt,envMapIntensity:.31}),hh=new bn({vertexColors:!0,side:Lt});uh.onBeforeCompile=hh.onBeforeCompile=lr;var qa=new Ut;function j3(){let i=new Rt;i.box(0,.037,0,1.53,.185,1.53,4338987);for(let e of[-1,1])i.box(0,.179,e*.764,1.61,.066,.078,6709850),i.box(e*.764,.179,0,.078,.066,1.45,6709850);for(let e=0;e<32;e++){let t=e*wt/32,n=(e+1)*wt/32,r=(a,o,l)=>[Math.cos(a)*o,l,Math.sin(a)*o],s=.728/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));for(let a of[.468,.664])i.face(r(t,a+.032,.24),r(t,a-.032,.24),r(n,a-.032,.24),r(n,a+.032,.24),5459527,void 0,[0,1,0]);i.face(r(t-.042,.48,.233),r(t+.042,.48,.233),r(t+.042,s,.233),r(t-.042,s,.233),7169111,void 0,[0,1,0])}return i.geometry(!1)}function ph(i){Ra.set("Street grate",j3()),dh=i.growth,delete i.growth;let e=new Ye;for(let[t,[n,r]]of Object.entries(i)){let s=new Zn,a=[],o=[];for(let l=0;l<r.length;l+=4){e.setHex(r[l+3]);for(let c=0;c<3;c++){let d=r[l+c]*3,u=n[d+2]*.001;t==="Date crown"&&(l>=672?u=1.237+(u-1.237)*.285:u*=1.237/1.256),a.push(n[d]*.001,u,-n[d+1]*.001),t==="Date crown"&&l>=672?o.push(e.r*.63,e.g*.66,e.b*.86):o.push(e.r,e.g,e.b)}}s.setAttribute("position",new Gt(a,3)),s.setAttribute("color",new Gt(o,3)),s.computeVertexNormals(),Ra.set(t,s)}}function gn(i,e,t,n,r,s=0,a=1,o=a,l=a){let c=i.userData.placements??=new Map;c.has(e)||c.set(e,[]),c.get(e).push([t,n,r,s,a,o,l])}function Zs(i){if(i.userData.placements){for(let[e,t]of i.userData.placements){let n=["Date crown","Wild oat","Agave"].includes(e),[r,s]=e==="Date crown"?ku(Ra.get(e)):[Ra.get(e),n?hh:uh],a=new Nn(r,s,t.length);a.name=e;let o=0;for(let[l,c,d,u,f,h,v]of t)qa.position.set(l*.001-16.16,c*.001,d*.001-16.16),qa.rotation.set(0,u,0),qa.scale.set(f*.001,h*.001,v*.001),qa.updateMatrix(),e==="Date crown"&&a.setColorAt(o,new Ye([8886114,8228196,7637588,8755049][tn(l,d)%4])),a.setMatrixAt(o++,qa.matrix);a.castShadow=e!=="Wild oat",a.receiveShadow=!0,i.add(a)}delete i.userData.placements}}function mh(i,e){let t=new wn,n=(r,s,a,o=0,l=1,c=l,d=l,u=0)=>gn(t,r,s,e(s,a)*1e3+u,a,o,l,c,d);n("Campanile",22197.7,8594.6,.074),n("PostHall",22207,8599,Math.PI+.074),n("Nave",17423.1,27133.5,.044,1,1,1,1.35),n("Basilica",17433.4,27151.1,.044);for(let r=0;r<34;r++)n("Arcade",22223+r*3.91,8564-r*.39,.099);for(let r=0;r<10;r++){let s=27182+r*9;for(let a of[-1,1])n("Date crown",17340+a*15,s,r,3.35,10+Math.sin(r*5+a)*1.8,3.35)}return Zs(t),i.add(t),t}function vh(i,e,t){let n=(r,s,a,o,l,c=l,d=l,u=0)=>gn(e,r,s,t(s,a)*1e3+u,a,o,l,c,d);for(let[r,s,a,o]of i.props)r===4&&n("Lantern",s,a,o,1,1,1,.14),r===5&&n("Slat bench",s,a,o,1,1,1,.12);for(let[r,s,a,o,l,c,d,u,f,h]of i.stripes){let v=vt(tn(r,s)),x=(p,b,g,y,P,S=P,w=P,T=0)=>n(p,r+b*a-g*o,s+b*o+g*a,y,P,S,w,T),m=-Math.atan2(o,a);if(d===1&&l>14)for(let p of[-1,1])x("Inlet",l*.61,p*(u*.5-.34),m+Math.PI/2,1,1,1,.074);if(d===3&&c===0&&l>5&&x("Trail board",4,u*.5+1.16,m+Math.PI/2,1),d===1&&l>13&&h&2){let p=s>26500,b=p||r>21200&&r<23200&&s<9100,g=v()>.5?1:-1;if(v()>.4&&x("Hydrant",l*.48,g*(u/2+.44),m,.9,1,.9,.15),b&&l>21)for(let y of[-1,1])for(let P=7;P<l-5;P+=13.9){if(v()<.21)continue;let S=y*(u/2+1.18);if(p&&h&32&&v()>.14){let w=3.17+v()*1.08;x("Date crown",P,S,v()*6.28,w,7.5+v()*5.5,w),x("Street grate",P,S,m,1)}else x("Planter",P,S,m,1.48,1.02,1.39,.21),x("Agave",P,S,v()*6.28,.67,.71,.71,.63)}}if(d===3||d===2)for(let p of[-1,1]){let b=u*.5+(d===3?1.1:.5);for(let g=v()*2;g<l;g+=.75+v()*2.55){let y=p*(b+v()**2*2.9),P=.28+v()*.54;x("Wild oat",g,y,v()*6.28,P,P*.9,P),v()<.091&&x("Agave",g,y+p*.85,v()*6.28,P*1.07)}}}Zs(e)}function J3(i){let e=new Rt,t=vt(20314+701*i),n=i===1,r=i===3,s=n?8:r?12:10;for(let a=0;a<s;a++){let o=a*2.39996+t()*.41,l=Math.sin(o),c=Math.cos(o),d=a/s,u=l*d*(n?.56:.66),f=c*d*(n?.56:.66),h=n?.47+.24*t():.54+.23*t(),v=(r?1.18:.97)+t()*(r?.09:.42)-d*(r?.12:.41),x=n?.31+.69*d:r?.14:.18+.52*d,m=Fn(n?11:r&&a%4===1?12:i===2?10:t()*4|0),p=1.03+.48*t()+.31*(1-d),b=e.pos.length/3;for(let[g,y]of[[-1,0],[1,0],[1,1],[-1,1]]){let P=h*g*(y?.87:1),S=[u+c*P+l*x*y,y?v:-.18,f-l*P+c*x*y];e.vert(S,[g<0?m[0]:m[2],y?m[3]:m[1]],Pt(n&&y===0?[.63,.83,.41]:[1,1,1],y?p:.31),[S[0],y?.91:.19,S[2]])}e.index.push(b,b+1,b+2,b,b+2,b+3)}for(let a=0;a<(n?6:4);a++){let o=a*2.4+t()*.73,l=Math.cos(o),c=Math.sin(o),d=.48+t()*.39,u=.23+t()*.29,f=(h,v)=>[l*(d+v*.87)+c*h,v,c*(d+v*.87)-l*h];e.face(f(-.41,-.15),f(.41,-.15),f(.53,u),f(-.53,u),Pt([1.07,1,.72],.86),Fn(11),[l,1.57,c])}return e.geometry(!1)}var xh=[[7837508,7047752,9410891,7899471,6386754,9673056],[13941888,13545326,11377252,12034921,13806964,12560254],[9341014,6648149,8885864,7569475],[6781250,7438917,6191178,7440721,8683075,7831881]];function Sd(i=!1,e=!1){let t=new Rt,n=vt(i?237:e?619:755);for(let r=0;r<6;r++){let s=r*2.399963+n()*.35,a=Math.cos(s),o=Math.sin(s),l=r<4,c=l?.22+n()*.09:.083,d=l?.56+.34*n():1+n()*.25,u=l?.66:.41,f=Fn(11),h=t.pos.length/3,v=l&&!i&&r%2===0?[0,.54,1]:[0,1];for(let x of v)for(let m of[-1,1]){let p=c+(l?.33:.18)*x*x,b=u*m*(.72+.28*x),g=x?d*x:-.27,y=x===0?[.16,.23,.095]:x<1?[.79,.98,.58]:l?[1.28,1.28,.97]:[1.91,1.58,1.16],P=[a*(.33+.38*x)+o*m*.27,.4+.74*x,o*(.33+.38*x)-a*m*.27];t.vert([a*p-o*b,g,o*p+a*b],[m>0?f[2]:f[0],f[1]+(f[3]-f[1])*x],y,P)}for(let x=h;x<h+2*(v.length-1);x+=2)t.index.push(x,x+1,x+3,x,x+3,x+2)}if(e){let r=Fn(7,.28,.32,.71,.68);for(let s=0;s<8;s++){let a=s*2.4,o=Math.sin(a),l=Math.cos(a),c=.18+.56*n(),d=.71+n()*.51,u=.025+n()*.044,f=(m,p,b)=>[o*m+l*b,p,l*m-o*b],h=f(c*.52,.02,0),v=f(c,d,0);t.face(h,f(c*.69,d*.77,-.013),v,f(c*.69,d*.77,.014),9806656,r,[o,.85,l]);let x=s%4===0?16639663:16360994;for(let m of[-1,1]){let p=c+m*u;t.face(f(c,d,-u*.72),f(p,d+u,-u*.44),f(p,d+u,u*.56),f(c,d,u*.74),x,r,[o*m,.91,l*m])}}}return t.geometry(!1)}var K3=[12493917,13085545,10785614,11771223],Q3=[9608012,8293437,6913333,9740370],$3=[13019226,11707733,9215818,10071636,13411941];function gh({walls:i,beds:e,oats:t=[]},n,r,s){let a=new Map,o=new Set,l=[0,1,2,3].map(J3),c=ur(),d=Sd(!0),u=Sd(),f=Sd(!1,!0),h=0;for(let M=0;M<e.length;M++)h=Math.imul(h,31)+e[M]>>>0;let v=h===3530283451,x=M=>v?.375*(lh.charCodeAt(M>>3)>>(M&4)&15):.44,m=za(Rn,!0),p=(M,_)=>{let E=Math.floor(M/95),q=Math.floor(_/95),Z=E*4096+q;return a.has(Z)||a.set(Z,{x:E*95+47.5,z:q*95+47.5,w:[],b:[],o:[]}),a.get(Z)};for(let M=0;M<t.length;M+=4)p(t[M]*.1,t[M+1]*.1).o.push(M);for(let M of i)p(M[0],M[1]).w.push(M);for(let M=0;M<e.length;M+=4)p(e[M]*.1,e[M+1]*.1).b.push(M);let b=new Ut,g=new Ye;function y(M){let _=M.group=new wn;if(M.o.length){let V=new Nn(d,m,M.o.length);for(let[N,W]of M.o.entries()){let j=t[W]*.1,se=t[W+1]*.1,le=t[W+2]*1e-4,ce=vt(tn(j,se));b.position.set(j*.001-16.16,r(j,se),se*.001-16.16),b.scale.set(le,le*(.88+.66*ce()),le*.98),b.rotation.y=ce()*wt,b.updateMatrix(),V.setMatrixAt(N,b.matrix);let qe=Math.sin(.087*j+.026*se+Math.sin(.157*se))*.18+.1*Math.sin(.25*j-.09*se);g.setHex($3[t[W+3]]).multiplyScalar(.92+.36*ce()),g.r*=1+qe,g.g*=1-qe*.24,V.setColorAt(N,g)}V.customDepthMaterial=m.userData.shadow,V.receiveShadow=!0,V.castShadow=!0,_.add(V)}let E=[0,0,0,0,0,0],q=[0,0,0,0,0,0],Z=(V,N)=>e[V+3]===3||N<1.21?0:N<2.9||s?2:3;for(let V of M.b){let N=x(V);if(N<=0)continue;E[e[V+3]]++;let W=Z(V,N);E[4]+=W,W&&E[5]++}let L=[...l,u,f].map((V,N)=>E[N]?new Nn(V,m,E[N]):null);function D(V,N,W,j,se,le,ce,qe,He){let G=L[V];if(b.position.set(N*.001-16.16,r(N,W),W*.001-16.16),b.scale.set(.001*j,.001*se,.001*j*He),b.rotation.y=le,b.updateMatrix(),V>=4&&j>.83){let Q=b.matrix.elements,ue=(r(N+.68,W)-r(N-.68,W))*(1e3/1.36),Pe=(r(N,W+.68)-r(N,W-.68))*(1e3/1.36);Q[1]=ue*Q[0]+Pe*Q[2],Q[9]=ue*Q[8]+Pe*Q[10]}G.setMatrixAt(q[V],b.matrix),G.setColorAt(q[V]++,g.setHex(ce).multiplyScalar(qe))}for(let V of M.b){let N=e[V]*.1,W=e[V+1]*.1,j=e[V+3],se=e[V+2]*.1,le=vt(tn(N,W)),ce=x(V);if(ce<=0)continue;let qe=.51+.21*Math.sin(N*.107+W*.081+Math.sin(W*.211))+.18*Math.cos(W*.224-N*.075)+.09*Math.cos(.23*N+.56*W),He=Math.min(se,ce*(j===3?.56:.47)),G=xh[j][Math.floor(le()*xh[j].length)],Q=j===3?1.12:j===1?.64:.69+.37*qe;if(D(j,N,W,He,He*Q*(.77+.47*le()),le()*wt,G,.78+.42*le(),j===3?1:.94),j!==3&&ce>1.6&&le()<.096){let we=Math.min(se*.52,.64),R=N+.46,Me=W+.43;gn(_,j===1?"Shale":"Agave",R,r(R,Me)*1e3,Me,le()*wt,we,j===1?.33*we:we*.91,we*.87)}let ue=Z(V,ce);if(!ue)continue;let Pe=.39+Math.sin(N*.087+W*.041)*.55+le()*.84,Ie=Math.min(ce,2.64+qe*2.33+se*.45),ye=(j===1?.78:j===2?.39:.17)+.42*(.55-qe),be=qe>.6&&le()<.26;for(let we=0;we<ue;we++){let R=Pe+we*2.399963+le()*.72,Me=Ie*(.36+.17*le()),ze=Ie*(we%2?.39:.54)*(.74+.43*le()),de=Math.min(ze,ce-1.17*Me),ie=N+Math.cos(R)*de,De=W+Math.sin(R)*de,he=le()<ye?K3:Q3,Xe=(.46+.41*qe)*(.32+.73*le()),C=Math.min(Me*.91,Xe*(j===1?1.05:.89));D(we===0&&be?5:4,ie,De,Me,C,le()*wt,he[le()*4|0],.69+.38*le(),.76+.24*le())}}L.forEach((V,N)=>{if(V){if(!q[N]){V.dispose();return}V.customDepthMaterial=m.userData.shadow,V.count=q[N],V.castShadow=N<4,V.receiveShadow=!0,_.add(V)}});let O=new Rt;for(let[V,N,W,j,se]of M.w){let le=Math.hypot(W-V,j-N),ce=Math.ceil(le/2.31),qe=(W-V)/le,He=(j-N)/le,G=vt(tn(V,N)),Q=se?.87:1.24,ue=se?11969676:13351843;for(let Pe=0;Pe<ce;Pe++){let Ie=le*Pe/ce,ke=le*(Pe+1)/ce,ye=V+Ie*qe,be=N+Ie*He,we=r(ye,be)*1e3,R=V+ke*qe,Me=N+ke*He,ze=r(R,Me)*1e3;if((Pe===0||Pe%3===0)&&O.box(ye,we-.18,be,.312,Q+.27,.312,ue,qe,He),se)for(let de of[.36,.72])O.beam([ye,we+de,be],[R,ze+de,Me],.069,.069,8481361,4);else O.face([ye,we-.31,be],[R,ze-.31,Me],[R,ze+Q,Me],[ye,we+Q,be],ue),O.beam([ye,we+Q,be],[R,ze+Q,Me],.114,.114,12888974,4);Pe===ce-1&&O.box(R,ze-.18,Me,.312,Q+.26,.312,ue,qe,He)}}O.finish(_,c),Zs(_),n.add(_),o.add(M)}let P=0,S=0,w=0,T=!1;return(M,_)=>{let E=(M.x+16.16)*1e3,q=(M.z+16.16)*1e3;if(!T&&Math.hypot(E-P,q-S)<15&&Math.abs(w-_)<.06)return!1;P=E,S=q,w=_;let Z=[];for(let L of a.values()){let D=Math.hypot(E-L.x,q-L.z),O=D<(s?365:420)&&_<.51;L.group?(L.group.visible=O,(D>532||_>1.45)&&o.size>65&&(qs(L.group),L.group=null,o.delete(L))):O&&Z.push([D,L])}Z.sort((L,D)=>L[0]-D[0]);for(let[,L]of Z.slice(0,4))y(L);return T=Z.length>4,Z.length>0}}function yh(i,e,t){let n=t?384:640,r=n+2,s=n/2020,a=i.filter(u=>u.n===2020),o=new Uint8Array(r*r*a.length),l=new Uint8Array(256);for(let[u,f]of a.entries()){let h=Math.round(f.x/2020),v=Math.round(f.z/2020);l[h+16*v]=u+1;for(let[x,m,p,,b,g]of e.get(h*32+v)||[]){let y=(x-f.x)*s+.5,P=(m-f.z)*s+.5,S=Math.max(.68,b*s*(g===4?.52:1.08)),w=Math.min(p*8,255);for(let T=Math.max(0,Math.ceil(P-S));T<=Math.min(r-1,P+S);T++){let M=(u*r+T)*r;for(let _=Math.max(0,Math.ceil(y-S));_<=Math.min(r-1,y+S);_++){let E=1-((_-y)**2+(T-P)**2)/(S*S);if(E<=0)continue;let q=w*(.46+.54*Math.sqrt(E))*Math.min(1,E*4);o[M+_]=Math.max(o[M+_],q)}}}}let c=new zr(o,r,r,a.length);c.format=Wn,c.magFilter=c.minFilter=St,c.needsUpdate=!0;let d=new Ht(l,16,16,Wn);return d.needsUpdate=!0,{crowns:{value:c},woodID:{value:d},woodSpan:{value:n}}}var Mh=`
 uniform highp sampler2DArray crowns;
 uniform sampler2D woodID;
 uniform float woodSpan;
 float treeVisibility(vec3 p,float distanceKm){
    float opacity=smoothstep(.133,.272,distanceKm)*(1.-smoothstep(.69,1.46,distanceKm))
                   *smoothstep(.005,.103,keyDirection.y);
    if(opacity<.002)return 1.;
    float loss=0.;
    float base=texture2D(reliefMap,p.xz/32.32+.5+.5/1536.).r;
    float clearance=max(.0008,p.y-base);
    // Ray starts above the receiver. Broad penumbrae keep the transition
    // from near-field PCF to this distant approximation gradual.
    float travel=.003;
    for(int j=0;j<12;j++){
        vec3 q=p+keyDirection*travel;
        vec2 grid=(q.xz+16.16)/2.02;
        float layer=floor(texture2D(woodID,(floor(grid)+.5)/16.).r*255.+.5)-1.;
        if(layer<0.)break;
        float tree=texture(crowns,vec3((1.+fract(grid)*woodSpan)/(woodSpan+2.),layer)).r*.031875;
        float rise=texture2D(reliefMap,q.xz/32.32+.5+.5/1536.).r-base;
        float gap=tree+min(rise,.19*travel)-clearance-keyDirection.y*travel;
        loss=max(loss,smoothstep(.0001,.003+.047*travel,gap)*smoothstep(.0006,.003,tree));
        travel=travel*1.13+.0025;
        if(loss>.998||travel*keyDirection.y>.029)break;
    }
    return 1.-.72*loss*opacity;
 }
`;var eg=`varying vec2 screenUV;
void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}`,bh=`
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
`,tg=bh+`
 #include <packing>
 uniform mat4 cameraFrame;
 uniform sampler2D reliefMap;
 uniform vec3 keyDirection;
 ${Mh}
 // Trace towards the moving sun across a DEM in kilometres. The increasing
 // step length resolves nearby cuttings and samples ridges out to 8 km.
 float ridgeVisibility(vec3 origin){
   float visible=1.;
   float t=.029;
   for(int j=0;j<26;j++){
     vec3 q=origin+keyDirection*t;
     if(max(abs(q.x),abs(q.z))>16.14)break;
     float mountain=texture2D(reliefMap,q.xz/32.32+.5+.5/1536.).r;
     visible=min(visible,smoothstep(-.006-.012*t,.005+.006*t,q.y+.004-mountain));
     t=t*1.226+.002;
   }
   return visible;
 }
 void main(){
   vec2 uv=screenUV;
   float z=depthAt(uv);
   float noise=interleave(gl_FragCoord.xy);
   vec3 ray=viewAt(uv,1.);
   vec3 p=ray*z;
   vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
   if(normal.z<0.)normal=-normal;
   float openSky=1.;
   if(z<6. && keyDirection.y>.001 && detail>.02){
     vec3 site=(cameraFrame*vec4(p,1.)).xyz;
     openSky=ridgeVisibility(site)*treeVisibility(site,z);
     openSky=mix(1.,openSky,(1.-smoothstep(1.3,6.,z))*smoothstep(.001,.067,keyDirection.y));
   }
   if(z>.95||detail<.5){gl_FragColor=vec4(1.,1.,1.,openSky);return;}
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
   float ao=max(.33,1.-occ*2.98/count);
   float energy=0.;
   vec4 start=toSun*vec4(0.,0.,0.,1.);
   vec4 end=toSun*vec4(ray*min(z,.312),1.);
   for(int j=0;j<11;j++){
     vec3 pos=mix(start,end,(float(j)+noise)/11.).xyz;
     float dist=unpackRGBAToDepth(texture2D(shadowBuffer,pos.xy));
     float inside=step(max(abs(pos.x-.5),abs(pos.y-.5)),.498);
     energy+=mix(1.,step(pos.z-.000033,dist),inside);
   }
   gl_FragColor=vec4(ao,energy/11.,min(1.,z*2.),openSky);
 }`,ng=md+bh+`
 uniform mat4 cameraFrame;
 uniform sampler2D cloudNoise;
 uniform vec2 currentTime;
 uniform mat4 projection;
 uniform vec3 keyDirection;
 // Depth-buffer tracing in view space. Resolve a reflected bank, tree or
 // building when one is visible. At the edge of the frame return sky.
 vec3 reflection(vec3 p,vec3 incident,vec3 base,float wet){
    vec3 world=(cameraFrame*vec4(p,1.)).xyz;
    vec2 river=world.xz+16.16;
    if(river.x<15.33||river.x>18.59||river.y<9.||river.y>28.33)return base;
    vec2 upstream=world.xz-vec2(.00008,.00062)*currentTime.y;
    float lod=clamp(log2(-p.z*44.),.4,6.);
    vec2 capillary=textureLod(cloudNoise,upstream*vec2(37.,146.),lod).rg-.5;
    vec2 swell=textureLod(cloudNoise,mat2(.91,-.41,.41,.91)*upstream*vec2(12.,46.),lod*.71).rg-.5;
    vec2 wave=.72*capillary+.83*swell;
    vec3 n=normalize(vec3(.217*wave.x,1.,.148*wave.y)*mat3(cameraFrame));
    vec3 ray=reflect(incident,n);
    float facing=clamp(-dot(incident,n),0.,1.);
    vec3 sky=mix(vec3(.194,.289,.374),vec3(.321,.476,.581),smoothstep(.012,.245,keyDirection.y));
    sky=traceLandscape(world,mat3(cameraFrame)*ray,sky);
    vec3 hit=sky;
    float dist=.0024;
    for(int j=0;j<19;j++){
       vec3 test=p+ray*dist;
       vec4 h=projection*vec4(test,1.);
       vec2 q=h.xy/h.w*.5+.5;
       if(h.w<=0.||any(lessThan(q,vec2(.002)))||any(greaterThan(q,vec2(.998))))break;
       float depth=depthAt(q);
       float delta=-test.z-depth;
       if(delta>0.&&delta<dist*.24+.0017){
           vec4 sampleColor=textureLod(sceneTex,q,0.);
           float t=smoothstep(.0,.06,min(min(q.x,q.y),min(1.-q.x,1.-q.y)));
           if(sampleColor.a>.8){
             hit=mix(sky,sampleColor.rgb,t*(1.-smoothstep(.16,.36,dist)));
             break;
           }
       }
       dist*=1.317;
    }
    float fresnel=.018+.84*pow(1.-facing,4.2);
    float glitter=pow(max(0.,dot(ray,sunlight)),539.)*smoothstep(.008,.119,keyDirection.y);
    hit+=vec3(1.,.73,.41)*glitter*2.4;
    return mix(base,hit,wet*(fresnel+.037)*(1.-smoothstep(.47,.95,-p.z)));
 }
 vec3 aces(vec3 c){
    return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
 }
 void main(){
    vec2 uv=screenUV;
    float z=depthAt(uv);
    vec4 surface=texture2D(sceneTex,uv);
    vec3 color=surface.rgb;
    vec3 dir=normalize(viewAt(uv,1.));
    if(z<.95&&surface.a<.237&&surface.a>.055){
        color=reflection(viewAt(uv,z),dir,color,clamp((.295-surface.a)/.22,0.,1.));
    }
    float mu=clamp(dot(dir,sunlight),0.,1.);
    float grain=interleave(gl_FragCoord.xy);
    float morning=smoothstep(-.032,.214,keyDirection.y);
    float beam=smoothstep(-.01,.066,keyDirection.y);
    vec3 sight=mat3(cameraFrame)*dir;
    float amber=1.-smoothstep(.04,.39,keyDirection.y);
    if(z>100.){
        vec3 world=sight;
        vec2 dome=world.xz/(max(world.y,.005)+.186);
        vec2 uv0=dome*vec2(.19,.28);
        vec4 curl=texture2D(cloudNoise,uv0);
        vec4 vapor=texture2D(cloudNoise,uv0*2.56+curl.r*.075);
        vec4 high=texture2D(cloudNoise,uv0*4.11+vapor.r*.071);
        float mass=.46*curl.r+.32*vapor.r+.16*high.r+.06*high.g;
        float veil=smoothstep(.436,.697,mass)*smoothstep(.002,.082,world.y);
        float streak=texture2D(cloudNoise,dome*vec2(.064,.46)+curl.rg*.12).g;
        float altitude=max(0.,world.y);
        float clearAir=1.-exp(-6.4*altitude);
        vec3 zenith=mix(vec3(.565,.673,.735),vec3(.046,.153,.313),clearAir);
        color=mix(zenith,color,.34);
        float fringe=smoothstep(.38,.59,mass)*(1.-smoothstep(.56,.72,mass));
        color+=vec3(.19,.128,.078)*fringe*pow(mu,3.);
        color=mix(color,vec3(.85,.791,.668),smoothstep(.52,.73,streak)*.142);
        vec3 glimmer=vec3(.83,.865,.892)+vec3(.44,.23,.079)*mu;
        color=mix(color,glimmer,.42*veil);
        color*=.932+.128*mass+.051*(curl.g-.5);
        float nearHorizon=exp(-max(0.,world.y)*14.);
        vec3 twilight=mix(vec3(.052,.091,.235),vec3(.569,.294,.235),nearHorizon);
        twilight+=vec3(.16,.043,.019)*exp(-abs(world.y-.061)*22.);
        twilight+=vec3(.285,.155,.119)*fringe*mu;
        twilight+=vec3(.45,.226,.154)*veil+vec3(.285,.128,.071)*pow(mu,3.);
        color=mix(twilight,color,morning);
        float disc=smoothstep(.999974,.999996,mu);
        color+=mix(vec3(1.,.426,.12),vec3(1.,.803,.588),morning)*beam*
          (.21*pow(mu,8.)+.724*pow(mu,92.)+1.72*pow(mu,695.)+disc*7.);

    }
    vec3 light=vec3(0.);float weight=0.;
    vec3 scatter=vec3(0.);
    for(int i=0;i<9;i++){
        vec2 q=vec2(float(i%3)-1.,float(i/3)-1.);
        vec4 a=texture2D(atmosphereBuffer,uv+q*pixel*1.98);
        float confidence=1./(.043+abs(a.z-min(z*2.,1.))*27.);
        light+=confidence*a.xyw;weight+=confidence;
        vec3 source=texture2D(sceneTex,uv+q*pixel*5.4).rgb;
        scatter+=max(source-.58,vec3(0.));
    }
    light/=weight;
    // Preserve blue diffuse bounce in terrain shadow and warm direct sun.
    vec3 shade=mix(vec3(.632,.695,.839),vec3(.474,.586,.734),morning);
    color*=light.x*mix(shade,vec3(1.),light.z);
    color+=vec3(.018,.009,.016)*(1.-morning)*exp(-z*2.44);
    // Warm shoulder and skylight fill in shaded ravines.
    float valley=(1.-light.z)*morning;
    color+=vec3(.005,.006,.007)*valley*exp(-z*.95);
    color+=scatter*vec3(.022,.018,.015);
    vec3 sharp=(texture2D(sceneTex,uv+vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv-vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv+vec2(0.,pixel.y)).rgb+
       texture2D(sceneTex,uv-vec2(0.,pixel.y)).rgb)*.25;
    color+=clamp((texture2D(sceneTex,uv).rgb-sharp)*.32,vec3(-.014),vec3(.039));
    float path=min(.41,z)*detail;
    float heightAbove=clamp((cameraFrame[3].y-.012)*2.31,0.,1.);
    float shafts=mix(.19,1.,light.y*light.y);
    float haze=path*(.024+.483*pow(mu,5.)*beam*light.z*shafts)*(1.-.25*heightAbove);
    color*=1.-haze;
    color+=haze*mix(vec3(.142,.204,.309),vec3(1.,.69,.34),light.y);
    color+=vec3(1.,.628,.302)*(.033*pow(mu,7.)+.16*pow(mu,73.))*beam*light.z*shafts;
    // Analytic lens response avoids auto-exposure flicker on seeks.
    float directGlare=pow(max(0.,-sunlight.z),9.)*beam;
    float exposure=mix(1.125,.934,morning)*(1.-.132*directGlare);
    color*=exposure;
    float brightness=dot(color,vec3(.2126,.7152,.0722));
    color=mix(color,vec3(brightness),.22*smoothstep(.79,3.1,brightness));
    color*=mix(vec3(1.018,1.008,1.013),vec3(1.031,1.008,.975),smoothstep(.051,.47,brightness));
    vec2 q=uv-.5;
    color*=1.043-.39*dot(q,q);
    vec3 graded=aces(max(color,vec3(0.))*.934);
    float l=dot(graded,vec3(.2126,.7152,.0722));
    graded=mix(graded,vec3(l),.089+.033*amber);
    graded+=vec3(-.003,.004,.011)*(1.-smoothstep(.02,.61,l));
    graded*=mix(vec3(.981,1.0,1.019),vec3(1.016,1.007,.99),smoothstep(.12,.83,l));
    graded+=vec3(.002,.006,.012)*pow(1.-l,6.);
    gl_FragColor=vec4(graded,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(grain-.5)*.007;
 }`;function _h(i,e,t,n){let r=i.extensions.has("EXT_color_buffer_float"),s=matchMedia("(pointer:coarse)").matches,a=new Hn(1,1,{type:r&&!s?ei:Gn,depthTexture:new Ar(1,1,Ii),samples:s?2:4}),o=new Hn(1,1,{depthBuffer:!1}),l=new ct,c=new qt,d=new qt,u=new Y,f={currentTime:Rn,projection:{value:t.projectionMatrix},reliefMap:{value:null},keyDirection:{value:cn},cameraFrame:{value:t.matrixWorld},cloudNoise:{value:Br()},sceneTex:{value:a.texture},depthBuffer:{value:a.depthTexture},shadowBuffer:{value:null},atmosphereBuffer:{value:o.texture},pixel:{value:new ct},toSun:{value:c},unproject:{value:d},sunlight:{value:u},nearPlane:{value:t.near},farPlane:{value:t.far},detail:{value:1}},h=new Bi(2,2);vd(f);let v=b=>{let g=new fn(h,new Dn({uniforms:f,vertexShader:eg,fragmentShader:b,depthTest:!1,depthWrite:!1}));return g.frustumCulled=!1,g},x=v(tg),m=v(ng),p=b=>{if(i.getDrawingBufferSize(l),a.setSize(l.x,l.y),o.setSize(Math.ceil(l.x/(s?3:2)),Math.ceil(l.y/(s?3:2))),f.pixel.value.set(1/l.x,1/l.y),f.detail.value=1-ui.smoothstep(b,.43,1.5),i.setRenderTarget(a),i.render(e,t),!n.shadow.map){i.setRenderTarget(null),i.render(e,t);return}d.copy(t.projectionMatrix).invert(),c.multiplyMatrices(n.shadow.matrix,t.matrixWorld),u.copy(cn).transformDirection(t.matrixWorldInverse),f.shadowBuffer.value=n.shadow.map.texture,f.atmosphereBuffer.value=null,i.setRenderTarget(o),i.render(x,t),f.atmosphereBuffer.value=o.texture,i.setRenderTarget(null),i.render(m,t)};return p.relief=(b,g)=>{Object.assign(f,yh(b,g,s));let y=1536,P=new Uint16Array(y*y);for(let w of[...b].reverse()){let T=Math.round(w.x*y/32320),M=Math.round(w.z*y/32320),_=Math.round(w.n*y/32320);for(let E=0;E<_;E++){let q=Math.round(E*w.r/_)*(w.r+1);for(let Z=0;Z<_;Z++)P[(E+M)*y+Z+T]=Er.toHalfFloat(w.heights[q+Math.round(Z*w.r/_)]/32e3)}}let S=new Ht(P,y,y,Wn,ei);S.minFilter=S.magFilter=St,S.needsUpdate=!0,f.reliefMap.value=S,Uu(S)},p}var Gi=3423036,Bc=5000001,Ph=10067609;function ig(i,e,t){let[n,r,s,a]=e,o=Math.cos(a),l=Math.sin(a),c=(f,h,v=0)=>[r+o*f-l*v,t+h,s+l*f+o*v],d=(f,h,v,x,m,p,b)=>{let g=c(f,h,v);i.box(g[0],g[1],g[2],x,m,p,b,o,l,!0)},u=(f,h,v,x,m,p=6)=>i.beam(c(0,f),c(0,h),v,x,m,p);if(n===1||n===4){let f=n===1,h=f?7.58:4.18;u(-.14,.49,.245,.207,Gi),u(.48,h,.118,.064,Bc),u(h-.41,h-.19,.102,.102,Gi),f?(i.beam(c(0,h-.27),c(.88,h+.46),.071,.057,Bc,5),i.beam(c(.88,h+.46),c(2.07,h+.57),.057,.049,Bc,5),d(2.21,h+.421,0,.74,.15,.325,Gi),d(2.21,h+.38,0,.63,.05,.272,15260609)):(u(h-.17,h+.072,.11,.253,Bc),u(h+.071,h+.56,.233,.286,15985879),u(h+.56,h+.781,.344,.052,Gi))}else if(n===8){u(-.42,9.54,.164,.117,7954500),d(0,8.34,0,.127,.14,2.55,7954500);for(let h of[-1,1])d(0,8.46,h*1.07,.132,.173,.154,7173491)}else if(n===2){u(-.4,2.61,.053,.045,Ph,4);let f=c(.069,2.48),h=(v,x)=>c(.07,2.48+Math.cos(v*wt/8+.3927)*x,Math.sin(v*wt/8+.3927)*x);for(let v=0;v<8;v++)i.face(h(v,.448),h(v+1,.448),h(v+1,.397),h(v,.397),15985888),i.face(h(v,.397),h(v+1,.397),f,null,11941415)}else if(n===3){u(-.21,.59,.241,.203,Gi),u(.48,6.65,.164,.089,Gi),i.beam(c(0,6.21),c(0,6.45,5.69),.098,.071,Gi),i.beam(c(0,5.25),c(0,6.29,1.8),.048,.048,Gi,4);for(let f of[0,4.94]){let h=f?5.08:3.24;d(0,h,f,.28,1.31,.435,2698281);for(let v=0;v<3;v++)d(.17,h+.18+.38*v,f,.124,.208,.208,[3560519,9004083,10368301][v])}d(0,5.78,2.73,.128,.46,1.72,1860177),d(.067,5.94,2.73,.01,.048,1.38,14670278)}else if(n===5){for(let f of[-.76,.76])d(f,0,.1,.098,.58,.073,Gi);for(let f=0;f<4;f++)d(0,.46,-.21+f*.146,1.94,.053,.132,9463371);d(0,.686,.236,1.94,.189,.061,10581588)}}function Sh(i,e,t){let[n,r,s,a,o,l,c]=e,d=(x,m,p=0)=>{let b=r+a*x-o*p,g=s+o*x+a*p;return[b,t(b,g)*1e3+m,g]},u=Math.max(1,Math.ceil(l/(n===4?3.8:n===1?3.3:3.17))),f=vt(tn(r,s)),h=9598039,v=(x,m,p,b)=>{let[g,y,P]=d(x,0);p?(i.box(g,y-.11,P,.188,m+.15,.188,Pt(b,.77+f()*.38),a,o,!1,void 0,12889224),i.box(g,y-.04,P,.197,.24,.197,5916724,a,o)):(i.beam([g,y-.11,P],[g,y+m,P],.061,.054,b,5),i.box(g,y-.035,P,.217,.14,.217,8484710,a,o))};for(let x=0;x<u;x++){let m=x/u*l,p=(x+1)/u*l;if(n===4){for(let b of[-.73,.73])i.beam(d(m,.145,b),d(p,.145,b),.093,.093,6118487,4);for(let b=m;b<p;b+=.8)i.beam(d(b,.073,-1.25),d(b,.073,1.25),.139,.139,7627863,4)}else if(n===1){for(let P of[-1,1]){let S=.109*P,w=Pt(12169118,.87+f()*.17),T=w.map(E=>E*.51),M=P<0?m:p,_=P<0?p:m;i.face(d(M,-.11,S),d(M,1.44,S),d(_,1.44,S),d(_,-.11,S),w,void 0,void 0,[T,w,w,T])}let[b,g,y]=d(m,0);i.box(b,g-.14,y,.32,1.65,.32,11574919,a,o),i.box(b,g+1.51,y,.396,.094,.396,13812653,a,o),i.face(d(m,1.44,-.144),d(m,1.44,.144),d(p,1.44,.144),d(p,1.44,-.144),13617075)}else{let b=n===7,g=b?1.17:n===2?.903:1.39,y=b?h:n===2?Ph:8024934;if(v(m,g,b,y),x===u-1&&v(p,g,b,y),b){for(let P of[.38,.93]){let S=Pt(y,.81+.35*f()),w=d(m,P,.074),T=d(p,P,.074),M=d(m,P+.167,.074),_=d(p,P+.167,.074);i.face(w,T,_,M,S),i.face(_,d(p,P+.167,.136),d(m,P+.167,.136),M,Pt(12031603,.89+.22*f())),i.face(d(p,P,.136),d(m,P,.136),d(m,P+.167,.136),d(p,P+.167,.136),S)}!x&&l>4&&i.beam(d(m,.24),d(p,1.03),.063,.063,y,4);continue}for(let P of n===2?[.772]:[.33,.91,1.32]){if(n===2){for(let[M,_,E,q,Z]of[[-.19,-.098,.05,.15,6448739],[-.098,0,.15,.071,12696498],[0,.093,.071,.15,7961207],[.093,.177,.15,.043,13749443]])i.face(d(m,P+M,E),d(m,P+_,q),d(p,P+_,q),d(p,P+M,E),Z);let[S,w,T]=d(m,P+.17);i.box(S,w,T,.067,.11,.13,15783850,a,o)}i.beam(d(m,P),d(p,P),.037,.037,y,4)}}}}function Th(i){let e=ur();return(t,n)=>{let r=new Rt;for(let[s,a,o,l]of t.banks){let c=vt(tn(s,a)),d=Math.hypot(o,l);for(let u=c()*2;u<d;u+=1.05+c()*1.77){let f=s+o*u/d,h=a+l*u/d;for(let v=0;v<3;v++){let x=f+c()*7-3.5,m=h+c()*7-3.5,p=.28+c()**2*1.28,b=c()>.42;gn(n,b?"Wild oat":"Shale",x,i(x,m)*1e3+.077,m,c()*wt,p*1.3,p*(b?1.1:.44),p)}}}for(let s of t.props){let[a,o,l]=s;a!==6&&a!==4&&a!==5&&ig(r,s,i(o,l)*1e3)}for(let s of t.fences)Sh(r,s,i);for(let[s,a,o,l,c,d,u,f,h,v]of t.stripes){let x=tn(s,a),m=vt(x),p=(b,g)=>[s+b*o-g*l,a+b*l+g*o];if(u===1&&v&2&&c>21&&(a>26350||a<8800&&s<23100)&&x%3){let b=(x%2?1:-1)*(f/2+.78),g=(y,P)=>{let[S,w]=p(c*P,b);gn(n,y,S,i(S,w)*1e3+.182,w,-Math.atan2(l,o))};if(x%4===1)for(let y=0;y<3;y++)g("Cycle hoop",.31+y*1.344/c);else g("Litter bin",.28)}if(u===12&&v&64)for(let b of[-1,1]){let[g,y]=p(0,b*(f/2+.3));Sh(r,[2,g,y,o,l,c,0],i)}}for(let[s,a,o,l]of t.slots){if(!l)continue;let c=Math.cos(o),d=Math.sin(o),u=s+c*2.26,f=a+d*2.26;r.box(u,i(u,f)*1e3+.065,f,.192,.102,1.5,12170146,c,d)}r.finish(n,e),vh(t,n,i)}}async function La(i="grading"){let e;{let t=await fetch("course-"+i+".bin?v="+(i==="sites"?"oats1":"morning2"));if(!t.ok)throw new Error("Unable to load the street model");e=t.body}return await new Response(e.pipeThrough(new DecompressionStream("gzip"))).json()}var Ih=[0,6250851,7171177,5132368,12236458,11376502,7960951,11366486,3973030,11578526,8885843,3767681,6251109,11179374],rg=[0,.044,.044,.086,.186,.05,.05,.181,.162,.206,.035,.05,.059,.055],wh=[0,0,0,0,9079682,0,0,9400669,13094601,10657684,0,0,0,0];function sg(){let i=Cs(new di({side:Lt,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-2,roughness:.87,envMapIntensity:.23}),"",`
        vec2 p=globalPos.xz*1000.;
        vec4 scaleA=texture2D(grain,p*.041);
        vec4 scaleB=texture2D(grain,p*.192);
        vec4 scaleC=texture2D(grain,p*.0082);
        vec2 axis=vec2(cos(local.y),sin(local.y));
        vec2 xy=vec2(dot(p,axis),dot(p,vec2(axis.y,-axis.x)));
        float k=floor(local.x+.5);
        float near=1.-smoothstep(.12,.54,length(vViewPosition));
        vec2 riverNormal=vec2(0.);
        float side=0.;
        float paver=0.;
        float polish=0.,dust=0.;
        if(data.z>0.)xy=data.xy;
        float lum=.86+.18*scaleA.r+.10*scaleB.g+.105*(scaleB.a-.5);
        float diff=max(length(fwidth(xy)),.01);
        vec2 sq=fwidth(xy);
        if(k<=3.||k==6.||k==12.){
            // Rolled asphalt, aggregate, long traces of wear and repair seams.
            float age=scaleC.r*.4+scaleA.b*.33+scaleA.g*.27;
            float patchTone=smoothstep(.54,.595,scaleC.g+.035*scaleA.b);
            lum=(.76+.296*age+.059*patchTone+.17*scaleB.a+.079*scaleB.g);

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
            vec4 chip=texture2D(grain,p*.417+scaleA.rg*.07);
            float binder=smoothstep(.34,.64,scaleC.r+.17*(scaleA.r-.5));
            float stoneGlint=smoothstep(.59,.78,chip.b)*near;
            lum*=.61+.218*scaleC.r+.112*mineral.g+.168*scaleA.g+.084*mineral.b+.129*binder+.174*stoneGlint;
            diffuseColor.rgb*=mix(vec3(.85,.91,.965),vec3(1.085,1.019,.95),binder);
            lum*=1.-.077*(1.-smoothstep(.007,.029,abs(scaleC.r+.068*scaleB.g-.528)))*near;
            if(data.z>0.){
                float trail=float(k==3.);
                float halfWidth=data.z;
                float outside=abs(xy.y);
                float shoulder=halfWidth-outside;
                float roughEdge=.49*(scaleA.r-.5)+.22*(mineral.g-.5)+.78*(scaleC.g-.5);
                float grit=scaleB.r*.45+scaleA.g*.33+chip.g*.22;
                float feather=clamp(sq.y*.52,.053,.76);
                // Pale crushed aggregate migrates into the outermost asphalt.
                float edgeWidth=mix(.34,.22,trail)+.49*smoothstep(.52,.66,scaleC.r);
                dust=1.-smoothstep(-feather,edgeWidth+feather,shoulder+roughEdge);
                float litter=1.-smoothstep(.09,1.26,shoulder+roughEdge);
                float rind=1.-smoothstep(.035,.091+feather,abs(shoulder+roughEdge*.33-.06));
                float lanes=max(1.,floor(halfWidth/3.3+.29));
                float paved=min(halfWidth,lanes*3.35);
                float laneWidth=paved/lanes;
                float trackCenter=abs(mod(outside+.23*(scaleC.r-.5),laneWidth)-laneWidth*.5);
                float trackOffset=min(.82,.245*laneWidth);
                float tracks=1.-smoothstep(.091,.47+feather,abs(trackCenter-trackOffset));
                float widthMask=1.-smoothstep(paved-.17,paved+.18,outside);
                float pathWear=1.-smoothstep(.22,1.24,outside);
                polish=mix(tracks*widthMask,pathWear,trail)*(.66+.32*rubber);
                float frost=smoothstep(.39,.63,scaleC.g+.22*(mineral.b-.5));
                vec3 sand=mix(vec3(.124,.087,.054),vec3(.44,.363,.236),grit);
                vec3 asphalt=mix(vec3(.054,.062,.069),vec3(.157,.147,.132),frost);
                diffuseColor.rgb=mix(diffuseColor.rgb,asphalt,.41);
                diffuseColor.rgb=mix(diffuseColor.rgb,sand,dust*(.44+.36*trail));
                lum*=1.14-.25*polish+.136*pathWear*trail-.18*rind;
                lum*=1.+litter*(.63*(grit-.5)-.08);
                // Milled skins and sealed transverse utility trenches.
                vec2 patchGrid=vec2(xy.x+data.w*13.1,xy.y+.065*(mineral.g-.5))/vec2(17.,3.08);
                vec2 panel=floor(patchGrid);
                float job=h21(panel+vec2(5.6,8.7));
                vec2 patchEdge=abs(fract(patchGrid)-.5)*vec2(17.,3.08);
                vec2 extent=vec2(.73+1.76*h21(panel+.26),1.23);
                float overlay=rect(patchEdge,extent,max(vec2(.03),sq*.56))*step(.914,job);
                float tar=rect(patchEdge,extent+vec2(.069),max(vec2(.03),sq*.56))*step(.914,job);
                lum*=1.-(.24*overlay+.47*(tar-overlay))*(1.-dust)*near;
                polish*=1.-.79*overlay;
            }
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
            float patina=smoothstep(.42,.66,scaleC.r+.37*(scaleA.r-.5));
            float edgeGrime=(1.-smoothstep(.014,.119,min(d.x,d.y)))*(1.-smoothstep(.12,.39,max(w.x,w.y)));
            diffuseColor.rgb*=mix(vec3(.83,.78,.71),vec3(1.16,1.12,1.04),patina);
            lum*=1.-edgeGrime*(.19+.17*scaleA.r);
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
            vec4 bar=texture2D(grain,p*vec2(.00247,.00079));
            vec2 bend=vec2(bar.r-.5,bar.g-.5)*.0112+vec2(scaleC.r-.51,scaleC.g-.5)*.0021;
            float center=texture2D(channelMap,uv+bend*vec2(1.,.13)).r;
            float spur=texture2D(grain,p*vec2(.0078,.00183)+bar.rg*.057).g;
            float delta=.5*(bar.g-.5)+.29*(scaleC.r-.5)+.139*(scaleA.g-.5)+.22*(scaleB.g-.49);
            float island=smoothstep(.57,.76,spur+.19*(scaleC.r-.4))*.32;
            float wet=smoothstep(.56,.686,center+delta-island);
            // The channel braids between exposed gravel deposits.
            vec3 riparian=mix(vec3(.067,.095,.036),vec3(.203,.202,.115),scaleA.g);
            vec3 shingle=mix(vec3(.056,.061,.044),vec3(.321,.272,.216),scaleB.g);
            float stone=smoothstep(.249,.476,center+.58*(scaleC.r-.38)+.24*(scaleB.r-.4));
            vec3 bed=mix(riparian,shingle,stone);
            vec4 stoneBed=texture2D(gravelBed,p*.068+scaleC.rg*.16);
            vec4 grit=texture2D(gravelBed,mat2(.82,-.574,.574,.82)*p*.221);
            float cobble=smoothstep(.29,.68,scaleC.r+.31*(scaleA.r-.5));
            vec4 stones=mix(grit,stoneBed,cobble);
            bed*=mix(vec3(.51,.52,.49),vec3(1.47,1.36,1.29),stones.b)*(.34+1.06*stones.a);
            float phase=breeze.y*.91;
            vec3 current=texture2D(grain,p*vec2(.024,.099)-vec2(.002,phase*.051)).rgb;
            float ripple=(current.r-.5)*1.72+(current.g-.5)*.54;

            float head=center+delta-island;
            float pool=smoothstep(.60,1.07,head+.08*(scaleA.g-.5));
            float edge=smoothstep(.39,.61,head)*(1.-smoothstep(.62,.746,head));
            float gravel=smoothstep(.46,.63,scaleB.g+.36*(scaleA.r-.5));
            bed*=mix(.67,1.31,gravel)*(1.-.53*edge);
            vec3 silt=bed*vec3(.54,.77,.69);
            vec3 water=mix(silt,vec3(.006,.042,.04),.37+.63*pool);
            float riffle=smoothstep(.56,.765,current.g+.16*(scaleA.g-.5))*(1.-pool);
            vec2 eddy=p*vec2(.039,.016)-vec2(.0,phase*.014)+.109*bar.gb+.038*scaleC.rg;
            float wake=texture2D(grain,eddy).r;
            float foam=smoothstep(.51,.79,wake+.24*(current.g-.5))*(1.-smoothstep(.16,.72,pool));
            water=mix(water,vec3(.047,.133,.108),(.18+.43*wake)*(1.-pool));
            water+=vec3(.13,.149,.157)*riffle+vec3(.26,.29,.29)*foam;
            riverNormal=mix((stones.xy-.5)*.84,(current.rg-.5)*.23+.086*(scaleC.rg-.5),wet);
            water+=vec3(.009,.034,.028)*pool*(.25+scaleC.r);
            diffuseColor.rgb=mix(bed,water*(1.+.25*ripple),wet);
            lum=.56+.51*scaleB.b+.39*scaleA.r+.122*scaleB.a;
            side=.044*wet*(.56+.44*pool);
        }else if(k==8.){
            float ripple=sin(p.x*2.2+scaleB.g*.8+scaleA.r*21.)*sin(1.21*p.y+scaleA.b*.67);
            lum*=1.09+ripple*.24;
            side=.142;
        }
        diffuseColor.rgb*=lum;
    `,`
        float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
        outgoingLight+=rim*(side+paver)*vec3(.74,.86,1.);
    `,!0),e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`
            #include <roughnessmap_fragment>
            float bitumen=float(k<=3.||k==6.||k==12.);
            roughnessFactor=mix(roughnessFactor,.58+.30*scaleA.r-.185*polish+.086*dust,bitumen);
            if(k==11.)roughnessFactor=mix(.92,.23,side/.044);
        `).replace("#include <normal_fragment_maps>",`
            #include <normal_fragment_maps>
            vec2 nudge=(scaleB.rb-.5)*(.114+.098*dust)+(scaleA.gr-.5)*.066;
            nudge*=1.-.39*polish;
            if(k==11.)nudge=riverNormal;
            normal=normalize(normal+mat3(viewMatrix)*vec3(nudge.x,0.,nudge.y)*near);
        `)},Oc(kc(i),!1)}function ag(){return kc(Cs(new bn({side:Lt,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-.18,polygonOffsetUnits:-4}),"",`
        vec2 st=globalPos.xz*1000.;
        vec4 patchTone=texture2D(grain,st*.13);
        vec4 chalk=texture2D(grain,st*.023);
        float wear=smoothstep(.53,.72,patchTone.r+.41*(chalk.g-.5));
        diffuseColor.rgb*=.72+.24*patchTone.g+.26*patchTone.a-.38*wear;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.11,.11),.38*smoothstep(.5,.76,patchTone.b));
    `))}function Td(i,e,t,n){return Math.hypot(t-i,n-e)}function Ds(i,e){return[i[e]*.01,i[e+1]*.01]}var Ca=13420984,Pd=13804110;function og(i,e,t,n,r){function s(o,l,c,d,u,f,h,v,x,m,p=.091){let b=(S,w)=>{let T=o+c*S-d*w,M=l+d*S+c*w;return[T,r(T,M)*1e3+p,M]},g=v-x*.5,y=v+x*.5,P=Math.ceil((h-f)/2.05);for(let S=0;S<P;S++){let w=f+(h-f)*S/P,T=f+(h-f)*(S+1)/P;i.face(b(w,g),b(w,y),b(T,y),b(T,g),m,void 0,Ia)}}function a(o,l,c,d){let u=(h,v)=>{let x=o+c*h-d*v,m=l+d*h+c*v;return[x,r(x,m)*1e3+.11,m]},f=(h,v,x,m,p=.072)=>{let b=p*.5/Math.hypot(x-h,m-v),g=(m-v)*b,y=(h-x)*b;i.face(u(h+g,v+y),u(h-g,v-y),u(x-g,m-y),u(x+g,m+y),Ca,void 0,Ia)};for(let h of[-.53,.53])for(let v=0;v<12;v++){let x=wt*v/12,m=wt*(v+1)/12;f(h+.32*Math.cos(x),.139+.242*Math.sin(x),h+.32*Math.cos(m),.139+.242*Math.sin(m))}f(-.53,.139,-.145,-.324),f(-.53,.139,-.042,.139),f(-.042,.139,-.17,-.335),f(-.17,-.272,.383,-.272),f(.383,-.272,-.042,.139),f(.53,.139,.31,-.41),f(-.279,-.343,-.056,-.343),f(.29,-.41,.549,-.41),f(1.25,0,2.66,0,.143);for(let h of[-1,1])f(2.69,0,2.03,h*.397,.146)}for(let[o,l,c,d,u,f,h,v,x,m]of e){let S=function(T,M,_,E=0,q=0){if(!E)s(o,l,c,d,u,0,u,T,M,_,P?.114:.097);else for(let Z=-(f%q);Z<u;Z+=q){let L=Math.max(Z,0),D=Math.min(Z+E,u);D>L+.03&&s(o,l,c,d,u,L,D,T,M,_,P?.114:.097)}},p=v*.5,b=m&1,g=m&4,y=m&32,P=h===3;if(P){m&128&&S(0,.116,Pd,1.14,4.21);continue}let w=x===3?1.54:0;if(!b&&m&8)for(let T of[-1,1])S(w+T*.143,.124,Pd);if(h===1&&m&2)for(let T of[-1,1])S(T*(p-.196),.389,10197392),S(T*(p-.396),.066,4671561),S(T*(p-.045),.084,4604737);if(h===2||h===12||y||g){for(let T of[-1,1])if(S(T*(p-(g?1.92:y&&h!==2?1.11:h===12?1.19:.48)),h===12?.162:.127,h===12&&T<0?Pd:Ca),g&&y&&(S(T*(p-.525),.095,Ca),S(T*(p-1.16),1.286,3765862,6.7,18.2),u>14&&v>7.9)){let M=T*(p-1.16),_=T>0?5:u-5;a(o+c*_-d*M,l+d*_+c*M,c*T,d*T)}}if(x>2||b&&x>1){let T=v-2*(g?1.92:h===12?1.19:1.01);for(let M=1;M<x;M++){let _=T*(M/x-.5);(b||Math.abs(_-w)>1.12)&&S(_,.15,Ca,2.87,8.8)}}}for(let[o,l]of t){let[c,d]=Ds(l,0),[u,f]=Ds(l,l.length-2),h=Td(c,d,u,f);if(h<1.4||h>45)continue;let v=(u-c)/h,x=(f-d)/h;for(let m of[-1,1])s(c,d,v,x,h,.08,h-.08,m*1.576,.169,Ca,.113);o&&s(c,d,v,x,h,.07,h-.08,0,2.79,9657673,.111);for(let m=.6;m<h-.29;m+=1.029)s(c,d,v,x,h,m,Math.min(h-.07,m+.488),0,2.7,o?11367265:14737103,.115);for(let m of[-1,1]){let p=m===1?h:0,b=(y,P,S)=>{let w=c+v*(p+m*y)-x*P,T=d+x*(p+m*y)+v*P;return[w,r(w,T)*1e3+S,T]},g=(y,P,S,w,T,M,_)=>i.face(b(y,-T,S),b(y,T,S),b(P,M,w),b(P,-M,w),_,void 0,Ia);g(-.11,.41,.101,.209,1.38,1.47,11511963),g(.41,1.89,.209,.204,1.47,1.61,12433063),g(.42,.96,.217,.214,1.03,1.03,13080387)}}for(let[o,l,c]of n){let d=Math.cos(c),u=Math.sin(c);for(let f of[-1,1])s(o,l,d,u,5,-2.64,2.48,1.405*f,.082,15131086,.078);s(o,l,d,u,5,2.39,2.49,0,2.83,14209990,.079)}}function cg(i){let e=new Map;for(let[t,n,r,s]of i){let a=0,o=tn(s[0],s[1])%71;for(let l=2;l<s.length;l+=2){let[c,d]=Ds(s,l-2),[u,f]=Ds(s,l),h=Math.hypot(u-c,f-d);if(h<.001)continue;let v=(u-c)/h,x=(f-d)/h,m=n*.5,p={x:c,z:d,C:v,S:x,L:h,r:m,k:t,station:a,seed:o,angle:Math.atan2(x,v)},b=Math.max(m+4,9),g=Math.floor((Math.min(c,u)-b)/16),y=Math.floor((Math.min(d,f)-b)/16),P=Math.floor((Math.max(c,u)+b)/16),S=Math.floor((Math.max(d,f)+b)/16);for(let w=g;w<=P;w++)for(let T=y;T<=S;T++){let M=w*4096+T;e.has(M)||e.set(M,[]),e.get(M).push(p)}a+=h}}return(t,n,r)=>{let s=e.get(Math.floor(t/16)*4096+Math.floor(n/16)),a=15,o=null;if(s)for(let l of s){let c=t-l.x,d=n-l.z,u=ln(l.C*c+l.S*d,0,l.L),f=c-l.C*u,h=d-l.S*u,v=Math.sqrt(f*f+h*h)-l.r+(l.k===r?0:5);v<a&&(a=v,o=l)}return o}}function zh(i,e,t,n){let r=new Map,s=236;function a(b,g){let y=Math.floor(b/s),P=Math.floor(g/s),S=y*1e3+P;return r.has(S)||r.set(S,{x:(y+.5)*s,z:(P+.5)*s,faces:[],sides:[],stripes:[],crossings:[],slots:[],fences:[],props:[],banks:[]}),r.get(S)}let o=cg(i.axes);for(let b of Object.keys(i.mesh)){let[g,y]=i.mesh[b],P=+b,S=i.levels[b];for(let T=0;T<y.length;T+=3){let M=y[T]*2,_=y[T+1]*2,E=y[T+2]*2;a((g[M]+g[_]+g[E])/300,(g[M+1]+g[_+1]+g[E+1])/300).faces.push(P,g[M],g[M+1],S[M/2],g[_],g[_+1],S[_/2],g[E],g[E+1],S[E/2])}let w=i.edges[b]||[];for(let T=0;T<w.length;T+=4){let M=w[T],_=w[T+1],E=w[T+2],q=w[T+3],Z=a((M+E)/200,(_+q)/200);P===11?_<258e4&&Z.banks.push([M*.01,_*.01,(E-M)*.01,(q-_)*.01]):wh[P]&&Z.sides.push(P,M,_,E,q)}delete i.mesh[b]}function l(b,g){let y=0;for(let P=2;P<b.length;P+=2){let[S,w]=Ds(b,P-2),[T,M]=Ds(b,P),_=Td(S,w,T,M);if(_<.025)continue;let E=(T-S)/_,q=(M-w)/_,Z=Math.ceil(_/52);for(let L=0;L<Z;L++){let D=_/Z,O=S+E*D*L,V=w+q*D*L;g(a(O+E*D*.5,V+q*D*.5),O,V,E,q,D,y),y+=D}}}for(let[b,g,y,P,S]of i.lines)l(S,(w,T,M,_,E,q,Z)=>w.stripes.push([T,M,_,E,q,Z,b,g,y,P]));for(let[b,g]of i.fences)l(g,(y,P,S,w,T,M,_)=>y.fences.push([b,P,S,w,T,M,_]));for(let b of i.crossings)a(b[1][0]/100,b[1][1]/100).crossings.push(b);for(let b of i.props)a(b[1],b[2]).props.push(b);for(let b of i.slots)a(b[0],b[1]).slots.push(b);let c=sg(),d=ag(),u=ur();function f(b,g){let y=new Rt,P=new Rt,S=new Float32Array(b.faces.length/10*12),w=(L,D,O)=>[L*.01,e(L*.01,D*.01)*1e3+rg[O],D*.01],T=L=>[_[L]*.01,_[L+2]*.001,_[L+1]*.01],M=[],_=b.faces;for(let L=0;L<_.length;L+=10){let D=_[L],O=T(L+1),V=T(L+4),N=T(L+7);D===11&&ju(M,O,V,N);let W=D<=4||D===9||D===7||D===12?o((O[0]+V[0]+N[0])/3,(O[2]+V[2]+N[2])/3,D):null,j=W?W.angle:0,se=dr(O,V,N),le=se[1]<0;if(W&&W.k===D){let ce=L/10*12;for(let qe of le?[O,N,V]:[O,V,N]){let He=qe[0]-W.x,G=qe[2]-W.z;S[ce++]=W.station+W.C*He+W.S*G,S[ce++]=W.C*G-W.S*He,S[ce++]=W.r,S[ce++]=W.seed}}le?y.face(O,N,V,null,Ih[D],[D,j,D,j],se.map(ce=>-ce)):y.face(O,V,N,null,Ih[D],[D,j,D,j],se)}let E=b.sides;for(let L=0;L<E.length;L+=5){let D=E[L],O=w(E[L+1],E[L+2],D),V=w(E[L+3],E[L+4],D);P.face(O,V,[V[0],V[1]-.24,V[2]],[O[0],O[1]-.24,O[2]],wh[D])}Yu(g,M);let q=y.finish(g,c,!1);q&&q.geometry.setAttribute("details",new on(S,4)),P.finish(g,u,!1);let Z=new Rt;og(Z,b.stripes,b.crossings,b.slots,e),Z.finish(g,d,!1)}for(let b of r.values())b.faces=Int32Array.from(b.faces);delete i.levels,delete i.edges;let h=new Set,v=1/0,x=0,m=0,p=!1;return(b,g)=>{let y=(b.x+16.16)*1e3,P=(b.z+16.16)*1e3;if(!p&&Math.abs(g-m)<.09&&Math.hypot(v-y,x-P)<20)return!1;v=y,x=P,m=g;let S=[];for(let M of r.values()){let _=Td(y,P,M.x,M.z),E=g<3.6&&_<Math.min(1530,1160+g*190),q=g<.85&&_<915;M.group&&(M.group.visible=E,E&&(M.seen=performance.now()),M.art&&(M.art.visible=E&&_<915)),E&&(!M.group||q&&!M.art)&&S.push([_,M,q])}S.sort((M,_)=>M[0]-_[0]);let w=0,T=performance.now();for(let[,M,_]of S)if(M.group||(M.group=new wn,f(M,M.group),t.add(M.group),h.add(M)),_&&!M.art&&(M.art=new wn,n(M,M.art),M.group.add(M.art)),M.seen=performance.now(),w++,w>=4&&performance.now()-T>9||w>=12)break;if(h.size>111)for(let M of[...h].sort((_,E)=>E.seen-_.seen).slice(83))M.group.visible||(qs(M.group),M.group=null,M.art=null,h.delete(M));return p=w<S.length,w>0}}var Xc=class extends Rt{constructor(){super(),this.parameters=[]}set(...e){this.current=e}vert(e,t,n,r){return this.parameters.push(...this.current),super.vert(e,t,n,r)}geometry(){let e=super.geometry();return e.setAttribute("details",new Gt(this.parameters,4)),e}};function lg(i,e,t,n,r,s,a,o,l){let c=(h,v,x)=>[e+h*s-v*a,r+x,t+h*a+v*s],d=l()>.5?12170663:10790297;if(i.box(e,r-.21,t,n*1.05,.49,n*.78,5724501,s,a),i.box(e,r+.28,t,n,.62,n*.75,d,s,a),!o)return;i.box(e,r+.9,t,n+.072,.072,n*.75+.075,14407883,s,a);let u=n*.22,f=c(-n*.135,0,.98);for(let h=0;h<10;h++){let v=wt*h/10,x=wt*(h+1)/10;i.face(f,c(Math.cos(x)*u-n*.135,Math.sin(x)*u,.981),c(Math.cos(v)*u-n*.135,Math.sin(v)*u,.981),null,4803657)}i.box(f[0],.983+r,f[2],n*.07,.025,n*.07,10593440,s,a);for(let h of[-1,1]){let v=c(.15*n,h*n*.38,.38);i.box(v[0],v[1],v[2],n*.58,.41,.044,5724499,s,a);for(let x=0;x<3;x++)i.box(v[0],v[1]+x*.125,v[2],n*.59,.034,.063,9934987,s,a)}}var vi={home:[15063235,13617336,15459024,14075045,13420466,15919315,12699841,11712170,13680045],shop:[14996405,15130055,15126965,14271913,13022885,12365729,13748142,15195339,14928045],brick:[11234643,10049598,11758411,10777434,9592395],mission:[15788252,15193265,15786441,15525851,14465428],tile:[11359552,12939599,12084803,11363398,12937543,12282184],asphalt:[6382178,7893868,6510931,9077628,8222316],tar:[12433579,10986135,13157559,9868947,14210763],metal:[11646902,10134951,12368814,8950419,12895936],canopy:[2640193,2448469,10240053,11827012,3421748,3560803,14867396]},Id=(i,e)=>i[e%i.length],Hc;function dg(){if(Hc)return Hc;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=["COFFEE","MARKET","BAKERY","STUDIO","KITCHEN","BOOKS","GALLERY","BICYCLES","BISTRO","C A F É","FLOWERS","SURF SHOP","HOTEL","DINING","PIZZERIA","RECORDS"];e.textAlign="center",e.textBaseline="middle",t.forEach((r,s)=>{let a=s%2*512,o=(s>>1)*128;e.fillStyle=["#243a36","#742f24","#393531","#eee0c4","#2b3d48"][s%5],e.fillRect(a,o,512,128),e.fillStyle=s%5===3?"#352b1e":"#fff0cb",e.font=s%3?"bold 56px Arial":"60px Georgia",e.fillText(r,a+256,o+64,440);for(let l of[15,110])e.fillRect(a+29,o+l,454,2)});let n=new li(i);return n.colorSpace=Mn,n.anisotropy=8,Hc=new bn({map:n,side:Lt}),Hc}function fg(i,e,t,n,r,s,a,o){let l=Math.abs(i[1]-22369.3)<.2&&Math.abs(i[2]-8549.9)<.2,c=[],d=0,u=0,f=0,h=0,v=0;for(let ye=1;ye<i.length;ye+=2){let be=i[ye],we=i[ye+1];l&&ye<=9&&(we-=3.26),d+=be,u+=we,f+=r(be,we)*1e3,c.push(new ct(be,we))}let x=c.length;d/=x,u/=x,f/=x;let m=Math.abs(Ms.area(c));if(m<8)return;for(let ye=0;ye<x;ye++){let be=c[ye].distanceTo(c[(ye+1)%x]);be>h&&(h=be,v=ye)}let p=c[v],b=c[(v+1)%x],g=(b.x-p.x)/h,y=(b.y-p.y)/h,P=tn(d,u),S=vt(P),w=S()*21.374,T=i.mat||0,M=m<378&&i[0]<7.1,_=m>320&&m<1970,E=u>25950||d<24400&&d>22300&&u<9e3,q=T===1||!i.mat&&S()<.19,Z=i[0]<5.8?1:Math.max(2,Math.round(i[0]/3.35));m>1550&&i[0]<8.4&&(Z=1);let L=m>1770&&Z<3&&!E,D=l?3:q?4:L?5:M&&!E?1:Z>=4?6:E||_?S()<.22?2:3:1,O=Id([[],vi.home,vi.brick,vi.shop,vi.mission,vi.shop,vi.home][D],P),V=Pt(O,.88+S()*.17),N=Uc(V,15657178,.48),W=q?8602931:6907743,j=q?.43:M?.34:.18,se=Math.max(2.9,i[0])*1.075,le=!!i.hips||x===4&&(q||M)&&(!i.data||q),ce=q&&le?1:le?T===5||T===3&&S()<.13?3:2:L||T===7&&S()<.22?3:4,qe=Id([[],vi.tile,vi.asphalt,vi.metal,vi.tar][ce],P>>>7);!q&&T===2&&(qe=9271920),!q&&T===6&&(qe=5593169),T===5&&ce!==1&&(qe=13684419),T===4&&ce===2&&(qe=9996150),qe=Pt(qe,.85+S()*.27);let He=le?ln(.173*m/h,.68,2.91):0,G=f+se-He*.39,Q=i.front??v,ue=Id(vi.canopy,P>>>4),Pe=(G-f)/Z;for(let ye=0;ye<x;ye++){let be=c[ye],we=c[(ye+1)%x],R=be.distanceTo(we);if(R<.08)continue;let Me=(we.x-be.x)/R,ze=(we.y-be.y)/R,de=(C,I,k)=>[be.x+C*Me+I*ze,k,be.y+C*ze-I*Me],ie=(C,I,k,ee,ne,X,ve,oe=!1)=>{let Fe=de(C,I,k);n.box(Fe[0],k,Fe[2],ee,ne,X,ve,Me,ze,oe)},De=Math.max(1,Math.round(R/(D===5?6.7:D===1?3.52:D===6?2.85:4.15))),he=R/De,Xe=ye===Q||!M&&E&&R>h*.63;if(e.set(R<1.34?0:D,w,he,Pe),e.face(de(R,0,f-5.25),de(0,0,f-5.25),de(0,0,G),de(R,0,G),V,[R,-5.25,0,G-f]),!(R<.44)){if(le)ie(R*.5,j*.45,G-.168,R+j*1.55,.173,j*1.26,W,s),s&&ie(R*.5,j*.52,G-.012,R+j*1.8,.059,j*1.29,qe);else{let C=.315+P%5*.044;ie(R*.5,-.115,G-.21,R+.12,C+.21,.27,V),s&&(ie(R*.5,-.11,G+C,R+.24,.078,.46,N),ie(R*.5,.094,G-.29,R+.21,.165,.242,Uc(N,9798768,.39)))}if(s){if(R>3&&(ie(R*.5,.026,f-.25,R,.63,.099,Pt(V,.6)),Z>1&&D!==5&&ie(R*.5,.066,f+Pe-.092,R+.14,.21,.21,N)),D===1||D===5){if(Xe&&R>5&&D===1){let C=de(1.1,.82,f);if(gn(a,"Cedar gate",C[0],C[1],C[2],Math.PI/2-Math.atan2(ze,Me)),R>8&&P%3===1)for(let k of[1.9,3.3,4.7]){let ee=de(k,1.15,f);gn(a,"Planter",ee[0],ee[1],ee[2],Math.atan2(-ze,Me),1.35,1,1.12),gn(a,"Agave",ee[0],ee[1]+.48,ee[2],k,.78,.77,.59)}let I=(Math.floor(De*.5)+.5)*he;ie(I,.62,f+Pe*.79,2.45,.122,1.29,W,!0);for(let k of[-1,1])ie(I+k*1.08,1.14,f-.34,.13,Pe*.79+.34,.135,N)}R>3.5&&ie(.18,.075,f-.36,.102,G-f+.36,.135,7960688)}else if(R>3.8&&Xe){let C=f+Math.min(3.35,Pe*.81),I=de(R*.5,1.07,f);if(ie(R*.5,.624,f-.33,R*.966,.47,1.37,12298386),l&&R>100)continue;if(q&&R>7&&R<38&&Pe>=3.44&&P%2===0){let ee=Math.max(2,Math.round(R/3.9));for(let ne=0;ne<ee;ne++){let X=de((ne+.5)*R/ee,1.41,f+.106);gn(a,"Arcade",X[0],X[1],X[2],Math.PI-Math.atan2(ze,Me),R/ee/3.968,Math.min(.926,Pe/5.65),.68)}continue}if(D===3&&R>14&&R<30&&P%7===3)for(let ee of[R*.25,R*.68]){let ne=de(ee,2.49,f);gn(a,"Terrace",ne[0],r(ne[0],ne[2])*1e3+.15,ne[2],Math.atan2(-ze,Me),.86)}let k=P%4!==0&&Z<=3||q;for(let ee=0;ee<De;ee++){let ne=(ee+.5)*he;if(ie(ee*he,.096,f-.29,.31,C-f+.4,.252,N),k){let X=ee*he+.148,ve=X+he-.296;if(n.face(de(ve,.06,C+.15),de(X,.06,C+.15),de(X,1.19,C-.26),de(ve,1.19,C-.26),ue),ie(ne,1.17,C-.47,he-.296,.213,.081,Pt(ue,.83)),P%4===2)for(let oe=0;oe<7;oe++){let Fe=X+(ve-X)*(oe+.27)/7,Ne=Fe+(ve-X)*.054;n.face(de(Ne,.06,C+.158),de(Fe,.06,C+.158),de(Fe,1.2,C-.252),de(Ne,1.2,C-.252),14930869)}for(let oe of[X,ve])n.face(de(oe,0,C+.15),de(oe,0,C-.26),de(oe,1.16,C-.26),null,ue)}if(Z>=2)for(let X=1;X<Math.min(4,Z);X++){let ve=f+X*Pe+Pe*.26;if(ie(ne,.098,ve,he*.61,.114,.28,N),(D===6||q)&&he>2&&P%3===0){if(X===1&&ee%2){let oe=de(ne,.69,ve-.114);gn(a,"Juliet",oe[0],oe[1],oe[2],Math.PI-Math.atan2(ze,Me),he*.24,1,1);continue}ie(ne,.496,ve-.11,he*.78,.14,1.02,N,!0),ie(ne,.953,ve+.84,he*.776,.073,.061,3421235);for(let oe of[-.355,-.17,0,.17,.355])ie(ne+oe*he,.953,ve,.052,.84,.056,3750455)}}}if(R>6&&E&&D!==6&&Pe>2.98){let ee=(Math.floor(De*.5)+.5)*he,ne=(P>>>7)%16,X=de(ee,.122,f+.023);he>2.6&&gn(a,"Bronze entry",X[0],X[1],X[2],Math.atan2(-ze,Me),.89,Math.min(1,(C-f-.32)/2.79),1);let ve=R*.5,oe=C+.266,Fe=Math.min(R*.34,1.78),Ne=Math.min(.75,Pe-.09-(oe-f));if(Ne>.295&&P%5!==1){ie(ve,.182,oe,Fe*2+.1,Ne+.07,.296,3157289,!0);let re=ne%2*.5,pe=1-((ne>>1)+1)/8;o.face(de(ve+Fe,.335,oe+.035),de(ve-Fe,.335,oe+.035),de(ve-Fe,.335,oe+Ne+.035),de(ve+Fe,.335,oe+Ne+.035),16777215,[re+.005,pe+.003,re+.495,pe+.122])}Z===1&&R>9&&P%3!==1&&(ie(R*.5,.159,G-.483,R+.22,.199,.386,N,!0),ie(R*.5,.129,G-.61,R+.23,.062,.328,Uc(N,9857870,.35)))}}}}}function Ie(ye,be,we,R=!1){let Me=dr(ye,be,we);if(Me[1]<0){let he=be;be=we,we=he,Me=dr(ye,be,we)}let ze=Math.hypot(Me[0],Me[2]),de=g,ie=y;!R&&ze>.12&&(de=Me[2]/ze,ie=-Me[0]/ze),t.set(ce,w,0,0);let De=t.pos.length/3;for(let he of[ye,be,we]){let Xe=he[0]-d,C=he[2]-u;t.vert(he,[Xe*de+C*ie,(-Xe*ie+C*de)/Math.max(.73,Me[1])],qe,Me)}t.index.push(De,De+1,De+2)}let ke=c.map(ye=>[ye.x,G,ye.y]);if(le&&x===4){let ye=c[0].distanceTo(c[1])<c[1].distanceTo(c[2])?0:1,be=(De,he)=>wa(ke[(De+ye)%4],ke[(he+ye)%4],.5),we=be(0,1),R=be(2,3),Me=ln(.38*m/(h*h),.085,.416),ze=wa(we,R,Me),de=wa(R,we,Me);if(ze[1]+=He,de[1]+=He,i.ridge&&i.ridge[0]===ye){let[,De,he,Xe,C,I]=i.ridge;ze.splice(0,3,De,G+I,he),de.splice(0,3,Xe,G+I,C)}let ie=[ze,de];for(let De=0;De<4;De++){let he=(De+ye)%4,Xe=(he+1)%4,C=ke[he],I=ke[Xe],k=De>>1;Ie(I,C,ie[k]),De%2&&Ie(I,ie[k],ie[1-k]),s&&n.beam(C,ie[k],.093,.093,Pt(qe,1.15),4)}if(s&&(n.beam(ze,de,.127,.127,Pt(qe,1.15),5),P%3===1)){let De=wa(ze,ke[ye],.48);n.box(De[0],De[1]-.87,De[2],.71,1.95,.95,9987401,g,y),n.box(De[0],De[1]+1.08,De[2],.83,.135,1.06,5590601,g,y)}}else if(i.hips||i.data&&s){let[ye,be]=i.hips||i.data,we=ke.slice();for(let R=0;R<ye.length;R+=3)we.push([ye[R],G+ye[R+2]*(i.hips?1:.36),ye[R+1]]);for(let R=0;R<be.length;R+=3)Ie(we[be[R]],we[be[R+1]],we[be[R+2]],!i.hips)}else for(let[ye,be,we]of Ms.triangulateShape(c,[]))Ie(ke[ye],ke[be],ke[we],!0);if(s&&!le&&m>85){let ye=(R,Me)=>{let ze=!1;for(let de=0,ie=x-1;de<x;ie=de++){let De=c[de],he=c[ie];De.y>Me!=he.y>Me&&R<De.x+(Me-De.y)*(he.x-De.x)/(he.y-De.y)&&(ze=!ze)}return ze},be=ln(Math.floor(m/237+S()),1,12),we=[];for(let R=0;R<be*4&&we.length<be;R++){let Me=(S()-.5)*.86*h,ze=(S()-.5)*.81*m/h,de=d+g*Me-y*ze,ie=u+y*Me+g*ze;if(!(!ye(de,ie)||!ye(de+1.6,ie+1.6)||!ye(de-1.6,ie-1.6)||!ye(de-1.6,ie+1.6)||!ye(de+1.6,ie-1.6)||we.some(De=>Math.hypot(de-De[0],ie-De[1])<3.42))){if(we.push([de,ie]),we.length===1&&m>401&&P%3===1&&ye(de-4.6,ie-4.6)&&ye(de+4.6,ie+4.6)&&ye(de+4.6,ie-4.6)&&ye(de-4.6,ie+4.6))gn(a,"Solar array",de,G+.187,ie,-Math.atan2(y,g),1.11,1,1),we.push([de+g*3,ie+y*3],[de-g*3,ie-y*3],[de+y*3,ie-g*3],[de-y*3,ie+g*3]);else if(R===0&&m>391&&P%2)gn(a,"Roof plant",de,G+.075,ie,-Math.atan2(y,g));else if(R<5){let De=["Twin condenser","Clerestory","Flue","Twin condenser","Clerestory"][(R+P)%5];if(gn(a,De,de,G+.097,ie,-Math.atan2(y,g),.87+S()*.22),De==="Twin condenser")for(let he of[1.19,1.42]){let Xe=de+y*he,C=ie-g*he;n.box(Xe,G+.08,C,2.75,.138,.107,6908770,g,y)}}else S()<.59?lg(n,de,ie,1.56+S()*.98,G+.091,g,y,!0,S):(n.box(de,G-.26,ie,1.72,.61,1.68,7698032,g,y),n.box(de,G+.35,ie,1.63,.14,1.58,9545130,g,y),n.box(de,G+.479,ie,.056,.04,1.64,13618368,g,y));if(R===0&&m>300){let De=de+y*1.36,he=ie-g*1.36;n.box(De,G-.26,he,2.4,.58,.38,11843245,g,y)}}}}}function Eh(i){let e=eh(),t=th(),n=ur();return(r,s,a)=>{let o=new Xc,l=new Xc,c=new Rt,d=new Rt;for(let u of s)fg(u,o,l,c,i,a,r,d);d.index.length&&d.finish(r,dg(),!1),Zs(r),o.finish(r,e),l.finish(r,t),c.finish(r,n)}}function Ah(i,e){let t=new Rt,n=(i===0?0:i===2?2:4)+e%2,r=n<2?.31:n<4?.41:.25,s=n<2?1:n<4?.89:.94;t.beam([0,-.077,0],[0,r+.17,.05],.056,.026,[.164,.112,.078],3,[-1,-1,-.5,-.5]);for(let a=0;a<3;a++)for(let o=0;o<3;o++){if(a===2&&o===0&&n<4)continue;let l=a*3+o,c=(o-1)/3,d=(f,h)=>{let v=a===1?c:f,x=a===2?c:h,m=a===2?h:a===0?c:f;return[2.72*v*s,1.26*x+.52,2.72*m*s]},u=t.pos.length/3;for(let[f,h]of[[0,0],[1,0],[1,1],[0,1]]){let v=d(f-.5,h-.5);t.vert(v,[(l+f)/9,1-(n+1-h)/6],[1,1,1],[v[0],(v[1]-.43)*2,v[2]])}t.index.push(u,u+1,u+2,u,u+2,u+3)}return t.geometry(!1)}function qh(){let i=new bn({map:Fr,side:Lt,alphaTest:.23,alphaToCoverage:!0,vertexColors:!0});return i.customProgramCacheKey=()=>"volumeLeaf",i.onBeforeCompile=e=>{e.uniforms.gust=Rn,e.vertexShader=`uniform vec2 gust; varying vec2 turn;
`+e.vertexShader.replace("#include <begin_vertex>",`
            #include <begin_vertex>
            turn=normalize(instanceMatrix[0].xz);
            transformed.x+=.014*position.y*position.y*gust.x;
            if(uv.x<0.)vColor=color;
        `),e.fragmentShader=`varying vec2 turn;
`+e.fragmentShader.replace("#include <map_fragment>",`
            vec4 sheet=texture2D(map,vMapUv);
            float leaf=step(0.,vMapUv.x);
            vec3 signal=sheet.rgb/max(.55,sheet.a);
            diffuseColor.rgb*=mix(1.,.79*clamp(signal.b,.27,1.1),leaf);
            diffuseColor.a=mix(1.,min(1.,sheet.a*1.32),leaf)*(1.-smoothstep(.72,.948,length(vViewPosition)));
        `).replace("#include <normal_fragment_maps>",`
            // Decode octahedrally packed normals, orient to the fixed
            // individual yaw, then shade in the current sun direction.
            vec2 xy=signal.rg*2.-1.;
            vec3 bent=vec3(xy,1.-abs(xy.x)-abs(xy.y));
            bent.xy-=sign(bent.xy)*max(0.,-bent.z);
            bent.xz=mat2(turn.x,turn.y,-turn.y,turn.x)*bent.xz;
            normal=normalize(mix(normal,mat3(viewMatrix)*normalize(bent+vec3(0.,.35,0.)),leaf*.69));
        `)},i}var hr=Fn(7,.06,.06,.94,.94),Rh=[.238,.177,.115];function ug(i,e){let t=new Rt,n=vt(e);t.beam([0,-.04,0],[0,1,0],.079,.008,Rh,i<2?5:3,hr);let r=[66,34,17,9][i];for(let s=0;s<r;s++){let a=s*2.399+n()*.23,o=s/r,l=.22+.78*o,c=(1-o*.86)*(.82+n()*.31),d=[0,l,0],u=[Math.cos(a)*c,l-.12*(1-o)+.052*n(),Math.sin(a)*c],f=[-Math.sin(a),0,Math.cos(a)],h=c*(i<2?.55:.91),v=[u[0],.8,u[2]],x=Pt([.82,.92,1.18],(.43+.89*o)*(.7+n()*.61));if(t.face(_n(d,f,-h),_n(d,f,h),_n(u,f,h),_n(u,f,-h),x,Fn(6),v),i<2){let m=[u[0],u[1]+.077,u[2]];t.face(_n(u,f,-h),_n(u,f,h),_n(m,f,h*.79),_n(m,f,-h*.79),x,Fn(6),v)}}return t.geometry(!1)}var hg=[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]];function Wi(i,e,t,n,r,s,a,o,l,c,d){let u=Math.cos(t),f=Math.sin(t),h=Math.sin(s),v=Math.cos(s),x=Fn(o),m=i.pos.length/3,p=a?5:4;for(let b=0;b<p;b++){let[g,y]=hg[b],P=g*n*(1+y*d),S=b===4?a:0,w=h*r*y+v*S,T=[e[0]+w*u-P*f,e[1]+(v*r*y-h*S)*.54+d*g*r*.39,e[2]+w*f+P*u],M=Math.hypot(T[0],T[2]);if(M>1.12){let L=(1.12+.25*Math.tanh((M-1.12)*4))/M;T[0]*=L,T[2]*=L}T[1]<.19&&(T[1]=.054+.136*Math.exp((T[1]-.19)/.136)),T[1]>.945&&(T[1]=.945+.12*Math.tanh((T[1]-.945)/.12));let _=T[0]*.69+(w*u-P*f)*.96,E=T[2]*.69+(w*f+P*u)*.96,q=(T[1]-c)*2.1+.34+y*v*.36+(b===4?.42:0),Z=ln(.48+T[1]*.73+.17*y*v+(b===4?.21:0),.35,1.39);i.vert(T,b===4?[(x[0]+x[2])*.5,(x[1]+x[3])*.5]:[x[g+1],x[y+2]],Pt(l,Z),[_,q,E])}if(a)for(let b=0;b<4;b++)i.index.push(m+b,m+4,m+(b+1)%4);else i.index.push(m,m+1,m+2,m,m+2,m+3)}function pg(i,e){let t=new Rt,n=vt(e),r=i===5||i===1,s=i===2,a=r?.47:s?.69:.59,o=r?.21:s?.54:.36,l=s?[.34,.286,.226]:Rh;t.beam([0,-.11,0],[0,a,.05],.059,.018,l,3,hr);let c=n()*wt;for(let d=0;d<9;d++){let u=c+d*2.39996+n()*.43,f=d>=5,h=(f?.29:.54)*(r?.9:s?.87:1)*(.84+.33*n()),v=f?(s?.853:.74)+n()*.06:o+.116+n()*.14,x=[Math.cos(u)*h,v,Math.sin(u)*h],m=(s?.41:r?.596:.647)*(.86+.28*n()),p=f?-1.14:-.16-n()*.61,b=(f?1.09:.81)*(.92+n()*.31),g=Pt([1,1,.91],b);Wi(t,x,u,m,f?m:s?.52:r?.693:.56,p,0,s&&!f?8:r&&f?9:4,g,a,.13)}return t.geometry(!1)}function mg(i,e,t,n){let r=new Rt,s=vt(n),a=i===5||i===1,o=i===2,l=a?"Citrus":o?"Eucalyptus":"Live oak",[c,d]=fh(l+" "+t%3),u=a?.46:o?.665:.578,f=o?[.397,.329,.251]:a?[.178,.132,.09]:[.201,.161,.119],h=s()*wt,v=(s()-.5)*(o?.47:a?.083:.243),x=(s()-.5)*.66,m=(g,y,P)=>{g*=.179,y*=.098,P*=.179;let S=Math.hypot(g,P),w=Math.atan2(P,g),T=ln(S*2.21),M=T*(Math.cos(h+w*3)*.58+Math.sin(w*2-h)*.42),q=(a?S+T*((a?.63:o?.51:.668)-S)*.25:S*(o?.84:1.05))*(1+M*(a?.09:.179)),Z=w+x*y,L=a?y*.91+.079*T:o?y+.052*T-.065*S*S:y+.065*T-.118*S*S;return[q*Math.cos(Z)+v*y*y,L+M*(a?.034:.074),q*Math.sin(Z)-.56*v*y*y]},p=d.map(([g,y,P])=>m(g,P,-y)),b=m(0,o?3.78:a?1.74:2.64,0);if(e===0){let g=c.attributes.position,y=[];for(let S=0;S<g.count;S++)if(y.push(m(g.getX(S),g.getY(S),g.getZ(S))),S%3===2){let w=y[0][1];r.face(...y,null,Pt(f,.67+.48*w),hr),y.length=0}let P=m(0,1.04,0);for(let S=0;S<5;S++){let w=S*2.39996+h,T=a?.114:o?.136:.194;r.beam([Math.cos(w)*T,-.036,Math.sin(w)*T],P,.042,.017,f,3,hr)}}else r.beam([0,-.081,0],e===1?b:[0,u,.04],.064,.031,f,3,hr);for(let g=0;g<8;g++){let y=p.slice(g*3,g*3+3),P=y[1],S=Math.atan2(P[2],P[0]),w=[Math.cos(S),0,Math.sin(S)],T=s()-.5,M=[.65*P[0]+.25*b[0]+.11*T*w[2],b[1]+.61*(P[1]-b[1]),.65*P[2]+.25*b[2]-.11*T*w[0]];e===1&&(r.beam(b,M,.034,.017,f,3,hr),r.beam(M,P,.017,.006,f,3,hr));let _=!a&&g===(t*3+1)%7,q=(a?.398:o?.272:.355)*(.91+s()*.19)*(_?.63:1),Z=s()-.5,L=o?[1+Z*.23,1,.99-Z*.16]:[1+Z*.32,1,.9-Z*.28];for(let[D,O]of y.entries()){let V=0;for(let ye of p){let be=ye[1]-O[1];if(be<.034)continue;let we=ye[0]-O[0],R=ye[2]-O[2];V+=.05/(.052+we*we+R*R+1.96*be*be)}let N=(.91+.527*s())*(.58+.58*Math.exp(-.49*V)),W=Pt(L,N),j=S+(D-1)*.87+s()*.4,se=a?9:o?8:(n+g+D)%4,le=s()*.54-.27,ce=q*(.87+s()*.27);if(e===2){Wi(r,O,j,ce*1.34,ce*(o?1.81:1.33),-.14-s()*.62,0,D===1?4:se,W,u,le),D===1&&Wi(r,O,j,ce*1.53,ce*1.22,-1.41,ce*.36,4,W,u,le);continue}let qe=-(o?.26:a?.52:.36)-s()*.54;Wi(r,O,j,ce,ce*(o?1.48:1.04),qe,ce*.48,4,W,u,le);let He=[O[0],O[1]+(o?.056:a?.067:.059),O[2]];Wi(r,He,j+.37,ce*1.015,ce*.92,-1.32+le,ce*.59,a?9:4,W,u,-le);let G=_n(O,w,ce*.49);G[1]-=o?.081:a?.066:.046;let Q=ce*(o?1.32:a?1.01:.89);if(Wi(r,G,j,ce*.84,Q,-.24+le+(D-1)*.17,ce*.37,se,Pt(W,.84),u,.29),e>0)continue;let ue=[-w[2],0,w[0]],Pe=_n(G,ue,(D===0?-1:1)*ce*.71);Pe[1]+=o?-.055:.018;let Ie=a?15:o?8:(g+D+1)%4;Wi(r,Pe,j+1.19,ce*.59,Q*(.71+s()*.37),-.23+le,ce*.29,Ie,W,u,.18);let ke=_n(O,ue,-ce*.72);if(Wi(r,ke,j-1.4,ce*.89,ce*.9,-.94,0,Ie,W,u,-.22),D===1){let ye=_n(O,w,-.69*ce);ye[1]-=.056,Wi(r,ye,S-1.7,ce*.96,ce*1.07,-.44,0,4,Pt(W,.69),u,le),r.beam(O,Pe,.009,.003,f,3,hr)}}}return r.geometry(!1)}var wd=0,Za=0;function Ch(i){Za+=i;let e=.55*Math.sin(Za*1.3)+.37*Math.sin(Za*3.41)+.24*Math.sin(Za*5.79);wd+=(22*(e-Rn.value.x)-5.1*wd)*i,Rn.value.x+=wd*i,Rn.value.y=Za}var vg=[[7635027,7374157,6190670,8553810,6518350,5861451,7833165,9344863],[7636826,6849107,8424021,7504719],[8425073,8490601,7373412,7767654],[5206862,5797457,5863506,4876364],[9740394,8294486,7767897,8492399],[5533504,5666123,6388812,5335363,5794621]],Da=new Ut,Na=new Ye;function Lh(i,e,t,n,r,s){let a=yd(),o=qh(),l=new Map,c=new Map,d=1e5,u=1e5,f=0;for(let y of n){let[P,S]=y,w=Math.floor(P/155),T=Math.floor(S/155),M=w*1e3+T;l.has(M)||l.set(M,{x:w*155+77.5,z:T*155+77.5,trees:[]}),l.get(M).trees.push(y)}function h(y){let[P,S,w,T,M,_]=y,E=tn(P,S),q=vt(E),Z=S>24900,L=_??(Z&&w>9.2&&M<4.4&&q()<.55?4:w>11&&q()<.1?3:w>8&&q()<.21?2:w<5.2?1:0),D=vg[L],O=L===4?ln(w*.218,2.5,4.6):L===3?M*.69:L===2?M*.94:M*1.14,V=L===4?w*1.13:w*1.05;Da.position.set(P*.001-16.16,e(P,S),S*.001-16.16),Da.scale.set(.001*O,.001*V,.001*O*(.86+q()*.31));let N=q()*wt,W=L===5?.019:L===2?.092:L===0?.071:0;Da.rotation.set(W*((E>>>18&127)/63.5-1),N,W*((E>>>25)/63.5-1),"YXZ"),Da.updateMatrix();let j=Math.sin(.024*P+.014*S+.79*Math.cos(.042*S))*.61+Math.cos(.058*S-.016*P)*.39,se=(.89+.25*q())*ln(.63+T*.0045,.91,1.2);Na.setHex(D[E%D.length]).multiplyScalar(se),Na.r*=.92-.101*j,Na.g*=1+.035*j,Na.b*=1.08+.085*j;let le=r(P,S)*(L===5?1.85:w<5?1.32:1),ce=le<(t?27:40)?0:le<(t?84:122)?1:le<(t?240:325)?2:3,qe=L===3?1:L===4?ce<3?3:1:ce===3?2:ce===0?6:3,He=(E>>>8)%qe,G=L+"/"+ce+"/"+He;return{matrix:Da.matrix.clone(),color:Na.clone(),key:G}}function v(y,{objects:P,casters:S}){let[w,T,M]=y.split("/").map(Number),_=P.length+S.length,E=Fr.image&&T===3&&w!==3&&w!==4,q=c.get(y);if(!q){let D=1147+M*1103+371*w;q={geo:E?Ah(w,M):w!==3&&w!==4&&T<3?mg(w,T,M,D):w===4?Md(T,D):w===3?ug(T,D):pg(w,D)},c.set(y,q)}if(!q.mesh||q.capacity<_){q.mesh&&(i.remove(q.mesh),q.mesh.dispose());let D=Math.max(16,2**Math.ceil(Math.log2(_))),O=q.mesh=new Nn(q.geo,E?o:a,D);O.frustumCulled=!1,O.receiveShadow=T<3,E||(O.customDepthMaterial=a.userData.shadow),O.onBeforeShadow=()=>{O.count=O.userData.casters},O.onAfterShadow=()=>{O.count=O.userData.total},O.instanceMatrix.setUsage(Gl),q.capacity=D,i.add(O)}let Z=q.mesh,L=0;for(let D of S)Z.setMatrixAt(L,D.matrix),Z.setColorAt(L,D.color),L++;Z.userData.casters=L,Z.castShadow=!E&&T<3&&L>0;for(let D of P)Z.setMatrixAt(L,D.matrix),Z.setColorAt(L,D.color),L++;Z.userData.total=L,Z.visible=!0,Z.count=_,Z.instanceMatrix.needsUpdate=!0,Z.instanceColor.needsUpdate=!0}let x=new Y,m=new Y,p=new qt,b=new rr,g=new Si;return(y,P)=>{let S=(y.x+16.16)*1e3,w=(y.z+16.16)*1e3;if(s.getWorldDirection(m),Math.hypot(d-S,u-w)<18&&Math.abs(P-f)<.035&&x.dot(m)>.997)return!1;x.copy(m),b.setFromProjectionMatrix(p.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),d=S,u=w,f=P;for(let{mesh:_}of c.values())_.visible=!1;if(P>3.3)return!1;let T=new Map,M=Math.min(1290,1040+P*205);for(let _ of l.values())if(!(Math.hypot(_.x-S,_.z-w)>M+110))for(let E of _.trees){let q=Math.hypot(E[0]-S,E[1]-w);if(q>M)continue;let Z=E.instance||(E.instance=h(E));if(g.center.setFromMatrixPosition(Z.matrix),g.radius=.037+q*103e-6+Math.max(E[2],E[4])*.0013,!b.intersectsSphere(g)){if(q>285||cn.y<-.018)continue;let D=Math.min(.228,.0016*E[2]/Math.max(.045,cn.y));if(g.center.addScaledVector(cn,-D*.5),g.radius+=D*.5,!b.intersectsSphere(g))continue}let L=Z.key;T.has(L)||T.set(L,{objects:[],casters:[]}),T.get(L)[q<285?"casters":"objects"].push(Z)}for(let[_,E]of T)v(_,E);return!0}}(async()=>{let i=z=>document.getElementById(z),t="#3385ff",n=(z,F,J)=>Math.max(F,Math.min(z,J)),r=(z,F,J)=>z+(F-z)*J,s=Math.PI,a={restore:"M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",plane:"M2 11L22 2l-8 20-3-8zM11 14L22 2",list:"M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",target:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",edit:"M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4",north:"M12 2L4 21l8-5 8 5zM12 2v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",reset:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5",prev:"M5 5v14M19 5L8 12l11 7z",next:"M19 5v14M5 5l11 7-11 7z",play:"M6 3l15 9-15 9z",pause:"M6 4h4v16H6zM14 4h4v16h-4z",close:"M5 5l14 14M19 5L5 19"},o=z=>`<svg viewBox="0 0 24 24" fill="${["play","pause"].includes(z)?"currentColor":"none"}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${a[z]}"/></svg>`;document.querySelectorAll("[data-i]").forEach(z=>z.insertAdjacentHTML("afterbegin",o(z.dataset.i)));let l=z=>{let F=i(z),J=JSON.parse(F.textContent);return F.remove(),J},c=Promise.all([La("grading"),La("surface"),La("studio"),La("sites")]),d=fetch("course-districts.json").then(z=>z.json()),{tiles:u,route:f}=await fetch("highlands.json").then(z=>z.json()),h=Promise.all([Nu(u),Ru()]),v=`Community Data License Agreement - Permissive - Version 2.0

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
`,[[x,m],p,b=[],g={}]=await d,[y,P,S,w]=await c;$u(w),y.levels=P.streets,ph(S);let T=(()=>{let z=new Set(y.trees.remove),F=[],{adjust:J,orchard:te,mapped:fe}=y.trees;m.forEach((Ee,Ve)=>{if(z.has(Ve))return;let Ue=J[Ve];Ue?F.push([Ee[0],Ee[1],Ue[0],Ee[3],Ue[1],Ue[2]]):F.push(Ee)});for(let Ee=0;Ee<te.length;Ee+=3){let Ve=te[Ee+2]*.1;F.push([te[Ee]*.1,te[Ee+1]*.1,Ve,89,Ve*.595,5])}return F.concat(fe)})(),M=[1.018,1.012,1.008,1.006,1.006,1.008,1.01,1.014,.986,.982,.98,.978,.98,.982,.985,.988,.992,1.002,1.004,1.006,1.006,1.006,1.006,1.004,1.002,.998,.995],_=1e4;try{_=+localStorage.venturaGoal||_}catch{}let E=+new URLSearchParams(location.search).get("goal");if(E>=3600&&E<=35999){_=Math.round(E);try{localStorage.venturaGoal=_,history.replaceState(null,"",location.pathname+location.hash)}catch{}}let q=0,Z=!1,L="overview",D=[0,26.21875],O=-1,V=!0,N=[0,8,17,22,26.21875],W=["Ojai loop","Valley descent","River trail","Into Ventura"],j=z=>String(z).padStart(2,"0"),se=(z,F=!1)=>(z=Math.round(z),(F||z>=3600?Math.floor(z/3600)+":"+j(Math.floor(z/60)%60):Math.floor(z/60))+":"+j(z%60)),le=M.reduce((z,F,J)=>z+F*Math.min(1,26.21875-J),0),ce=z=>_*M[Math.min(26,z)]/le,qe=z=>M.reduce((F,J,te)=>F+ce(te)*n(z-te,0,1),0),He=Y,G=z=>new He((z[1]-4)*4.04,z[4]*.001,(z[2]-4)*4.04),Q=f.map(G),ue=Q.map(()=>new He);function Pe(z){let F=0,J=f.length-1;for(;J>F+1;){let te=F+J>>1;f[te][0]<=z?F=te:J=te}return F}function Ie(z,F){z=n(z,0,26.21875);let J=Pe(z),te=(z-f[J][0])/(f[J+1][0]-f[J][0]);return F?r(f[J][F],f[J+1][F],te):Q[J].clone().lerp(Q[J+1],te)}let ke=z=>Ie(z,3)*3.28084,ye=(z,F)=>(ke(F)-ke(z))/((F-z)*52.8),be=z=>(z>.049?"+":"")+(Math.abs(z)<.05?0:z).toFixed(1)+"%",we=z=>z===26.21875?"26.2":String(z),R=[0];for(let z=1;z<f.length;z++)R.push(R[z-1]+Math.max(0,f[z-1][3]-f[z][3])*3.28084);function Me(z){let F=Pe(z);return R[F]+Math.max(0,f[F][3]*3.28084-ke(z))}let ze=z=>Math.round(z).toLocaleString("en-US"),de=(z,F,J="")=>`<div><small>${z}</small><b>${F} <em>${J}</em></b></div>`,ie=z=>z===10500?"At BQ":se(Math.abs(10500-z))+(z<10500?" under BQ":" over BQ");function De(){return L==="fly"&&!Z&&q>0&&Math.abs(Math.round(q)-q)<1e-5?Math.ceil(q)-1:Math.floor(q)}function he(){let z=L==="overview",F=L==="fly",J=De(),[te,fe]=F?[J,Math.min(J+1,26.21875)]:D,Ee=Me(fe)-Me(te),Ve=qe(fe)-qe(te);i("time").textContent=se(_),i("bq").textContent=ie(_),i("overview").innerHTML=o("map")+(z?"Sections":"Overview"),i("title").textContent=z?"Full course":F||O<0?q>=26.21875?"Finish":J===26?"Final 0.22 mi":"Mile "+(J+1):W[O],i("sub").textContent=z?"Ojai to Ventura":F?"":O>=0?"Mi "+te+"–"+we(fe)+" · "+se(Ve):"At "+se(qe(fe),!0),i("metrics").innerHTML=de(F?"Pace":"Avg pace",se(Ve/(fe-te)),"/mi")+de(F?"Mi grade":"Avg grade",be(ye(te,fe)))+de(F?"Mi loss":"Descent",ze(Ee),"ft")+de(F?"Loss so far":"Climb",ze(F?Me(q):Ee+ke(fe)-ke(te)),"ft"),i("play").innerHTML=o(Z?"pause":"play"),i("play").title=Z?"Pause":"Play flyover",i("play").setAttribute("aria-label",i("play").title)}let Xe=-1,C="",I=!0,k="";function ee(){let z=[L,O,_,Z,De(),q===26.21875].join();k!==z&&(he(),k=z),L==="fly"&&(i("sub").textContent=se(qe(q),!0)+" elapsed",i("metrics").lastChild.lastChild.firstChild.nodeValue=ze(Me(q))+" "),i("distance").textContent=q.toFixed(2)+" / 26.22 mi",i("read").textContent=ch(qe(q))+"  ·  "+ze(ke(q))+" ft  ·  "+be(ye(Math.max(0,q-.04),Math.min(26.21875,q+.04)))+" grade",ae()}let ne,X,ve,oe,Fe=0,Ne=0,re=i("profile"),pe=re.getContext("2d"),je=i("overlay"),Se=je.getContext("2d"),Ce=document.createElement("canvas"),nt=[0,5,10,15,20,26.21875],U,ge,xe=z=>6+z/26.21875*(U-12),Te=z=>ge-21-z/1080*(ge-30);function me(){U=re.clientWidth,ge=re.clientHeight,Ce.width=re.width,Ce.height=re.height;let z=Ce.getContext("2d");z.scale(oe,oe),z.font="11px -apple-system, Arial";for(let te of nt)z.textAlign=te===0?"left":te===26.21875?"right":"center",z.fillStyle="#e5edf9",z.fillText(we(te)+(te===26.21875?" mi":""),xe(te),ge-3),z.fillStyle="#ffffff24",z.fillRect(xe(te),8,1,ge-27);let F=new Path2D;for(let te of f)F.lineTo(xe(te[0]),Te(te[3]*3.28084));z.lineWidth=2,z.strokeStyle="#82bdff",z.stroke(F),F.lineTo(xe(26.21875),ge-19),F.lineTo(6,ge-19),F.closePath();let J=z.createLinearGradient(0,0,0,ge-14);J.addColorStop(0,"#4f9cffad"),J.addColorStop(1,"#408aff10"),z.fillStyle=J,z.fill(F)}function ae(){pe.clearRect(0,0,U,ge),pe.drawImage(Ce,0,0,U,ge),pe.fillStyle="#579bff32",pe.fillRect(xe(D[0]),4,xe(L==="section"?D[1]:q)-xe(D[0]),ge-22),pe.fillStyle="#fff",pe.fillRect(xe(q)-.75,4,1.5,ge-22),pe.beginPath(),pe.arc(xe(q),Te(ke(q)),4,0,7),pe.fill(),re.setAttribute("aria-valuenow",q.toFixed(4))}let Ae=i("modal");function it(z){ji(),Ae.innerHTML='<button class=close title="Close">'+o("close")+"</button>"+z,Ae.querySelector("button").onclick=()=>Ae.close(),Ae.showModal(),Ae.scrollTop=0}i("goal").onclick=()=>{let z=_;it("<h2>Goal time</h2><div id=steps>"+["Hours","Minutes","Seconds"].map((te,fe)=>`<div><button aria-label="Increase ${te}" data-step="${[3600,60,1][fe]}">${o("plus")}</button><output></output><small>${te}</small><button aria-label="Decrease ${te}" data-step="-${[3600,60,1][fe]}">${o("minus")}</button></div>`).join("")+'</div><input aria-label="Target finish time" id=slider type=range step=5><p id=preview></p><button class=primary id=apply>Apply goal</button>');let F=i("slider");function J(te,fe=!0){z=n(te,3600,35999),fe&&(F.min=Math.max(3600,Math.floor(z/300)*300-900),F.max=Math.min(35999,+F.min+2100)),F.value=z,F.setAttribute("aria-valuetext",se(z));let Ee=se(z,!0).split(":");Ae.querySelectorAll("output").forEach((Ve,Ue)=>Ve.textContent=Ee[Ue]),i("preview").innerHTML=se(z/26.21875)+" /mi · "+ie(z)+"<br><small>Dashboard BQ target · 2:55:00</small>"}Ae.querySelectorAll("[data-step]").forEach(te=>te.onclick=()=>J(z+Number(te.dataset.step))),F.oninput=()=>J(+F.value,!1),J(z),i("apply").onclick=()=>{_=z;try{localStorage.venturaGoal=_}catch{}Ae.close(),V=!0}};let yt=!1;function _t(z){yt=z,document.body.classList.toggle("cinema",z),z?i("restore").focus({preventScroll:!0}):i("cinema").focus({preventScroll:!0}),xr()}i("cinema").onclick=()=>_t(!0),i("restore").onclick=()=>_t(!1),i("layers").onclick=()=>{let z=[["startView","Ojai orchards",0,1,-.18,0],["arcadeView","Ojai arcade",5.55,.92,-.184,-.022],["valleyView","Valley descent",13.2,1.04,-.105,0],["riverView","Ventura River Trail",21.59,.97,-.043,-.009],["palmView","Palm promenade",25.995,.67,-.17,-.02],["finishView","Ventura approach",26.013,1,0,0],["avenueView","Downtown Ventura",26.105,.69,.08,-.035]];it(`<h2>Scenic views</h2>${z.map(([F,J,te])=>`<button class=choice id="${F}">${J}<span>${te===0?"Start":"Mi "+te.toFixed(2)}</span></button>`).join("")}
 <button class=primary id=wholeRun>${o("play")} Fly full course</button>
 <p>Drag to orbit and tilt. Pinch or scroll to zoom. Use the frame button to hide the route and controls, then tap the scene to play or pause.</p>
 <details><summary>Map data and credits</summary>
 <p>The streets follow <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> via Geofabrik, under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL</a>. Racecast provides the GPS route. The course uses USGS 3DEP elevations with physical vertical scale, road cuts and a graded river profile. Distant terrain uses Mapzen / AWS Terrain Tiles.</p>
 <p>Microsoft Global ML Building Footprints, USGS coastal LiDAR and land cover estimated from USDA NAIP inform the model. Architecture, vegetation and street details are reconstructed for visualization. Positions, dimensions and finishes are approximate.</p><details><summary>Microsoft data license</summary><pre>${v}</pre></details></details>`);for(let[F,,J,te,fe,Ee]of z)i(F).onclick=()=>{Ae.close(),jr(J),Kt=te,ti=fe,It=Ee,xr()};i("wholeRun").onclick=()=>{Ae.close(),Yc(),qd()}};function On(z=[0,1,2,3]){it("<h2>Course sections</h2>"+z.map(F=>`<button class=choice data-part="${F}">${W[F]} <span>Mi ${N[F]}–${we(N[F+1])} · ${se(qe(N[F+1])-qe(N[F]))}</span></button>`).join("")),Ae.querySelectorAll("[data-part]").forEach(F=>F.onclick=()=>{Ae.close(),Jc(+F.dataset.part)})}i("splits").onclick=()=>{it("<h2>Mile splits</h2><p>"+se(_)+" goal · Choose a row to view that mile.</p><table><thead><tr><th>Mile</th><th>Pace</th><th>Elapsed</th><th>Grade</th><th>Loss ft</th><th>Σ loss ft</th></tr></thead><tbody>"+M.map((z,F)=>{let J=Math.min(F+1,26.21875);return`<tr class="${F===De()?"current":""}"><td><button>${F===26?"0.22":F+1}</button></td><td>${se(ce(F))}</td><td>${se(qe(J),!0)}</td><td>${be(ye(F,J))}</td><td>${ze(Me(J)-Me(F))}</td><td>${ze(Me(J))}</td></tr>`}).join("")+'</tbody></table><p>Σ loss is cumulative descent. Grades use net change. GPS estimates via <a href="https://racecast.io/race/ventura-marathon" target="_blank">Racecast</a> · USDA NAIP / USGS · USGS 3DEP and Mapzen terrain.</p>'),Ae.querySelectorAll("tbody tr").forEach((z,F)=>z.onclick=()=>{Ae.close(),Kc(F)})};let Cn=new Map;function Ua(z,F){let J=Math.floor(z*2),te=Math.floor(F*2),fe=Cn.get(J+"-"+te);if(!fe)return null;let Ee=(z*2-J)*192,Ve=(F*2-te)*192,Ue=Math.floor(Ve)*193+Math.floor(Ee),Ze=Ee%1,We=Ve%1;return(Ze+We<1?fe[Ue]*(1-Ze-We)+fe[Ue+1]*Ze+fe[Ue+193]*We:fe[Ue+194]*(Ze+We-1)+fe[Ue+1]*(1-We)+fe[Ue+193]*(1-Ze))/32e3}function Fa(){f.forEach((z,F)=>Q[F].y=Ua(z[1],z[2])),xr()}let pr=new Map;for(let z=1;z<Q.length;z++){let F=Q[z-1],J=Q[z],te=(F.x+16.16)*1e3,fe=(F.z+16.16)*1e3,Ee=(J.x-F.x)*1e3,Ve=(J.z-F.z)*1e3,Ue={x:te,z:fe,u:Ee,v:Ve,s:1/Math.max(.01,Ee*Ee+Ve*Ve)};for(let Ze=Math.floor((te-465)/215);Ze<=Math.floor((te+465)/215);Ze++)for(let We=Math.floor((fe-465)/215);We<=Math.floor((fe+465)/215);We++){let Je=Ze*2048+We;pr.has(Je)||pr.set(Je,[]),pr.get(Je).push(Ue)}}function xi(z,F){let J=pr.get(Math.floor(z/215)*2048+Math.floor(F/215));if(!J)return 500;let te=25e4;for(let fe of J){let Ee=z-fe.x,Ve=F-fe.z,Ue=n((Ee*fe.u+Ve*fe.v)*fe.s,0,1);Ee-=Ue*fe.u,Ve-=Ue*fe.v,te=Math.min(te,Ee*Ee+Ve*Ve)}return Math.sqrt(te)}let Jt=new ra,yn=new In(43,1,.003,115);Jt.background=new Ye(11650251),Jt.fog=new ia(11650251,19,52);let Yn;try{Yn=new Cc({canvas:i("terrain"),antialias:!1,alpha:!1})}catch(z){throw i("loading").textContent="3D terrain needs WebGL 2. Try a browser with hardware acceleration.",z}i("terrain").addEventListener("webglcontextlost",z=>{z.preventDefault(),ji(),Qt=!1,i("loading").hidden=!1,i("loading").textContent="Restoring terrain…"}),i("terrain").addEventListener("webglcontextrestored",()=>{Qt=!0,V=!0,i("loading").hidden=!0});let Xr=Lu(Jt,Yn,()=>V=!0),Gr=new ha(13230591,9994605,1.375);Jt.add(Gr);let Wr=new Ye(16756328),Oa=new Ye(16772560),Va=new Ye(13028344),Gc=new Ye(12638719);function Wc(){let z=oh(Ie(q,1),Ie(q,2),qe(q),cn),F=ui.smoothstep(z,-3,14),J=ui.smoothstep(z,-.7,6);pn.color.copy(Wr).lerp(Oa,ui.smoothstep(z,.5,32)),pn.intensity=J*(5.12+1.07*(1-F)),Gr.intensity=1.305-.18*F,Gr.color.copy(Va).lerp(Gc,F),Jt.environmentIntensity=.15+.13*F}let pn=new ma(16768950,4.93);pn.position.set(-4,4,2),Jt.add(pn);let ka=_h(Yn,Jt,yn,pn),mr=[],vr=new Map,A=160;function B(z,F){let J=Math.floor(z/A)+":"+Math.floor(F/A);return vr.has(J)||vr.set(J,{x:(Math.floor(z/A)+.5)*A*.001-16.16,z:(Math.floor(F/A)+.5)*A*.001-16.16,b:[],roads:[]}),vr.get(J)}function $(z,F){return mr.find(J=>z>=J.x&&F>=J.z&&z<J.x+J.n&&F<J.z+J.n)}function K(z,F){let J=Ua(z/4040,F/4040);if(J!==null)return J;let te=$(z,F);if(!te)return 0;let fe=(z-te.x)/te.n*te.r,Ee=(F-te.z)/te.n*te.r,Ve=Math.floor(fe),Ue=Math.floor(Ee),Ze=Ve+Ue*(te.r+1),We=te.heights;return r(r(We[Ze],We[Ze+1],fe-Ve),r(We[Ze+te.r+1],We[Ze+te.r+2],fe-Ve),Ee-Ue)/32e3}let H,_e,Le,Be,Oe,et;function rt(z,F){let J=new wn;z.b.length&&Be(J,z.b,F),Jt.add(J),z.group=J,z.near=F}function Qe(){mr.sort((F,J)=>F.n-J.n),x.forEach((F,J)=>{F.data=p[J],F.ridge=P.roof[J],F.mat=b[J],F.hips=g[J],F.id=J,B(F[1],F[2]).b.push(F)}),mh(Jt,K),Be=Eh(K),et=zh(y,K,Jt,Th(K));let z=[];H=ah(Jt,mr,K,ve,z),Oe=ih(T.concat(z),x,w.beds),Le=Lh(Jt,K,ve,T,xi,yn),_e=gh(w,Jt,K,ve),pn.castShadow=!0,pn.shadow.mapSize.set(2048,2048),Object.assign(pn.shadow.camera,{left:-.216,right:.216,top:.216,bottom:-.216,near:6.26,far:7.74}),pn.shadow.camera.updateProjectionMatrix(),pn.shadow.bias=-67e-6,pn.shadow.normalBias=155e-6,pn.shadow.radius=1.32,Jt.add(pn.target),Yn.shadowMap.type=va,Yn.shadowMap.autoUpdate=!1,Yn.shadowMap.enabled=!0}let ut=new He(100,100,100),mt=[],Ft=new He;function Bt(z,F){let J=[];H(z,F),Oe(z,F);let te=Le(z,F),fe=_e(z,F);te=fe||te;let Ee=et(z,F);te=te||Ee;for(let Ze of vr.values()){let We=Math.hypot(Ze.x-z.x,Ze.z-z.z),Je=F<3.6&&We<Math.min(1.6,1.045+F*.37),dt=Je&&(Ze.near??xi((Ze.x+16.16)*1e3,(Ze.z+16.16)*1e3)<260);Ze.group&&(Ze.group.visible=Je,Je&&(Ze.last=performance.now())),Je&&!Ze.group&&J.push([We,Ze,dt])}J.sort((Ze,We)=>Ze[0]-We[0]);let Ve=performance.now(),Ue=0;for(let[,Ze,We]of J)if(mt.push(Ze),rt(Ze,We),Ze.last=performance.now(),te=!0,Ue++,Ue>=6&&performance.now()-Ve>7||Ue>=19)break;if(mt.length>192){mt.sort((We,Je)=>Je.last-We.last);let Ze=mt.filter((We,Je)=>Je<163||We.group.visible);for(let We of mt)Ze.includes(We)||(qs(We.group),We.group=null);mt=Ze}if(ut.distanceTo(z)>.016||Ft.distanceTo(cn)>.0016||te&&!Z){ut.copy(z),Ft.copy(cn);let Ze=.432/pn.shadow.mapSize.x,We=new He(cn.z,0,-cn.x).normalize(),Je=new He().crossVectors(cn,We),dt=pn.target.position.copy(z);for(let Ot of[We,Je]){let Ct=z.dot(Ot);dt.addScaledVector(Ot,Math.round(Ct/Ze)*Ze-Ct)}pn.position.copy(dt).addScaledVector(cn,7),Yn.shadowMap.needsUpdate=!0}return Ue<J.length||Ee||fe}let zt=new Set(u.filter(z=>z[2]===.5).map(z=>z[0]+","+z[1])),$e=Ou(y.axes,matchMedia("(pointer:coarse)").matches),Tt=new Map;for(let z of T){let F=Math.floor(z[0]/2020),J=Math.floor(z[1]/2020);for(let te=F-1;te<=F+1;te++)for(let fe=J-1;fe<=J+1;fe++){if(Math.abs(z[0]-te*2020-1010)>1044||Math.abs(z[1]-fe*2020-1010)>1044)continue;let Ee=te*32+fe;Tt.has(Ee)||Tt.set(Ee,[]),Tt.get(Ee).push(z)}}function xt(z,F,J){let te=Tt.get(2*F*32+2*J);if(!te)return z;let fe=document.createElement("canvas"),Ee=z.width,Ve=Ee/2020;fe.width=fe.height=Ee;let Ue=fe.getContext("2d");Ue.drawImage(z,0,0),Ue.globalCompositeOperation="destination-out";let Ze=document.createElement("canvas");Ze.width=Ze.height=48;let We=Ze.getContext("2d"),Je=We.createRadialGradient(24,24,0,24,24,24);Je.addColorStop(0,"#000000ac"),Je.addColorStop(.49,"#00000075"),Je.addColorStop(1,"#00000000"),We.fillStyle=Je,We.fillRect(0,0,48,48);for(let[dt,Ot,Ct,Vn,Ke,tt]of te){let Ge=(tt===4?.78:Ke>2.5?1.425:1.65)*Ke*Ve;Ue.drawImage(Ze,(dt-F*4040)*Ve-Ge,(Ot-J*4040)*Ve-Ge,Ge*2,Ge*2)}return fe}async function En([z,F,J,te,fe,Ee]){let Ve=new Image;Ve.src="data:image/webp;base64,"+Ee,await Ve.decode();let Ue=J===.5?xt(Ve,z,F):Ve;if(matchMedia("(pointer:coarse)").matches&&Ve.width>768){let tt=Ue;Ue=document.createElement("canvas"),Ue.width=Ue.height=J===.5?704:640,Ue.getContext("2d").drawImage(tt,0,0,Ue.width,Ue.height)}let Ze=new Yt(Ue);Ze.colorSpace=jn,Ze.anisotropy=4,Ze.needsUpdate=!0;let We=atob(fe),Je=new Uint8Array(We.length);for(let tt=0;tt<We.length;tt++)Je[tt]=We.charCodeAt(tt);let dt=new Uint16Array(Je.buffer);J===.5&&Cn.set(z*2+"-"+F*2,dt);let Ot=new Bi(J*4.04,J*4.04,te,te);Ot.rotateX(-s/2);let Ct=Ot.attributes.position;for(let tt=0;tt<Ct.count;tt++)Ct.setY(tt,dt[tt]/(J>2?4e3:32e3));Ot.computeVertexNormals();let Vn=new Float32Array(Ct.count);for(let tt=0;tt<=te;tt++)for(let Ge=0;Ge<=te;Ge++){let at=tt*(te+1)+Ge,lt=Ct.getY(at),Vt=0;for(let Mt of[1,4,12]){let Zt=Math.min(Mt,Ge,te-Ge),gt=Math.min(Mt,tt,te-tt)*(te+1),jt=(4*lt-Ct.getY(at-Zt)-Ct.getY(at+Zt)-Ct.getY(at-gt)-Ct.getY(at+gt))*te/(Mt*J*4.04);Vt+=n(jt,-.66,.44)*.34}Vn[at]=Vt*n(Math.min(Ge,tt,te-Ge,te-tt)/5,0,1)}if(Ot.setAttribute("exposure",new on(Vn,1)),J===2){let tt=Ot.index.array,Ge=[];for(let at=0;at<te;at++)for(let lt=0;lt<te;lt++){if(zt.has(z+Math.floor(lt/(te/4))/2+","+(F+Math.floor(at/(te/4))/2)))continue;let Vt=6*(lt+at*te);for(let Mt=0;Mt<6;Mt++)Ge.push(tt[Vt+Mt])}Ot.setIndex(Ge)}let Ke=new fn(Ot,rh(Ze,!1,{polygonOffset:!0,polygonOffsetFactor:.01,polygonOffsetUnits:6},$e(z,F,J)));Ke.position.set((z+J/2-4)*4.04,0,(F+J/2-4)*4.04),Jt.add(Ke),Ke.receiveShadow=J===.5,J<=2&&mr.push({x:z*4040,z:F*4040,n:J*4040,r:te,heights:dt})}let Et,Dt,ti=0,It=0,Kt=1,nn=26.21875,Qt=!1,mn=z=>Math.atan2(Math.sin(z),Math.cos(z));function Ns(){let[z,F]=D,J=Ie(z),te=Ie(F),fe=te.clone().sub(J),Ee=ve?Math.atan2(fe.x,fe.z):Math.atan2(fe.z,-fe.x);L==="overview"&&(Ee=ve?-.28:1.03);let Ve=ve?1.15:.84,Ue=Math.sin(Ee),Ze=Math.cos(Ee),We=1/0,Je=-1/0,dt=1/0,Ot=-1/0;for(let lt=Pe(z);lt<=Math.min(Q.length-1,Pe(F)+1);lt++){let{x:Vt,z:Mt}=Q[lt],Zt=Vt*Ze-Mt*Ue,gt=Vt*Ue+Mt*Ze;We=Math.min(We,Zt),Je=Math.max(Je,Zt),dt=Math.min(dt,gt),Ot=Math.max(Ot,gt)}let Ct=(We+Je)/2,Vn=(dt+Ot)/2,Ke=new He(Ct*Ze+Vn*Ue,(J.y+te.y)/2,Vn*Ze-Ct*Ue),tt=ve?ne-60:ne-200,Ge=Ne,at=.72;for(let lt=Pe(z);lt<=Math.min(Q.length-1,Pe(F)+1);lt++){let{x:Vt,y:Mt,z:Zt}=Q[lt].clone().sub(Ke),gt=Vt*Ue+Zt*Ze,jt=gt*Math.cos(Ve)+Mt*Math.sin(Ve);at=Math.max(at,jt+Math.max(Math.abs(Vt*Ze-Zt*Ue)/Math.max(tt,160),Math.abs(gt*Math.sin(Ve)-Mt*Math.cos(Ve))/Math.max(Ge,140))*X/Math.tan(43*s/360))}Dt={center:Ke,yaw:Ee,pitch:Ve,dist:at*1.04}}let ni;function jc(){ni&&(Dt=ni(q,ve))}function zd(){I=!0,ne=innerWidth,X=innerHeight,ve=ne<=790&&X>550,oe=Math.min(devicePixelRatio,2),Yn.setPixelRatio(Math.min(oe,1.65,Math.sqrt((ve?89e4:2e6)/(ne*X)))),Yn.setSize(ne,X,!1);for(let z of[je,re])z.width=z.clientWidth*oe,z.height=z.clientHeight*oe,z.getContext("2d").setTransform(oe,0,0,oe,0,0);me(),yn.aspect=ne/X,yn.updateProjectionMatrix(),xr()}function Zh(){let z=document.querySelector("footer").getBoundingClientRect();if(document.body.style.setProperty("--cardTop",X-z.top+"px"),yt){Fe=0,Ne=X*.85;return}let F=i("goal").getBoundingClientRect().bottom+(ve?47:34),J=z.top-24;Fe=(F+J)/X-1,Ne=J-F}function xr(){Zh(),L==="fly"?jc():Ns(),V=!0}function Ba(){ti=It=0,Kt=1,xr()}function ji(){Z=!1,V=!0}function Yc(){ji(),q=0,L="overview",O=-1,D=[0,26.21875],nn=26.21875,Ba()}function Ed(z,F,J){ji(),L="section",D=[z,F],O=J,q=z,nn=F,Ba()}let Ad=z=>z<8?0:z<17?1:z<22?2:3,Jc=z=>Ed(N[z],N[z+1],z),Kc=z=>Ed(z,Math.min(z+1,26.21875),-1);function qd(z=!1){!z&&L!=="fly"&&(D=[0,26.21875],nn=26.21875),q>=nn-1e-4&&(q=D[0]);let F=L!=="fly";L="fly",Z=!0,Yr=F?1.25:0,F?Ba():xr()}function jr(z){Mr=0;let F=L!=="fly";ji(),q=n(z,0,26.21875),nn=26.21875,D=[0,26.21875],L="fly",O=-1,F?Ba():jc(),Et=null,Yr=0,ee(),V=!0}i("exit").onclick=z=>{z.preventDefault(),location.replace(i("exit").href)},i("overview").onclick=()=>L==="overview"?On():Yc(),i("play").onclick=()=>Z?ji():qd(L==="section");function Rd(z){if(L==="section")return O>=0?Jc((O+z+4)%4):Kc((D[0]+z+27)%27);jr(z<0?Math.ceil(q-1e-5)-1:Math.floor(q+1e-5)+1)}i("prev").onclick=()=>Rd(-1),i("next").onclick=()=>Rd(1),i("north").onclick=()=>{ti=-Dt.yaw,V=!0};function Ha(z){Kt=n(Kt*z,L==="fly"?.32:.22,Math.max(1,Math.min(4,34/Dt.dist))),V=!0}i("plus").onclick=()=>Ha(.72),i("minus").onclick=()=>Ha(1.39),je.onwheel=z=>{z.preventDefault(),Ha(Math.exp(n(z.deltaY*.002,-.3,.3)))};let Dh=0,Qc=0;function $c(z){Dh=z.pointerId,Qc=performance.now();let F=re.getBoundingClientRect(),J=(z.clientX-F.left)*U/F.width,te=(z.clientY-F.top)*ge/F.height,fe=nt.find(Ee=>Math.abs(xe(Ee)-J)<(te>ge-18?16:0));jr(fe??(J-6)/(U-12)*26.21875)}re.onpointerdown=z=>{re.setPointerCapture(z.pointerId),$c(z)},re.onpointermove=z=>{re.hasPointerCapture(z.pointerId)&&$c(z)},re.onpointercancel=()=>{Qc=0,V=!0},re.onpointerup=z=>{re.hasPointerCapture(z.pointerId)&&$c(z),Qc=0,V=!0},window.onkeydown=z=>{if(!(Ae.open||z.target.tagName==="SELECT")){if(z.target===re){let F={Home:0,End:26.21875,ArrowRight:q+.1,ArrowUp:q+.1,ArrowLeft:q-.1,ArrowDown:q-.1,PageUp:q+1,PageDown:q-1};if(z.key in F){z.preventDefault(),jr(F[z.key]);return}}if(z.key==="Escape"&&yt){_t(!1);return}z.code==="Space"&&(yt||z.target.tagName!=="BUTTON")&&(z.preventDefault(),i("play").click()),z.key==="ArrowLeft"&&i("prev").click(),z.key==="ArrowRight"&&i("next").click(),z.key==="Escape"&&Yc()}};let gi=new Map,Xa=0,Cd=()=>{let[z,F]=gi.values();return Math.hypot(z.clientX-F.clientX,z.clientY-F.clientY)};je.onpointerdown=z=>{je.setPointerCapture(z.pointerId),gi.set(z.pointerId,z),Xa=gi.size>1?100:0},je.onpointermove=z=>{if(!gi.has(z.pointerId))return;let F=gi.get(z.pointerId),J=z.clientX-F.clientX,te=z.clientY-F.clientY;if(Xa+=Math.abs(J)+Math.abs(te),gi.size===2){let fe=Cd();gi.set(z.pointerId,z),Ha(fe/Math.max(1,Cd()))}else Xa>4&&(ti-=J*.006,It=n(It+te*.005,-.49,.82),V=!0);gi.set(z.pointerId,z)},je.onpointercancel=z=>gi.delete(z.pointerId),je.onpointerup=z=>{if(gi.delete(z.pointerId),Xa>6)return;if(yt){i("play").click();return}let F=30,J=-1;if(ue.forEach(({x:fe,y:Ee,z:Ve},Ue)=>{let Ze=Math.hypot(fe-z.clientX,Ee-z.clientY);Ve<1&&Ve>-1&&Ze<F&&(F=Ze,J=Ue)}),J<0)return;let te=f[J][0];if(L==="overview"){let fe=new Set;ue.forEach((Ee,Ve)=>{Math.hypot(Ee.x-z.clientX,Ee.y-z.clientY)<F+4&&fe.add(Ad(f[Ve][0]))}),fe.size>1?On([...fe]):Jc(Ad(te))}else L==="section"?Kc(Math.floor(te)):jr(te)};function gr(z){return z.project(yn),z.x=(z.x+1)*ne/2,z.y=(1-z.y)*X/2,z}let Yi;function Ld(){let z=[{mi:0,world:Q[0]}];for(let F=1;F<Q.length-1;F++){let J=f[F-1][0],te=f[F][0],fe=f[F+1][0],Ee=Math.min(.0042,(te-J)*.49,(fe-te)*.49);if(Ee<=0)continue;let Ve=Ie(te-Ee),Ue=Q[F],Ze=Ie(te+Ee);if(Ve.clone().add(Ze).addScaledVector(Ue,-2).length()<15e-5){z.push({mi:te,world:Ue});continue}for(let Je=0;Je<=8;Je++){let dt=Je/8;z.push({mi:te+Ee*(2*dt-1),world:Ve.clone().multiplyScalar((1-dt)**2).addScaledVector(Ue,2*dt*(1-dt)).addScaledVector(Ze,dt*dt)})}}return z.push({mi:26.21875,world:Q[Q.length-1]}),z}function el(z){let F=0,J=Yi.length-1;for(;J>F+1;){let te=F+J>>1;Yi[te].mi>z?J=te:F=te}return F}function yr(z){z=n(z,0,26.21875);let F=el(z),J=Yi[F],te=Yi[F+1];return J.world.clone().lerp(te.world,(z-J.mi)/Math.max(1e-8,te.mi-J.mi))}function Nh(){if(Se.clearRect(0,0,ne,X),yt)return;let z=L==="fly",F=n(Et.dist*1.85,.15,.81),J=new Path2D,te=new Path2D,fe=!1;for(let Ke=0;Ke<Q.length;Ke++){let tt=f[Ke][0];if(z&&Math.abs(tt-q)>F){ue[Ke].z=2;continue}let{x:Ge,y:at,z:lt}=gr(ue[Ke].copy(Q[Ke]));if(!z){if(lt>=1||lt<=-1||Ge<-1800||Ge>ne+1800||at<-1800||at>X+1800){fe=!1;continue}fe?J.lineTo(Ge,at):J.moveTo(Ge,at),fe=!0}}Se.save(),Se.lineJoin=Se.lineCap="round";function Ee(Ke,tt,Ge){Se.lineWidth=Ge,Se.strokeStyle=tt,Se.stroke(Ke)}function Ve(Ke,tt){Se.fillStyle=tt,Se.fill(Ke)}function Ue(Ke,tt,Ge,at){let lt=new Path2D;return lt.arc(Ke,tt,Ge,0,2*s),Ve(lt,at),lt}function Ze(Ke,tt,...Ge){let at=Se.createLinearGradient(0,Ke,0,tt);return Ge.forEach((lt,Vt)=>at.addColorStop(Vt/(Ge.length-1),lt)),at}function We(Ke=0,tt=0){Se.shadowColor="#04152973",Se.shadowBlur=Ke*oe,Se.shadowOffsetY=tt*oe}let Je=[],dt;if(z){let tt=function(Ge,at,lt){let Vt=(ve?3.15:3.9)*(lt?1:.69),Mt=el(Ge)+1,Zt=el(at),gt=[];function jt(){if(gt.length<2){gt.length=0;return}for(let $t=0;$t<gt.length;$t++){let Nt=gt[$t],Sn=gt[$t-1]||Nt,dn=gt[$t+1]||Nt,ri=Math.atan2(dn.y-Sn.y,dn.x-Sn.x);Nt.nx=-Math.sin(ri),Nt.ny=Math.cos(ri)}let sn=($t,Nt)=>{let Sn=new Path2D;for(let dn of gt)Sn.lineTo(dn.x+dn.nx*dn.k*$t,dn.y+dn.ny*dn.k*$t);for(let dn=gt.length-1;dn>=0;dn--){let ri=gt[dn];Sn.lineTo(ri.x-ri.nx*ri.k*$t,ri.y-ri.ny*ri.k*$t)}Sn.closePath(),Ve(Sn,Nt)};sn(Vt+2.25,"#05183b96"),sn(Vt+1.32,lt?"#f2fbff":"#e5f2ffcd"),sn(Vt,lt?Ze(dt.y-X*.28,dt.y+X*.26,"#51cbff","#1774ff","#1553e8"):"#6387a9"),gt.length=0}let Ga=(sn,$t)=>{let Nt=Ke(sn),Sn=n((F-Math.abs($t-q))/(F*.42),0,1);Nt.k*=Sn*Sn*(3-2*Sn);let dn=gt[gt.length-1];(!dn||Math.hypot(Nt.x-dn.x,Nt.y-dn.y)>.15)&&gt.push(Nt)},yi,rn,Jn=-yn.near,ii=(sn,$t)=>{let Nt=sn.clone().applyMatrix4(yn.matrixWorldInverse);if(yi&&Nt.z<Jn!=yi.z<Jn){let Sn=(Jn-yi.z)/(Nt.z-yi.z);Ga(yi.lerp(Nt,Sn),r(rn,$t,Sn)),Nt.z>=Jn&&jt()}yi=Nt,rn=$t,Nt.z<Jn&&Ga(Nt.clone(),$t)};ii(yr(Ge),Ge);for(let sn=Mt;sn<=Zt;sn++)ii(Yi[sn].world,Yi[sn].mi);ii(yr(at),at),jt()};Yi??=Ld(),dt=gr(yr(q));let Ke=Ge=>{let at=-Ge.z;Ge.applyMatrix4(yn.projectionMatrix),Ge.x=(Ge.x+1)*ne/2,Ge.y=(1-Ge.y)*X/2;let lt=n(Et.dist/at,.038,2.7);return{x:Ge.x,y:Ge.y,k:Math.pow(lt,.78)}};q>0&&tt(Math.max(0,q-F),q,!1),q<26.21875&&tt(q,Math.min(26.21875,q+F),!0),Se.globalCompositeOperation="destination-in",Se.fillStyle=Ze(dt.y-X*.37,dt.y-X*.015,"#0000","#0007","#000f","#000f"),Se.fillRect(0,0,ne,X),Se.globalCompositeOperation="source-over",Je.push([dt.x,dt.y,25,25])}else{let Ke=ve?3.6:4.35;if(L==="section"){let[Ge,at]=D,lt=gr(Ie(Ge)),Vt=gr(Ie(at));fe=!1;let Mt=({x:Zt,y:gt,z:jt})=>{if(jt<=-1||jt>=1){fe=!1;return}fe?te.lineTo(Zt,gt):te.moveTo(Zt,gt),fe=!0};Mt(lt);for(let Zt=Pe(Ge)+1;Zt<=Pe(at);Zt++)Mt(ue[Zt]);Mt(Vt),Ee(J,"#132d47a0",Ke+1.4),Ee(J,"#e2eeffc9",Ke-.8)}let tt=L==="section"?te:J;We(4,1.5),Ee(tt,"#082863c0",Ke+3.8),We(),Ee(tt,"#f7fcff",Ke+2.5),Ee(tt,"#176df6",Ke)}let Ot=document.querySelector("footer").getBoundingClientRect().top,Ct=i("tools").getBoundingClientRect();function Vn(Ke,tt,Ge=!1){if(z&&Math.abs(Ke-q)>F*.85)return;let{x:at,y:lt,z:Vt}=gr(z?yr(Ke):Ie(Ke));if(Vt>=1||Vt<=-1||lt>Ot+10)return;let Mt=Ge?Ke===0?32:36:12;if(at<0||at>ne||lt<0)return;let Zt,gt,jt=1/0,Ga=Ge?z?[[0,-48]]:[[0,-30],[0,30],[44,-23],[-44,-23],[44,23],[-44,23]]:[[0,0]];for(let[rn,Jn]of Ga){let ii=at+rn,sn=lt+Jn;if(ii<Mt+3||ii>ne-Mt-3||sn<75||sn>Ot-15||sn<Ct.bottom+16&&sn>Ct.top-16&&ii>=Ct.left-Mt-4&&ii<=Ct.right+Mt+4||Je.some(([Nt,Sn,dn,ri])=>Math.abs(Nt-ii)<dn+Mt+6&&Math.abs(Sn-sn)<ri+17))continue;let $t=0;if(Ge&&!z)for(let Nt of ue)Nt.z<1&&Nt.z>-1&&Math.abs(Nt.x-ii)<Mt+6&&Math.abs(Nt.y-sn)<19&&$t++;if($t<jt&&(jt=$t,Zt=ii,gt=sn),$t===0)break}if(!isFinite(jt))return;if(Je.push([Zt,gt,Mt,12]),Se.save(),Se.translate(Zt,gt),Ge){let rn=new Path2D;rn.moveTo(0,0),rn.lineTo(at-Zt,lt-gt),Ee(rn,"#14213ace",3.8),Ee(rn,"#fff",2),(!z||Math.hypot(dt.x-at,dt.y-lt)>20)&&Ue(at-Zt,lt-gt,4,"white")}let yi=new Path2D;if(yi.roundRect(-Mt,-12,2*Mt,24,Ge?8:12),We(5,2),Ve(yi,Ze(-12,12,"#28333e","#111922")),We(),Ee(yi,"#ffffffdf",1.35),Ge)if(Ke===0){let rn=new Path2D;rn.moveTo(-22,-5),rn.lineTo(-14,0),rn.lineTo(-22,5),rn.closePath(),Ve(rn,"#73c4ff")}else{Se.fillStyle="#fff";for(let rn=0;rn<4;rn++)for(let Jn=0;Jn<3;Jn++)(rn+Jn)%2===0&&Se.fillRect(-26+rn*3,-4.5+Jn*3,3,3)}Se.fillStyle="white",Se.textAlign="center",Se.textBaseline="middle",Se.font=Ge?"650 12px system-ui, sans-serif":"650 11px system-ui, sans-serif",Se.fillText(tt,Ge?8:0,.35),Se.restore()}if(Vn(0,"Start",!0),Vn(26.21875,"Finish",!0),L==="overview")for(let Ke of[5,15,20,10,25])Vn(Ke,Ke);else for(let Ke=1;Ke<=26;Ke++)(z||Ke>=D[0]&&Ke<=D[1])&&Vn(Ke,Ke);if(z&&dt.z<1&&dt.z>-1){let Ke=gr(yr(q-.0018)),tt=gr(yr(q+.0035));Se.save(),Se.translate(dt.x,dt.y);let Ge=ve?.93:1;Se.scale(Ge,Ge),Ue(0,0,24,"#126fff35"),We(6,2.5),Ue(0,0,16.1,Ze(-16,16,"#ffffff","#ebf4ff")),We();let at=Se.createRadialGradient(-4,-11,1,0,2,16);at.addColorStop(0,"#55b6ff"),at.addColorStop(.65,"#1780ff"),at.addColorStop(1,"#0754e0"),Ue(0,0,13.35,at),Se.rotate(Math.atan2(tt.y-Ke.y,tt.x-Ke.x)+s/2);let lt=new Path2D("M -.9 -8.1 Q 0 -9.9 .9 -8.1 L 7.25 5.7 Q 7.85 7.2 6.3 6.65 L .75 4.05 Q 0 3.75 -.75 4.05 L -6.3 6.65 Q -7.85 7.2 -7.25 5.7 Z");Ve(lt,"#fff"),Se.restore()}Se.restore(),i("north").firstChild.style.transform="rotate("+-Et.yaw+"rad)"}let Zd=0,Yr=0,Dd=0,Mr=0;function Uh(z,F,J,te){let fe=0,Ee=(z.x+16.16)*1e3,Ve=(z.z+16.16)*1e3;for(let Ue of[0,.17,.33,.5,.71]){let Ze=r(Ee,(F.x+16.16)*1e3,Ue),We=r(Ve,(F.z+16.16)*1e3,Ue),Je=K(Ze,We)+.0055*(1-Ue);fe=Math.max(fe,(Je-r(z.y,F.y,Ue))/(1-Ue))}for(let Ue of[-1,0,1])for(let Ze of[-1,0,1]){let We=vr.get(Math.floor(Ee/A)+Ue+":"+(Math.floor(Ve/A)+Ze));if(We)for(let Je of We.b){if(!Je.extent){let lt=1/0,Vt=-1/0,Mt=1/0,Zt=-1/0,gt=0;for(let jt=1;jt<Je.length;jt+=2)lt=Math.min(lt,Je[jt]),Vt=Math.max(Vt,Je[jt]),Mt=Math.min(Mt,Je[jt+1]),Zt=Math.max(Zt,Je[jt+1]),gt+=K(Je[jt],Je[jt+1]);Je.extent=[lt,Vt,Mt,Zt,gt*2/(Je.length-1)+Je[0]*.001075+.004]}let[dt,Ot,Ct,Vn,Ke]=Je.extent;if(Ke<z.y)continue;let tt=Math.max(0,dt-Ee,Ee-Ot),Ge=Math.max(0,Ct-Ve,Ve-Vn),at=1-ui.smoothstep(Math.sqrt(tt*tt+Ge*Ge),1,24);fe=Math.max(fe,(Ke-z.y)*at)}}return Mr=te?fe:r(Mr,fe,1-Math.exp(-J*(fe>Mr?15:5))),z.y+=Mr,Math.abs(Mr-fe)}function Nd(z){requestAnimationFrame(Nd);let F=Math.min(.05,(z-Zd)/1e3);if(Zd=z,Z&&Ch(F),!Qt||!Z&&!V)return;let J=Dt;Z&&Yr>0?Yr-=F:Z&&i("loading").hidden&&(q=Math.min(nn,q+F*26.21875/600*Number(i("speed").value)),q>=nn&&ji(),jc());let te=L==="fly",fe={...Dt,yaw:Dt.yaw+ti,pitch:n(Dt.pitch+It,.185,1.55),dist:Dt.dist*Kt,ox:0,oy:Fe+(te?yt?.108:.16:0)},Ee=!Et;Et||(Et={...fe,center:fe.center.clone()});let Ve=1-Math.exp(-F*7);te&&Yr<=0?Et.center.copy(fe.center):Et.center.lerp(fe.center,Ve),!Ee&&te&&Yr<=0&&J!==Dt&&(Et.yaw+=mn(Dt.yaw-J.yaw),Et.pitch+=fe.pitch-n(J.pitch+It,.185,1.55),Et.dist+=(Dt.dist-J.dist)*Kt),Et.yaw+=mn(fe.yaw-Et.yaw)*Ve;let Ue=Et.center.distanceTo(fe.center)+Math.abs(mn(fe.yaw-Et.yaw));for(let Ct of["pitch","dist","ox","oy"])Et[Ct]=r(Et[Ct],fe[Ct],Ve),Ue+=Math.abs(fe[Ct]-Et[Ct]);let{yaw:Ze,pitch:We,dist:Je,center:dt}=Et;yn.position.setFromSphericalCoords(Je,s/2-We,Ze).add(dt),te&&Je<.45?Ue+=Uh(yn.position,dt,F,Ee):Mr=0,yn.lookAt(dt),yn.updateMatrixWorld(),yn.projectionMatrix.elements[8]=-Et.ox,yn.projectionMatrix.elements[9]=Et.oy,Jt.fog.near=Je*.66,Jt.fog.far=Je*2.7+1.71,Wc();let Ot=Bt(dt,Je);if(Ot&&!i("loading").hidden){V=!0;return}ka(Je),Nh(),(Xe!==q&&(!Z||z-Dd>45)||C!==L+Z+_+O||I)&&(Dd=z,ee(),Xe=q,C=L+Z+_+O,I=!1),V=Ot||Ue>25e-6,!Ot&&!i("loading").hidden&&(i("loading").hidden=!0)}document.addEventListener("visibilitychange",()=>{document.hidden&&ji()}),window.onresize=zd,he(),zd(),new ResizeObserver(()=>{Qt&&xr()}).observe(document.querySelector("footer")),Promise.all([...u.map(En),Xr,h]).then(()=>{u=null,Fa(),Qe(),ka.relief(mr,Tt),Tt.clear(),Qt=!0,Yi=Ld(),ni=Vu(26.21875,yr,T,x,K);let z=Number(new URLSearchParams(location.hash.slice(1)).get("mi")??0);jr(isFinite(z)?z:26.013),requestAnimationFrame(Nd)}).catch(()=>{i("loading").textContent="Terrain could not load. Reload to retry."})})().catch(i=>{let e=document.getElementById("loading");e&&(e.hidden=!1,e.textContent="Map unavailable. Reload to retry."),console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
