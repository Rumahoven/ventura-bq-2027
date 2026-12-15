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
(()=>{var Kh=0,Sl=1,jh=2;var ra=1,Qh=2,bi=3,Li=0,Rn=1,zt=2,Mi=0,_s=1,wl=2,Tl=3,Al=4,eu=5,ji=100,tu=101,nu=102,iu=103,su=104,ru=200,au=201,ou=202,cu=203,no=204,io=205,lu=206,hu=207,uu=208,fu=209,du=210,pu=211,mu=212,xu=213,gu=214,To=0,Ao=1,Eo=2,ys=3,Co=4,Ro=5,Io=6,Po=7,Do=0,vu=1,_u=2,ki=0,yu=1,bu=2,Mu=3,Su=4,wu=5,Tu=6,Au=7;var El=300,Ts=301,As=302,ur=303,Lo=304,aa=306,tr=1e3,vi=1001,so=1002,Dn=1003,Eu=1004;var oa=1005;var Bt=1006,Uo=1007;var $n=1008;var Gn=1009,Cl=1010,Rl=1011,fr=1012,No=1013,Si=1014,oi=1015,Jn=1016,Fo=1017,Oo=1018,dr=1020,Il=35902,Pl=35899,Dl=1021,Ll=1022,Un=1023,nr=1026,pr=1027,wi=1028,Bo=1029,zo=1030,ko=1031;var Vo=1033,ca=33776,la=33777,ha=33778,ua=33779,Go=35840,Ho=35841,Wo=35842,Xo=35843,qo=36196,Yo=37492,Zo=37496,$o=37808,Jo=37809,Ko=37810,jo=37811,Qo=37812,ec=37813,tc=37814,nc=37815,ic=37816,sc=37817,rc=37818,ac=37819,oc=37820,cc=37821,lc=36492,hc=36494,uc=36495,fc=36283,dc=36284,pc=36285,mc=36286;var Fr=2300,ro=2301,to=2302,fl=2400,dl=2401,pl=2402;var Cu=3200,Ru=3201;var xc=0,Iu=1,Hn="",pn="srgb",Ui="srgb-linear",Or="linear",At="srgb";var vs=7680;var ml=519,Pu=512,Du=513,Lu=514,Ul=515,Uu=516,Nu=517,Fu=518,Ou=519,xl=35044,Nl=35048;var Fl="300 es",ri=2e3,Br=2001;function Ol(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=zr("canvas");return i.style.display="block",i}var Ah={},ir=null;function Bl(...i){let e="THREE."+i.shift();ir?ir("log",e,...i):console.log(e,...i)}function ot(...i){let e="THREE."+i.shift();ir?ir("warn",e,...i):console.warn(e,...i)}function dt(...i){let e="THREE."+i.shift();ir?ir("error",e,...i):console.error(e,...i)}function sr(...i){let e=i.join(" ");e in Ah||(Ah[e]=!0,ot(...i))}function zu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eh=1234567,Ur=Math.PI/180,rr=180/Math.PI;function mr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function zl(i,e){return(i%e+e)%e}function ud(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fd(i,e,t){return i!==e?(t-i)/(e-i):0}function Nr(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return Nr(i,e,1-Math.exp(-t*n))}function pd(i,e=1){return e-Math.abs(zl(i,e*2)-e)}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vd(i,e){return i+Math.random()*(e-i)}function _d(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(Eh=i);let e=Eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bd(i){return i*Ur}function Md(i){return i*rr}function Sd(i){return(i&i-1)===0&&i!==0}function wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ad(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*h,o*l);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ci={DEG2RAD:Ur,RAD2DEG:rr,generateUUID:mr,clamp:pt,euclideanModulo:zl,mapLinear:ud,inverseLerp:fd,lerp:Nr,damp:dd,pingpong:pd,smoothstep:md,smootherstep:xd,randInt:gd,randFloat:vd,randFloatSpread:_d,seededRandom:yd,degToRad:bd,radToDeg:Md,isPowerOfTwo:Sd,ceilPowerOfTwo:wd,floorPowerOfTwo:Td,setQuaternionFromProperEuler:Ad,normalize:En,denormalize:Qs},ht=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o>=1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(f!==g||c!==u||l!==d||h!==m){let x=c*u+l*d+h*m+f*g;x<0&&(u=-u,d=-d,m=-m,g=-g,x=-x);let p=1-o;if(x<.9995){let S=Math.acos(x),b=Math.sin(S);p=Math.sin(p*S)/b,o=Math.sin(o*S)/b,c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+g*o}else{c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+g*o;let S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+c*d-l*u,e[t+1]=c*m+h*u+l*f-o*d,e[t+2]=l*m+h*d+o*u-c*f,e[t+3]=h*m-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new Z,Ch=new Fi,ut=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],S=s[1],b=s[4],y=s[7],T=s[2],M=s[5],P=s[8];return r[0]=a*g+o*S+c*T,r[3]=a*x+o*b+c*M,r[6]=a*p+o*y+c*P,r[1]=l*g+h*S+f*T,r[4]=l*x+h*b+f*M,r[7]=l*p+h*y+f*P,r[2]=u*g+d*S+m*T,r[5]=u*x+d*b+m*M,r[8]=u*p+d*y+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=f*g,e[1]=(s*l-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=u*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new ut,Rh=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){let i={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ui]:{primaries:e,whitePoint:n,transfer:Or,toXYZ:Rh,fromXYZ:Ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Rh,fromXYZ:Ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var yt=Ed();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=zr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cd=0,ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var Rd=0,Yc=new Z,sn=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,s=vi,r=Bt,a=$n,o=Un,c=Gn,l=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=mr(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=El;sn.DEFAULT_ANISOTROPY=1;var Xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,T=(p+1)/2,M=(h+u)/4,P=(f+g)/4,E=(m+x)/4;return b>y&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=P/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=P/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-m)*(x-m)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(f-g)/S,this.z=(u-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new sn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Na.subVectors(this.max,Er),Vs.subVectors(e.a,Er),Gs.subVectors(e.b,Er),Hs.subVectors(e.c,Er),Xi.subVectors(Gs,Vs),qi.subVectors(Hs,Gs),ps.subVectors(Vs,Hs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ps.z,ps.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ps.z,0,-ps.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ps.y,ps.x,0];return!Zc(t,Vs,Gs,Hs,Na)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,Vs,Gs,Hs,Na))?!1:(Fa.crossVectors(Xi,qi),t=[Fa.x,Fa.y,Fa.z],Zc(t,Vs,Gs,Hs,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ni=new Z,Ua=new _i,Vs=new Z,Gs=new Z,Hs=new Z,Xi=new Z,qi=new Z,ps=new Z,Er=new Z,Na=new Z,Fa=new Z,ms=new Z;function Zc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Id=new _i,Cr=new Z,$c=new Z,yi=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add($c)),this.expandByPoint(Cr.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ei=new Z,Jc=new Z,Oa=new Z,Yi=new Z,Kc=new Z,Ba=new Z,jc=new Z,lo=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jc.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Oa),o=Yi.dot(this.direction),c=-Yi.dot(Oa),l=Yi.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jc).addScaledVector(Oa,u),d}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){Kc.subVectors(t,e),Ba.subVectors(n,e),jc.crossVectors(Kc,Ba);let a=this.direction.dot(jc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,e);let c=o*this.direction.dot(Ba.crossVectors(Yi,Ba));if(c<0)return null;let l=o*this.direction.dot(Kc.cross(Yi));if(l<0||c+l>a)return null;let h=-o*Yi.dot(jc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,m,g,x)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,m,g,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,g=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,m=l*h,g=l*f;t[0]=u+g*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=g+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,m=l*h,g=l*f;t[0]=u-g*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,g=o*f;t[0]=c*h,t[4]=m*l-d,t[8]=u*l+g,t[1]=c*f,t[5]=g*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,m=o*c,g=o*l;t[0]=c*h,t[4]=g-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+m,t[10]=u-g*f}else if(e.order==="XZY"){let u=a*c,d=a*l,m=o*c,g=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+g,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Dd)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Zi.crossVectors(n,On),Zi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Zi.crossVectors(n,On)),Zi.normalize(),za.crossVectors(On,Zi),s[0]=Zi.x,s[4]=za.x,s[8]=On.x,s[1]=Zi.y,s[5]=za.y,s[9]=On.y,s[2]=Zi.z,s[6]=za.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],S=n[3],b=n[7],y=n[11],T=n[15],M=s[0],P=s[4],E=s[8],_=s[12],v=s[1],R=s[5],I=s[9],U=s[13],N=s[2],B=s[6],G=s[10],j=s[14],z=s[3],se=s[7],ne=s[11],fe=s[15];return r[0]=a*M+o*v+c*N+l*z,r[4]=a*P+o*R+c*B+l*se,r[8]=a*E+o*I+c*G+l*ne,r[12]=a*_+o*U+c*j+l*fe,r[1]=h*M+f*v+u*N+d*z,r[5]=h*P+f*R+u*B+d*se,r[9]=h*E+f*I+u*G+d*ne,r[13]=h*_+f*U+u*j+d*fe,r[2]=m*M+g*v+x*N+p*z,r[6]=m*P+g*R+x*B+p*se,r[10]=m*E+g*I+x*G+p*ne,r[14]=m*_+g*U+x*j+p*fe,r[3]=S*M+b*v+y*N+T*z,r[7]=S*P+b*R+y*B+T*se,r[11]=S*E+b*I+y*G+T*ne,r[15]=S*_+b*U+y*j+T*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*d-n*c*d)+g*(+t*c*d-t*l*u+r*a*u-s*a*d+s*l*h-r*c*h)+x*(+t*l*f-t*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*f+t*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],S=f*x*l-g*u*l+g*c*d-o*x*d-f*c*p+o*u*p,b=m*u*l-h*x*l-m*c*d+a*x*d+h*c*p-a*u*p,y=h*g*l-m*f*l+m*o*d-a*g*d-h*o*p+a*f*p,T=m*f*c-h*g*c-m*o*u+a*g*u+h*o*x-a*f*x,M=t*S+n*b+s*y+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/M;return e[0]=S*P,e[1]=(g*u*r-f*x*r-g*s*d+n*x*d+f*s*p-n*u*p)*P,e[2]=(o*x*r-g*c*r+g*s*l-n*x*l-o*s*p+n*c*p)*P,e[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*d-n*c*d)*P,e[4]=b*P,e[5]=(h*x*r-m*u*r+m*s*d-t*x*d-h*s*p+t*u*p)*P,e[6]=(m*c*r-a*x*r-m*s*l+t*x*l+a*s*p-t*c*p)*P,e[7]=(a*u*r-h*c*r+h*s*l-t*u*l-a*s*d+t*c*d)*P,e[8]=y*P,e[9]=(m*f*r-h*g*r-m*n*d+t*g*d+h*n*p-t*f*p)*P,e[10]=(a*g*r-m*o*r+m*n*l-t*g*l-a*n*p+t*o*p)*P,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*d-t*o*d)*P,e[12]=T*P,e[13]=(h*g*s-m*f*s+m*n*u-t*g*u-h*n*x+t*f*x)*P,e[14]=(m*o*s-a*g*s-m*n*c+t*g*c+a*n*x-t*o*x)*P,e[15]=(a*f*s-h*o*s+h*n*c-t*f*c-a*n*u+t*o*u)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,g=a*h,x=a*f,p=o*f,S=c*l,b=c*h,y=c*f,T=n.x,M=n.y,P=n.z;return s[0]=(1-(g+p))*T,s[1]=(d+y)*T,s[2]=(m-b)*T,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(u+p))*M,s[6]=(x+S)*M,s[7]=0,s[8]=(m+b)*P,s[9]=(x-S)*P,s[10]=(1-(u+g))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),o=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let l=1/r,h=1/a,f=1/o;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,t.setFromRotationMatrix(ii),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ri,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(c)m=r/(a-r),g=a*r/(a-r);else if(o===ri)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Br)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,g;if(c)m=1/(a-r),g=a/(a-r);else if(o===ri)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Br)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new Z,ii=new Et,Pd=new Z(0,0,0),Dd=new Z(1,1,1),Zi=new Z,za=new Z,On=new Z,Ph=new Et,Dh=new Fi,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ld=0,Lh=new Z,Xs=new Fi,Ci=new Et,ka=new Z,Rr=new Z,Ud=new Z,Nd=new Fi,Uh=new Z(1,0,0),Nh=new Z(0,1,0),Fh=new Z(0,0,1),Oh={type:"added"},Fd={type:"removed"},qs={type:"childadded",child:null},Qc={type:"childremoved",child:null},Ht=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new Yn,n=new Fi,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new ut}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Rr,ka,this.up):Ci.lookAt(ka,Rr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),qs.child=e,this.dispatchEvent(qs),qs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new Z(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new Z,Ri=new Z,el=new Z,Ii=new Z,Ys=new Z,Zs=new Z,Bh=new Z,tl=new Z,nl=new Z,il=new Z,sl=new Xt,rl=new Xt,al=new Xt,Ki=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ri.subVectors(n,t),el.subVectors(e,t);let a=si.dot(si),o=si.dot(Ri),c=si.dot(el),l=Ri.dot(Ri),h=Ri.dot(el),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(a,Ii.y),c.addScaledVector(o,Ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,n),al.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ri.subVectors(e,t),si.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),si.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),Zs.subVectors(r,n),tl.subVectors(e,n);let c=Ys.dot(tl),l=Zs.dot(tl);if(c<=0&&l<=0)return t.copy(n);nl.subVectors(e,s);let h=Ys.dot(nl),f=Zs.dot(nl);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ys,a);il.subVectors(e,r);let d=Ys.dot(il),m=Zs.dot(il);if(m>=0&&d<=m)return t.copy(r);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Zs,o);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return Bh.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Bh,o);let p=1/(x+g+u);return a=g*p,o=u*p,t.copy(n).addScaledVector(Ys,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Va={h:0,s:0,l:0};function ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=zl(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ol(a,r,e+1/3),this.g=ol(a,r,e),this.b=ol(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return yt.workingToColorSpace(gn.copy(this),e),Math.round(pt(gn.r*255,0,255))*65536+Math.round(pt(gn.g*255,0,255))*256+Math.round(pt(gn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=pn){yt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Va);let n=Nr($i.h,Va.h,t),s=Nr($i.s,Va.s,t),r=Nr($i.l,Va.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Je;Je.NAMES=ku;var Od=0,Oi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=_s,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gr=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pi=Bd();function Bd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function zd(i){Math.abs(i)>65504&&ot("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),Pi.floatView[0]=i;let e=Pi.uint32View[0],t=e>>23&511;return Pi.baseTable[t]+((e&8388607)>>Pi.shiftTable[t])}function kd(i){let e=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[e]+(i&1023)]+Pi.exponentTable[e],Pi.floatView[0]}var bs=class{static toHalfFloat(e){return zd(e)}static fromHalfFloat(e){return kd(e)}},en=new Z,Ga=new ht,Vd=0,yn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=En(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}};var Hr=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tn=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gd=0,qn=new Et,cl=new Ht,$s=new Z,Bn=new _i,Ir=new _i,un=new Z,kn=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ol(e)?Wr:Hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Bn.min,Ir.min),Bn.expandByPoint(un),un.addVectors(Bn.max,Ir.max),Bn.expandByPoint(un)):(Bn.expandByPoint(Ir.min),Bn.expandByPoint(Ir.max))}Bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)un.fromBufferAttribute(o,l),c&&($s.fromBufferAttribute(e,l),un.add($s)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new Z,c[E]=new Z;let l=new Z,h=new Z,f=new Z,u=new ht,d=new ht,m=new ht,g=new Z,x=new Z;function p(E,_,v){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,v),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,_),m.fromBufferAttribute(r,v),h.sub(l),f.sub(l),d.sub(u),m.sub(u);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(R),x.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),o[E].add(g),o[_].add(g),o[v].add(g),c[E].add(x),c[_].add(x),c[v].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,_=S.length;E<_;++E){let v=S[E],R=v.start,I=v.count;for(let U=R,N=R+I;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new Z,y=new Z,T=new Z,M=new Z;function P(E){T.fromBufferAttribute(s,E),M.copy(T);let _=o[E];b.copy(_),b.sub(T.multiplyScalar(T.dot(_))).normalize(),y.crossVectors(M,_);let R=y.dot(c[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,R)}for(let E=0,_=S.length;E<_;++E){let v=S[E],R=v.start,I=v.count;for(let U=R,N=R+I;U<N;U+=3)P(e.getX(U+0)),P(e.getX(U+1)),P(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,c=new Z,l=new Z,h=new Z,f=new Z;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),g=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let g=0,x=c.length;g<x;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*h;for(let p=0;p<h;p++)u[m++]=l[d++]}return new yn(u,h,f)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new Et,xs=new lo,Ha=new yi,kh=new Z,Wa=new Z,Xa=new Z,qa=new Z,ll=new Z,Ya=new Z,Vh=new Z,Za=new Z,rn=class extends Ht{constructor(e=new kn,t=new Gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ya.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(ll.fromBufferAttribute(f,e),a?Ya.addScaledVector(ll,h):Ya.addScaledVector(ll.sub(t),h))}t.add(Ya)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(Ha.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ha,kh)===null||xs.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(zh.copy(r).invert(),xs.copy(e.ray).applyMatrix4(zh),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,T=b;y<T;y+=3){let M=o.getX(y),P=o.getX(y+1),E=o.getX(y+2);s=$a(this,p,e,n,l,h,f,M,P,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let S=o.getX(x),b=o.getX(x+1),y=o.getX(x+2);s=$a(this,a,e,n,l,h,f,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,T=b;y<T;y+=3){let M=y,P=y+1,E=y+2;s=$a(this,p,e,n,l,h,f,M,P,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let S=x,b=x+1,y=x+2;s=$a(this,a,e,n,l,h,f,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Hd(i,e,t,n,s,r,a,o){let c;if(e.side===Rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Li,o),c===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Za);return l<t.near||l>t.far?null:{distance:l,point:Za.clone(),object:i}}function $a(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Wa),i.getVertexPosition(c,Xa),i.getVertexPosition(l,qa);let h=Hd(i,e,t,n,Wa,Xa,qa,Vh);if(h){let f=new Z;Ki.getBarycoord(Vh,Wa,Xa,qa,f),s&&(h.uv=Ki.getInterpolatedAttribute(s,o,c,l,f,new ht)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,o,c,l,f,new ht)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,c,l,f,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new Z,materialIndex:0};Ki.getNormal(Wa,Xa,qa,u.normal),h.face=u,h.barycoord=f}return h}var or=class i extends kn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(h,3)),this.setAttribute("uv",new tn(f,2));function m(g,x,p,S,b,y,T,M,P,E,_){let v=y/P,R=T/E,I=y/2,U=T/2,N=M/2,B=P+1,G=E+1,j=0,z=0,se=new Z;for(let ne=0;ne<G;ne++){let fe=ne*R-U;for(let ze=0;ze<B;ze++){let Ke=ze*v-I;se[g]=Ke*S,se[x]=fe*b,se[p]=N,l.push(se.x,se.y,se.z),se[g]=0,se[x]=0,se[p]=M>0?1:-1,h.push(se.x,se.y,se.z),f.push(ze/P),f.push(1-ne/E),j+=1}}for(let ne=0;ne<E;ne++)for(let fe=0;fe<P;fe++){let ze=u+fe+B*ne,Ke=u+fe+B*(ne+1),Xe=u+(fe+1)+B*(ne+1),tt=u+(fe+1)+B*ne;c.push(ze,Ke,tt),c.push(Ke,Xe,tt),z+=6}o.addGroup(d,z,_),d+=z,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Wd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Vu={clone:Es,merge:Mn},Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xr=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new Z,Gh=new ht,Hh=new ht,vn=class extends Xr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Gh,Hh),t.subVectors(Hh,Gh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,Ks=1,ho=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Js,Ks,e,t);s.layers=this.layers,this.add(s);let r=new vn(Js,Ks,e,t);r.layers=this.layers,this.add(r);let a=new vn(Js,Ks,e,t);a.layers=this.layers,this.add(a);let o=new vn(Js,Ks,e,t);o.layers=this.layers,this.add(o);let c=new vn(Js,Ks,e,t);c.layers=this.layers,this.add(c);let l=new vn(Js,Ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qr=class extends sn{constructor(e=[],t=Ts,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uo=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Mi});r.uniforms.tEquirect.value=t;let a=new rn(s,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=Bt),new ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},_n=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yd={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Yr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zr=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var bn=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Dn,h=Dn,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new Et,Wh=new Et,Ja=[],Xh=new _i,Zd=new Et,Pr=new rn,Dr=new yi,Zn=class extends rn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Xh.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(Xh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Dr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Wh.multiplyMatrices(n,js),Pr.matrixWorld=Wh,Pr.raycast(e,Ja);for(let a=0,o=Ja.length;a<o;a++){let c=Ja[a];c.instanceId=r,c.object=this,t.push(c)}Ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(s*this.count),s,this.count,wi,oi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hl=new Z,$d=new Z,Jd=new ut,gi=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hl.subVectors(n,t).cross($d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jd.getNormalMatrix(e),s=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new yi,Kd=new ht(.5,.5),Ka=new Z,Qi=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,p-m,T-S).normalize(),s[1].setComponents(l+a,d+h,p+m,T+S).normalize(),s[2].setComponents(l+o,d+f,p+g,T+b).normalize(),s[3].setComponents(l-o,d-f,p-g,T-b).normalize(),n)s[4].setComponents(c,u,x,y).normalize(),s[5].setComponents(l-c,d-u,p-x,T-y).normalize();else if(s[4].setComponents(l-c,d-u,p-x,T-y).normalize(),t===ri)s[5].setComponents(l+c,d+u,p+x,T+y).normalize();else if(t===Br)s[5].setComponents(c,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Kd.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ai=class extends sn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ms=class extends sn{constructor(e,t,n=Si,s,r,a,o=Dn,c=Dn,l,h=nr,f=1){if(h!==nr&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};function jd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Gu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=ip(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,f=c;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>f&&(f=m)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Kr(r,a,t,o,c,l,0),a}function Gu(i,e,t,n,s){let r;if(s===pp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=qh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=qh(a/n|0,i[a],i[a+1],r);return r&&lr(r,r.next)&&(Qr(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Kr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?ep(i,n,s,r):Qd(i)){e.push(c.i,i.i,l.i),Qr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=tp(Ss(i),e),Kr(i,e,t,n,s,r,2)):a===2&&np(i,e,t,n,s,r):Kr(Ss(i),e,t,n,s,r,1);break}}}function Qd(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Lr(s,o,r,c,a,l,m.x,m.y)&&Wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ep(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),m=Math.min(h,f,u),g=Math.max(o,c,l),x=Math.max(h,f,u),p=gl(d,m,e,t,n),S=gl(g,x,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=S;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&Lr(o,h,c,f,l,u,b.x,b.y)&&Wt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&Lr(o,h,c,f,l,u,y.x,y.y)&&Wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&Lr(o,h,c,f,l,u,b.x,b.y)&&Wt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&Lr(o,h,c,f,l,u,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!lr(n,s)&&Wu(n,t,t.next,s)&&jr(n,s)&&jr(s,n)&&(e.push(n.i,t.i,s.i),Qr(t),Qr(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function np(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&up(a,o)){let c=Xu(a,o);a=Ss(a,a.next),c=Ss(c,c.next),Kr(a,e,t,n,s,r,0),Kr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ip(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Gu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(hp(l))}s.sort(sp);for(let r=0;r<s.length;r++)t=rp(s[r],t);return t}function sp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rp(i,e){let t=ap(i,e);if(!t)return e;let n=Xu(t,i);return Ss(n,n.next),Ss(t,t.next)}function ap(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(lr(i,t))return t;do{if(lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Hu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);jr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&op(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function op(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function cp(i,e,t,n){let s=i;do s.z===0&&(s.z=gl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lp(s)}function lp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function gl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Lr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Hu(i,e,t,n,s,r,a,o)}function up(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fp(i,e)&&(jr(i,e)&&jr(e,i)&&dp(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||lr(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lr(i,e){return i.x===e.x&&i.y===e.y}function Wu(i,e,t,n){let s=Qa(Wt(i,e,t)),r=Qa(Wt(i,e,n)),a=Qa(Wt(t,n,i)),o=Qa(Wt(t,n,e));return!!(s!==r&&a!==o||s===0&&ja(i,t,e)||r===0&&ja(i,n,e)||a===0&&ja(t,i,n)||o===0&&ja(t,e,n))}function ja(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qa(i){return i>0?1:i<0?-1:0}function fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jr(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function dp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xu(i,e){let t=vl(i.i,i.x,i.y),n=vl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qh(i,e,t,n){let s=vl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _l=class{static triangulate(e,t,n=2){return jd(e,t,n)}},hr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yh(e),Zh(n,e);let a=e.length;t.forEach(Yh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Zh(n,t[c]);let o=_l.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Yh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bi=class i extends kn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let S=p*u-a;for(let b=0;b<l;b++){let y=b*f-r;m.push(y,-S,0),g.push(0,0,1),x.push(b/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let b=S+l*p,y=S+l*(p+1),T=S+1+l*(p+1),M=S+1+l*p;d.push(b,y,M),d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(g,3)),this.setAttribute("uv",new tn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zi=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cn=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fo=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},po=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function eo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mo=class extends ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dl:r=e,o=2*t-n;break;case pl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dl:a=e,c=2*n-t;break;case pl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),g=m*m,x=g*m,p=-u*x+2*u*g-u*m,S=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*m+1,b=(-1-d)*x+(1.5+d)*g+.5*m,y=d*x-d*g;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+S*a[l+T]+b*a[c+T]+y*a[f+T];return r}},xo=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},go=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eo(t,this.TimeBufferType),this.values=eo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:eo(e.times,Array),values:eo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case ro:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){dt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&mp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let g=t[f+m];if(g!==t[u+m]||g!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=ro;var es=class extends Vn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Fr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="color";var _o=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="number";var yo=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Fi.slerpFlat(r,0,a,l-o,a,l,c);return r}},ea=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Vn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="vector";var Mo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qu=new Mo,So=class{constructor(e){this.manager=e!==void 0?e:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},na=class extends ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ul=new Et,$h=new Z,Jh=new Z,yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$h.setFromMatrixPosition(e.matrixWorld),t.position.copy($h),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ia=class extends Xr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bl=class extends yl{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new bl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wo=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vl="\\[\\]\\.:\\/",xp=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",gp="[^"+Vl.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",Gl),_p=/(WCOD+)?/.source.replace("WCOD",gp),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),Mp=new RegExp("^"+vp+_p+yp+bp+"$"),Sp=["material","materials","bones","map"],Ml=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(e){let t=Mp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Ml;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);function Hl(i,e,t,n){let s=wp(n);switch(t){case Dl:return i*e;case wi:return i*e/s.components*s.byteLength;case Bo:return i*e/s.components*s.byteLength;case zo:return i*e*2/s.components*s.byteLength;case ko:return i*e*2/s.components*s.byteLength;case Ll:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case Vo:return i*e*4/s.components*s.byteLength;case ca:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Go:case Wo:return Math.max(i,8)*Math.max(e,8)/2;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lc:case hc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wp(i){switch(i){case Gn:case Cl:return{byteLength:1,components:1};case fr:case Rl:case Jn:return{byteLength:2,components:1};case Fo:case Oo:return{byteLength:2,components:4};case Si:case No:case oi:return{byteLength:4,components:1};case Il:case Pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function xf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ap(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],g=f[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let g=f[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`uniform sampler2D dfgLUT;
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
}`,A0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,um=`float getShadowMask() {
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
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,Um=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,$m=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,Km=`#define STANDARD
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
}`,jm=`#define TOON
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
}`,Qm=`#define TOON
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
}`,ex=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,sx=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Ep,alphahash_pars_fragment:Cp,alphamap_fragment:Rp,alphamap_pars_fragment:Ip,alphatest_fragment:Pp,alphatest_pars_fragment:Dp,aomap_fragment:Lp,aomap_pars_fragment:Up,batching_pars_vertex:Np,batching_vertex:Fp,begin_vertex:Op,beginnormal_vertex:Bp,bsdfs:zp,iridescence_fragment:kp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:Zp,color_vertex:$p,common:Jp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:e0,emissivemap_fragment:t0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:a0,envmap_pars_fragment:o0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:_0,envmap_vertex:l0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:f0,fog_pars_fragment:d0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:g0,lights_pars_begin:v0,lights_toon_fragment:y0,lights_toon_pars_fragment:b0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:E0,lights_fragment_end:C0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:D0,map_fragment:L0,map_pars_fragment:U0,map_particle_fragment:N0,map_particle_pars_fragment:F0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:B0,morphinstance_vertex:z0,morphcolor_vertex:k0,morphnormal_vertex:V0,morphtarget_pars_vertex:G0,morphtarget_vertex:H0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:Q0,opaque_fragment:em,packing:tm,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:rm,roughnessmap_fragment:am,roughnessmap_pars_fragment:om,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:lm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:fm,skinning_pars_vertex:dm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:xm,specularmap_pars_fragment:gm,tonemapping_fragment:vm,tonemapping_pars_fragment:_m,transmission_fragment:ym,transmission_pars_fragment:bm,uv_pars_fragment:Mm,uv_pars_vertex:Sm,uv_vertex:wm,worldpos_vertex:Tm,background_vert:Am,background_frag:Em,backgroundCube_vert:Cm,backgroundCube_frag:Rm,cube_vert:Im,cube_frag:Pm,depth_vert:Dm,depth_frag:Lm,distanceRGBA_vert:Um,distanceRGBA_frag:Nm,equirect_vert:Fm,equirect_frag:Om,linedashed_vert:Bm,linedashed_frag:zm,meshbasic_vert:km,meshbasic_frag:Vm,meshlambert_vert:Gm,meshlambert_frag:Hm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:Zm,meshphong_frag:$m,meshphysical_vert:Jm,meshphysical_frag:Km,meshtoon_vert:jm,meshtoon_frag:Qm,points_vert:ex,points_frag:tx,shadow_vert:nx,shadow_frag:ix,sprite_vert:sx,sprite_frag:rx},Se={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Ti={basic:{uniforms:Mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Mn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Mn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Je(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Mn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Mn([Se.points,Se.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Mn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Mn([Se.common,Se.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Mn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Mn([Se.sprite,Se.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Mn([Se.common,Se.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Mn([Se.lights,Se.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ti.physical={uniforms:Mn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var gc={r:0,b:0,g:0},Cs=new Yn,ax=new Et;function ox(i,e,t,n,s,r,a){let o=new Je(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function m(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function g(b){let y=!1,T=m(b);T===null?p(o,c):T&&T.isColor&&(p(T,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,y){let T=m(y);T&&(T.isCubeTexture||T.mapping===aa)?(h===void 0&&(h=new rn(new or(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Es(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(y.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(Cs)),h.material.toneMapped=yt.getTransfer(T.colorSpace)!==At,(f!==T||u!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new rn(new Bi(2,2),new Ln({name:"BackgroundMaterial",uniforms:Es(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=yt.getTransfer(T.colorSpace)!==At,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=T,u=T.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(gc,kl(i)),n.buffers.color.setClear(gc.r,gc.g,gc.b,y,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:g,addToRenderList:x,dispose:S}}function cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(v,R,I,U,N){let B=!1,G=f(U,I,R);r!==G&&(r=G,l(r.object)),B=d(v,U,I,N),B&&m(v,U,I,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(v,R,I,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,R,I){let U=I.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let B=N[R.id];B===void 0&&(B={},N[R.id]=B);let G=B[U];return G===void 0&&(G=u(c()),B[U]=G),G}function u(v){let R=[],I=[],U=[];for(let N=0;N<t;N++)R[N]=0,I[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:U,object:v,attributes:{},index:null}}function d(v,R,I,U){let N=r.attributes,B=R.attributes,G=0,j=I.getAttributes();for(let z in j)if(j[z].location>=0){let ne=N[z],fe=B[z];if(fe===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(fe=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(fe=v.instanceColor)),ne===void 0||ne.attribute!==fe||fe&&ne.data!==fe.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function m(v,R,I,U){let N={},B=R.attributes,G=0,j=I.getAttributes();for(let z in j)if(j[z].location>=0){let ne=B[z];ne===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));let fe={};fe.attribute=ne,ne&&ne.data&&(fe.data=ne.data),N[z]=fe,G++}r.attributes=N,r.attributesNum=G,r.index=U}function g(){let v=r.newAttributes;for(let R=0,I=v.length;R<I;R++)v[R]=0}function x(v){p(v,0)}function p(v,R){let I=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;I[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),N[v]!==R&&(i.vertexAttribDivisor(v,R),N[v]=R)}function S(){let v=r.newAttributes,R=r.enabledAttributes;for(let I=0,U=R.length;I<U;I++)R[I]!==v[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function b(v,R,I,U,N,B,G){G===!0?i.vertexAttribIPointer(v,R,I,N,B):i.vertexAttribPointer(v,R,I,U,N,B)}function y(v,R,I,U){g();let N=U.attributes,B=I.getAttributes(),G=R.defaultAttributeValues;for(let j in B){let z=B[j];if(z.location>=0){let se=N[j];if(se===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(se=v.instanceColor)),se!==void 0){let ne=se.normalized,fe=se.itemSize,ze=e.get(se);if(ze===void 0)continue;let Ke=ze.buffer,Xe=ze.type,tt=ze.bytesPerElement,q=Xe===i.INT||Xe===i.UNSIGNED_INT||se.gpuType===No;if(se.isInterleavedBufferAttribute){let ee=se.data,me=ee.stride,we=se.offset;if(ee.isInstancedInterleavedBuffer){for(let ye=0;ye<z.locationSize;ye++)p(z.location+ye,ee.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<z.locationSize;ye++)x(z.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let ye=0;ye<z.locationSize;ye++)b(z.location+ye,fe/z.locationSize,Xe,ne,me*tt,(we+fe/z.locationSize*ye)*tt,q)}else{if(se.isInstancedBufferAttribute){for(let ee=0;ee<z.locationSize;ee++)p(z.location+ee,se.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ee=0;ee<z.locationSize;ee++)x(z.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let ee=0;ee<z.locationSize;ee++)b(z.location+ee,fe/z.locationSize,Xe,ne,fe*tt,fe/z.locationSize*ee*tt,q)}}else if(G!==void 0){let ne=G[j];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(z.location,ne);break;case 3:i.vertexAttrib3fv(z.location,ne);break;case 4:i.vertexAttrib4fv(z.location,ne);break;default:i.vertexAttrib1fv(z.location,ne)}}}}S()}function T(){E();for(let v in n){let R=n[v];for(let I in R){let U=R[I];for(let N in U)h(U[N].object),delete U[N];delete R[I]}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let I in R){let U=R[I];for(let N in U)h(U[N].object),delete U[N];delete R[I]}delete n[v.id]}function P(v){for(let R in n){let I=n[R];if(I[v.id]===void 0)continue;let U=I[v.id];for(let N in U)h(U[N].object),delete U[N];delete I[v.id]}}function E(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function lx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g]*u[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function hx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Un&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let E=P===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Gn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==oi&&!E)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:T,maxSamples:M}}function ux(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gi,o=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let S=r?0:n,b=S*4,y=p.clippingState||null;c.value=y,y=h(m,u,b,d);for(let T=0;T!==b;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=d+g*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,y=d;b!==g;++b,y+=4)a.copy(f[b]).applyMatrix4(S,o),a.normal.toArray(x,y),x[y+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function fx(i){let e=new WeakMap;function t(a,o){return o===ur?a.mapping=Ts:o===Lo&&(a.mapping=As),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ur||o===Lo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new uo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ns=4,Yu=[.125,.215,.35,.446,.526,.582],Is=20,dx=256,fa=new ia,Zu=new Je,Wl=null,Xl=0,ql=0,Yl=!1,px=new Z,_c=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=px}=r;Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Wl,Xl,ql),this._renderer.xr.enabled=Yl,e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:Jn,format:Un,colorSpace:Ui,depthBuffer:!1},s=$u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=mx(r)),this._blurMaterial=gx(r,e,t),this._ggxMaterial=xx(r,e,t)}return s}_compileMaterial(e){let t=new rn(new kn,e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,n,s,r){let c=new vn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Zu),f.toneMapping=ki,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new rn(new or,new Gr({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,x=g.material,p=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,p=!0):(x.color.copy(Zu),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;xr(s,y*T,b>2?T:0,T,T),f.setRenderTarget(s),p&&f.render(g,c),f.render(e,c)}f.toneMapping=d,f.autoClear=u,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ts||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ju());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;xr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,fa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=.05+l*.95,d=f*u,{_lodMax:m}=this,g=this._sizeLods[n],x=3*g*(n>m-ns?n-m+ns:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,xr(r,x,p,3*g,2*g),s.setRenderTarget(r),s.render(o,fa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,xr(e,x,p,3*g,2*g),s.setRenderTarget(e),s.render(o,fa)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&dt("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=l;let u=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):Is;x>Is&&ot(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Is}`);let p=[],S=0;for(let P=0;P<Is;++P){let E=P/g,_=Math.exp(-E*E/2);p.push(_),P===0?S+=_:P<x&&(S+=2*_)}for(let P=0;P<p.length;P++)p[P]=p[P]/S;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-n;let y=this._sizeLods[s],T=3*y*(s>b-ns?s-b+ns:0),M=4*(this._cubeSize-y);xr(t,T,M,3*y,2*y),c.setRenderTarget(t),c.render(f,fa)}};function mx(i){let e=[],t=[],n=[],s=i,r=i-ns+1+Yu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ns?c=Yu[a-i+ns-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),b=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let M=0;M<d;M++){let P=M%3*2/3-1,E=M>2?0:-1,_=[P,E,0,P+2/3,E,0,P+2/3,E+1,0,P,E,0,P+2/3,E+1,0,P,E+1,0];S.set(_,g*m*M),b.set(u,x*m*M);let v=[M,M,M,M,M,M];y.set(v,p*m*M)}let T=new kn;T.setAttribute("position",new yn(S,g)),T.setAttribute("uv",new yn(b,x)),T.setAttribute("faceIndex",new yn(y,p)),n.push(new rn(T,null)),s>ns&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function $u(i,e,t){let n=new zn(i,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xx(i,e,t){return new Ln({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function gx(i,e,t){let n=new Float32Array(Is),s=new Z(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ju(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ku(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function bc(){return`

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
	`}function vx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ur||c===Lo,h=c===Ts||c===As;if(l||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new _c(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new _c(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _x(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sr("WebGLRenderer: "+n+" extension not supported."),s}}}function yx(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,m=f.attributes.position,g=0;if(d!==null){let S=d.array;g=d.version;for(let b=0,y=S.length;b<y;b+=3){let T=S[b+0],M=S[b+1],P=S[b+2];u.push(T,M,M,P,P,T)}}else if(m!==void 0){let S=m.array;g=m.version;for(let b=0,y=S.length/3-1;b<y;b+=3){let T=b+0,M=b+1,P=b+2;u.push(T,M,M,P,P,T)}}else return;let x=new(Ol(u)?Wr:Hr)(u,1);x.version=g;let p=r.get(f);p&&e.remove(p),r.set(f,x)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function bx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),t.update(d,n,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function f(u,d,m,g){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<u.length;p++)l(u[p]/a,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Mx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sx(i,e,t){let n=new WeakMap,s=new Xt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let _=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let y=o.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*f),P=new kr(M,y,T,f);P.type=oi,P.needsUpdate=!0;let E=b*4;for(let v=0;v<f;v++){let R=x[v],I=p[v],U=S[v],N=y*T*4*v;for(let B=0;B<R.count;B++){let G=B*E;d===!0&&(s.fromBufferAttribute(R,B),M[N+G+0]=s.x,M[N+G+1]=s.y,M[N+G+2]=s.z,M[N+G+3]=0),m===!0&&(s.fromBufferAttribute(I,B),M[N+G+4]=s.x,M[N+G+5]=s.y,M[N+G+6]=s.z,M[N+G+7]=0),g===!0&&(s.fromBufferAttribute(U,B),M[N+G+8]=s.x,M[N+G+9]=s.y,M[N+G+10]=s.z,M[N+G+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new ht(y,T)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function wx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var gf=new sn,ju=new Ms(1,1),vf=new kr,_f=new co,yf=new qr,Qu=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mc(i,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;sf.set(n),i.uniformMatrix2fv(this.addr,!1,sf),on(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;nf.set(n),i.uniformMatrix3fv(this.addr,!1,nf),on(t,n)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;tf.set(n),i.uniformMatrix4fv(this.addr,!1,tf),on(t,n)}}function Dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ju.compareFunction=Ul,r=ju):r=gf,t.setTexture2D(e||r,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_f,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yf,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vf,s)}function Wx(i){switch(i){case 5126:return Tx;case 35664:return Ax;case 35665:return Ex;case 35666:return Cx;case 35674:return Rx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Dx;case 35667:case 35671:return Lx;case 35668:case 35672:return Ux;case 35669:case 35673:return Nx;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Xx(i,e){i.uniform1fv(this.addr,e)}function qx(i,e){let t=vr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yx(i,e){let t=vr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zx(i,e){let t=vr(e,this.size,4);i.uniform4fv(this.addr,t)}function $x(i,e){let t=vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jx(i,e){let t=vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kx(i,e){let t=vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jx(i,e){i.uniform1iv(this.addr,e)}function Qx(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function ag(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||gf,r[a])}function og(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_f,r[a])}function cg(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||yf,r[a])}function lg(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vf,r[a])}function hg(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return $x;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}var $l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}},Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function rf(i,e){i.seq.push(e),i.map[e.id]=e}function ug(i,e,t){let n=i.name,s=n.length;for(Zl.lastIndex=0;;){let r=Zl.exec(n),a=Zl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rf(t,l===void 0?new $l(o,i,e):new Jl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Kl(o),rf(t,f)),t=f}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ug(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function af(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fg=37297,dg=0;function pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var of=new ut;function mg(i){yt._getMatrix(of,yt.workingColorSpace,i);let e=`mat3( ${of.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Or:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(e),o)}else return r}function xg(i,e){let t=mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,e){let t;switch(e){case yu:t="Linear";break;case bu:t="Reinhard";break;case Mu:t="Cineon";break;case Su:t="ACESFilmic";break;case Tu:t="AgX";break;case Au:t="Neutral";break;case wu:t="Custom";break;default:ot("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vc=new Z;function vg(){yt.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function yg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function da(i){return i!==""}function lf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(Mg,wg)}var Sg=new Map;function wg(i,e){let t=at[e];if(t===void 0){let n=Sg.get(e);if(n!==void 0)t=at[n],ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(i){return i.replace(Tg,Ag)}function Ag(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ff(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Eg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ra?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Cg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case As:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function Ig(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Do:e="ENVMAP_BLENDING_MULTIPLY";break;case vu:e="ENVMAP_BLENDING_MIX";break;case _u:e="ENVMAP_BLENDING_ADD";break}return e}function Pg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Dg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Eg(t),l=Cg(t),h=Rg(t),f=Ig(t),u=Pg(t),d=_g(t),m=yg(r),g=s.createProgram(),x,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(da).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(da).join(`
`),p.length>0&&(p+=`
`)):(x=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?at.tonemapping_pars_fragment:"",t.toneMapping!==ki?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,xg("linearToOutputTexel",t.outputColorSpace),vg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),a=jl(a),a=lf(a,t),a=hf(a,t),o=jl(o),o=lf(o,t),o=hf(o,t),a=uf(a),o=uf(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+x+a,y=S+p+o,T=af(s,s.VERTEX_SHADER,b),M=af(s,s.FRAGMENT_SHADER,y);s.attachShader(g,T),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(M)||"",B=I.trim(),G=U.trim(),j=N.trim(),z=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,M);else{let ne=cf(s,T,"vertex"),fe=cf(s,M,"fragment");dt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+ne+`
`+fe)}else B!==""?ot("WebGLProgram: Program Info Log:",B):(G===""||j==="")&&(se=!1);se&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:G,prefix:x},fragmentShader:{log:j,prefix:p}})}s.deleteShader(T),s.deleteShader(M),E=new gr(s,g),_=bg(s,g)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,fg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=M,this}var Lg=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}};function Ug(i,e,t,n,s,r,a){let o=new Vr,c=new Ql,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,v,R,I,U){let N=I.fog,B=U.geometry,G=_.isMeshStandardMaterial?I.environment:null,j=(_.isMeshStandardMaterial?t:e).get(_.envMap||G),z=j&&j.mapping===aa?j.image.height:null,se=m[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&ot("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ne=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=ne!==void 0?ne.length:0,ze=0;B.morphAttributes.position!==void 0&&(ze=1),B.morphAttributes.normal!==void 0&&(ze=2),B.morphAttributes.color!==void 0&&(ze=3);let Ke,Xe,tt,q;if(se){let bt=Ti[se];Ke=bt.vertexShader,Xe=bt.fragmentShader}else Ke=_.vertexShader,Xe=_.fragmentShader,c.update(_),tt=c.getVertexShaderID(_),q=c.getFragmentShaderID(_);let ee=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),we=U.isInstancedMesh===!0,ye=U.isBatchedMesh===!0,ke=!!_.map,Re=!!_.matcap,Te=!!j,Ge=!!_.aoMap,L=!!_.lightMap,Ae=!!_.bumpMap,Pe=!!_.normalMap,ce=!!_.displacementMap,te=!!_.emissiveMap,Fe=!!_.metalnessMap,he=!!_.roughnessMap,We=_.anisotropy>0,D=_.clearcoat>0,w=_.dispersion>0,k=_.iridescence>0,J=_.sheen>0,Q=_.transmission>0,W=We&&!!_.anisotropyMap,de=D&&!!_.clearcoatMap,ae=D&&!!_.clearcoatNormalMap,Ue=D&&!!_.clearcoatRoughnessMap,De=k&&!!_.iridescenceMap,ie=k&&!!_.iridescenceThicknessMap,le=J&&!!_.sheenColorMap,qe=J&&!!_.sheenRoughnessMap,ve=!!_.specularMap,Ee=!!_.specularColorMap,nt=!!_.specularIntensityMap,F=Q&&!!_.transmissionMap,xe=Q&&!!_.thicknessMap,pe=!!_.gradientMap,_e=!!_.alphaMap,ue=_.alphaTest>0,re=!!_.alphaHash,Me=!!_.extensions,it=ki;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(it=i.toneMapping);let vt={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:Ke,fragmentShader:Xe,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ye,batchingColor:ye&&U._colorsTexture!==null,instancing:we,instancingColor:we&&U.instanceColor!==null,instancingMorph:we&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ui,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:Re,envMap:Te,envMapMode:Te&&j.mapping,envMapCubeUVHeight:z,aoMap:Ge,lightMap:L,bumpMap:Ae,normalMap:Pe,displacementMap:u&&ce,emissiveMap:te,normalMapObjectSpace:Pe&&_.normalMapType===Iu,normalMapTangentSpace:Pe&&_.normalMapType===xc,metalnessMap:Fe,roughnessMap:he,anisotropy:We,anisotropyMap:W,clearcoat:D,clearcoatMap:de,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ue,dispersion:w,iridescence:k,iridescenceMap:De,iridescenceThicknessMap:ie,sheen:J,sheenColorMap:le,sheenRoughnessMap:qe,specularMap:ve,specularColorMap:Ee,specularIntensityMap:nt,transmission:Q,transmissionMap:F,thicknessMap:xe,gradientMap:pe,opaque:_.transparent===!1&&_.blending===_s&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:ue,alphaHash:re,combine:_.combine,mapUv:ke&&g(_.map.channel),aoMapUv:Ge&&g(_.aoMap.channel),lightMapUv:L&&g(_.lightMap.channel),bumpMapUv:Ae&&g(_.bumpMap.channel),normalMapUv:Pe&&g(_.normalMap.channel),displacementMapUv:ce&&g(_.displacementMap.channel),emissiveMapUv:te&&g(_.emissiveMap.channel),metalnessMapUv:Fe&&g(_.metalnessMap.channel),roughnessMapUv:he&&g(_.roughnessMap.channel),anisotropyMapUv:W&&g(_.anisotropyMap.channel),clearcoatMapUv:de&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:qe&&g(_.sheenRoughnessMap.channel),specularMapUv:ve&&g(_.specularMap.channel),specularColorMapUv:Ee&&g(_.specularColorMap.channel),specularIntensityMapUv:nt&&g(_.specularIntensityMap.channel),transmissionMapUv:F&&g(_.transmissionMap.channel),thicknessMapUv:xe&&g(_.thicknessMap.channel),alphaMapUv:_e&&g(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Pe||We),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(ke||_e),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ze,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&yt.getTransfer(_.map.colorSpace)===At,decodeVideoTextureEmissive:te&&_.emissiveMap.isVideoTexture===!0&&yt.getTransfer(_.emissiveMap.colorSpace)===At,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zt,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Me&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&_.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)v.push(R),v.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(S(v,_),b(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function S(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function b(_,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let v=m[_.type],R;if(v){let I=Ti[v];R=Vu.clone(I.uniforms)}else R=_.uniforms;return R}function T(_,v){let R;for(let I=0,U=h.length;I<U;I++){let N=h[I];if(N.cacheKey===v){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Dg(i,v,_,r),h.push(R)),R}function M(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function P(_){c.remove(_)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:P,programs:h,dispose:E}}function Ng(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function df(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,d,m,g,x){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:g,group:x},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=g,p.group=x),e++,p}function o(f,u,d,m,g,x){let p=a(f,u,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,u,d,m,g,x){let p=a(f,u,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||Fg),n.length>1&&n.sort(u||df),s.length>1&&s.sort(u||df)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Og(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new pf,i.set(n,[a])):s>=r.length?(a=new pf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new Je};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kg=0;function Vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gg(i){let e=new Bg,t=zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Z);let s=new Z,r=new Et,a=new Et;function o(l){let h=0,f=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,b=0,y=0,T=0,M=0,P=0;l.sort(Vg);for(let _=0,v=l.length;_<v;_++){let R=l[_],I=R.color,U=R.intensity,N=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*U,f+=I.g*U,u+=I.b*U;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],U);P++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,z=t.get(R);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=R.shadow.matrix,S++}n.directional[d]=G,d++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(I).multiplyScalar(U),G.distance=N,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[g]=G;let j=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,j.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[g]=j.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=B,y++}g++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(I).multiplyScalar(U),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[x]=G,x++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let j=R.shadow,z=t.get(R);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=R.shadow.matrix,b++}n.point[m]=G,m++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(U),G.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=G,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==x||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==b||E.numSpotShadows!==y||E.numSpotMaps!==T||E.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=P,E.directionalLength=d,E.pointLength=m,E.spotLength=g,E.rectAreaLength=x,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=b,E.numSpotShadows=y,E.numSpotMaps=T,E.numLightProbes=P,n.version=kg++)}function c(l,h){let f=0,u=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let b=l[p];if(b.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(b.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),u++}else if(b.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:n}}function mf(i){let e=new Gg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Hg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mf(i),e.set(s,[o])):r>=a.length?(o=new mf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function qg(i,e,t){let n=new Qi,s=new ht,r=new ht,a=new Xt,o=new fo({depthPacking:Ru}),c=new po,l={},h=t.maxTextureSize,f={[Li]:Rn,[Rn]:Li,[zt]:zt},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new kn;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new rn(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let p=this.type;this.render=function(M,P,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let _=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Mi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==bi&&this.type===bi,N=p===bi&&this.type!==bi;for(let B=0,G=M.length;B<G;B++){let j=M[B],z=j.shadow;if(z===void 0){ot("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let se=z.getFrameExtents();if(s.multiply(se),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,z.mapSize.y=r.y)),z.map===null||U===!0||N===!0){let fe=this.type!==bi?{minFilter:Dn,magFilter:Dn}:{};z.map!==null&&z.map.dispose(),z.map=new zn(s.x,s.y,fe),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ne=z.getViewportCount();for(let fe=0;fe<ne;fe++){let ze=z.getViewport(fe);a.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),I.viewport(a),z.updateMatrices(j,fe),n=z.getFrustum(),y(P,E,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===bi&&S(z,E),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(_,v,R)};function S(M,P){let E=e.update(g);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new zn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(P,null,E,u,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(P,null,E,d,g,null)}function b(M,P,E,_){let v=null,R=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)v=R;else if(v=E.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let I=v.uuid,U=P.uuid,N=l[I];N===void 0&&(N={},l[I]=N);let B=N[U];B===void 0&&(B=v.clone(),N[U]=B,P.addEventListener("dispose",T)),v=B}if(v.visible=P.visible,v.wireframe=P.wireframe,_===bi?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:f[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=i.properties.get(v);I.light=E}return v}function y(M,P,E,_,v){if(M.visible===!1)return;if(M.layers.test(P.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===bi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let U=e.update(M),N=M.material;if(Array.isArray(N)){let B=U.groups;for(let G=0,j=B.length;G<j;G++){let z=B[G],se=N[z.materialIndex];if(se&&se.visible){let ne=b(M,se,_,v);M.onBeforeShadow(i,M,P,E,U,ne,z),i.renderBufferDirect(E,null,U,ne,M,z),M.onAfterShadow(i,M,P,E,U,ne,z)}}}else if(N.visible){let B=b(M,N,_,v);M.onBeforeShadow(i,M,P,E,U,B,null),i.renderBufferDirect(E,null,U,B,M,null),M.onAfterShadow(i,M,P,E,U,B,null)}}let I=M.children;for(let U=0,N=I.length;U<N;U++)y(I[U],P,E,_,v)}function T(M){M.target.removeEventListener("dispose",T);for(let E in l){let _=l[E],v=M.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var Yg={[To]:Ao,[Eo]:Io,[Co]:Po,[ys]:Ro,[Ao]:To,[Io]:Eo,[Po]:Co,[Ro]:ys};function Zg(i,e){function t(){let F=!1,xe=new Xt,pe=null,_e=new Xt(0,0,0,0);return{setMask:function(ue){pe!==ue&&!F&&(i.colorMask(ue,ue,ue,ue),pe=ue)},setLocked:function(ue){F=ue},setClear:function(ue,re,Me,it,vt){vt===!0&&(ue*=it,re*=it,Me*=it),xe.set(ue,re,Me,it),_e.equals(xe)===!1&&(i.clearColor(ue,re,Me,it),_e.copy(xe))},reset:function(){F=!1,pe=null,_e.set(-1,0,0,0)}}}function n(){let F=!1,xe=!1,pe=null,_e=null,ue=null;return{setReversed:function(re){if(xe!==re){let Me=e.get("EXT_clip_control");re?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),xe=re;let it=ue;ue=null,this.setClear(it)}},getReversed:function(){return xe},setTest:function(re){re?ee(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(re){pe!==re&&!F&&(i.depthMask(re),pe=re)},setFunc:function(re){if(xe&&(re=Yg[re]),_e!==re){switch(re){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=re}},setLocked:function(re){F=re},setClear:function(re){ue!==re&&(xe&&(re=1-re),i.clearDepth(re),ue=re)},reset:function(){F=!1,pe=null,_e=null,ue=null,xe=!1}}}function s(){let F=!1,xe=null,pe=null,_e=null,ue=null,re=null,Me=null,it=null,vt=null;return{setTest:function(bt){F||(bt?ee(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(bt){xe!==bt&&!F&&(i.stencilMask(bt),xe=bt)},setFunc:function(bt,Nn,Pn){(pe!==bt||_e!==Nn||ue!==Pn)&&(i.stencilFunc(bt,Nn,Pn),pe=bt,_e=Nn,ue=Pn)},setOp:function(bt,Nn,Pn){(re!==bt||Me!==Nn||it!==Pn)&&(i.stencilOp(bt,Nn,Pn),re=bt,Me=Nn,it=Pn)},setLocked:function(bt){F=bt},setClear:function(bt){vt!==bt&&(i.clearStencil(bt),vt=bt)},reset:function(){F=!1,xe=null,pe=null,_e=null,ue=null,re=null,Me=null,it=null,vt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,b=null,y=null,T=null,M=null,P=new Je(0,0,0),E=0,_=!1,v=null,R=null,I=null,U=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=j>=2);let se=null,ne={},fe=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),Ke=new Xt().fromArray(fe),Xe=new Xt().fromArray(ze);function tt(F,xe,pe,_e){let ue=new Uint8Array(4),re=i.createTexture();i.bindTexture(F,re),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<pe;Me++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(xe+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return re}let q={};q[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(ys),Ae(!1),Pe(Sl),ee(i.CULL_FACE),Ge(Mi);function ee(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function me(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function we(F,xe){return f[F]!==xe?(i.bindFramebuffer(F,xe),f[F]=xe,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xe),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ye(F,xe){let pe=d,_e=!1;if(F){pe=u.get(xe),pe===void 0&&(pe=[],u.set(xe,pe));let ue=F.textures;if(pe.length!==ue.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Me=ue.length;re<Me;re++)pe[re]=i.COLOR_ATTACHMENT0+re;pe.length=ue.length,_e=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,_e=!0);_e&&i.drawBuffers(pe)}function ke(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let Re={[ji]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};Re[iu]=i.MIN,Re[su]=i.MAX;let Te={[ru]:i.ZERO,[au]:i.ONE,[ou]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[hu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(F,xe,pe,_e,ue,re,Me,it,vt,bt){if(F===Mi){g===!0&&(me(i.BLEND),g=!1);return}if(g===!1&&(ee(i.BLEND),g=!0),F!==eu){if(F!==x||bt!==_){if((p!==ji||y!==ji)&&(i.blendEquation(i.FUNC_ADD),p=ji,y=ji),bt)switch(F){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",F);break}else switch(F){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Al:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",F);break}S=null,b=null,T=null,M=null,P.set(0,0,0),E=0,x=F,_=bt}return}ue=ue||xe,re=re||pe,Me=Me||_e,(xe!==p||ue!==y)&&(i.blendEquationSeparate(Re[xe],Re[ue]),p=xe,y=ue),(pe!==S||_e!==b||re!==T||Me!==M)&&(i.blendFuncSeparate(Te[pe],Te[_e],Te[re],Te[Me]),S=pe,b=_e,T=re,M=Me),(it.equals(P)===!1||vt!==E)&&(i.blendColor(it.r,it.g,it.b,vt),P.copy(it),E=vt),x=F,_=!1}function L(F,xe){F.side===zt?me(i.CULL_FACE):ee(i.CULL_FACE);let pe=F.side===Rn;xe&&(pe=!pe),Ae(pe),F.blending===_s&&F.transparent===!1?Ge(Mi):Ge(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let _e=F.stencilWrite;o.setTest(_e),_e&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function Pe(F){F!==Kh?(ee(i.CULL_FACE),F!==R&&(F===Sl?i.cullFace(i.BACK):F===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),R=F}function ce(F){F!==I&&(G&&i.lineWidth(F),I=F)}function te(F,xe,pe){F?(ee(i.POLYGON_OFFSET_FILL),(U!==xe||N!==pe)&&(i.polygonOffset(xe,pe),U=xe,N=pe)):me(i.POLYGON_OFFSET_FILL)}function Fe(F){F?ee(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function he(F){F===void 0&&(F=i.TEXTURE0+B-1),se!==F&&(i.activeTexture(F),se=F)}function We(F,xe,pe){pe===void 0&&(se===null?pe=i.TEXTURE0+B-1:pe=se);let _e=ne[pe];_e===void 0&&(_e={type:void 0,texture:void 0},ne[pe]=_e),(_e.type!==F||_e.texture!==xe)&&(se!==pe&&(i.activeTexture(pe),se=pe),i.bindTexture(F,xe||q[F]),_e.type=F,_e.texture=xe)}function D(){let F=ne[se];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function J(){try{i.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Q(){try{i.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ae(){try{i.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Ue(){try{i.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function De(){try{i.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function ie(){try{i.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function le(F){Ke.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ke.copy(F))}function qe(F){Xe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Xe.copy(F))}function ve(F,xe){let pe=l.get(xe);pe===void 0&&(pe=new WeakMap,l.set(xe,pe));let _e=pe.get(F);_e===void 0&&(_e=i.getUniformBlockIndex(xe,F.name),pe.set(F,_e))}function Ee(F,xe){let _e=l.get(xe).get(F);c.get(xe)!==_e&&(i.uniformBlockBinding(xe,_e,F.__bindingPointIndex),c.set(xe,_e))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,ne={},f={},u=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,b=null,y=null,T=null,M=null,P=new Je(0,0,0),E=0,_=!1,v=null,R=null,I=null,U=null,N=null,Ke.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:me,bindFramebuffer:we,drawBuffers:ye,useProgram:ke,setBlending:Ge,setMaterial:L,setFlipSided:Ae,setCullFace:Pe,setLineWidth:ce,setPolygonOffset:te,setScissorTest:Fe,activeTexture:he,bindTexture:We,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:k,texImage2D:De,texImage3D:ie,updateUBOMapping:ve,uniformBlockBinding:Ee,texStorage2D:ae,texStorage3D:Ue,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:W,compressedTexSubImage3D:de,scissor:le,viewport:qe,reset:nt}}function $g(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return d?new OffscreenCanvas(D,w):zr("canvas")}function g(D,w,k){let J=1,Q=We(D);if((Q.width>k||Q.height>k)&&(J=k/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let W=Math.floor(J*Q.width),de=Math.floor(J*Q.height);f===void 0&&(f=m(W,de));let ae=w?m(W,de):f;return ae.width=W,ae.height=de,ae.getContext("2d").drawImage(D,0,0,W,de),ot("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+W+"x"+de+")."),ae}else return"data"in D&&ot("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function x(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,w,k,J,Q=!1){if(D!==null){if(i[D]!==void 0)return i[D];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let W=w;if(w===i.RED&&(k===i.FLOAT&&(W=i.R32F),k===i.HALF_FLOAT&&(W=i.R16F),k===i.UNSIGNED_BYTE&&(W=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.R8UI),k===i.UNSIGNED_SHORT&&(W=i.R16UI),k===i.UNSIGNED_INT&&(W=i.R32UI),k===i.BYTE&&(W=i.R8I),k===i.SHORT&&(W=i.R16I),k===i.INT&&(W=i.R32I)),w===i.RG&&(k===i.FLOAT&&(W=i.RG32F),k===i.HALF_FLOAT&&(W=i.RG16F),k===i.UNSIGNED_BYTE&&(W=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.RG8UI),k===i.UNSIGNED_SHORT&&(W=i.RG16UI),k===i.UNSIGNED_INT&&(W=i.RG32UI),k===i.BYTE&&(W=i.RG8I),k===i.SHORT&&(W=i.RG16I),k===i.INT&&(W=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.RGB8UI),k===i.UNSIGNED_SHORT&&(W=i.RGB16UI),k===i.UNSIGNED_INT&&(W=i.RGB32UI),k===i.BYTE&&(W=i.RGB8I),k===i.SHORT&&(W=i.RGB16I),k===i.INT&&(W=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),k===i.UNSIGNED_INT&&(W=i.RGBA32UI),k===i.BYTE&&(W=i.RGBA8I),k===i.SHORT&&(W=i.RGBA16I),k===i.INT&&(W=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),w===i.RGBA){let de=Q?Or:yt.getTransfer(J);k===i.FLOAT&&(W=i.RGBA32F),k===i.HALF_FLOAT&&(W=i.RGBA16F),k===i.UNSIGNED_BYTE&&(W=de===At?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function y(D,w){let k;return D?w===null||w===Si||w===dr?k=i.DEPTH24_STENCIL8:w===oi?k=i.DEPTH32F_STENCIL8:w===fr&&(k=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Si||w===dr?k=i.DEPTH_COMPONENT24:w===oi?k=i.DEPTH_COMPONENT32F:w===fr&&(k=i.DEPTH_COMPONENT16),k}function T(D,w){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==Dn&&D.minFilter!==Bt?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function M(D){let w=D.target;w.removeEventListener("dispose",M),E(w),w.isVideoTexture&&h.delete(w)}function P(D){let w=D.target;w.removeEventListener("dispose",P),v(w)}function E(D){let w=n.get(D);if(w.__webglInit===void 0)return;let k=D.source,J=u.get(k);if(J){let Q=J[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(D),Object.keys(J).length===0&&u.delete(k)}n.remove(D)}function _(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let k=D.source,J=u.get(k);delete J[w.__cacheKey],a.memory.textures--}function v(D){let w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let Q=0;Q<w.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=D.textures;for(let J=0,Q=k.length;J<Q;J++){let W=n.get(k[J]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(D)}let R=0;function I(){R=0}function U(){let D=R;return D>=s.maxTextures&&ot("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),R+=1,D}function N(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function B(D,w){let k=n.get(D);if(D.isVideoTexture&&Fe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&k.__version!==D.version){let J=D.image;if(J===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{q(k,D,w);return}}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function G(D,w){let k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){q(k,D,w);return}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function j(D,w){let k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){q(k,D,w);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function z(D,w){let k=n.get(D);if(D.version>0&&k.__version!==D.version){ee(k,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let se={[tr]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[so]:i.MIRRORED_REPEAT},ne={[Dn]:i.NEAREST,[Eu]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},fe={[Pu]:i.NEVER,[Ou]:i.ALWAYS,[Du]:i.LESS,[Ul]:i.LEQUAL,[Lu]:i.EQUAL,[Fu]:i.GEQUAL,[Uu]:i.GREATER,[Nu]:i.NOTEQUAL};function ze(D,w){if(w.type===oi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Bt||w.magFilter===Uo||w.magFilter===oa||w.magFilter===$n||w.minFilter===Bt||w.minFilter===Uo||w.minFilter===oa||w.minFilter===$n)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,se[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,se[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,se[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ne[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ne[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==oa&&w.minFilter!==$n||w.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ke(D,w){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",M));let J=w.source,Q=u.get(J);Q===void 0&&(Q={},u.set(J,Q));let W=N(w);if(W!==D.__cacheKey){Q[W]===void 0&&(Q[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[W].usedTimes++;let de=Q[D.__cacheKey];de!==void 0&&(Q[D.__cacheKey].usedTimes--,de.usedTimes===0&&_(w)),D.__cacheKey=W,D.__webglTexture=Q[W].texture}return k}function Xe(D,w,k){return Math.floor(Math.floor(D/k)/w)}function tt(D,w,k,J){let W=D.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,J,w.data);else{W.sort((ie,le)=>ie.start-le.start);let de=0;for(let ie=1;ie<W.length;ie++){let le=W[de],qe=W[ie],ve=le.start+le.count,Ee=Xe(qe.start,w.width,4),nt=Xe(le.start,w.width,4);qe.start<=ve+1&&Ee===nt&&Xe(qe.start+qe.count-1,w.width,4)===Ee?le.count=Math.max(le.count,qe.start+qe.count-le.start):(++de,W[de]=qe)}W.length=de+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ie=0,le=W.length;ie<le;ie++){let qe=W[ie],ve=Math.floor(qe.start/4),Ee=Math.ceil(qe.count/4),nt=ve%w.width,F=Math.floor(ve/w.width),xe=Ee,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,nt,F,xe,pe,k,J,w.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function q(D,w,k){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let Q=Ke(D,w),W=w.source;t.bindTexture(J,D.__webglTexture,i.TEXTURE0+k);let de=n.get(W);if(W.version!==de.__version||Q===!0){t.activeTexture(i.TEXTURE0+k);let ae=yt.getPrimaries(yt.workingColorSpace),Ue=w.colorSpace===Hn?null:yt.getPrimaries(w.colorSpace),De=w.colorSpace===Hn||ae===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ie=g(w.image,!1,s.maxTextureSize);ie=he(w,ie);let le=r.convert(w.format,w.colorSpace),qe=r.convert(w.type),ve=b(w.internalFormat,le,qe,w.colorSpace,w.isVideoTexture);ze(J,w);let Ee,nt=w.mipmaps,F=w.isVideoTexture!==!0,xe=de.__version===void 0||Q===!0,pe=W.dataReady,_e=T(w,ie);if(w.isDepthTexture)ve=y(w.format===pr,w.type),xe&&(F?t.texStorage2D(i.TEXTURE_2D,1,ve,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,ve,ie.width,ie.height,0,le,qe,null));else if(w.isDataTexture)if(nt.length>0){F&&xe&&t.texStorage2D(i.TEXTURE_2D,_e,ve,nt[0].width,nt[0].height);for(let ue=0,re=nt.length;ue<re;ue++)Ee=nt[ue],F?pe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,le,qe,Ee.data):t.texImage2D(i.TEXTURE_2D,ue,ve,Ee.width,Ee.height,0,le,qe,Ee.data);w.generateMipmaps=!1}else F?(xe&&t.texStorage2D(i.TEXTURE_2D,_e,ve,ie.width,ie.height),pe&&tt(w,ie,le,qe)):t.texImage2D(i.TEXTURE_2D,0,ve,ie.width,ie.height,0,le,qe,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,ve,nt[0].width,nt[0].height,ie.depth);for(let ue=0,re=nt.length;ue<re;ue++)if(Ee=nt[ue],w.format!==Un)if(le!==null)if(F){if(pe)if(w.layerUpdates.size>0){let Me=Hl(Ee.width,Ee.height,w.format,w.type);for(let it of w.layerUpdates){let vt=Ee.data.subarray(it*Me/Ee.data.BYTES_PER_ELEMENT,(it+1)*Me/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,it,Ee.width,Ee.height,1,le,vt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,ie.depth,le,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ve,Ee.width,Ee.height,ie.depth,0,Ee.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,ie.depth,le,qe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ve,Ee.width,Ee.height,ie.depth,0,le,qe,Ee.data)}else{F&&xe&&t.texStorage2D(i.TEXTURE_2D,_e,ve,nt[0].width,nt[0].height);for(let ue=0,re=nt.length;ue<re;ue++)Ee=nt[ue],w.format!==Un?le!==null?F?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,le,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ve,Ee.width,Ee.height,0,Ee.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?pe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,le,qe,Ee.data):t.texImage2D(i.TEXTURE_2D,ue,ve,Ee.width,Ee.height,0,le,qe,Ee.data)}else if(w.isDataArrayTexture)if(F){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,ve,ie.width,ie.height,ie.depth),pe)if(w.layerUpdates.size>0){let ue=Hl(ie.width,ie.height,w.format,w.type);for(let re of w.layerUpdates){let Me=ie.data.subarray(re*ue/ie.data.BYTES_PER_ELEMENT,(re+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,ie.width,ie.height,1,le,qe,Me)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,le,qe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,ie.width,ie.height,ie.depth,0,le,qe,ie.data);else if(w.isData3DTexture)F?(xe&&t.texStorage3D(i.TEXTURE_3D,_e,ve,ie.width,ie.height,ie.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,le,qe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,ve,ie.width,ie.height,ie.depth,0,le,qe,ie.data);else if(w.isFramebufferTexture){if(xe)if(F)t.texStorage2D(i.TEXTURE_2D,_e,ve,ie.width,ie.height);else{let ue=ie.width,re=ie.height;for(let Me=0;Me<_e;Me++)t.texImage2D(i.TEXTURE_2D,Me,ve,ue,re,0,le,qe,null),ue>>=1,re>>=1}}else if(nt.length>0){if(F&&xe){let ue=We(nt[0]);t.texStorage2D(i.TEXTURE_2D,_e,ve,ue.width,ue.height)}for(let ue=0,re=nt.length;ue<re;ue++)Ee=nt[ue],F?pe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,le,qe,Ee):t.texImage2D(i.TEXTURE_2D,ue,ve,le,qe,Ee);w.generateMipmaps=!1}else if(F){if(xe){let ue=We(ie);t.texStorage2D(i.TEXTURE_2D,_e,ve,ue.width,ue.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,qe,ie)}else t.texImage2D(i.TEXTURE_2D,0,ve,le,qe,ie);x(w)&&p(J),de.__version=W.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ee(D,w,k){if(w.image.length!==6)return;let J=Ke(D,w),Q=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+k);let W=n.get(Q);if(Q.version!==W.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let de=yt.getPrimaries(yt.workingColorSpace),ae=w.colorSpace===Hn?null:yt.getPrimaries(w.colorSpace),Ue=w.colorSpace===Hn||de===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let De=w.isCompressedTexture||w.image[0].isCompressedTexture,ie=w.image[0]&&w.image[0].isDataTexture,le=[];for(let re=0;re<6;re++)!De&&!ie?le[re]=g(w.image[re],!0,s.maxCubemapSize):le[re]=ie?w.image[re].image:w.image[re],le[re]=he(w,le[re]);let qe=le[0],ve=r.convert(w.format,w.colorSpace),Ee=r.convert(w.type),nt=b(w.internalFormat,ve,Ee,w.colorSpace),F=w.isVideoTexture!==!0,xe=W.__version===void 0||J===!0,pe=Q.dataReady,_e=T(w,qe);ze(i.TEXTURE_CUBE_MAP,w);let ue;if(De){F&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,nt,qe.width,qe.height);for(let re=0;re<6;re++){ue=le[re].mipmaps;for(let Me=0;Me<ue.length;Me++){let it=ue[Me];w.format!==Un?ve!==null?F?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,0,0,it.width,it.height,ve,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,nt,it.width,it.height,0,it.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,0,0,it.width,it.height,ve,Ee,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,nt,it.width,it.height,0,ve,Ee,it.data)}}}else{if(ue=w.mipmaps,F&&xe){ue.length>0&&_e++;let re=We(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,nt,re.width,re.height)}for(let re=0;re<6;re++)if(ie){F?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,le[re].width,le[re].height,ve,Ee,le[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,nt,le[re].width,le[re].height,0,ve,Ee,le[re].data);for(let Me=0;Me<ue.length;Me++){let vt=ue[Me].image[re].image;F?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,0,0,vt.width,vt.height,ve,Ee,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,nt,vt.width,vt.height,0,ve,Ee,vt.data)}}else{F?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ve,Ee,le[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,nt,ve,Ee,le[re]);for(let Me=0;Me<ue.length;Me++){let it=ue[Me];F?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,0,0,ve,Ee,it.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,nt,ve,Ee,it.image[re])}}}x(w)&&p(i.TEXTURE_CUBE_MAP),W.__version=Q.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function me(D,w,k,J,Q,W){let de=r.convert(k.format,k.colorSpace),ae=r.convert(k.type),Ue=b(k.internalFormat,de,ae,k.colorSpace),De=n.get(w),ie=n.get(k);if(ie.__renderTarget=w,!De.__hasExternalTextures){let le=Math.max(1,w.width>>W),qe=Math.max(1,w.height>>W);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,W,Ue,le,qe,w.depth,0,de,ae,null):t.texImage2D(Q,W,Ue,le,qe,0,de,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,ie.__webglTexture,0,ce(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,ie.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(D,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let J=w.depthTexture,Q=J&&J.isDepthTexture?J.type:null,W=y(w.stencilBuffer,Q),de=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=ce(w);te(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,W,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,W,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,W,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,D)}else{let J=w.textures;for(let Q=0;Q<J.length;Q++){let W=J[Q],de=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),Ue=b(W.internalFormat,de,ae,W.colorSpace),De=ce(w);k&&te(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Ue,w.width,w.height):te(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let Q=J.__webglTexture,W=ce(w);if(w.depthTexture.format===nr)te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(w.depthTexture.format===pr)te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ke(D){let w=n.get(D),k=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=J}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=D.texture.mipmaps;J&&J.length>0?ye(w.__webglFramebuffer[0],D):ye(w.__webglFramebuffer,D)}else if(k){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),we(w.__webglDepthbuffer[J],D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,W)}}else{let J=D.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),we(w.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(D,w,k){let J=n.get(D);w!==void 0&&me(J.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ke(D)}function Te(D){let w=D.texture,k=n.get(D),J=n.get(w);D.addEventListener("dispose",P);let Q=D.textures,W=D.isWebGLCubeRenderTarget===!0,de=Q.length>1;if(de||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),W){k.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[ae]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)k.__webglFramebuffer[ae][Ue]=i.createFramebuffer()}else k.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)k.__webglFramebuffer[ae]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(de)for(let ae=0,Ue=Q.length;ae<Ue;ae++){let De=n.get(Q[ae]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&te(D)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){let Ue=Q[ae];k.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ae]);let De=r.convert(Ue.format,Ue.colorSpace),ie=r.convert(Ue.type),le=b(Ue.internalFormat,De,ie,Ue.colorSpace,D.isXRRenderTarget===!0),qe=ce(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,le,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,k.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),we(k.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ze(i.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)me(k.__webglFramebuffer[ae][Ue],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue);else me(k.__webglFramebuffer[ae],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);x(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let ae=0,Ue=Q.length;ae<Ue;ae++){let De=Q[ae],ie=n.get(De),le=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(le=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,ie.__webglTexture),ze(le,De),me(k.__webglFramebuffer,D,De,i.COLOR_ATTACHMENT0+ae,le,0),x(De)&&p(le)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ae=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),ze(ae,w),w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)me(k.__webglFramebuffer[Ue],D,w,i.COLOR_ATTACHMENT0,ae,Ue);else me(k.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,ae,0);x(w)&&p(ae),t.unbindTexture()}D.depthBuffer&&ke(D)}function Ge(D){let w=D.textures;for(let k=0,J=w.length;k<J;k++){let Q=w[k];if(x(Q)){let W=S(D),de=n.get(Q).__webglTexture;t.bindTexture(W,de),p(W),t.unbindTexture()}}}let L=[],Ae=[];function Pe(D){if(D.samples>0){if(te(D)===!1){let w=D.textures,k=D.width,J=D.height,Q=i.COLOR_BUFFER_BIT,W=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(D),ae=w.length>1;if(ae)for(let De=0;De<w.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let Ue=D.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let De=0;De<w.length;De++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[De]);let ie=n.get(w[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,Q,i.NEAREST),c===!0&&(L.length=0,Ae.length=0,L.push(i.COLOR_ATTACHMENT0+De),D.depthBuffer&&D.resolveDepthBuffer===!1&&(L.push(W),Ae.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let De=0;De<w.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,de.__webglColorRenderbuffer[De]);let ie=n.get(w[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ce(D){return Math.min(s.maxSamples,D.samples)}function te(D){let w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Fe(D){let w=a.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function he(D,w){let k=D.colorSpace,J=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==Ui&&k!==Hn&&(yt.getTransfer(k)===At?(J!==Un||Q!==Gn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",k)),w}function We(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=Re,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=me,this.useMultisampledRTT=te}function Jg(i,e){function t(n,s=Hn){let r,a=yt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Rl)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===No)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Ll)return i.RGB;if(n===Un)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===wi)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===zo)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===ca||n===la||n===ha||n===ua)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Ho||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Yo||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Yo)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Jo||n===Ko||n===jo||n===Qo||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===hc||n===uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:Kg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",x=new th,p={},S=t.getContextAttributes(),b=null,y=null,T=[],M=[],P=new ht,E=null,_=new vn;_.viewport=new Xt;let v=new vn;v.viewport=new Xt;let R=[_,v],I=new wo,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=T[q];return ee===void 0&&(ee=new cr,T[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=T[q];return ee===void 0&&(ee=new cr,T[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=T[q];return ee===void 0&&(ee=new cr,T[q]=ee),ee.getHandSpace()};function B(q){let ee=M.indexOf(q.inputSource);if(ee===-1)return;let me=T[ee];me!==void 0&&(me.update(q.inputSource,q.frame,l||a),me.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let q=0;q<T.length;q++){let ee=M[q];ee!==null&&(M[q]=null,T[q].disconnect(ee))}U=null,N=null,x.reset();for(let q in p)delete p[q];e.setRenderTarget(b),d=null,u=null,f=null,s=null,y=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,we=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=S.stencil?pr:nr,we=S.stencil?dr:Si);let ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new zn(u.textureWidth,u.textureHeight,{format:Un,type:Gn,depthTexture:new Ms(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new zn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(q){for(let ee=0;ee<q.removed.length;ee++){let me=q.removed[ee],we=M.indexOf(me);we>=0&&(M[we]=null,T[we].disconnect(me))}for(let ee=0;ee<q.added.length;ee++){let me=q.added[ee],we=M.indexOf(me);if(we===-1){for(let ke=0;ke<T.length;ke++)if(ke>=M.length){M.push(me),we=ke;break}else if(M[ke]===null){M[ke]=me,we=ke;break}if(we===-1)break}let ye=T[we];ye&&ye.connect(me)}}let z=new Z,se=new Z;function ne(q,ee,me){z.setFromMatrixPosition(ee.matrixWorld),se.setFromMatrixPosition(me.matrixWorld);let we=z.distanceTo(se),ye=ee.projectionMatrix.elements,ke=me.projectionMatrix.elements,Re=ye[14]/(ye[10]-1),Te=ye[14]/(ye[10]+1),Ge=(ye[9]+1)/ye[5],L=(ye[9]-1)/ye[5],Ae=(ye[8]-1)/ye[0],Pe=(ke[8]+1)/ke[0],ce=Re*Ae,te=Re*Pe,Fe=we/(-Ae+Pe),he=Fe*-Ae;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(he),q.translateZ(Fe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ye[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let We=Re+Fe,D=Te+Fe,w=ce-he,k=te+(we-he),J=Ge*Te/D*We,Q=L*Te/D*We;q.projectionMatrix.makePerspective(w,k,J,Q,We,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function fe(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ee=q.near,me=q.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(me=x.depthFar)),I.near=v.near=_.near=ee,I.far=v.far=_.far=me,(U!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,N=I.far),I.layers.mask=q.layers.mask|6,_.layers.mask=I.layers.mask&3,v.layers.mask=I.layers.mask&5;let we=q.parent,ye=I.cameras;fe(I,we);for(let ke=0;ke<ye.length;ke++)fe(ye[ke],we);ye.length===2?ne(I,_,v):I.projectionMatrix.copy(_.projectionMatrix),ze(q,I,we)};function ze(q,ee,me){me===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(q){return p[q]};let Ke=null;function Xe(q,ee){if(h=ee.getViewerPose(l||a),m=ee,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let we=!1;me.length!==I.cameras.length&&(I.cameras.length=0,we=!0);for(let Te=0;Te<me.length;Te++){let Ge=me[Te],L=null;if(d!==null)L=d.getViewport(Ge);else{let Pe=f.getViewSubImage(u,Ge);L=Pe.viewport,Te===0&&(e.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(y))}let Ae=R[Te];Ae===void 0&&(Ae=new vn,Ae.layers.enable(Te),Ae.viewport=new Xt,R[Te]=Ae),Ae.matrix.fromArray(Ge.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ge.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(L.x,L.y,L.width,L.height),Te===0&&(I.matrix.copy(Ae.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),we===!0&&I.cameras.push(Ae)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Te=f.getDepthInformation(me[0]);Te&&Te.isValid&&Te.texture&&x.init(Te,s.renderState)}if(ye&&ye.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let Te=0;Te<me.length;Te++){let Ge=me[Te].camera;if(Ge){let L=p[Ge];L||(L=new Jr,p[Ge]=L);let Ae=f.getCameraImage(Ge);L.sourceTexture=Ae}}}}for(let me=0;me<T.length;me++){let we=M[me],ye=T[me];we!==null&&ye!==void 0&&ye.update(we,ee,l||a)}Ke&&Ke(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let tt=new xf;tt.setAnimationLoop(Xe),this.setAnimationLoop=function(q){Ke=q},this.dispose=function(){}}},Rs=new Yn,Qg=new Et;function e1(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,kl(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,S,b):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Rn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Rn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let S=e.get(p),b=S.envMap,y=S.envMapRotation;b&&(x.envMap.value=b,Rs.copy(y),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),x.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(Rs)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=b*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let y=b.program;n.uniformBlockBinding(S,y)}function l(S,b){let y=s[S.id];y===void 0&&(m(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",x));let T=b.program;n.updateUBOMapping(S,T);let M=e.render.frame;r[S.id]!==M&&(u(S),r[S.id]=M)}function h(S){let b=f();S.__bindingPointIndex=b;let y=i.createBuffer(),T=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let b=s[S.id],y=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,P=y.length;M<P;M++){let E=Array.isArray(y[M])?y[M]:[y[M]];for(let _=0,v=E.length;_<v;_++){let R=E[_];if(d(R,M,_,T)===!0){let I=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],N=0;for(let B=0;B<U.length;B++){let G=U[B],j=g(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,I+N,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,b,y,T){let M=S.value,P=b+"_"+y;if(T[P]===void 0)return typeof M=="number"||typeof M=="boolean"?T[P]=M:T[P]=M.clone(),!0;{let E=T[P];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return T[P]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function m(S){let b=S.uniforms,y=0,T=16;for(let P=0,E=b.length;P<E;P++){let _=Array.isArray(b[P])?b[P]:[b[P]];for(let v=0,R=_.length;v<R;v++){let I=_[v],U=Array.isArray(I.value)?I.value:[I.value];for(let N=0,B=U.length;N<B;N++){let G=U[N],j=g(G),z=y%T,se=z%j.boundary,ne=z+se;y+=se,ne!==0&&T-ne<j.storage&&(y+=T-ne),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=j.storage}}}let M=y%T;return M>0&&(y+=T-M),S.__size=y,S.__cache={},this}function g(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ot("WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){let b=S.target;b.removeEventListener("dispose",x);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var n1=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Vi=null;function i1(){return Vi===null&&(Vi=new bn(n1,32,32,zo,Jn),Vi.minFilter=Bt,Vi.magFilter=Bt,Vi.wrapS=vi,Vi.wrapT=vi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var yc=class{constructor(e={}){let{canvas:t=Bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Set([Vo,ko,Bo]),g=new Set([Gn,Si,fr,dr,Fo,Oo]),x=new Uint32Array(4),p=new Int32Array(4),S=null,b=null,y=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,P=!1;this._outputColorSpace=pn;let E=0,_=0,v=null,R=-1,I=null,U=new Xt,N=new Xt,B=null,G=new Je(0),j=0,z=t.width,se=t.height,ne=1,fe=null,ze=null,Ke=new Xt(0,0,z,se),Xe=new Xt(0,0,z,se),tt=!1,q=new Qi,ee=!1,me=!1,we=new Et,ye=new Z,ke=new Xt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ge(){return v===null?ne:1}let L=n;function Ae(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){let V="webgl2";if(L=Ae(V,C),L===null)throw Ae(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let Pe,ce,te,Fe,he,We,D,w,k,J,Q,W,de,ae,Ue,De,ie,le,qe,ve,Ee,nt,F,xe;function pe(){Pe=new _x(L),Pe.init(),nt=new Jg(L,Pe),ce=new hx(L,Pe,e,nt),te=new Zg(L,Pe),ce.reversedDepthBuffer&&u&&te.buffers.depth.setReversed(!0),Fe=new Mx(L),he=new Ng,We=new $g(L,Pe,te,he,ce,nt,Fe),D=new fx(M),w=new vx(M),k=new Ap(L),F=new cx(L,k),J=new yx(L,k,Fe,F),Q=new wx(L,J,k,Fe),qe=new Sx(L,ce,We),De=new ux(he),W=new Ug(M,D,w,Pe,ce,F,De),de=new e1(M,he),ae=new Og,Ue=new Hg(Pe),le=new ox(M,D,w,te,Q,d,c),ie=new qg(M,Q,ce),xe=new t1(L,Fe,ce,te),ve=new lx(L,Pe,Fe),Ee=new bx(L,Pe,Fe),Fe.programs=W.programs,M.capabilities=ce,M.extensions=Pe,M.properties=he,M.renderLists=ae,M.shadowMap=ie,M.state=te,M.info=Fe}pe();let _e=new nh(M,L);this.xr=_e,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=Pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(C){C!==void 0&&(ne=C,this.setSize(z,se,!1))},this.getSize=function(C){return C.set(z,se)},this.setSize=function(C,V,$=!0){if(_e.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,se=V,t.width=Math.floor(C*ne),t.height=Math.floor(V*ne),$===!0&&(t.style.width=C+"px",t.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(z*ne,se*ne).floor()},this.setDrawingBufferSize=function(C,V,$){z=C,se=V,ne=$,t.width=Math.floor(C*$),t.height=Math.floor(V*$),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(Ke)},this.setViewport=function(C,V,$,Y){C.isVector4?Ke.set(C.x,C.y,C.z,C.w):Ke.set(C,V,$,Y),te.viewport(U.copy(Ke).multiplyScalar(ne).round())},this.getScissor=function(C){return C.copy(Xe)},this.setScissor=function(C,V,$,Y){C.isVector4?Xe.set(C.x,C.y,C.z,C.w):Xe.set(C,V,$,Y),te.scissor(N.copy(Xe).multiplyScalar(ne).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(C){te.setScissorTest(tt=C)},this.setOpaqueSort=function(C){fe=C},this.setTransparentSort=function(C){ze=C},this.getClearColor=function(C){return C.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,$=!0){let Y=0;if(C){let H=!1;if(v!==null){let ge=v.texture.format;H=m.has(ge)}if(H){let ge=v.texture.type,Ce=g.has(ge),Be=le.getClearColor(),Ne=le.getClearAlpha(),Qe=Be.r,st=Be.g,$e=Be.b;Ce?(x[0]=Qe,x[1]=st,x[2]=$e,x[3]=Ne,L.clearBufferuiv(L.COLOR,0,x)):(p[0]=Qe,p[1]=st,p[2]=$e,p[3]=Ne,L.clearBufferiv(L.COLOR,0,p))}else Y|=L.COLOR_BUFFER_BIT}V&&(Y|=L.DEPTH_BUFFER_BIT),$&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),le.dispose(),ae.dispose(),Ue.dispose(),he.dispose(),D.dispose(),w.dispose(),Q.dispose(),F.dispose(),xe.dispose(),W.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Aa),_e.removeEventListener("sessionend",os),pi.stop()};function ue(C){C.preventDefault(),Bl("WebGLRenderer: Context Lost."),P=!0}function re(){Bl("WebGLRenderer: Context Restored."),P=!1;let C=Fe.autoReset,V=ie.enabled,$=ie.autoUpdate,Y=ie.needsUpdate,H=ie.type;pe(),Fe.autoReset=C,ie.enabled=V,ie.autoUpdate=$,ie.needsUpdate=Y,ie.type=H}function Me(C){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function it(C){let V=C.target;V.removeEventListener("dispose",it),vt(V)}function vt(C){bt(C),he.remove(C)}function bt(C){let V=he.get(C).programs;V!==void 0&&(V.forEach(function($){W.releaseProgram($)}),C.isShaderMaterial&&W.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,$,Y,H,ge){V===null&&(V=Re);let Ce=H.isMesh&&H.matrixWorld.determinant()<0,Be=Nc(C,V,$,Y,H);te.setMaterial(Y,Ce);let Ne=$.index,Qe=1;if(Y.wireframe===!0){if(Ne=J.getWireframeAttribute($),Ne===void 0)return;Qe=2}let st=$.drawRange,$e=$.attributes.position,ft=st.start*Qe,mt=(st.start+st.count)*Qe;ge!==null&&(ft=Math.max(ft,ge.start*Qe),mt=Math.min(mt,(ge.start+ge.count)*Qe)),Ne!==null?(ft=Math.max(ft,0),mt=Math.min(mt,Ne.count)):$e!=null&&(ft=Math.max(ft,0),mt=Math.min(mt,$e.count));let Ut=mt-ft;if(Ut<0||Ut===1/0)return;F.setup(H,Y,Be,$,Ne);let Gt,St=ve;if(Ne!==null&&(Gt=k.get(Ne),St=Ee,St.setIndex(Gt)),H.isMesh)Y.wireframe===!0?(te.setLineWidth(Y.wireframeLinewidth*Ge()),St.setMode(L.LINES)):St.setMode(L.TRIANGLES);else if(H.isLine){let je=Y.linewidth;je===void 0&&(je=1),te.setLineWidth(je*Ge()),H.isLineSegments?St.setMode(L.LINES):H.isLineLoop?St.setMode(L.LINE_LOOP):St.setMode(L.LINE_STRIP)}else H.isPoints?St.setMode(L.POINTS):H.isSprite&&St.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)sr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))St.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let je=H._multiDrawStarts,wt=H._multiDrawCounts,xt=H._multiDrawCount,An=Ne?k.get(Ne).bytesPerElement:1,Tt=he.get(Y).currentProgram.getUniforms();for(let Pt=0;Pt<xt;Pt++)Tt.setValue(L,"_gl_DrawID",Pt),St.render(je[Pt]/An,wt[Pt])}else if(H.isInstancedMesh)St.renderInstances(ft,Ut,H.count);else if($.isInstancedBufferGeometry){let je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wt=Math.min($.instanceCount,je);St.renderInstances(ft,Ut,wt)}else St.render(ft,Ut)};function Nn(C,V,$){C.transparent===!0&&C.side===zt&&C.forceSinglePass===!1?(C.side=Rn,C.needsUpdate=!0,Os(C,V,$),C.side=Li,C.needsUpdate=!0,Os(C,V,$),C.side=zt):Os(C,V,$)}this.compile=function(C,V,$=null){$===null&&($=C),b=Ue.get($),b.init(V),T.push(b),$.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),C!==$&&C.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights();let Y=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ge=H.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let Be=ge[Ce];Nn(Be,$,H),Y.add(Be)}else Nn(ge,$,H),Y.add(ge)}),b=T.pop(),Y},this.compileAsync=function(C,V,$=null){let Y=this.compile(C,V,$);return new Promise(H=>{function ge(){if(Y.forEach(function(Ce){he.get(Ce).currentProgram.isReady()&&Y.delete(Ce)}),Y.size===0){H(C);return}setTimeout(ge,10)}Pe.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Pn=null;function Ta(C){Pn&&Pn(C)}function Aa(){pi.stop()}function os(){pi.start()}let pi=new xf;pi.setAnimationLoop(Ta),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(C){Pn=C,_e.setAnimationLoop(C),C===null?pi.stop():pi.start()},_e.addEventListener("sessionstart",Aa),_e.addEventListener("sessionend",os),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,V,v),b=Ue.get(C,T.length),b.init(V),T.push(b),we.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),q.setFromProjectionMatrix(we,ri,V.reversedDepth),me=this.localClippingEnabled,ee=De.init(this.clippingPlanes,me),S=ae.get(C,y.length),S.init(),y.push(S),_e.enabled===!0&&_e.isPresenting===!0){let ge=M.xr.getDepthSensingMesh();ge!==null&&Yt(ge,V,-1/0,M.sortObjects)}Yt(C,V,0,M.sortObjects),S.finish(),M.sortObjects===!0&&S.sort(fe,ze),Te=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Te&&le.addToRenderList(S,C),this.info.render.frame++,ee===!0&&De.beginShadows();let $=b.state.shadowsArray;ie.render($,C,V),ee===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=S.opaque,H=S.transmissive;if(b.setupLights(),V.isArrayCamera){let ge=V.cameras;if(H.length>0)for(let Ce=0,Be=ge.length;Ce<Be;Ce++){let Ne=ge[Ce];Wn(Y,H,C,Ne)}Te&&le.render(C);for(let Ce=0,Be=ge.length;Ce<Be;Ce++){let Ne=ge[Ce];dn(S,C,Ne,Ne.viewport)}}else H.length>0&&Wn(Y,H,C,V),Te&&le.render(C),dn(S,C,V);v!==null&&_===0&&(We.updateMultisampleRenderTarget(v),We.updateRenderTargetMipmap(v)),C.isScene===!0&&C.onAfterRender(M,C,V),F.resetDefaultState(),R=-1,I=null,T.pop(),T.length>0?(b=T[T.length-1],ee===!0&&De.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?S=y[y.length-1]:S=null};function Yt(C,V,$,Y){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){Y&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(we);let Ce=Q.update(C),Be=C.material;Be.visible&&S.push(C,Ce,Be,$,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){let Ce=Q.update(C),Be=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ke.copy(Ce.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(we)),Array.isArray(Be)){let Ne=Ce.groups;for(let Qe=0,st=Ne.length;Qe<st;Qe++){let $e=Ne[Qe],ft=Be[$e.materialIndex];ft&&ft.visible&&S.push(C,Ce,ft,$,ke.z,$e)}}else Be.visible&&S.push(C,Ce,Be,$,ke.z,null)}}let ge=C.children;for(let Ce=0,Be=ge.length;Ce<Be;Ce++)Yt(ge[Ce],V,$,Y)}function dn(C,V,$,Y){let{opaque:H,transmissive:ge,transparent:Ce}=C;b.setupLightsView($),ee===!0&&De.setGlobalState(M.clippingPlanes,$),Y&&te.viewport(U.copy(Y)),H.length>0&&Ns(H,V,$),ge.length>0&&Ns(ge,V,$),Ce.length>0&&Ns(Ce,V,$),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Wn(C,V,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[Y.id]===void 0&&(b.state.transmissionRenderTarget[Y.id]=new zn(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Jn:Gn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let ge=b.state.transmissionRenderTarget[Y.id],Ce=Y.viewport||U;ge.setSize(Ce.z*M.transmissionResolutionScale,Ce.w*M.transmissionResolutionScale);let Be=M.getRenderTarget(),Ne=M.getActiveCubeFace(),Qe=M.getActiveMipmapLevel();M.setRenderTarget(ge),M.getClearColor(G),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),Te&&le.render($);let st=M.toneMapping;M.toneMapping=ki;let $e=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),ee===!0&&De.setGlobalState(M.clippingPlanes,Y),Ns(C,$,Y),We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let mt=0,Ut=V.length;mt<Ut;mt++){let Gt=V[mt],{object:St,geometry:je,material:wt,group:xt}=Gt;if(wt.side===zt&&St.layers.test(Y.layers)){let An=wt.side;wt.side=Rn,wt.needsUpdate=!0,Fs(St,$,Y,je,wt,xt),wt.side=An,wt.needsUpdate=!0,ft=!0}}ft===!0&&(We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge))}M.setRenderTarget(Be,Ne,Qe),M.setClearColor(G,j),$e!==void 0&&(Y.viewport=$e),M.toneMapping=st}function Ns(C,V,$){let Y=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ge=C.length;H<ge;H++){let Ce=C[H],{object:Be,geometry:Ne,group:Qe}=Ce,st=Ce.material;st.allowOverride===!0&&Y!==null&&(st=Y),Be.layers.test($.layers)&&Fs(Be,V,$,Ne,st,Qe)}}function Fs(C,V,$,Y,H,ge){C.onBeforeRender(M,V,$,Y,H,ge),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(M,V,$,Y,C,ge),H.transparent===!0&&H.side===zt&&H.forceSinglePass===!1?(H.side=Rn,H.needsUpdate=!0,M.renderBufferDirect($,V,Y,H,C,ge),H.side=Li,H.needsUpdate=!0,M.renderBufferDirect($,V,Y,H,C,ge),H.side=zt):M.renderBufferDirect($,V,Y,H,C,ge),C.onAfterRender(M,V,$,Y,H,ge)}function Os(C,V,$){V.isScene!==!0&&(V=Re);let Y=he.get(C),H=b.state.lights,ge=b.state.shadowsArray,Ce=H.state.version,Be=W.getParameters(C,H.state,ge,V,$),Ne=W.getProgramCacheKey(Be),Qe=Y.programs;Y.environment=C.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(C.isMeshStandardMaterial?w:D).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Qe===void 0&&(C.addEventListener("dispose",it),Qe=new Map,Y.programs=Qe);let st=Qe.get(Ne);if(st!==void 0){if(Y.currentProgram===st&&Y.lightsStateVersion===Ce)return Ca(C,Be),st}else Be.uniforms=W.getUniforms(C),C.onBeforeCompile(Be,M),st=W.acquireProgram(Be,Ne),Qe.set(Ne,st),Y.uniforms=Be.uniforms;let $e=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($e.clippingPlanes=De.uniform),Ca(C,Be),Y.needsLights=ln(C),Y.lightsStateVersion=Ce,Y.needsLights&&($e.ambientLightColor.value=H.state.ambient,$e.lightProbe.value=H.state.probe,$e.directionalLights.value=H.state.directional,$e.directionalLightShadows.value=H.state.directionalShadow,$e.spotLights.value=H.state.spot,$e.spotLightShadows.value=H.state.spotShadow,$e.rectAreaLights.value=H.state.rectArea,$e.ltc_1.value=H.state.rectAreaLTC1,$e.ltc_2.value=H.state.rectAreaLTC2,$e.pointLights.value=H.state.point,$e.pointLightShadows.value=H.state.pointShadow,$e.hemisphereLights.value=H.state.hemi,$e.directionalShadowMap.value=H.state.directionalShadowMap,$e.directionalShadowMatrix.value=H.state.directionalShadowMatrix,$e.spotShadowMap.value=H.state.spotShadowMap,$e.spotLightMatrix.value=H.state.spotLightMatrix,$e.spotLightMap.value=H.state.spotLightMap,$e.pointShadowMap.value=H.state.pointShadowMap,$e.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=st,Y.uniformsList=null,st}function Ea(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=gr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Ca(C,V){let $=he.get(C);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Nc(C,V,$,Y,H){V.isScene!==!0&&(V=Re),We.resetTextureUnits();let ge=V.fog,Ce=Y.isMeshStandardMaterial?V.environment:null,Be=v===null?M.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Ui,Ne=(Y.isMeshStandardMaterial?w:D).get(Y.envMap||Ce),Qe=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,st=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),$e=!!$.morphAttributes.position,ft=!!$.morphAttributes.normal,mt=!!$.morphAttributes.color,Ut=ki;Y.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Ut=M.toneMapping);let Gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=Gt!==void 0?Gt.length:0,je=he.get(Y),wt=b.state.lights;if(ee===!0&&(me===!0||C!==I)){let $t=C===I&&Y.id===R;De.setState(Y,C,$t)}let xt=!1;Y.version===je.__version?(je.needsLights&&je.lightsStateVersion!==wt.state.version||je.outputColorSpace!==Be||H.isBatchedMesh&&je.batching===!1||!H.isBatchedMesh&&je.batching===!0||H.isBatchedMesh&&je.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&je.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&je.instancing===!1||!H.isInstancedMesh&&je.instancing===!0||H.isSkinnedMesh&&je.skinning===!1||!H.isSkinnedMesh&&je.skinning===!0||H.isInstancedMesh&&je.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&je.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&je.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&je.instancingMorph===!1&&H.morphTexture!==null||je.envMap!==Ne||Y.fog===!0&&je.fog!==ge||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==De.numPlanes||je.numIntersection!==De.numIntersection)||je.vertexAlphas!==Qe||je.vertexTangents!==st||je.morphTargets!==$e||je.morphNormals!==ft||je.morphColors!==mt||je.toneMapping!==Ut||je.morphTargetsCount!==St)&&(xt=!0):(xt=!0,je.__version=Y.version);let An=je.currentProgram;xt===!0&&(An=Os(Y,V,H));let Tt=!1,Pt=!1,jn=!1,Mt=An.getUniforms(),Zt=je.uniforms;if(te.useProgram(An.program)&&(Tt=!0,Pt=!0,jn=!0),Y.id!==R&&(R=Y.id,Pt=!0),Tt||I!==C){te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Mt.setValue(L,"projectionMatrix",C.projectionMatrix),Mt.setValue(L,"viewMatrix",C.matrixWorldInverse);let hn=Mt.map.cameraPosition;hn!==void 0&&hn.setValue(L,ye.setFromMatrixPosition(C.matrixWorld)),ce.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),I!==C&&(I=C,Pt=!0,jn=!0)}if(H.isSkinnedMesh){Mt.setOptional(L,H,"bindMatrix"),Mt.setOptional(L,H,"bindMatrixInverse");let $t=H.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Mt.setValue(L,"boneTexture",$t.boneTexture,We))}H.isBatchedMesh&&(Mt.setOptional(L,H,"batchingTexture"),Mt.setValue(L,"batchingTexture",H._matricesTexture,We),Mt.setOptional(L,H,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",H._indirectTexture,We),Mt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",H._colorsTexture,We));let Kt=$.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&qe.update(H,$,An),(Pt||je.receiveShadow!==H.receiveShadow)&&(je.receiveShadow=H.receiveShadow,Mt.setValue(L,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Zt.envMap.value=Ne,Zt.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(Zt.envMapIntensity.value=V.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=i1()),Pt&&(Mt.setValue(L,"toneMappingExposure",M.toneMappingExposure),je.needsLights&&Fc(Zt,jn),ge&&Y.fog===!0&&de.refreshFogUniforms(Zt,ge),de.refreshMaterialUniforms(Zt,Y,ne,se,b.state.transmissionRenderTarget[C.id]),gr.upload(L,Ea(je),Zt,We)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(gr.upload(L,Ea(je),Zt,We),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Mt.setValue(L,"center",H.center),Mt.setValue(L,"modelViewMatrix",H.modelViewMatrix),Mt.setValue(L,"normalMatrix",H.normalMatrix),Mt.setValue(L,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let $t=Y.uniformsGroups;for(let hn=0,Ar=$t.length;hn<Ar;hn++){let Qn=$t[hn];xe.update(Qn,An),xe.bind(Qn,An)}}return An}function Fc(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function ln(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(C,V,$){let Y=he.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),he.get(C.texture).__webglTexture=V,he.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let $=he.get(C);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let Ra=L.createFramebuffer();this.setRenderTarget=function(C,V=0,$=0){v=C,E=V,_=$;let Y=!0,H=null,ge=!1,Ce=!1;if(C){let Ne=he.get(C);if(Ne.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ne.__webglFramebuffer===void 0)We.setupRenderTarget(C);else if(Ne.__hasExternalTextures)We.rebindTextures(C,he.get(C.texture).__webglTexture,he.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $e=C.depthTexture;if(Ne.__boundDepthTexture!==$e){if($e!==null&&he.has($e)&&(C.width!==$e.image.width||C.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(C)}}let Qe=C.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ce=!0);let st=he.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(st[V])?H=st[V][$]:H=st[V],ge=!0):C.samples>0&&We.useMultisampledRTT(C)===!1?H=he.get(C).__webglMultisampledFramebuffer:Array.isArray(st)?H=st[$]:H=st,U.copy(C.viewport),N.copy(C.scissor),B=C.scissorTest}else U.copy(Ke).multiplyScalar(ne).floor(),N.copy(Xe).multiplyScalar(ne).floor(),B=tt;if($!==0&&(H=Ra),te.bindFramebuffer(L.FRAMEBUFFER,H)&&Y&&te.drawBuffers(C,H),te.viewport(U),te.scissor(N),te.setScissorTest(B),ge){let Ne=he.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ne.__webglTexture,$)}else if(Ce){let Ne=V;for(let Qe=0;Qe<C.textures.length;Qe++){let st=he.get(C.textures[Qe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Qe,st.__webglTexture,$,Ne)}}else if(C!==null&&$!==0){let Ne=he.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,$)}R=-1},this.readRenderTargetPixels=function(C,V,$,Y,H,ge,Ce,Be=0){if(!(C&&C.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne){te.bindFramebuffer(L.FRAMEBUFFER,Ne);try{let Qe=C.textures[Be],st=Qe.format,$e=Qe.type;if(!ce.textureFormatReadable(st)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable($e)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Y&&$>=0&&$<=C.height-H&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Be),L.readPixels(V,$,Y,H,nt.convert(st),nt.convert($e),ge))}finally{let Qe=v!==null?he.get(v).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(C,V,$,Y,H,ge,Ce,Be=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne)if(V>=0&&V<=C.width-Y&&$>=0&&$<=C.height-H){te.bindFramebuffer(L.FRAMEBUFFER,Ne);let Qe=C.textures[Be],st=Qe.format,$e=Qe.type;if(!ce.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.bufferData(L.PIXEL_PACK_BUFFER,ge.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Be),L.readPixels(V,$,Y,H,nt.convert(st),nt.convert($e),0);let mt=v!==null?he.get(v).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,mt);let Ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zu(L,Ut,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ge),L.deleteBuffer(ft),L.deleteSync(Ut),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,$=0){let Y=Math.pow(2,-$),H=Math.floor(C.image.width*Y),ge=Math.floor(C.image.height*Y),Ce=V!==null?V.x:0,Be=V!==null?V.y:0;We.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,Ce,Be,H,ge),te.unbindTexture()};let cs=L.createFramebuffer(),ls=L.createFramebuffer();this.copyTextureToTexture=function(C,V,$=null,Y=null,H=0,ge=null){ge===null&&(H!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=H,H=0):ge=0);let Ce,Be,Ne,Qe,st,$e,ft,mt,Ut,Gt=C.isCompressedTexture?C.mipmaps[ge]:C.image;if($!==null)Ce=$.max.x-$.min.x,Be=$.max.y-$.min.y,Ne=$.isBox3?$.max.z-$.min.z:1,Qe=$.min.x,st=$.min.y,$e=$.isBox3?$.min.z:0;else{let Kt=Math.pow(2,-H);Ce=Math.floor(Gt.width*Kt),Be=Math.floor(Gt.height*Kt),C.isDataArrayTexture?Ne=Gt.depth:C.isData3DTexture?Ne=Math.floor(Gt.depth*Kt):Ne=1,Qe=0,st=0,$e=0}Y!==null?(ft=Y.x,mt=Y.y,Ut=Y.z):(ft=0,mt=0,Ut=0);let St=nt.convert(V.format),je=nt.convert(V.type),wt;V.isData3DTexture?(We.setTexture3D(V,0),wt=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(We.setTexture2DArray(V,0),wt=L.TEXTURE_2D_ARRAY):(We.setTexture2D(V,0),wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let xt=L.getParameter(L.UNPACK_ROW_LENGTH),An=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Tt=L.getParameter(L.UNPACK_SKIP_PIXELS),Pt=L.getParameter(L.UNPACK_SKIP_ROWS),jn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Gt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Gt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,st),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$e);let Mt=C.isDataArrayTexture||C.isData3DTexture,Zt=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Kt=he.get(C),$t=he.get(V),hn=he.get(Kt.__renderTarget),Ar=he.get($t.__renderTarget);te.bindFramebuffer(L.READ_FRAMEBUFFER,hn.__webglFramebuffer),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ar.__webglFramebuffer);for(let Qn=0;Qn<Ne;Qn++)Mt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,he.get(C).__webglTexture,H,$e+Qn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,he.get(V).__webglTexture,ge,Ut+Qn)),L.blitFramebuffer(Qe,st,Ce,Be,ft,mt,Ce,Be,L.DEPTH_BUFFER_BIT,L.NEAREST);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||he.has(C)){let Kt=he.get(C),$t=he.get(V);te.bindFramebuffer(L.READ_FRAMEBUFFER,cs),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,ls);for(let hn=0;hn<Ne;hn++)Mt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Kt.__webglTexture,H,$e+hn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Kt.__webglTexture,H),Zt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.__webglTexture,ge,Ut+hn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$t.__webglTexture,ge),H!==0?L.blitFramebuffer(Qe,st,Ce,Be,ft,mt,Ce,Be,L.COLOR_BUFFER_BIT,L.NEAREST):Zt?L.copyTexSubImage3D(wt,ge,ft,mt,Ut+hn,Qe,st,Ce,Be):L.copyTexSubImage2D(wt,ge,ft,mt,Qe,st,Ce,Be);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Zt?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(wt,ge,ft,mt,Ut,Ce,Be,Ne,St,je,Gt.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(wt,ge,ft,mt,Ut,Ce,Be,Ne,St,Gt.data):L.texSubImage3D(wt,ge,ft,mt,Ut,Ce,Be,Ne,St,je,Gt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ge,ft,mt,Ce,Be,St,je,Gt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ge,ft,mt,Gt.width,Gt.height,St,Gt.data):L.texSubImage2D(L.TEXTURE_2D,ge,ft,mt,Ce,Be,St,je,Gt);L.pixelStorei(L.UNPACK_ROW_LENGTH,xt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,An),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Tt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,jn),ge===0&&V.generateMipmaps&&L.generateMipmap(wt),te.unbindTexture()},this.initRenderTarget=function(C){he.get(C).__webglFramebuffer===void 0&&We.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?We.setTextureCube(C,0):C.isData3DTexture?We.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?We.setTexture2DArray(C,0):We.setTexture2D(C,0),te.unbindTexture()},this.resetState=function(){E=0,_=0,v=null,te.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var wn=new Z(.893,.246,.374).normalize(),is=768,Ps=384,s1=`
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
}`;async function r1(){if(!navigator.gpu)return null;let i=await navigator.gpu.requestAdapter({powerPreference:"low-power"});if(!i)return null;let e=await i.requestDevice();try{let t=is*Ps*16,n=e.createShaderModule({code:s1}),s=await e.createComputePipelineAsync({layout:"auto",compute:{module:n,entryPoint:"main"}}),r=e.createBuffer({size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),a=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),o=e.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}}]}),c=e.createCommandEncoder(),l=c.beginComputePass();l.setPipeline(s),l.setBindGroup(0,o),l.dispatchWorkgroups(is/8,Ps/8),l.end(),c.copyBufferToBuffer(r,0,a,0,t),e.queue.submit([c.finish()]),await a.mapAsync(GPUMapMode.READ);let h=a.getMappedRange().slice(0);return a.unmap(),new Float32Array(h)}finally{e.destroy()}}function a1(){let i=new Float32Array(is*Ps*4);for(let e=0;e<Ps;e++){let t=((e+.5)/Ps-.5)*Math.PI,n=Math.sin(t),s=Math.cos(t),r=1-Math.exp(-Math.max(0,n)*15.4);for(let a=0;a<is;a++){let o=((a+.5)/is-.5)*2*Math.PI,c=s*Math.cos(o),l=s*Math.sin(o),f=.075*Math.max(c*wn.x+n*wn.y+l*wn.z,0)**5,u=4*(a+is*e),d=Math.min(1,Math.max(0,-n*4));i[u]=(.657-.605*r+f)*(1-d)+.16*d,i[u+1]=(.692-.491*r+.67*f)*(1-d)+.166*d,i[u+2]=(.691-.221*r+.365*f)*(1-d)+.122*d,i[u+3]=1}}return i}function bf(i,e,t){at.shadowmap_pars_fragment=at.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );",`float limit=max(abs(shadowCoord.x-.5),abs(shadowCoord.y-.5));
        return mix(1.,shadow,shadowIntensity*(1.-smoothstep(.378,.497,limit)));`),at.fog_fragment=`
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
       float valleyDepth=.247*km+.61*low*(1.-exp(-.87*km))*(1.+shore*.38);
       valleyDepth+=.31*smoothstep(.43,1.38,km)*(1.-.74*high);
       float tau=mix(.76*d/max(.01,fogFar-fogNear),valleyDepth,normalView);
       tau*=1.-.29*high;
       float extinction=1.-exp(-tau*(1.+forward*.49));
       float night=1.-daylight;
       vec3 cool=mix(vec3(.117,.128,.238),vec3(.124,.214,.334),daylight);
       vec3 warm=mix(vec3(.468,.219,.205),vec3(.872,.571,.302),daylight);
       float farField=smoothstep(.48,5.6,km);
       vec3 mist=mix(cool,mix(vec3(.284,.228,.293),vec3(.412,.544,.63),daylight),
           horizon*(.23+.69*farField));
       mist=mix(mist,warm,forward*(.47+.23*night));
       mist+=vec3(.128,.103,.076)*low*farField*daylight;
       mist+=vec3(.22,.079,.036)*night*horizon*farField;
       float veil=clamp(extinction*(.957-.103*high),0.,.956);
       float inversion=smoothstep(.38,1.91,km)*(1.-smoothstep(.027,.173,look.y));
       mist+=vec3(.043,.059,.084)*inversion*(1.-.57*forward);
       mist+=night*vec3(.037,.069,.083)*(1.-forward);
       gl_FragColor.rgb=mix(gl_FragColor.rgb,mist,veil);
       }
    #endif`,at.tonemapping_fragment=`
      vec3 sceneEnergy=max(gl_FragColor.rgb,vec3(0.));
      float L=dot(sceneEnergy,vec3(.2126,.7152,.0722));
      sceneEnergy+=vec3(.002,.005,.009)*exp(-L*11.);
      vec3 over=max(vec3(0.),sceneEnergy-.59);
      gl_FragColor.rgb=min(sceneEnergy,vec3(.59))+over/(1.+over*2.35);
    `;let n,s=(r,a)=>{let o=new Uint16Array(is*Ps*4);for(let l=0;l<o.length;l++)o[l]=bs.toHalfFloat(r[l]);let c=new bn(o,is,Ps,Un,Jn);c.minFilter=c.magFilter=Bt,c.mapping=ur,c.needsUpdate=!0,c.colorSpace=Ui,i.background=i.environment=c,i.environmentIntensity=.27,i.userData.atmosphere=a?"WebGPU":"analytic",n?.dispose(),n=c,t()};return s(a1(),!1),Promise.race([r1(),new Promise(r=>setTimeout(()=>r(null),2800))]).then(r=>{r&&s(r,!0)}).catch(r=>{})}var Sc={value:null},ih={value:null},Mf={value:null},Sf={value:1};async function wf(i){let e=new Uint8Array(256),t=0;for(let[r,a,o]of i)o===.5&&(e[2*r+32*a]=++t);ih.value=new bn(e,16,16,wi),ih.value.needsUpdate=!0;let n=new Image,s=document.getElementById("irradiance");n.src="course-light.webp?v=1",s&&s.remove();try{await n.decode();let r=Sc.value=new sn(n);r.flipY=!1,r.colorSpace=Hn,r.magFilter=r.minFilter=Bt,r.generateMipmaps=!1,r.needsUpdate=!0}catch{Sf.value=0,Sc.value=new bn(new Uint8Array([0,0,0,255]),1,1),Sc.value.needsUpdate=!0}}function Tf(i){Mf.value=i}var sh=`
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
`;function rh(i){Object.assign(i,{bounceAtlas:Sc,bounceIndex:ih,solarKey:{value:wn},giAmount:Sf,groundAltitude:Mf})}function ss(i){rh(i.uniforms),i.fragmentShader=sh+i.fragmentShader.replace("#include <lights_fragment_begin>",`
        #include <lights_fragment_begin>
        #if defined(RE_IndirectDiffuse)
        vec3 cameraRelative=vViewPosition*mat3(viewMatrix);
        irradiance=localIrradiance(irradiance,cameraPosition-cameraRelative,
             geometryNormal*mat3(viewMatrix),length(cameraRelative));
        #endif
    `)}function Af(i,e){let t=new bn(i,e,e,wi);return t.magFilter=Bt,t.minFilter=$n,t.generateMipmaps=!0,t.needsUpdate=!0,t}var o1=Af(new Uint8Array(1),1);function Ef(i,e){let t=new Map,n=e?512:896;for(let[,s,,r]of i)for(let a=2;a<r.length;a+=2){let o=r[a-2]*.01,c=r[a-1]*.01,l=r[a]*.01-o,h=r[a+1]*.01-c,f=Math.ceil(Math.hypot(l,h)/38),u=s*.5;for(let d=0;d<f;d++){let m=o+l*d/f,g=c+h*d/f,x=l/f,p=h/f,S=Math.min(m,m+x)-u-12,b=Math.max(m,m+x)+u+12,y=Math.min(g,g+p)-u-12,T=Math.max(g,g+p)+u+12;for(let M=Math.floor(S/2020);M<=Math.floor(b/2020);M++)for(let P=Math.floor(y/2020);P<=Math.floor(T/2020);P++){let E=M*32+P;t.has(E)||t.set(E,[]),t.get(E).push([m-M*2020,g-P*2020,x,p,u])}}}return(s,r,a)=>{let o=t.get(64*s+2*r);if(a!==.5||!o)return o1;let c=new Uint8Array(n*n),l=2020/n;for(let[h,f,u,d,m]of o){let g=m+11,x=1/Math.max(1e-4,u*u+d*d),p=Math.max(0,Math.floor((Math.min(h,h+u)-g)/l)),S=Math.min(n,(Math.max(h,h+u)+g)/l),b=Math.max(0,Math.floor((Math.min(f,f+d)-g)/l)),y=Math.min(n,(Math.max(f,f+d)+g)/l);for(let T=b;T<y;T++)for(let M=p;M<S;M++){let P=(M+.5)*l-h,E=(T+.5)*l-f,_=Math.min(1,Math.max(0,(u*P+d*E)*x)),v=P-u*_,R=E-d*_,I=Math.sqrt(v*v+R*R)-m,U=M+T*n;c[U]=Math.max(c[U],Math.min(255,Math.round((10-I)*18.2)))}}return Af(c,n)}}var ah=ci.clamp,Ds=ci.smoothstep;function _r(i,e,t=0){let n=i.length,s=Math.ceil(e*3),r=[],a=new Float64Array(n),o=0;for(let c=-s;c<=s;c++){let l=Math.exp(-.5*(c/e)**2);r.push(l),o+=l}for(let c=0;c<n;c++){let l=0;for(let h=-s;h<=s;h++)l+=r[h+s]*i[ah(c+h+t,0,n-1)];a[c]=l/o}return a}function Cf(i,e,t,n,s){let r=Math.ceil(i*256),a=r+1,o=()=>new Float64Array(a),c=Array.from({length:a},(E,_)=>e(_/r*i)),l=_r(c.map(E=>E.x),2.7),h=_r(c.map(E=>E.z),2.7),f=_r(c.map(E=>E.y),5),u=o();for(let E=0;E<a;E++){let _=Math.max(0,E-4),v=Math.min(a-1,E+4),R=Math.atan2(l[_]-l[v],h[_]-h[v]),I=E?u[E-1]:R;u[E]=I+Math.atan2(Math.sin(R-I),Math.cos(R-I))}let d=_r(u,14,4),m=o(),g=o(),x=o(),p=new Map,S=(E,_)=>Math.floor(E/40)*2048+Math.floor(_/40);function b(E,_,v,R){let I=S(E,_);p.has(I)||p.set(I,[]),p.get(I).push(E,_,v,R)}for(let[E,_,v,,R]of t)v>=9&&b(E,_,R+2,s(E,_)*1e3+v*1.07);for(let E of n){let _=1/0,v=-1/0,R=1/0,I=-1/0;for(let B=1;B<E.length;B+=2)_=Math.min(_,E[B]),v=Math.max(v,E[B]),R=Math.min(R,E[B+1]),I=Math.max(I,E[B+1]);let U=(_+v)*.5,N=(R+I)*.5;b(U,N,Math.min(34,Math.hypot(_-v,I-R)*.5),s(U,N)*1e3+E[0]*1.08+3.6)}let y=o();for(let E=0;E<a;E++)y[E]=Ds(Math.abs(d[Math.min(a-1,E+16)]-d[Math.max(0,E-16)]),.14,1.46);let T=_r(y,15,5);for(let E=0;E<a;E++){let _=E/r*i,v=(ne,fe,ze)=>Ds(_,ne-ze,ne)*(1-Ds(_,fe,fe+ze)),R=v(12.94,13.45,.56),I=v(18.38,18.74,.49),U=v(21.39,21.83,.45),N=v(5.41,5.68,.27),B=Ds(_,25.91,26.15),G=R+I+U;d[E]+=.034*Math.sin(_*2.72)-.21*R+.32*I-.284*U-.119*N-.047*B;let j=1-Ds(_,.03,.52);m[E]=.235-.054*j+.113*T[E]+.013*Math.cos(_*3.8)+.053*G-.018*N-.021*B,g[E]=.094+.022*j+.033*T[E]+.006*Math.cos(_*2.3)+.036*G-.013*N-.021*B;let z=Math.sin(d[E])*g[E]*1e3*Math.cos(m[E]),se=Math.cos(d[E])*g[E]*1e3*Math.cos(m[E]);for(let ne of[1,.79,.59]){let fe=(l[E]+16.16)*1e3+z*ne,ze=(h[E]+16.16)*1e3+se*ne,Ke=s(fe,ze)*1e3+5,Xe=S(fe,ze);for(let tt=-1;tt<=1;tt++)for(let q=-1;q<=1;q++){let ee=p.get(Xe+2048*tt+q);if(ee)for(let me=0;me<ee.length;me+=4){if(ee[me+3]<Ke)continue;let we=ee[me]-fe,ye=ee[me+1]-ze,ke=ee[me+2],Re=1-Ds(we*we+ye*ye,ke*ke,(ke+9)**2);Ke=Math.max(Ke,f[E]*1e3+(ee[me+3]+2-f[E]*1e3)*Re)}}x[E]=Math.max(x[E],(Ke*.001-f[E])/ne-Math.sin(m[E])*g[E])}}let M=o();for(let E=0;E<a;E++)for(let _=-24;_<=24;_++){let v=x[ah(E+_,0,a-1)]*(1-Ds(Math.abs(_),4,24));M[E]=Math.max(M[E],v)}let P=_r(M,6,2);return(E,_)=>{let v=ah(E/i*r,0,r),R=Math.min(r-1,Math.floor(v)),I=v-R,U=ne=>ne[R]+I*(ne[R+1]-ne[R]),N=U(m),B=U(g),G=B*Math.cos(N),j=B*Math.sin(N)+Math.min(.026,U(P)),z=e(E),se=_?.48:.78;return z.x+=(U(l)-z.x)*se,z.z+=(U(h)-z.z)*se,z.y=U(f),{center:z,yaw:U(d),pitch:Math.atan2(j,G)+(_?.023:0),dist:Math.hypot(G,j)*(_?1.09:1)}}}var hi=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),li=(i,e,t)=>i+(e-i)*t,It=Math.PI*2,pa=Z,kt=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296);function Tn(i,e){let t=Math.imul(i*97|0,1597334677)^Math.imul(e*89|0,3812015801);return t=Math.imul(t^t>>>16,569420461),(t^t>>>15)>>>0}var oh=new Map;function wc(i){if(typeof i!="number")return i;if(!oh.has(i)){let e=new Je(i);oh.set(i,[e.r,e.g,e.b])}return oh.get(i)}var Vt=(i,e)=>wc(i).map(t=>t*e),Tc=(i,e,t)=>{let n=wc(e);return wc(i).map((s,r)=>li(s,n[r],t))};var Ls=[0,1,0],cn=(i,e,t=1)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],ma=(i,e,t)=>[li(i[0],e[0],t),li(i[1],e[1],t),li(i[2],e[2],t)];function rs(i,e,t){let n=e[0]-i[0],s=e[1]-i[1],r=e[2]-i[2],a=t[0]-i[0],o=t[1]-i[1],c=t[2]-i[2],l=s*c-r*o,h=r*a-n*c,f=n*o-s*a,u=Math.hypot(l,h,f)||1;return[l/u,h/u,f/u]}var Lt=class{constructor(){this.pos=[],this.uv=[],this.no=[],this.rgb=[],this.index=[]}vert(e,t,n,s){let r=this.pos.length/3;return this.pos.push(...e),this.uv.push(...t),this.no.push(...s),this.rgb.push(...wc(n)),r}face(e,t,n,s,r,a=[0,0,1,1],o=null,c=null){let l=o||rs(e,t,n),[h,f,u,d]=a,m=this.vert(e,[h,f],c?c[0]:r,l);this.vert(t,[u,f],c?c[1]:r,l),this.vert(n,[u,d],c?c[2]:r,l),this.index.push(m,m+1,m+2),s&&(this.vert(s,[h,d],c?c[3]:r,l),this.index.push(m,m+2,m+3))}box(e,t,n,s,r,a,o,c=1,l=0,h=!1,f=[0,0,1,1],u=null){let d=c*s*.5,m=l*s*.5,g=-l*a*.5,x=c*a*.5,p=[e-d-g,t,n-m-x],S=[e+d-g,t,n+m-x],b=[e+d+g,t,n+m+x],y=[e-d+g,t,n-m+x],T=[p[0],t+r,p[2]],M=[S[0],t+r,S[2]],P=[b[0],t+r,b[2]],E=[y[0],t+r,y[2]];this.face(S,p,T,M,o,f,[l,0,-c]),this.face(b,S,M,P,o,f,[c,0,l]),this.face(y,b,P,E,o,f,[-l,0,c]),this.face(p,y,E,T,o,f,[-c,0,-l]),this.face(T,E,P,M,u||o,f,Ls),h&&this.face(p,S,b,y,Vt(o,.6),f,[0,-1,0])}beam(e,t,n,s,r,a=5,o=[0,0,1,1]){let c=new pa(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),l=new pa().crossVectors(c,Math.abs(c.z)<.93?new pa(0,0,1):new pa(1,0,0)).normalize(),h=new pa().crossVectors(c,l),f=(m,g,x)=>[g[0]+x*(l.x*Math.cos(m)+h.x*Math.sin(m)),g[1]+x*(l.y*Math.cos(m)+h.y*Math.sin(m)),g[2]+x*(l.z*Math.cos(m)+h.z*Math.sin(m))],u=f(0,e,n),d=f(0,t,s);for(let m=1;m<=a;m++){let g=It*m/a,x=f(g,e,n),p=f(g,t,s);this.face(u,x,p,d,r,o),u=x,d=p}}geometry(e=!0){let t=new kn;if(e)for(let n=0;n<this.pos.length;n+=3)this.pos[n]=this.pos[n]*.001-16.16,this.pos[n+1]*=.001,this.pos[n+2]=this.pos[n+2]*.001-16.16;return t.setAttribute("position",new tn(this.pos,3)),t.setAttribute("normal",new tn(this.no,3)),t.setAttribute("uv",new tn(this.uv,2)),t.setAttribute("color",new tn(this.rgb,3)),t.setIndex(this.index),t}finish(e,t,n=!0,s=!0){if(!this.index.length)return;let r=new rn(this.geometry(),t);return r.castShadow=n,r.receiveShadow=s,e.add(r),r}};function yr(i){i.removeFromParent(),i.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry&&!e.userData.shared&&e.geometry.dispose()})}var Kn=320,br,In=(i,e=.018,t=.018,n=.982,s=.982)=>[(i%4+e)*.25,(3-(i>>2)+t)*.25,(i%4+n)*.25,(3-(i>>2)+s)*.25];function c1(){if(br)return br;let i=document.createElement("canvas");i.width=i.height=4*Kn;let e=i.getContext("2d"),t=kt(411),n=Array.from({length:256},(c,l)=>"rgb("+l+","+l+","+l+")"),s=c=>n[hi(c,0,255)|0],r=(c,l,h,f,u,d)=>{e.lineWidth=u,e.strokeStyle=s(d),e.beginPath(),e.moveTo(c,l),e.lineTo(h,f),e.stroke()},a=(c,l,h,f,u,d)=>{e.fillStyle=s(d),e.beginPath(),e.ellipse(c,l,h,f,u,0,It),e.fill()};function o(c,l){e.save(),e.translate(c%4*Kn,(c>>2)*Kn),e.beginPath(),e.rect(3,3,Kn-6,Kn-6),e.clip(),l(),e.restore()}for(let c of[0,1,2,3,4,8,9,10,12,15])o(c,()=>{let l=c===4,h=c===8,f=c===9,u=c>=10,d=l?70:u?47:h?30:35;e.translate(160,160);let m=[];for(let g=0;g<d;g++){let x=g*2.39996+t()*.8,p=Math.sqrt((g+t())/d),S=Math.cos(x)*p*(l?126:114),b=Math.sin(x)*p*119,y=.63*Math.sqrt(1-p*p)+.37*t(),T=(u?23:26)*(t()*.69+.68);m.push([S,b,T,y]);let M=S*.51+t()*30-15,P=(b+99)*.44;r(0,94,M,P,t()*2.6+1.17,95),r(M,P,S,b,1.6,134)}m.sort((g,x)=>g[3]-x[3]);for(let[g,x,p,S]of m){let b=141+67*S;h||a(g,x,p*.48,p*.41,0,b*.69);let y=l?50:u?32:h?41:65;for(let T=0;T<y;T++){let M=t()*It,P=Math.sqrt(t()),E=Math.cos(M)*P,_=Math.sin(M)*P,v=b+t()*110-26*P-42*_-18*E-28,R=(l?4.65:h?10:f?8.6:6.12)*(.52+t()*.95),I=R*(h?.219:f?.41:.26+t()*.34),U=h?1.29-E*.89+t()*.64:M+t()-.5,N=g+E*p,B=x+_*p;a(N,B,R,I,U,v),T%4===0&&a(N,B,R*.88,I*.29,U,v*1.28),c===12&&T%7===0&&S>.38&&(e.fillStyle=t()<.65?"#ff947b":"#ffcd6a",e.beginPath(),e.arc(N+2,B-3,4.6+t()*3.3,0,It),e.fill())}}});o(5,()=>{e.translate(160,0),r(0,320,0,7,8,171);for(let c=0;c<59;c++){let l=(c+t()*.47)/59;for(let h of[-1,1]){if(t()<.054)continue;let f=312-l*297+t()*2.45,u=h*(33+110*Math.pow(Math.sin(Math.PI*l),.62))*(.76+t()*.28),d=Math.min(f-7,21+39*l+t()*23),m=(t()-.6)*23,g=145+t()*111,x=u*(.84+t()*.15);e.beginPath(),e.moveTo(0,f+3.1),e.quadraticCurveTo(u*.66,f-d*.45+m,x,f-d),e.quadraticCurveTo(u*.56,f-d*.46+m-5.5,0,f-2.7),e.fillStyle=s(g),e.fill(),e.beginPath(),e.moveTo(0,f),e.quadraticCurveTo(u*.61,f-d*.46+m-3,x,f-d),e.strokeStyle=s(g*.63),e.lineWidth=1.3,e.stroke()}}r(0,320,0,16,3,238)}),o(6,()=>{e.translate(160,0),r(0,Kn,0,4,8,110);for(let c=0;c<49;c++)for(let l of[-1,1]){let h=Kn-22-c*5.8,f=l*(125-c*1.9)*(.72+t()*.38);r(0,h,f,h-23,4,130);for(let u=0;u<50;u++){let d=t();r(f*d,h-d*23,f*d+l*(3+t()*15),h-d*23-t()*17,2+t()*4,133+t()*118)}}}),o(13,()=>{r(160,319,160,168,10,184);for(let c=0;c<43;c++){let l=-1.62+c*.077,h=128+t()*20-13*Math.abs(l),f=(d,m)=>[160+Math.sin(d)*m,164-Math.cos(d)*m],u=f(l,h);e.fillStyle=s(134+t()*103),e.beginPath(),e.moveTo(160,178);for(let d of[f(l-.053,h*.74),u,f(l+.05,h*.64)])e.lineTo(...d);e.fill(),r(160,175,...u,1.73,241),t()<.38&&r(...u,u[0]+Math.sin(l)*6,u[1]+17+t()*21,1.8,158)}});for(let c of[7,14])o(c,()=>{e.fillStyle=s(212),e.fillRect(0,0,Kn,Kn);for(let l=0;l<2700;l++){let h=t()*Kn,f=t()*Kn;r(h,f,h+t()*9-4,f+4+t()*24,1+t()*5,161+t()*91)}if(c===14)for(let l=0;l<18;l++){let h=Kn*l/18;for(let f=0;f<13;f++){let u=f*25,d=4*Math.sin(f*.41+l);r(u,h+d,u+26,h+d+2,4,111+t()*42),r(u,h+d+3,u+24,h+d+5,2,240)}}});return o(11,()=>{for(let c=0;c<157;c++){let l=(t()-.5)*2,h=160+l*(52+t()*92),f=19+l*l*144+t()*113,u=160+l*62,d=269-t()*104;if(e.beginPath(),e.moveTo(u,319),e.quadraticCurveTo(u,d,h,f),e.quadraticCurveTo(u+6+t()*4,d,u+4,319),e.fillStyle=s(117+t()*127),e.fill(),c%4===0)for(let m=0;m<8;m++)a(h-l*m*2.4,f+3*m,6,1.85,-1.57+l*.7+(m%2-.5)*.81,200+t()*54)}}),br=new ai(i),br.colorSpace=pn,br.anisotropy=4,br}function xa(i,e=!1,t=!1){let n=new Cn({map:c1(),side:zt,alphaTest:.32,alphaToCoverage:!0,vertexColors:!0});return n.shadowSide=zt,n.customProgramCacheKey=()=>e?"understory":t?"hillside":"canopy",n.onBeforeCompile=s=>{ss(s),s.uniforms.gust=i,s.vertexShader=`uniform vec2 gust;
varying float blade;
`+s.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
            blade=float(!((uv.x>.75 && uv.y>.5 && uv.y<.75) || (uv.x>.5 && uv.x<.75 && uv.y<.25)));
            vColor.xyz=mix(color,vColor.xyz,blade);
        `).replace("#include <begin_vertex>",`#include <begin_vertex>
            float phase=instanceMatrix[3].x*143.+instanceMatrix[3].z*102.;
            float stiffness=position.y*position.y*${e?"3.27":"1.0"};
            transformed.x+=stiffness*(.018*gust.x+.009*sin(phase+gust.y*1.94));
            transformed.z+=stiffness*.009*cos(phase+gust.y*2.64);
            transformed.y+=stiffness*blade*.0028*sin(phase+position.z*7.+gust.y*3.9);
        `),s.fragmentShader=`varying float blade;
`+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            ${e?`// Alpha-to-coverage feather for sub-pixel ground cover.
            diffuseColor.a*=1.-smoothstep(.19,.313,length(vViewPosition));
            float blossom=smoothstep(.23,.48,sampledDiffuseColor.r-sampledDiffuseColor.g);
            diffuseColor.rgb=mix(diffuseColor.rgb,sampledDiffuseColor.rgb*.81,blossom);`:`diffuseColor.a*=1.-smoothstep(${t?"1.61,2.13":".716,.948"},length(vViewPosition));`}
        `).replace("#include <normal_fragment_begin>",at.normal_fragment_begin.replace("normal *= faceDirection;","")).replace("#include <lights_lambert_pars_fragment>",at.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
                float trans=pow(max(0.,dot(-directLight.direction,geometryViewDir)),4.);
                float rim=max(0.,dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
                vec3 scattering=vec3(1.13,1.,.56)*(.091+.29*trans)*(1.-dotNL*.75);
                vec3 irradiance = directLight.color*(dotNL+blade*scattering);
                reflectedLight.directSpecular+=directLight.color*(.009*blade*pow(rim,21.)*dotNL);
            `)).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*blade*${e?".274":".087"};
            #include <opaque_fragment>`)},n}var ui={value:new ht},l1,h1;function ch(){return h1??=xa(ui)}function Rf(i){return l1??=[lh(0,517,i),ch()]}function lh(i,e,t){let n=new Lt,s=kt(e),r=!t&&e%3===0,a=t?1.237:.854,o=t?.07:s()*.39+.095,c=m=>[o*m*(.23+.77*m),a*m,-.1*Math.sin(m*3.1)],l=[.39,.31,.238],h=In(14,.056,.06,.944,.94);if(t){let m=t.attributes.position;for(let g=0;g<504;g+=3){let x=[],p=[];for(let y=g;y<g+3;y++){let T=m.getY(y)/a,M=c(T),P=1.31+.62*(1-T)**6+.84*T**8;x.push([M[0]+m.getX(y)*P,M[1],M[2]+m.getZ(y)*P]);let E=Math.floor(g/84),_=Math.atan2(m.getZ(y),m.getX(y));p.push([.625+Math.sin(_*2+.4)*.105,.024+.201*hi(T*6-E)])}let S=rs(...x),b=n.pos.length/3;x.forEach((y,T)=>n.vert(y,p[T],l,S)),n.index.push(b,b+1,b+2)}}else{let m=[7,4,2,1][i],g=x=>(r?.045:.065)+.064*(1-x)**7+.019*x**6;for(let x=0;x<m;x++){let p=x/m,S=(x+1)/m;n.beam(c(x?p:-.03),c(S),g(p),g(S),l,i===0?8:5,h)}}let f=c(1);i<2&&(n.beam(c(.914),c(.967),.075,.123,[.184,.112,.053],8,h),n.beam(c(.967),f,.13,.084,[.224,.137,.076],8,h));let u=(r?[37,24,16,10]:[43,28,18,10])[i],d=[7,4,3,2][i];for(let m=0;m<u;m++){let g=(m+s()*.65)/u,x=m*2.39996+s()*.35,p=g>.808,S=(r?.76:1)*(.83+.33*s())*(p?.68:1),b=S*(t?.279:.215),y=(r?.264:.157)*(.78+.49*s())*(i>1?1.34:1),T=[-Math.sin(x),0,Math.cos(x)],M=1.35-g*2.07+.315*s(),P=(r?.69:1.38)*(.76+s()*.49+.23*g),E=s()-.5,_=p?[1.13,.618,.467]:g>.706?[.99,.945,.78]:[.83+s()*.28,1,.82+s()*.55],v=(1.13-.46*g)*(.68+.59*s());for(let R=0;R<=d;R++){let I=R/d,U=M-P*I,N=(Math.sin(M)-Math.sin(U))*S/P,B=(Math.cos(U)-Math.cos(M))*b/P,G=cn([f[0]+Math.cos(x)*N,f[1]+B-g*.025,f[2]+Math.sin(x)*N],T,E*I*I*.28),j=Vt(_,v*(.42+I*.86+.29*Math.sin(I*3)));for(let z of[-1,0,1]){let se=cn(G,T,y*z);se[1]-=Math.abs(z)*(.022+.012*I+z*.048*E*I);let ne=cn([-Math.sin(U)*Math.cos(x),Math.cos(U)*1.88+.27,-Math.sin(U)*Math.sin(x)],T,.4*z+E*I),fe=In(r?13:5),ze=li(fe[0],fe[2],.5+.5*z),Ke=n.vert(se,[ze,li(fe[1],fe[3],I)],z?Vt(j,.82):j,ne);R&&z!==-1&&n.index.push(Ke-4,Ke-3,Ke,Ke-4,Ke,Ke-1)}}}return n.geometry(!1)}var va=new Map,If,Ac=i=>[va.get(i),If[i]],Pf=new zi({vertexColors:!0,roughness:.62,metalness:.075,side:zt,envMapIntensity:.31}),Df=new Cn({vertexColors:!0,side:zt});Pf.onBeforeCompile=Df.onBeforeCompile=ss;var ga=new Ht;function u1(){let i=new Lt;i.box(0,.037,0,1.53,.185,1.53,4338987);for(let e of[-1,1])i.box(0,.179,e*.764,1.61,.066,.078,6709850),i.box(e*.764,.179,0,.078,.066,1.45,6709850);for(let e=0;e<32;e++){let t=e*It/32,n=(e+1)*It/32,s=(a,o,c)=>[Math.cos(a)*o,c,Math.sin(a)*o],r=.728/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));for(let a of[.468,.664])i.face(s(t,a+.032,.24),s(t,a-.032,.24),s(n,a-.032,.24),s(n,a+.032,.24),5459527,void 0,[0,1,0]);i.face(s(t-.042,.48,.233),s(t+.042,.48,.233),s(t+.042,r,.233),s(t-.042,r,.233),7169111,void 0,[0,1,0])}return i.geometry(!1)}function Lf(i){va.set("Street grate",u1()),If=i.growth,delete i.growth;let e=new Je;for(let[t,[n,s]]of Object.entries(i)){let r=new kn,a=[],o=[];for(let c=0;c<s.length;c+=4){e.setHex(s[c+3]);for(let l=0;l<3;l++){let h=s[c+l]*3,f=n[h+2]*.001;t==="Date crown"&&(c>=672?f=1.237+(f-1.237)*.285:f*=1.237/1.256),a.push(n[h]*.001,f,-n[h+1]*.001),t==="Date crown"&&c>=672?o.push(e.r*.63,e.g*.66,e.b*.86):o.push(e.r,e.g,e.b)}}r.setAttribute("position",new tn(a,3)),r.setAttribute("color",new tn(o,3)),r.computeVertexNormals(),va.set(t,r)}}function fn(i,e,t,n,s,r=0,a=1,o=a,c=a){let l=i.userData.placements??=new Map;l.has(e)||l.set(e,[]),l.get(e).push([t,n,s,r,a,o,c])}function Mr(i){if(i.userData.placements){for(let[e,t]of i.userData.placements){let n=["Date crown","Wild oat","Agave"].includes(e),[s,r]=e==="Date crown"?Rf(va.get(e)):[va.get(e),n?Df:Pf],a=new Zn(s,r,t.length);a.name=e;let o=0;for(let[c,l,h,f,u,d,m]of t)ga.position.set(c*.001-16.16,l*.001,h*.001-16.16),ga.rotation.set(0,f,0),ga.scale.set(u*.001,d*.001,m*.001),ga.updateMatrix(),e==="Date crown"&&a.setColorAt(o,new Je([8886114,8228196,7637588,8755049][Tn(c,h)%4])),a.setMatrixAt(o++,ga.matrix);a.castShadow=e!=="Wild oat",a.receiveShadow=!0,i.add(a)}delete i.userData.placements}}function Uf(i,e){let t=new _n,n=(s,r,a,o=0,c=1,l=c,h=c,f=0)=>fn(t,s,r,e(r,a)*1e3+f,a,o,c,l,h);n("Campanile",22197.7,8594.6,.074),n("PostHall",22207,8599,Math.PI+.074),n("Nave",17423.1,27133.5,.044,1,1,1,1.35),n("Basilica",17433.4,27151.1,.044);for(let s=0;s<34;s++)n("Arcade",22223+s*3.91,8564-s*.39,.099);for(let s=0;s<10;s++){let r=27182+s*9;for(let a of[-1,1])n("Date crown",17340+a*15,r,s,3.35,10+Math.sin(s*5+a)*1.8,3.35)}return Mr(t),i.add(t),t}function Nf(i,e,t){let n=(s,r,a,o,c,l=c,h=c,f=0)=>fn(e,s,r,t(r,a)*1e3+f,a,o,c,l,h);for(let[s,r,a,o]of i.props)s===4&&n("Lantern",r,a,o,1,1,1,.14),s===5&&n("Slat bench",r,a,o,1,1,1,.12);for(let[s,r,a,o,c,l,h,f,u,d]of i.stripes){let m=kt(Tn(s,r)),g=(p,S,b,y,T,M=T,P=T,E=0)=>n(p,s+S*a-b*o,r+S*o+b*a,y,T,M,P,E),x=-Math.atan2(o,a);if(h===1&&c>14)for(let p of[-1,1])g("Inlet",c*.61,p*(f*.5-.34),x+Math.PI/2,1,1,1,.074);if(h===3&&l===0&&c>5&&g("Trail board",4,f*.5+1.16,x+Math.PI/2,1),h===1&&c>13&&d&2){let p=r>26500,S=p||s>21200&&s<23200&&r<9100,b=m()>.5?1:-1;if(m()>.4&&g("Hydrant",c*.48,b*(f/2+.44),x,.9,1,.9,.15),S&&c>21)for(let y of[-1,1])for(let T=7;T<c-5;T+=13.9){if(m()<.21)continue;let M=y*(f/2+1.18);if(p&&d&32&&m()>.14){let P=3.17+m()*1.08;g("Date crown",T,M,m()*6.28,P,7.5+m()*5.5,P),g("Street grate",T,M,x,1)}else g("Planter",T,M,x,1.48,1.02,1.39,.21),g("Agave",T,M,m()*6.28,.67,.71,.71,.63)}}if(h===3||h===2)for(let p of[-1,1]){let S=f*.5+(h===3?1.1:.5);for(let b=m()*2;b<c;b+=.75+m()*2.55){let y=p*(S+m()**2*2.9),T=.28+m()*.54;g("Wild oat",b,y,m()*6.28,T,T*.9,T),m()<.091&&g("Agave",b,y+p*.85,m()*6.28,T*1.07)}}}Mr(e)}function f1(){let i=new Lt;for(let e=0;e<3;e++){let t=2.39996*e,n=Math.cos(t),s=Math.sin(t),r=(c,l)=>[c*n+.34*l*s,l-.33,-c*s+.34*l*n],a=i.pos.length/3,o=In(e===1?4:1+e);for(let[c,l]of[[-1,0],[1,0],[1,1],[-1,1]]){let h=r(c,l*1.2);i.vert(h,[o[c+1],o[2*l+1]],Vt(16777215,l?1.15:.22),[h[0]*.8,.15+l,h[2]*.8])}i.index.push(a,a+1,a+2,a,a+2,a+3)}return i.geometry(!1)}var Ff=[7435849,7501900,8620124,5860419,5857602,8288851,6057288];function Of(i,e,t,n,s){let r=f1(),a=xa(ui,!1,!0),o=Ac("Shale")[0],c=new zi({vertexColors:!0,roughness:.91,side:zt}),l=new Ht,h=new Je,f=new Map,u=(p,S,b,y,T,M)=>{s.push([p,S,y,0,b*.92,0]);let P=Math.floor(p/505)*512+Math.floor(S/505);f.has(P)||f.set(P,[[],[]]),f.get(P)[+M].push(p*.001-16.16,t(p,S),S*.001-16.16,b*.001,y*.001,b*.001*(.52+.51*T()),T()*It,M?15722460:Ff[Math.floor(T()*Ff.length)],.72+T()*.66)};for(let p of e){if(p.n!==2020)continue;let S=p.r,b=S+1,y=p.n/S,T=p.heights,M=kt(Tn(p.x,p.z));for(let P=1;P<S;P++)for(let E=1;E<S;E++){let _=E+P*b,v=(T[_+1]-T[_-1])/(64*y),R=(T[_+b]-T[_-b])/(64*y),I=v*v+R*R;if(I<.021||T[_]<710)continue;let U=p.x+y*(E+M()-.5),N=p.z+y*(P+M()-.5),B=Math.sin(.023*U-.011*N+Math.sin(.044*N))*.19+Math.sin(.061*N+.027*U)*.13+R*.4;if(M()>(Math.min(.94,.18+I*3.7)+B)*(n?.74:.93))continue;let G=I>.5&&M()<.24,j=G?1:3+Math.floor(M()*5);for(let z=0;z<j;z++){let se=M()*It,ne=z?1+M()*5.6:0,fe=G?.81+M()*1.56:1.15+M()**1.25*2.46;u(U+Math.cos(se)*ne,N+Math.sin(se)*ne,fe,fe*(G?.55+M()*.38:.52+M()*.56),M,G)}}}let d=[];for(let[p,S]of f)for(let b=0;b<2;b++){let y=S[b];if(!y.length)continue;let T=new Zn(b?o:r,b?c:a,y.length/9);for(let M=0;M<y.length;M+=9)l.position.fromArray(y,M),l.scale.fromArray(y,M+3),l.rotation.y=y[M+6],l.updateMatrix(),T.setMatrixAt(M/9,l.matrix),T.setColorAt(M/9,h.setHex(y[M+7]).multiplyScalar(y[M+8]));T.computeBoundingSphere(),T.receiveShadow=!0,T.matrixAutoUpdate=!1,i.add(T),d.push(T)}let m=-100,g=0,x=0;return(p,S)=>{if(!(Math.abs(m-p.x)+Math.abs(g-p.z)<.08&&Math.abs(x-S)<.1)){m=p.x,g=p.z,x=S;for(let b of d){let y=b.boundingSphere;b.visible=S<1.45&&y.center.distanceToSquared(p)<(y.radius+2.35)**2}}}}var Sr=Math.PI/180,d1=Date.UTC(2027,1,21,14,30);function Bf(i,e,t,n){let s=((1377+i)*360/8192-180)*Sr,r=Math.atan(Math.sinh(Math.PI*(1-(3258+e)/4096))),a=(d1+t*1e3)/864e5-10957.5,o=(357.529+.98560028*a)*Sr,c=(280.459+.98564736*a+1.915*Math.sin(o)+.02*Math.sin(2*o))*Sr,l=(23.439-36e-8*a)*Sr,h=Math.atan2(Math.cos(l)*Math.sin(c),Math.cos(c)),f=Math.asin(Math.sin(l)*Math.sin(c)),u=(280.46061837+360.98564736629*a)*Sr+s-h,d=Math.cos(f)*Math.cos(u),m=Math.sin(f);return n.set(-Math.cos(f)*Math.sin(u),d*Math.cos(r)+m*Math.sin(r),d*Math.sin(r)-m*Math.cos(r)).normalize(),Math.asin(n.y)/Sr}function zf(i){let e=Math.floor(i/60)+390;return(Math.floor(e/60)%12||12)+":"+String(e%60).padStart(2,"0")+(e>=720?" PM":" AM")}var Vf,Gf;function kf(i,e,t,n,s,r,a,o){let c=document.createElement("canvas");c.width=e,c.height=t;let l=c.getContext("2d",{alpha:!1});l.scale(e/r,t/a),l.translate(-n,-s),l.lineCap=l.lineJoin="round";let h=new Path2D;for(let u of i){h.moveTo(...u[0]);for(let d of u)h.lineTo(...d);o&&(h.lineTo(u[u.length-1][0],s+a+1e4),h.lineTo(u[0][0],s+a+1e4),h.closePath(),l.fillStyle="white",l.fill(h))}if(o){l.clip(h);for(let u=18;u>0;u--)l.lineWidth=u*u*2.46,l.strokeStyle="rgb("+[128+Math.floor(127*u/18),0,0].join(",")+")",l.stroke(h)}else for(let u=27;u>=1;u--)l.lineWidth=u*2.5,l.strokeStyle="rgb("+[255-8*(u-1),0,0].join(",")+")",l.stroke(h);let f=new ai(c);return f.flipY=!1,f}function Hf({coast:i,river:e}){Vf=kf([i],2048,1024,-1e4,11e3,48e3,24e3,!0),Gf=kf(e,1024,4096,15400,9e3,3100,19300,!1)}function Ec(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.channelMap={value:e?Vf:Gf},s.uniforms.breeze=ui,s.fragmentShader=`uniform sampler2D channelMap; uniform vec2 breeze;
`+s.fragmentShader,e||(s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
if(k==11.&&side>.014)gl_FragColor.a=.075+.22*(1.-side/.044);`))},i.customProgramCacheKey=()=>n+"wet"+e,i}var fi;function _a(){if(fi)return fi;let i=kt(5248),e=512,t=new Uint8Array(e*e*4),n=new Float32Array(e*e);for(let s=0;s<4;s++){n.fill(0);let r=0;for(let a=[3,5,7,9][s];a<=9;a++){let o=1<<a,c=o/e,l=2**(-.52*a);r+=l;let h=new Float32Array(o*o);for(let f=0;f<h.length;f++)h[f]=i();for(let f=0;f<e;f++)for(let u=0;u<e;u++){let d=u*c|0,m=f*c|0,g=(d+1)%o,x=u*c-d,p=f*c-m,S=m*o,b=(m+1)%o*o;n[f*e+u]+=l*li(li(h[S+d],h[S+g],x),li(h[b+d],h[b+g],x),p)}}for(let a=0;a<n.length;a++)t[a*4+s]=Math.round(n[a]/r*255)}return fi=new bn(t,e,e),fi.wrapS=fi.wrapT=tr,fi.generateMipmaps=!0,fi.minFilter=$n,fi.magFilter=Bt,fi.needsUpdate=!0,fi.anisotropy=4,fi}var p1=`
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
`;function wr(i,e,t,n="",s=!1){return i.customProgramCacheKey=()=>t+n+e,i.onBeforeCompile=r=>{ss(r),r.uniforms.grain={value:_a()};let a="varying vec2 local; varying vec3 globalPos; "+(s?"varying vec4 data;":"")+`
`;r.vertexShader=(s?`attribute vec4 details;
`:"")+a+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=uv; globalPos=position; `+(s?"data=details;":"")+`
`),r.fragmentShader=p1+(s?`varying vec4 data;
`:"")+e+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t+`
`).replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)},i}var hh=()=>new Cn({vertexColors:!0,side:zt});function Wf(){return wr(hh(),"",`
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
    `,"outgoingLight+=glow*pane;",!0)}function Xf(){return wr(hh(),"",`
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
    `,!0)}var as=()=>wr(hh(),"",`
    vec4 noise=texture2D(grain,globalPos.xz*100.+vec2(globalPos.y*27.,-globalPos.y*70.));
    diffuseColor.rgb*=.91+.12*noise.g+.06*noise.a;
`);function m1(i){let e=new Lt,t=kt(20314+701*i),n=i===1,s=i===3,r=n?8:s?12:10;for(let a=0;a<r;a++){let o=a*2.39996+t()*.41,c=Math.sin(o),l=Math.cos(o),h=a/r,f=c*h*(n?.56:.66),u=l*h*(n?.56:.66),d=n?.47+.24*t():.54+.23*t(),m=(s?1.18:.97)+t()*(s?.09:.42)-h*(s?.12:.41),g=n?.37:.26,x=In(n?11:s&&a%4===1?12:i===2?10:t()*4|0),p=1.16+.54*t(),S=e.pos.length/3;for(let[b,y]of[[-1,0],[1,0],[1,1],[-1,1]]){let T=d*b*(y?.87:1),M=[f+l*T+c*g*y,y?m:-.18,u-c*T+l*g*y];e.vert(M,[b<0?x[0]:x[2],y?x[3]:x[1]],Vt(16777215,y?p:.27),[M[0],y?1.59:.24,M[2]])}e.index.push(S,S+1,S+2,S,S+2,S+3)}for(let a=0;a<(n?6:4);a++){let o=a*2.4+t()*.73,c=Math.cos(o),l=Math.sin(o),h=.71+t()*.44,f=.18+t()*.29,u=(d,m)=>[c*h+l*d,m,l*h-c*d];e.face(u(-.21,-.11),u(.21,-.11),u(.31,f),u(-.31,f),Vt(16777215,.93),In(11),[c,1.57,l])}return e.geometry(!1)}var qf=[[7837508,7047752,9410891,7899471,6386754,9673056],[13941888,13545326,11377252,12034921,13806964,12560254],[9341014,6648149,8885864,7569475],[6781250,7438917,6191178,7440721,8683075,7831881]];function x1(){let i=new Lt,e=kt(565);for(let t=0;t<6;t++){let n=t*2.39996,s=Math.cos(n),r=Math.sin(n),a=t<3?.61+e()*.24:.92+e()*.44,o=t<3?.71:.33,c=.16+.22*e(),l=.11+.15*e(),h=i.pos.length/3,f=In(11);for(let[u,d]of[[-1,0],[1,0],[1,1],[-1,1]]){let m=u*o*(d?1:.66),g=c+l*d;i.vert([g*s-r*m,d?a:-.13,g*r+s*m],[u<0?f[0]:f[2],d?f[3]:f[1]],Vt(16777215,d?t<3?1.12:1.78:.21),[s*.51,d?1.3:.33,r*.51])}i.index.push(h,h+1,h+2,h,h+2,h+3)}return i.geometry(!1)}var g1=[12163409,12561514,9015366,10461531,13019758];function Yf({walls:i,beds:e,oats:t=[]},n,s,r){let a=new Map,o=new Set,c=[0,1,2,3].map(m1),l=as(),h=x1(),f=xa(ui,!0),u=(y,T)=>{let M=Math.floor(y/95),P=Math.floor(T/95),E=M*4096+P;return a.has(E)||a.set(E,{x:M*95+47.5,z:P*95+47.5,w:[],b:[],o:[]}),a.get(E)};for(let y=0;y<t.length;y+=4)u(t[y]*.1,t[y+1]*.1).o.push(y);for(let y of i)u(y[0],y[1]).w.push(y);for(let y=0;y<e.length;y+=4)u(e[y]*.1,e[y+1]*.1).b.push(y);let d=new Ht,m=new Je;function g(y){let T=y.group=new _n;if(y.o.length){let v=new Zn(h,f,y.o.length);for(let[R,I]of y.o.entries()){let U=t[I]*.1,N=t[I+1]*.1,B=t[I+2]*1e-4,G=kt(Tn(U,N));d.position.set(U*.001-16.16,s(U,N),N*.001-16.16),d.scale.set(B,B*(.62+.42*G()),B*.83),d.rotation.y=G()*It,d.updateMatrix(),v.setMatrixAt(R,d.matrix),v.setColorAt(R,m.setHex(g1[t[I+3]]).multiplyScalar(.81+.39*G()))}v.receiveShadow=!0,v.castShadow=!0,T.add(v)}let M=[0,0,0,0],P=[0,0,0,0];for(let v of y.b)M[e[v+3]]+=e[v+3]===3?1:3;let E=c.map((v,R)=>M[R]?new Zn(v,f,M[R]):null);for(let v of y.b){let R=e[v]*.1,I=e[v+1]*.1,U=e[v+3],N=e[v+2]*.1,B=kt(Tn(R,I)),G=E[U],j=U===3?1:B()<.68?3:1;for(let z=0;z<j;z++){let se=z?N*(.43+B()*.47):N,ne=R+(z?B()*2.5-1.25:0),fe=I+(z?B()*2.5-1.25:0),ze=s(ne,fe),Ke=U===3?1.12:U===1?.81:U===0?.91:1.01;if(d.position.set(ne*.001-16.16,ze,fe*.001-16.16),d.scale.set(.001*se*(U===3?1.21:1.04),.001*se*Ke*(.71+B()*.49),.001*se*.93),d.rotation.y=B()*It,d.updateMatrix(),G.setMatrixAt(P[U],d.matrix),G.setColorAt(P[U]++,m.setHex(qf[U][Math.floor(B()*qf[U].length)]).multiplyScalar(.87+.49*B())),z===0&&B()<.107){let Xe=se*.52;fn(T,U===1?"Shale":"Agave",ne+.49,ze*1e3,fe+.47,B()*It,Xe,U===1?.33*Xe:Xe*.91,Xe*.87)}}}E.forEach((v,R)=>{v&&(v.count=P[R],v.castShadow=!0,v.receiveShadow=!0,T.add(v))});let _=new Lt;for(let[v,R,I,U,N]of y.w){let B=Math.hypot(I-v,U-R),G=Math.ceil(B/2.31),j=(I-v)/B,z=(U-R)/B,se=kt(Tn(v,R)),ne=N?.87:1.24,fe=N?11969676:13351843;for(let ze=0;ze<G;ze++){let Ke=B*ze/G,Xe=B*(ze+1)/G,tt=v+Ke*j,q=R+Ke*z,ee=s(tt,q)*1e3,me=v+Xe*j,we=R+Xe*z,ye=s(me,we)*1e3;if((ze===0||ze%3===0)&&_.box(tt,ee-.18,q,.312,ne+.27,.312,fe,j,z),N)for(let ke of[.36,.72])_.beam([tt,ee+ke,q],[me,ye+ke,we],.069,.069,8481361,4);else _.face([tt,ee-.31,q],[me,ye-.31,we],[me,ye+ne,we],[tt,ee+ne,q],fe),_.beam([tt,ee+ne,q],[me,ye+ne,we],.114,.114,12888974,4);ze===G-1&&_.box(me,ye-.18,we,.312,ne+.26,.312,fe,j,z)}}_.finish(T,l),Mr(T),n.add(T),o.add(y)}let x=0,p=0,S=0,b=!1;return(y,T)=>{let M=(y.x+16.16)*1e3,P=(y.z+16.16)*1e3;if(!b&&Math.hypot(M-x,P-p)<15&&Math.abs(S-T)<.06)return!1;x=M,p=P,S=T;let E=[];for(let _ of a.values()){let v=Math.hypot(M-_.x,P-_.z),R=v<(r?365:420)&&T<.51;_.group?(_.group.visible=R,(v>532||T>1.45)&&o.size>65&&(yr(_.group),_.group=null,o.delete(_))):R&&E.push([v,_])}E.sort((_,v)=>_[0]-v[0]);for(let[,_]of E.slice(0,4))g(_);return b=E.length>4,E.length>0}}var v1=`varying vec2 screenUV;
void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}`,Zf=`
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
`,_1=Zf+`
 #include <packing>
 uniform mat4 cameraFrame;
 uniform sampler2D reliefMap;
 uniform vec3 keyDirection;
 // Trace towards the moving sun across a DEM in kilometres. The increasing
 // step length resolves nearby cuttings and samples ridges out to 8 km.
 float ridgeVisibility(vec3 origin){
   float visible=1.;
   float t=.029;
   for(int j=0;j<26;j++){
     vec3 q=origin+keyDirection*t;
     if(max(abs(q.x),abs(q.z))>16.14)break;
     float mountain=texture2D(reliefMap,q.xz/32.32+.5).r;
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
     openSky=ridgeVisibility((cameraFrame*vec4(p,1.)).xyz);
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
   gl_FragColor=vec4(ao,energy/11.,min(1.,z*2.),openSky);
 }`,y1=sh+Zf+`
 uniform mat4 cameraFrame;
 uniform sampler2D cloudNoise;
 uniform mat4 projection;
 uniform vec3 keyDirection;
 // Depth-buffer tracing in view space. Resolve a reflected bank, tree or
 // building when one is visible. At the edge of the frame return sky.
 vec3 reflection(vec3 p,vec3 incident,vec3 base,float wet){
    vec3 world=(cameraFrame*vec4(p,1.)).xyz;
    vec2 river=world.xz+16.16;
    if(river.x<15.33||river.x>18.59||river.y<9.||river.y>28.33)return base;
    vec2 wave=textureLod(cloudNoise,world.xz*vec2(40.,162.),clamp(log2(-p.z*54.),.8,6.)).rg-.5;
    vec3 n=normalize(vec3(.15*wave.x,1.,.086*wave.y)*mat3(cameraFrame));
    vec3 ray=reflect(incident,n);
    float facing=clamp(-dot(incident,n),0.,1.);
    vec3 sky=mix(vec3(.194,.289,.374),vec3(.45,.562,.62),smoothstep(.012,.245,keyDirection.y));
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
    float fresnel=.025+.62*pow(1.-facing,4.7);
    float glitter=pow(max(0.,dot(ray,sunlight)),539.)*smoothstep(.008,.119,keyDirection.y);
    hit+=vec3(1.,.73,.41)*glitter*2.4;
    return mix(base,hit,wet*(fresnel+.063)*(1.-smoothstep(.47,.95,-p.z)));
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
    vec3 shade=mix(vec3(.632,.695,.839),vec3(.612,.719,.842),morning);
    color*=light.x*mix(shade,vec3(1.),light.z);
    color+=vec3(.018,.009,.016)*(1.-morning)*exp(-z*2.44);
    // Warm shoulder and skylight fill in shaded ravines.
    float valley=(1.-light.z)*morning;
    color+=vec3(.008,.0084,.0088)*valley*exp(-z*.95);
    color+=scatter*vec3(.034,.027,.021);
    vec3 sharp=(texture2D(sceneTex,uv+vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv-vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv+vec2(0.,pixel.y)).rgb+
       texture2D(sceneTex,uv-vec2(0.,pixel.y)).rgb)*.25;
    color+=clamp((texture2D(sceneTex,uv).rgb-sharp)*.21,vec3(-.012),vec3(.034));
    float path=min(.30,z)*detail;
    float heightAbove=clamp((cameraFrame[3].y-.012)*2.31,0.,1.);
    float shafts=mix(.31,1.,light.y*light.y);
    float haze=path*(.031+.408*pow(mu,5.)*beam*light.z*shafts)*(1.-.25*heightAbove);
    color*=1.-haze;
    color+=haze*mix(vec3(.159,.222,.327),vec3(1.,.69,.34),light.y);
    color+=vec3(1.,.628,.302)*(.033*pow(mu,7.)+.16*pow(mu,73.))*beam*light.z*shafts;
    // Analytic lens response avoids auto-exposure flicker on seeks.
    float directGlare=pow(max(0.,-sunlight.z),9.)*beam;
    float exposure=mix(1.145,.96,morning)*(1.-.132*directGlare);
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
 }`;function $f(i,e,t,n){let s=i.extensions.has("EXT_color_buffer_float"),r=matchMedia("(pointer:coarse)").matches,a=new zn(1,1,{type:s&&!r?Jn:Gn,depthTexture:new Ms(1,1,Si),samples:r?2:4}),o=new zn(1,1,{depthBuffer:!1}),c=new ht,l=new Et,h=new Et,f=new Z,u={projection:{value:t.projectionMatrix},reliefMap:{value:null},keyDirection:{value:wn},cameraFrame:{value:t.matrixWorld},cloudNoise:{value:_a()},sceneTex:{value:a.texture},depthBuffer:{value:a.depthTexture},shadowBuffer:{value:null},atmosphereBuffer:{value:o.texture},pixel:{value:new ht},toSun:{value:l},unproject:{value:h},sunlight:{value:f},nearPlane:{value:t.near},farPlane:{value:t.far},detail:{value:1}},d=new Bi(2,2);rh(u);let m=S=>{let b=new rn(d,new Ln({uniforms:u,vertexShader:v1,fragmentShader:S,depthTest:!1,depthWrite:!1}));return b.frustumCulled=!1,b},g=m(_1),x=m(y1),p=S=>{if(i.getDrawingBufferSize(c),a.setSize(c.x,c.y),o.setSize(Math.ceil(c.x/(r?3:2)),Math.ceil(c.y/(r?3:2))),u.pixel.value.set(1/c.x,1/c.y),u.detail.value=1-ci.smoothstep(S,.43,1.5),i.setRenderTarget(a),i.render(e,t),!n.shadow.map){i.setRenderTarget(null),i.render(e,t);return}h.copy(t.projectionMatrix).invert(),l.multiplyMatrices(n.shadow.matrix,t.matrixWorld),f.copy(wn).transformDirection(t.matrixWorldInverse),u.shadowBuffer.value=n.shadow.map.texture,u.atmosphereBuffer.value=null,i.setRenderTarget(o),i.render(g,t),u.atmosphereBuffer.value=o.texture,i.setRenderTarget(null),i.render(x,t)};return p.relief=S=>{let y=new Uint16Array(2359296);for(let M of[...S].reverse()){let P=Math.round(M.x*1536/32320),E=Math.round(M.z*1536/32320),_=Math.round(M.n*1536/32320);for(let v=0;v<_;v++){let R=Math.round(v*M.r/_)*(M.r+1);for(let I=0;I<_;I++)y[(v+E)*1536+I+P]=bs.toHalfFloat(M.heights[R+Math.round(I*M.r/_)]/32e3)}}let T=new bn(y,1536,1536,wi,Jn);T.minFilter=T.magFilter=Bt,T.needsUpdate=!0,u.reliefMap.value=T,Tf(T)},p}var Gi=3423036,Cc=5000001,uh=10067609;function b1(i,e,t){let[n,s,r,a]=e,o=Math.cos(a),c=Math.sin(a),l=(u,d,m=0)=>[s+o*u-c*m,t+d,r+c*u+o*m],h=(u,d,m,g,x,p,S)=>{let b=l(u,d,m);i.box(b[0],b[1],b[2],g,x,p,S,o,c,!0)},f=(u,d,m,g,x,p=6)=>i.beam(l(0,u),l(0,d),m,g,x,p);if(n===1||n===4){let u=n===1,d=u?7.58:4.18;f(-.14,.49,.245,.207,Gi),f(.48,d,.118,.064,Cc),f(d-.41,d-.19,.102,.102,Gi),u?(i.beam(l(0,d-.27),l(.88,d+.46),.071,.057,Cc,5),i.beam(l(.88,d+.46),l(2.07,d+.57),.057,.049,Cc,5),h(2.21,d+.421,0,.74,.15,.325,Gi),h(2.21,d+.38,0,.63,.05,.272,15260609)):(f(d-.17,d+.072,.11,.253,Cc),f(d+.071,d+.56,.233,.286,15985879),f(d+.56,d+.781,.344,.052,Gi))}else if(n===8){f(-.42,9.54,.164,.117,7954500),h(0,8.34,0,.127,.14,2.55,7954500);for(let d of[-1,1])h(0,8.46,d*1.07,.132,.173,.154,7173491)}else if(n===2){f(-.4,2.61,.053,.045,uh,4);let u=l(.069,2.48),d=(m,g)=>l(.07,2.48+Math.cos(m*It/8+.3927)*g,Math.sin(m*It/8+.3927)*g);for(let m=0;m<8;m++)i.face(d(m,.448),d(m+1,.448),d(m+1,.397),d(m,.397),15985888),i.face(d(m,.397),d(m+1,.397),u,null,11941415)}else if(n===3){f(-.21,.59,.241,.203,Gi),f(.48,6.65,.164,.089,Gi),i.beam(l(0,6.21),l(0,6.45,5.69),.098,.071,Gi),i.beam(l(0,5.25),l(0,6.29,1.8),.048,.048,Gi,4);for(let u of[0,4.94]){let d=u?5.08:3.24;h(0,d,u,.28,1.31,.435,2698281);for(let m=0;m<3;m++)h(.17,d+.18+.38*m,u,.124,.208,.208,[3560519,9004083,10368301][m])}h(0,5.78,2.73,.128,.46,1.72,1860177),h(.067,5.94,2.73,.01,.048,1.38,14670278)}else if(n===5){for(let u of[-.76,.76])h(u,0,.1,.098,.58,.073,Gi);for(let u=0;u<4;u++)h(0,.46,-.21+u*.146,1.94,.053,.132,9463371);h(0,.686,.236,1.94,.189,.061,10581588)}}function Jf(i,e,t){let[n,s,r,a,o,c,l]=e,h=(d,m,g=0)=>{let x=s+a*d-o*g,p=r+o*d+a*g;return[x,t(x,p)*1e3+m,p]},f=Math.max(1,Math.ceil(c/(n===4?3.8:n===1?3.3:3.17))),u=9138519;for(let d=0;d<f;d++){let m=d/f*c,g=(d+1)/f*c;if(n===4){for(let x of[-.73,.73])i.beam(h(m,.145,x),h(g,.145,x),.093,.093,6118487,4);for(let x=m;x<g;x+=.8)i.beam(h(x,.073,-1.25),h(x,.073,1.25),.139,.139,7627863,4)}else if(n===1)i.face(h(m,-.11),h(m,1.44),h(g,1.44),h(g,-.11),12169118),i.face(h(m,1.44,-.144),h(m,1.44,.144),h(g,1.44,.144),h(g,1.44,-.144),13617075);else{let x=n===7,p=x?1.17:n===2?.903:1.39,S=x?u:n===2?uh:8024934,b=x?.106:.057;i.beam(h(m,-.11),h(m,p),b,b,S,4),d===f-1&&i.beam(h(g,-.11),h(g,p),b,b,S,4);for(let y of x?[.45,1.03]:n===2?[.772]:[.33,.91,1.32])n===2&&i.face(h(m,y-.16),h(m,y+.11),h(g,y+.11),h(g,y-.16),uh),i.beam(h(m,y),h(g,y),x?.087:.037,x?.087:.037,S,4)}}}function Kf(i){let e=as();return(t,n)=>{let s=new Lt;for(let[r,a,o,c]of t.banks){let l=kt(Tn(r,a)),h=Math.hypot(o,c);for(let f=l()*2;f<h;f+=1.05+l()*1.77){let u=r+o*f/h,d=a+c*f/h;for(let m=0;m<3;m++){let g=u+l()*7-3.5,x=d+l()*7-3.5,p=.28+l()**2*1.28,S=l()>.42;fn(n,S?"Wild oat":"Shale",g,i(g,x)*1e3+.077,x,l()*It,p*1.3,p*(S?1.1:.44),p)}}}for(let r of t.props){let[a,o,c]=r;a!==6&&a!==4&&a!==5&&b1(s,r,i(o,c)*1e3)}for(let r of t.fences)Jf(s,r,i);for(let[r,a,o,c,l,h,f,u,d,m]of t.stripes){let g=Tn(r,a),x=kt(g),p=(S,b)=>[r+S*o-b*c,a+S*c+b*o];if(f===1&&m&2&&l>21&&(a>26350||a<8800&&r<23100)&&g%3){let S=(g%2?1:-1)*(u/2+.78),b=(y,T)=>{let[M,P]=p(l*T,S);fn(n,y,M,i(M,P)*1e3+.182,P,-Math.atan2(c,o))};if(g%4===1)for(let y=0;y<3;y++)b("Cycle hoop",.31+y*1.344/l);else b("Litter bin",.28)}if(f===12&&m&64)for(let S of[-1,1]){let[b,y]=p(0,S*(u/2+.3));Jf(s,[2,b,y,o,c,l,0],i)}}for(let[r,a,o,c]of t.slots){if(!c)continue;let l=Math.cos(o),h=Math.sin(o),f=r+l*2.26,u=a+h*2.26;s.box(f,i(f,u)*1e3+.065,u,.192,.102,1.5,12170146,l,h)}s.finish(n,e),Nf(t,n,i)}}var Us=new ht(-200,-200),ya=document.createElement("canvas");ya.width=ya.height=1024;var Rc=new ai(ya);Rc.generateMipmaps=!1;Rc.minFilter=Bt;var M1=`
 uniform sampler2D contactMap;
 uniform vec2 contactCenter;
 float ambientContact(vec2 pos){
   vec2 q=(pos-contactCenter)*vec2(1.,-1.)/.632;
   return mix(1.,texture2D(contactMap,.5+q).r,1.-smoothstep(.386,.499,max(abs(q.x),abs(q.y))));
 }
`;function Ic(i,e="globalPos.xz"){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.contactMap={value:Rc},s.uniforms.contactCenter={value:Us},s.fragmentShader=M1+s.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=ambientContact("+e+`);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>n+"contact"+e,i}function jf(i,e){let t=ya.getContext("2d",{alpha:!1}),n=new Map;function s(c,l){let h=Math.floor(c/160),f=Math.floor(l/160),u=h*1e3+f;return n.has(u)||n.set(u,{x:h*160+80,z:f*160+80,b:[],t:[]}),n.get(u)}for(let c of i)s(c[0],c[1]).t.push(c);for(let c of e)s(c[1],c[2]).b.push(c);let r=document.createElement("canvas");r.width=r.height=64;let a=r.getContext("2d"),o=a.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"#000000ad"),o.addColorStop(.33,"#0000006b"),o.addColorStop(.69,"#0000002a"),o.addColorStop(1,"#00000000"),a.fillStyle=o,a.fillRect(0,0,64,64),(c,l)=>{if(l>2.6){Us.set(-200,-200);return}if(Math.abs(c.x-Us.x)+Math.abs(c.z-Us.y)<.086)return;Us.set(Math.round(c.x*1024/.632)*.632/1024,Math.round(c.z*1024/.632)*.632/1024);let h=(Us.x+16.16)*1e3,f=(Us.y+16.16)*1e3,u=ya.width/632;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,1024,1024),t.setTransform(u,0,0,u,512-h*u,512-f*u);for(let d of n.values())if(!(Math.abs(d.x-h)>452||Math.abs(d.z-f)>452)){for(let[m,g,x,p,S,b]of d.t){let y=b===4?S*.57:S*1.37;t.drawImage(r,m-y,g-y,y*2,y*2)}t.beginPath();for(let m of d.b){t.moveTo(m[1],m[2]);for(let g=3;g<m.length;g+=2)t.lineTo(m[g],m[g+1]);t.closePath()}t.lineJoin="round",t.fillStyle="#3a3a3a",t.fill();for(let m=1;m<=5;m++)t.lineWidth=m*1.17,t.strokeStyle="rgba(0,0,0,"+(.232-m*.038)+")",t.stroke()}Rc.needsUpdate=!0}}function Qf(i,e=!1,t={},n){let s=new Cn({map:i,...t});return s.onBeforeCompile=r=>{ss(r),r.uniforms.grain={value:_a()},r.uniforms.verge={value:n},r.vertexShader=`attribute float exposure; varying vec3 surfacePosition; varying vec3 terrainNormal; varying float ridge;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ridge=exposure; terrainNormal=normal; surfacePosition=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`varying vec3 surfacePosition; varying vec3 terrainNormal; varying float ridge;
uniform sampler2D grain,verge;
`+r.fragmentShader.replace("#include <map_fragment>",`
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
            cover=mix(cover,foothill,exposed*.93);
            float meadowEdge=smoothstep(.32,.67,.55*gaps.g+.31*brush.r+.22*rock.g);
            cover*=mix(vec3(.81,.82,.69),vec3(1.12,1.05,1.01),meadowEdge);
            // Fixed grass clumps and dry seed heads. Filter the fine fibres
            // out before they become subpixel during forward motion.
            float meadowMask=grass*(1.-exposed*.82)*(1.-built*.72);
            float moisture=smoothstep(.32,.72,.33*wash.g+.35*gaps.r+.23*brush.g+.17*mid.r);
            float sward=smoothstep(.35,.71,.54*mid.g+.32*rock.b+.21*micro.g);
            vec3 pasture=mix(vec3(.254,.184,.078),vec3(.063,.137,.039),moisture);
            pasture*=.66+.57*sward+.24*brush.r;
            float closeGrass=1.-smoothstep(.06,.34,length(vViewPosition));
            float straw=smoothstep(.61,.79,micro.b+.095*mid.a)*closeGrass;
            cover=mix(cover,pasture,.41*meadowMask);
            cover*=1.+meadowMask*(.28*(sward-.5)+.24*(micro.a-.5)*closeGrass);
            cover+=vec3(.115,.088,.036)*straw*meadowMask*(1.-.62*moisture);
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
            cover=mix(cover,clay,dustBand*(.8-.17*built));
            cover*=1.-.145*dustBand*(1.-smoothstep(.11,.93,edgeMetres));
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
        `),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`
            #include <normal_fragment_maps>
            vec3 rippleN=vec3((mid.g-.5)*.23+(bluff.g-.5)*slope*.43,0.,(mid.r-.5)*.24+(bluff.b-.5)*slope*.31);
            rippleN+=vec3(ledge.r-.5,0.,ledge.g-.5)*exposed*.51;
            normal=normalize(normal+mat3(viewMatrix)*rippleN*(1.-ocean));
        `)},s.customProgramCacheKey=()=>e?"closeLand":"regionLand",Ec(Ic(s,"surfacePosition.xz"),!0)}async function Ma(i="grading"){let e;{let t=await fetch("course-"+i+".bin?v="+(i==="sites"?"oats1":"morning2"));if(!t.ok)throw new Error("Unable to load the street model");e=t.body}return await new Response(e.pipeThrough(new DecompressionStream("gzip"))).json()}var ed=[0,6250851,7171177,5132368,12236458,11376502,7960951,11366486,3973030,11578526,8885843,3767681,6251109,11179374],S1=[0,.044,.044,.086,.186,.05,.05,.181,.162,.206,.035,.05,.059,.055],td=[0,0,0,0,9079682,0,0,9400669,13094601,10657684,0,0,0,0];function w1(){let i=wr(new zi({side:zt,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-2,roughness:.87,envMapIntensity:.23}),"",`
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
            vec4 chip=texture2D(grain,p*.417+scaleA.rg*.07);
            float binder=smoothstep(.34,.64,scaleC.r+.17*(scaleA.r-.5));
            float stoneGlint=smoothstep(.59,.78,chip.b)*near;
            lum*=.61+.218*scaleC.r+.112*mineral.g+.168*scaleA.g+.084*mineral.b+.129*binder+.174*stoneGlint;
            diffuseColor.rgb*=mix(vec3(.85,.91,.965),vec3(1.085,1.019,.95),binder);
            lum*=1.-.077*(1.-smoothstep(.007,.029,abs(scaleC.r+.068*scaleB.g-.528)))*near;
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
            float phase=breeze.y*.91;
            vec3 current=texture2D(grain,p*vec2(.024,.099)+vec2(.0,phase*.023)).rgb;
            float ripple=(current.r-.5)*1.72+(current.g-.5)*.54;

            float head=center+delta-island;
            float pool=smoothstep(.60,1.07,head+.08*(scaleA.g-.5));
            float edge=smoothstep(.39,.61,head)*(1.-smoothstep(.62,.746,head));
            float gravel=smoothstep(.46,.63,scaleB.g+.36*(scaleA.r-.5));
            bed*=mix(.67,1.31,gravel)*(1.-.53*edge);
            vec3 silt=bed*vec3(.54,.77,.69);
            vec3 water=mix(silt,vec3(.006,.042,.04),.37+.63*pool);
            float riffle=smoothstep(.56,.765,current.g+.16*(scaleA.g-.5))*(1.-pool);
            water+=vec3(.097,.114,.116)*riffle;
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
    `),e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`
            #include <roughnessmap_fragment>
            float bitumen=float(k<=3.||k==6.||k==12.);
            roughnessFactor=mix(roughnessFactor,.58+.30*scaleA.r,bitumen);
            if(k==11.)roughnessFactor=mix(.92,.23,side/.044);
        `).replace("#include <normal_fragment_maps>",`
            #include <normal_fragment_maps>
            vec2 nudge=(scaleB.rb-.5)*.114+(scaleA.gr-.5)*.066;
            normal=normalize(normal+mat3(viewMatrix)*vec3(nudge.x,0.,nudge.y)*near);
        `)},Ec(Ic(i),!1)}function T1(){return Ic(wr(new Cn({side:zt,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-.18,polygonOffsetUnits:-4}),"",`
        vec2 st=globalPos.xz*1000.;
        vec4 patchTone=texture2D(grain,st*.13);
        diffuseColor.rgb*=.67+.24*patchTone.g+.26*patchTone.a;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.11,.11),.38*smoothstep(.5,.76,patchTone.b));
    `))}function dh(i,e,t,n){return Math.hypot(t-i,n-e)}function Tr(i,e){return[i[e]*.01,i[e+1]*.01]}var ba=13420984,fh=13804110;function A1(i,e,t,n,s){function r(o,c,l,h,f,u,d,m,g,x,p=.091){let S=(M,P)=>{let E=o+l*M-h*P,_=c+h*M+l*P;return[E,s(E,_)*1e3+p,_]},b=m-g*.5,y=m+g*.5,T=Math.ceil((d-u)/2.05);for(let M=0;M<T;M++){let P=u+(d-u)*M/T,E=u+(d-u)*(M+1)/T;i.face(S(P,b),S(P,y),S(E,y),S(E,b),x,void 0,Ls)}}function a(o,c,l,h){let f=(d,m)=>{let g=o+l*d-h*m,x=c+h*d+l*m;return[g,s(g,x)*1e3+.11,x]},u=(d,m,g,x,p=.072)=>{let S=p*.5/Math.hypot(g-d,x-m),b=(x-m)*S,y=(d-g)*S;i.face(f(d+b,m+y),f(d-b,m-y),f(g-b,x-y),f(g+b,x+y),ba,void 0,Ls)};for(let d of[-.53,.53])for(let m=0;m<12;m++){let g=It*m/12,x=It*(m+1)/12;u(d+.32*Math.cos(g),.139+.242*Math.sin(g),d+.32*Math.cos(x),.139+.242*Math.sin(x))}u(-.53,.139,-.145,-.324),u(-.53,.139,-.042,.139),u(-.042,.139,-.17,-.335),u(-.17,-.272,.383,-.272),u(.383,-.272,-.042,.139),u(.53,.139,.31,-.41),u(-.279,-.343,-.056,-.343),u(.29,-.41,.549,-.41),u(1.25,0,2.66,0,.143);for(let d of[-1,1])u(2.69,0,2.03,d*.397,.146)}for(let[o,c,l,h,f,u,d,m,g,x]of e){let M=function(E,_,v,R=0,I=0){if(!R)r(o,c,l,h,f,0,f,E,_,v,T?.114:.097);else for(let U=-(u%I);U<f;U+=I){let N=Math.max(U,0),B=Math.min(U+R,f);B>N+.03&&r(o,c,l,h,f,N,B,E,_,v,T?.114:.097)}},p=m*.5,S=x&1,b=x&4,y=x&32,T=d===3;if(T){x&128&&M(0,.116,fh,1.14,4.21);continue}let P=g===3?1.54:0;if(!S&&x&8)for(let E of[-1,1])M(P+E*.143,.124,fh);if(d===1&&x&2)for(let E of[-1,1])M(E*(p-.196),.389,10197392),M(E*(p-.396),.066,4671561),M(E*(p-.045),.084,4604737);if(d===2||d===12||y||b){for(let E of[-1,1])if(M(E*(p-(b?1.92:y&&d!==2?1.11:d===12?1.19:.48)),d===12?.162:.127,d===12&&E<0?fh:ba),b&&y&&(M(E*(p-.525),.095,ba),M(E*(p-1.16),1.286,3765862,6.7,18.2),f>14&&m>7.9)){let _=E*(p-1.16),v=E>0?5:f-5;a(o+l*v-h*_,c+h*v+l*_,l*E,h*E)}}if(g>2||S&&g>1){let E=m-2*(b?1.92:d===12?1.19:1.01);for(let _=1;_<g;_++){let v=E*(_/g-.5);(S||Math.abs(v-P)>1.12)&&M(v,.15,ba,2.87,8.8)}}}for(let[o,c]of t){let[l,h]=Tr(c,0),[f,u]=Tr(c,c.length-2),d=dh(l,h,f,u);if(d<1.4||d>45)continue;let m=(f-l)/d,g=(u-h)/d;for(let x of[-1,1])r(l,h,m,g,d,.08,d-.08,x*1.576,.169,ba,.113);o&&r(l,h,m,g,d,.07,d-.08,0,2.79,9657673,.111);for(let x=.6;x<d-.29;x+=1.029)r(l,h,m,g,d,x,Math.min(d-.07,x+.488),0,2.7,o?11367265:14737103,.115);for(let x of[-1,1]){let p=x===1?d:0,S=(y,T,M)=>{let P=l+m*(p+x*y)-g*T,E=h+g*(p+x*y)+m*T;return[P,s(P,E)*1e3+M,E]},b=(y,T,M,P,E,_,v)=>i.face(S(y,-E,M),S(y,E,M),S(T,_,P),S(T,-_,P),v,void 0,Ls);b(-.11,.41,.101,.209,1.38,1.47,11511963),b(.41,1.89,.209,.204,1.47,1.61,12433063),b(.42,.96,.217,.214,1.03,1.03,13080387)}}for(let[o,c,l]of n){let h=Math.cos(l),f=Math.sin(l);for(let u of[-1,1])r(o,c,h,f,5,-2.64,2.48,1.405*u,.082,15131086,.078);r(o,c,h,f,5,2.39,2.49,0,2.83,14209990,.079)}}function E1(i){let e=new Map;for(let[t,n,s,r]of i)for(let a=2;a<r.length;a+=2){let[o,c]=Tr(r,a-2),[l,h]=Tr(r,a),f=Math.hypot(l-o,h-c),u=Math.atan2(h-c,l-o);for(let d=0;d<f+4;d+=4){let m=o+(l-o)*d/f,g=c+(h-c)*d/f,x=Math.floor(m/14),p=Math.floor(g/14),S=x*4096+p;e.has(S)||e.set(S,[]),e.get(S).push([m,g,u,Math.min(n*.5,5)])}}return(t,n)=>{let s=Math.floor(t/14),r=Math.floor(n/14),a=15,o=0;for(let c=s-1;c<=s+1;c++)for(let l=r-1;l<=r+1;l++){let h=e.get(c*4096+l);if(h)for(let f=0;f<h.length;f++){let u=h[f],d=Math.hypot(u[0]-t,u[1]-n)-u[3];d<a&&(a=d,o=u[2])}}return o}}function nd(i,e,t,n){let s=new Map,r=236;function a(S,b){let y=Math.floor(S/r),T=Math.floor(b/r),M=y*1e3+T;return s.has(M)||s.set(M,{x:(y+.5)*r,z:(T+.5)*r,faces:[],sides:[],stripes:[],crossings:[],slots:[],fences:[],props:[],banks:[]}),s.get(M)}let o=E1(i.axes);for(let S of Object.keys(i.mesh)){let[b,y]=i.mesh[S],T=+S,M=i.levels[S];for(let E=0;E<y.length;E+=3){let _=y[E]*2,v=y[E+1]*2,R=y[E+2]*2;a((b[_]+b[v]+b[R])/300,(b[_+1]+b[v+1]+b[R+1])/300).faces.push(T,b[_],b[_+1],M[_/2],b[v],b[v+1],M[v/2],b[R],b[R+1],M[R/2])}let P=i.edges[S]||[];for(let E=0;E<P.length;E+=4){let _=P[E],v=P[E+1],R=P[E+2],I=P[E+3],U=a((_+R)/200,(v+I)/200);T===11?v<258e4&&U.banks.push([_*.01,v*.01,(R-_)*.01,(I-v)*.01]):td[T]&&U.sides.push(T,_,v,R,I)}delete i.mesh[S]}function c(S,b){let y=0;for(let T=2;T<S.length;T+=2){let[M,P]=Tr(S,T-2),[E,_]=Tr(S,T),v=dh(M,P,E,_);if(v<.025)continue;let R=(E-M)/v,I=(_-P)/v,U=Math.ceil(v/52);for(let N=0;N<U;N++){let B=v/U,G=M+R*B*N,j=P+I*B*N;b(a(G+R*B*.5,j+I*B*.5),G,j,R,I,B,y),y+=B}}}for(let[S,b,y,T,M]of i.lines)c(M,(P,E,_,v,R,I,U)=>P.stripes.push([E,_,v,R,I,U,S,b,y,T]));for(let[S,b]of i.fences)c(b,(y,T,M,P,E,_,v)=>y.fences.push([S,T,M,P,E,_,v]));for(let S of i.crossings)a(S[1][0]/100,S[1][1]/100).crossings.push(S);for(let S of i.props)a(S[1],S[2]).props.push(S);for(let S of i.slots)a(S[0],S[1]).slots.push(S);let l=w1(),h=T1(),f=as();function u(S,b){let y=new Lt,T=new Lt,M=(R,I,U)=>[R*.01,e(R*.01,I*.01)*1e3+S1[U],I*.01],P=R=>[E[R]*.01,E[R+2]*.001,E[R+1]*.01],E=S.faces;for(let R=0;R<E.length;R+=10){let I=E[R],U=P(R+1),N=P(R+4),B=P(R+7),G=I===4||I===9||I===7||I===1||I===2||I===3||I===12?o((U[0]+N[0]+B[0])/3,(U[2]+N[2]+B[2])/3):0,j=rs(U,N,B);j[1]<0?y.face(U,B,N,null,ed[I],[I,G,I,G],j.map(z=>-z)):y.face(U,N,B,null,ed[I],[I,G,I,G],j)}let _=S.sides;for(let R=0;R<_.length;R+=5){let I=_[R],U=M(_[R+1],_[R+2],I),N=M(_[R+3],_[R+4],I);T.face(U,N,[N[0],N[1]-.24,N[2]],[U[0],U[1]-.24,U[2]],td[I])}y.finish(b,l,!1),T.finish(b,f,!1);let v=new Lt;A1(v,S.stripes,S.crossings,S.slots,e),v.finish(b,h,!1)}for(let S of s.values())S.faces=Int32Array.from(S.faces);delete i.levels,delete i.edges;let d=new Set,m=1/0,g=0,x=0,p=!1;return(S,b)=>{let y=(S.x+16.16)*1e3,T=(S.z+16.16)*1e3;if(!p&&Math.abs(b-x)<.09&&Math.hypot(m-y,g-T)<20)return!1;m=y,g=T,x=b;let M=[];for(let _ of s.values()){let v=dh(y,T,_.x,_.z),R=b<3.6&&v<Math.min(1530,1160+b*190),I=b<.85&&v<915;_.group&&(_.group.visible=R,R&&(_.seen=performance.now()),_.art&&(_.art.visible=R&&v<915)),R&&(!_.group||I&&!_.art)&&M.push([v,_,I])}M.sort((_,v)=>_[0]-v[0]);let P=0,E=performance.now();for(let[,_,v]of M)if(_.group||(_.group=new _n,u(_,_.group),t.add(_.group),d.add(_)),v&&!_.art&&(_.art=new _n,n(_,_.art),_.group.add(_.art)),_.seen=performance.now(),P++,P>=4&&performance.now()-E>9||P>=12)break;if(d.size>111)for(let _ of[...d].sort((v,R)=>R.seen-v.seen).slice(83))_.group.visible||(yr(_.group),_.group=null,_.art=null,d.delete(_));return p=P<M.length,P>0}}var Dc=class extends Lt{constructor(){super(),this.parameters=[]}set(...e){this.current=e}vert(e,t,n,s){return this.parameters.push(...this.current),super.vert(e,t,n,s)}geometry(){let e=super.geometry();return e.setAttribute("details",new tn(this.parameters,4)),e}};function C1(i,e,t,n,s,r,a,o,c){let l=(d,m,g)=>[e+d*r-m*a,s+g,t+d*a+m*r],h=c()>.5?12170663:10790297;if(i.box(e,s-.21,t,n*1.05,.49,n*.78,5724501,r,a),i.box(e,s+.28,t,n,.62,n*.75,h,r,a),!o)return;i.box(e,s+.9,t,n+.072,.072,n*.75+.075,14407883,r,a);let f=n*.22,u=l(-n*.135,0,.98);for(let d=0;d<10;d++){let m=It*d/10,g=It*(d+1)/10;i.face(u,l(Math.cos(g)*f-n*.135,Math.sin(g)*f,.981),l(Math.cos(m)*f-n*.135,Math.sin(m)*f,.981),null,4803657)}i.box(u[0],.983+s,u[2],n*.07,.025,n*.07,10593440,r,a);for(let d of[-1,1]){let m=l(.15*n,d*n*.38,.38);i.box(m[0],m[1],m[2],n*.58,.41,.044,5724499,r,a);for(let g=0;g<3;g++)i.box(m[0],m[1]+g*.125,m[2],n*.59,.034,.063,9934987,r,a)}}var di={home:[15063235,13617336,15459024,14075045,13420466,15919315,12699841,11712170,13680045],shop:[14996405,15130055,15126965,14271913,13022885,12365729,13748142,15195339,14928045],brick:[11234643,10049598,11758411,10777434,9592395],mission:[15788252,15193265,15786441,15525851,14465428],tile:[11359552,12939599,12084803,11363398,12937543,12282184],asphalt:[6382178,7893868,6510931,9077628,8222316],tar:[12433579,10986135,13157559,9868947,14210763],metal:[11646902,10134951,12368814,8950419,12895936],canopy:[2640193,2448469,10240053,11827012,3421748,3560803,14867396]},ph=(i,e)=>i[e%i.length],Pc;function R1(){if(Pc)return Pc;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=["COFFEE","MARKET","BAKERY","STUDIO","KITCHEN","BOOKS","GALLERY","BICYCLES","BISTRO","C A F É","FLOWERS","SURF SHOP","HOTEL","DINING","PIZZERIA","RECORDS"];e.textAlign="center",e.textBaseline="middle",t.forEach((s,r)=>{let a=r%2*512,o=(r>>1)*128;e.fillStyle=["#243a36","#742f24","#393531","#eee0c4","#2b3d48"][r%5],e.fillRect(a,o,512,128),e.fillStyle=r%5===3?"#352b1e":"#fff0cb",e.font=r%3?"bold 56px Arial":"60px Georgia",e.fillText(s,a+256,o+64,440);for(let c of[15,110])e.fillRect(a+29,o+c,454,2)});let n=new ai(i);return n.colorSpace=pn,n.anisotropy=8,Pc=new Cn({map:n,side:zt}),Pc}function I1(i,e,t,n,s,r,a,o){let c=Math.abs(i[1]-22369.3)<.2&&Math.abs(i[2]-8549.9)<.2,l=[],h=0,f=0,u=0,d=0,m=0;for(let Re=1;Re<i.length;Re+=2){let Te=i[Re],Ge=i[Re+1];c&&Re<=9&&(Ge-=3.26),h+=Te,f+=Ge,u+=s(Te,Ge)*1e3,l.push(new ht(Te,Ge))}let g=l.length;h/=g,f/=g,u/=g;let x=Math.abs(hr.area(l));if(x<8)return;for(let Re=0;Re<g;Re++){let Te=l[Re].distanceTo(l[(Re+1)%g]);Te>d&&(d=Te,m=Re)}let p=l[m],S=l[(m+1)%g],b=(S.x-p.x)/d,y=(S.y-p.y)/d,T=Tn(h,f),M=kt(T),P=M()*21.374,E=i.mat||0,_=x<378&&i[0]<7.1,v=x>320&&x<1970,R=f>25950||h<24400&&h>22300&&f<9e3,I=E===1||!i.mat&&M()<.19,U=i[0]<5.8?1:Math.max(2,Math.round(i[0]/3.35));x>1550&&i[0]<8.4&&(U=1);let N=x>1770&&U<3&&!R,B=c?3:I?4:N?5:_&&!R?1:U>=4?6:R||v?M()<.22?2:3:1,G=ph([[],di.home,di.brick,di.shop,di.mission,di.shop,di.home][B],T),j=Vt(G,.88+M()*.17),z=Tc(j,15657178,.48),se=I?8602931:6907743,ne=I?.43:_?.34:.18,fe=Math.max(2.9,i[0])*1.075,ze=!!i.hips||g===4&&(I||_)&&(!i.data||I),Ke=I&&ze?1:ze?E===5||E===3&&M()<.13?3:2:N||E===7&&M()<.22?3:4,Xe=ph([[],di.tile,di.asphalt,di.metal,di.tar][Ke],T>>>7);!I&&E===2&&(Xe=9271920),!I&&E===6&&(Xe=5593169),E===5&&Ke!==1&&(Xe=13684419),E===4&&Ke===2&&(Xe=9996150),Xe=Vt(Xe,.85+M()*.27);let tt=ze?hi(.173*x/d,.68,2.91):0,q=u+fe-tt*.39,ee=i.front??m,me=ph(di.canopy,T>>>4),we=(q-u)/U;for(let Re=0;Re<g;Re++){let Te=l[Re],Ge=l[(Re+1)%g],L=Te.distanceTo(Ge);if(L<.08)continue;let Ae=(Ge.x-Te.x)/L,Pe=(Ge.y-Te.y)/L,ce=(D,w,k)=>[Te.x+D*Ae+w*Pe,k,Te.y+D*Pe-w*Ae],te=(D,w,k,J,Q,W,de,ae=!1)=>{let Ue=ce(D,w,k);n.box(Ue[0],k,Ue[2],J,Q,W,de,Ae,Pe,ae)},Fe=Math.max(1,Math.round(L/(B===5?6.7:B===1?3.52:B===6?2.85:4.15))),he=L/Fe,We=Re===ee||!_&&R&&L>d*.63;if(e.set(L<1.34?0:B,P,he,we),e.face(ce(L,0,u-5.25),ce(0,0,u-5.25),ce(0,0,q),ce(L,0,q),j,[L,-5.25,0,q-u]),!(L<.44)){if(ze)te(L*.5,ne*.45,q-.168,L+ne*1.55,.173,ne*1.26,se,r),r&&te(L*.5,ne*.52,q-.012,L+ne*1.8,.059,ne*1.29,Xe);else{let D=.315+T%5*.044;te(L*.5,-.115,q-.21,L+.12,D+.21,.27,j),r&&(te(L*.5,-.11,q+D,L+.24,.078,.46,z),te(L*.5,.094,q-.29,L+.21,.165,.242,Tc(z,9798768,.39)))}if(r){if(L>3&&(te(L*.5,.026,u-.25,L,.63,.099,Vt(j,.6)),U>1&&B!==5&&te(L*.5,.066,u+we-.092,L+.14,.21,.21,z)),B===1||B===5){if(We&&L>5&&B===1){let D=ce(1.1,.82,u);if(fn(a,"Cedar gate",D[0],D[1],D[2],Math.PI/2-Math.atan2(Pe,Ae)),L>8&&T%3===1)for(let k of[1.9,3.3,4.7]){let J=ce(k,1.15,u);fn(a,"Planter",J[0],J[1],J[2],Math.atan2(-Pe,Ae),1.35,1,1.12),fn(a,"Agave",J[0],J[1]+.48,J[2],k,.78,.77,.59)}let w=(Math.floor(Fe*.5)+.5)*he;te(w,.62,u+we*.79,2.45,.122,1.29,se,!0);for(let k of[-1,1])te(w+k*1.08,1.14,u-.34,.13,we*.79+.34,.135,z)}L>3.5&&te(.18,.075,u-.36,.102,q-u+.36,.135,7960688)}else if(L>3.8&&We){let D=u+Math.min(3.35,we*.81),w=ce(L*.5,1.07,u);if(te(L*.5,.624,u-.33,L*.966,.47,1.37,12298386),c&&L>100)continue;if(I&&L>7&&L<38&&we>=3.44&&T%2===0){let J=Math.max(2,Math.round(L/3.9));for(let Q=0;Q<J;Q++){let W=ce((Q+.5)*L/J,1.41,u+.106);fn(a,"Arcade",W[0],W[1],W[2],Math.PI-Math.atan2(Pe,Ae),L/J/3.968,Math.min(.926,we/5.65),.68)}continue}if(B===3&&L>14&&L<30&&T%7===3)for(let J of[L*.25,L*.68]){let Q=ce(J,2.49,u);fn(a,"Terrace",Q[0],s(Q[0],Q[2])*1e3+.15,Q[2],Math.atan2(-Pe,Ae),.86)}let k=T%4!==0&&U<=3||I;for(let J=0;J<Fe;J++){let Q=(J+.5)*he;if(te(J*he,.096,u-.29,.31,D-u+.4,.252,z),k){let W=J*he+.148,de=W+he-.296;if(n.face(ce(de,.06,D+.15),ce(W,.06,D+.15),ce(W,1.19,D-.26),ce(de,1.19,D-.26),me),te(Q,1.17,D-.47,he-.296,.213,.081,Vt(me,.83)),T%4===2)for(let ae=0;ae<7;ae++){let Ue=W+(de-W)*(ae+.27)/7,De=Ue+(de-W)*.054;n.face(ce(De,.06,D+.158),ce(Ue,.06,D+.158),ce(Ue,1.2,D-.252),ce(De,1.2,D-.252),14930869)}for(let ae of[W,de])n.face(ce(ae,0,D+.15),ce(ae,0,D-.26),ce(ae,1.16,D-.26),null,me)}if(U>=2)for(let W=1;W<Math.min(4,U);W++){let de=u+W*we+we*.26;if(te(Q,.098,de,he*.61,.114,.28,z),(B===6||I)&&he>2&&T%3===0){if(W===1&&J%2){let ae=ce(Q,.69,de-.114);fn(a,"Juliet",ae[0],ae[1],ae[2],Math.PI-Math.atan2(Pe,Ae),he*.24,1,1);continue}te(Q,.496,de-.11,he*.78,.14,1.02,z,!0),te(Q,.953,de+.84,he*.776,.073,.061,3421235);for(let ae of[-.355,-.17,0,.17,.355])te(Q+ae*he,.953,de,.052,.84,.056,3750455)}}}if(L>6&&R&&B!==6&&we>2.98){let J=(Math.floor(Fe*.5)+.5)*he,Q=(T>>>7)%16,W=ce(J,.122,u+.023);he>2.6&&fn(a,"Bronze entry",W[0],W[1],W[2],Math.atan2(-Pe,Ae),.89,Math.min(1,(D-u-.32)/2.79),1);let de=L*.5,ae=D+.266,Ue=Math.min(L*.34,1.78),De=Math.min(.75,we-.09-(ae-u));if(De>.295&&T%5!==1){te(de,.182,ae,Ue*2+.1,De+.07,.296,3157289,!0);let ie=Q%2*.5,le=1-((Q>>1)+1)/8;o.face(ce(de+Ue,.335,ae+.035),ce(de-Ue,.335,ae+.035),ce(de-Ue,.335,ae+De+.035),ce(de+Ue,.335,ae+De+.035),16777215,[ie+.005,le+.003,ie+.495,le+.122])}U===1&&L>9&&T%3!==1&&(te(L*.5,.159,q-.483,L+.22,.199,.386,z,!0),te(L*.5,.129,q-.61,L+.23,.062,.328,Tc(z,9857870,.35)))}}}}}function ye(Re,Te,Ge,L=!1){let Ae=rs(Re,Te,Ge);if(Ae[1]<0){let he=Te;Te=Ge,Ge=he,Ae=rs(Re,Te,Ge)}let Pe=Math.hypot(Ae[0],Ae[2]),ce=b,te=y;!L&&Pe>.12&&(ce=Ae[2]/Pe,te=-Ae[0]/Pe),t.set(Ke,P,0,0);let Fe=t.pos.length/3;for(let he of[Re,Te,Ge]){let We=he[0]-h,D=he[2]-f;t.vert(he,[We*ce+D*te,(-We*te+D*ce)/Math.max(.73,Ae[1])],Xe,Ae)}t.index.push(Fe,Fe+1,Fe+2)}let ke=l.map(Re=>[Re.x,q,Re.y]);if(ze&&g===4){let Re=l[0].distanceTo(l[1])<l[1].distanceTo(l[2])?0:1,Te=(Fe,he)=>ma(ke[(Fe+Re)%4],ke[(he+Re)%4],.5),Ge=Te(0,1),L=Te(2,3),Ae=hi(.38*x/(d*d),.085,.416),Pe=ma(Ge,L,Ae),ce=ma(L,Ge,Ae);if(Pe[1]+=tt,ce[1]+=tt,i.ridge&&i.ridge[0]===Re){let[,Fe,he,We,D,w]=i.ridge;Pe.splice(0,3,Fe,q+w,he),ce.splice(0,3,We,q+w,D)}let te=[Pe,ce];for(let Fe=0;Fe<4;Fe++){let he=(Fe+Re)%4,We=(he+1)%4,D=ke[he],w=ke[We],k=Fe>>1;ye(w,D,te[k]),Fe%2&&ye(w,te[k],te[1-k]),r&&n.beam(D,te[k],.093,.093,Vt(Xe,1.15),4)}if(r&&(n.beam(Pe,ce,.127,.127,Vt(Xe,1.15),5),T%3===1)){let Fe=ma(Pe,ke[Re],.48);n.box(Fe[0],Fe[1]-.87,Fe[2],.71,1.95,.95,9987401,b,y),n.box(Fe[0],Fe[1]+1.08,Fe[2],.83,.135,1.06,5590601,b,y)}}else if(i.hips||i.data&&r){let[Re,Te]=i.hips||i.data,Ge=ke.slice();for(let L=0;L<Re.length;L+=3)Ge.push([Re[L],q+Re[L+2]*(i.hips?1:.36),Re[L+1]]);for(let L=0;L<Te.length;L+=3)ye(Ge[Te[L]],Ge[Te[L+1]],Ge[Te[L+2]],!i.hips)}else for(let[Re,Te,Ge]of hr.triangulateShape(l,[]))ye(ke[Re],ke[Te],ke[Ge],!0);if(r&&!ze&&x>85){let Re=(L,Ae)=>{let Pe=!1;for(let ce=0,te=g-1;ce<g;te=ce++){let Fe=l[ce],he=l[te];Fe.y>Ae!=he.y>Ae&&L<Fe.x+(Ae-Fe.y)*(he.x-Fe.x)/(he.y-Fe.y)&&(Pe=!Pe)}return Pe},Te=hi(Math.floor(x/237+M()),1,12),Ge=[];for(let L=0;L<Te*4&&Ge.length<Te;L++){let Ae=(M()-.5)*.86*d,Pe=(M()-.5)*.81*x/d,ce=h+b*Ae-y*Pe,te=f+y*Ae+b*Pe;if(!(!Re(ce,te)||!Re(ce+1.6,te+1.6)||!Re(ce-1.6,te-1.6)||!Re(ce-1.6,te+1.6)||!Re(ce+1.6,te-1.6)||Ge.some(Fe=>Math.hypot(ce-Fe[0],te-Fe[1])<3.42))){if(Ge.push([ce,te]),Ge.length===1&&x>401&&T%3===1&&Re(ce-4.6,te-4.6)&&Re(ce+4.6,te+4.6)&&Re(ce+4.6,te-4.6)&&Re(ce-4.6,te+4.6))fn(a,"Solar array",ce,q+.187,te,-Math.atan2(y,b),1.11,1,1),Ge.push([ce+b*3,te+y*3],[ce-b*3,te-y*3],[ce+y*3,te-b*3],[ce-y*3,te+b*3]);else if(L===0&&x>391&&T%2)fn(a,"Roof plant",ce,q+.075,te,-Math.atan2(y,b));else if(L<5){let Fe=["Twin condenser","Clerestory","Flue","Twin condenser","Clerestory"][(L+T)%5];if(fn(a,Fe,ce,q+.097,te,-Math.atan2(y,b),.87+M()*.22),Fe==="Twin condenser")for(let he of[1.19,1.42]){let We=ce+y*he,D=te-b*he;n.box(We,q+.08,D,2.75,.138,.107,6908770,b,y)}}else M()<.59?C1(n,ce,te,1.56+M()*.98,q+.091,b,y,!0,M):(n.box(ce,q-.26,te,1.72,.61,1.68,7698032,b,y),n.box(ce,q+.35,te,1.63,.14,1.58,9545130,b,y),n.box(ce,q+.479,te,.056,.04,1.64,13618368,b,y));if(L===0&&x>300){let Fe=ce+y*1.36,he=te-b*1.36;n.box(Fe,q-.26,he,2.4,.58,.38,11843245,b,y)}}}}}function id(i){let e=Wf(),t=Xf(),n=as();return(s,r,a)=>{let o=new Dc,c=new Dc,l=new Lt,h=new Lt;for(let f of r)I1(f,o,c,l,i,a,s,h);h.index.length&&h.finish(s,R1(),!1),Mr(s),o.finish(s,e),c.finish(s,t),l.finish(s,n)}}var Lc=In(7,.06,.06,.94,.94),Uc=[.238,.177,.115];function P1(i,e){let t=new Lt,n=kt(e);t.beam([0,-.04,0],[0,1,0],.079,.008,Uc,i<2?5:3,Lc);let s=[66,34,17,9][i];for(let r=0;r<s;r++){let a=r*2.399+n()*.23,o=r/s,c=.22+.78*o,l=(1-o*.86)*(.82+n()*.31),h=[0,c,0],f=[Math.cos(a)*l,c-.12*(1-o)+.052*n(),Math.sin(a)*l],u=[-Math.sin(a),0,Math.cos(a)],d=l*(i<2?.55:.91),m=[f[0],.8,f[2]],g=Vt([.82,.92,1.18],(.43+.89*o)*(.7+n()*.61));if(t.face(cn(h,u,-d),cn(h,u,d),cn(f,u,d),cn(f,u,-d),g,In(6),m),i<2){let x=[f[0],f[1]+.077,f[2]];t.face(cn(f,u,-d),cn(f,u,d),cn(x,u,d*.79),cn(x,u,-d*.79),g,In(6),m)}}return t.geometry(!1)}function D1(i,e){let t=new Lt,n=kt(e),s=i===1||i===5,r=i===2,a=s?.5:r?.58:.594,o=s?.49:r?.426:.404,c=s?.21:.336,l=[0,c,0],h=s?.045:.047;t.beam([0,-.12,0],l,h*1.38,h,Vt(Uc,.77),4,Lc);let f=i===5?0:5,u=(i===5?.93:.84)*(s?1.08:1);for(let m=0;m<f;m++){let g=m*2.39996+e*.001+n()*.31,x=(m+.5)/f*1.8-.8,p=Math.sqrt(1-x*x),S=.71+.37*n()+.145*Math.sin(g*3.4),b=(1-u*.55)*S,y=Math.cos(g),T=Math.sin(g),M=[y*p*b,a+x*o*b,T*p*b],P=u*(.68+n()*.68),E=(.76+.44*n())*(.77+.48*x),v=Math.asin(x)*.93+(n()-.5)*.9,R=[-y*Math.sin(v),Math.cos(v)*o,-T*Math.sin(v)],I=[-T,0,y],U=In(4),N=[[-1,-1],[1,-1],[1,1],[-1,1]],B=[E*(.88+n()*.39),E,E*(.83+.3*n())],G=t.pos.length/3;for(let[j,z]of N){let se=cn(cn(M,I,P*j),R,P*z),ne=[se[0],.25+(se[1]-a)/o*1.45,se[2]];t.vert(se,[U[j+1],U[z+2]],Vt(B,.76+z*.15),ne)}t.index.push(G,G+1,G+2,G,G+2,G+3)}let d=Vt([1,1,1],i===5?.87:.65);for(let m=0;m<3;m++){let g=m*Math.PI/3,x=i===5?.96:.71,p=x*Math.cos(g),S=x*Math.sin(g);t.face([-p,a-o*.81,-S],[p,a-o*.81,S],[p,a+o*.73,S],[-p,a+o*.73,-S],d,In(4),Ls)}return t.geometry(!1)}function L1(i,e,t,n){let s=new Lt,r=kt(n),o=(i===5||i===1?"Citrus":i===2?"Eucalyptus":"Live oak")+" "+t,[c,l]=Ac(o),h=c.attributes.position;if(e===0)for(let u=0;u<h.count;u+=3){let d=[];for(let m=u;m<u+3;m++)d.push([h.getX(m)*.179,h.getY(m)*.098,h.getZ(m)*.179]);s.face(d[0],d[1],d[2],null,Vt(Uc,.89),Lc)}else s.beam([0,-.079,0],[0,.51,0],.061,.018,Uc,4,Lc);let f=e===0?5:e===1?3:1;for(let u=0;u<l.length;u++){let[d,m,g]=l[u],x=[d*.176,g*.098,-m*.176],p=.53+.52*r()+.38*x[1],S=(i===2?.91:1)*(e===0?.31:e===1?.368:.476);for(let b=0;b<f;b++){let y=b*2.399+r()*1.8,T=r()*1.75-.87,M=S*(.81+r()*.49),P=[Math.cos(y),0,Math.sin(y)],E=[Math.sin(y)*T,Math.sqrt(1-T*T)*.56,-Math.cos(y)*T],_=cn(cn(x,P,(r()-.5)*.27),E,(r()-.5)*.242),v=i===2&&b%2===1,R=In(b===0||e>=2?4:v?8:i===5?9:i===1?15:Math.floor(r()*4)),I=r()*.46+.69,U=I*p,N=[U*(.84+r()*.32),U,U*(.87+.35*r())],B=s.pos.length/3;for(let[G,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let z=cn(cn(_,P,M*G),E,j*M);v&&(z[1]+=(j-1)*.029);let se=hi(.41+z[1]*.94+.14*j,.41,1.38),ne=[z[0]-x[0]*.59,(z[1]-.48)*1.41+.21*j+.18,z[2]-x[2]*.59];s.vert(z,[R[G+1],R[j+2]],Vt(N,se),ne)}if(e===0&&b%2===0){let G=[_[0]+E[0]*.079,_[1]+.048,_[2]+E[2]*.079],j=s.vert(G,[(R[0]+R[2])*.5,(R[1]+R[3])*.5],Vt(N,.48+G[1]),[G[0]*.57,.32+(G[1]-.55),G[2]*.57]);for(let z=0;z<4;z++)s.index.push(B+z,j,B+(z+1)%4)}else s.index.push(B,B+1,B+2,B,B+2,B+3)}}return s.geometry(!1)}var mh=0,Sa=0;function rd(i){Sa+=i;let e=.55*Math.sin(Sa*1.3)+.37*Math.sin(Sa*3.41)+.24*Math.sin(Sa*5.79);mh+=(22*(e-ui.value.x)-5.1*mh)*i,ui.value.x+=mh*i,ui.value.y=Sa}var U1=[[7439702,7440723,6387278,8619346,6715214,6255949,7373896,9739877],[6850637,6521931,8031308,6719040],[8162420,7767393,6323558,7504743],[5206862,5797457,5863506,4876364],[9740394,8294486,7767897,8492399],[5533504,5666123,6388812,5335363,5794621]],wa=new Ht,sd=new Je;function ad(i,e,t,n,s,r){let a=ch(),o=new Map,c=new Map,l=1e5,h=1e5,f=0;for(let b of n){let[y,T]=b,M=Math.floor(y/155),P=Math.floor(T/155),E=M*1e3+P;o.has(E)||o.set(E,{x:M*155+77.5,z:P*155+77.5,trees:[]}),o.get(E).trees.push(b)}function u(b){let[y,T,M,P,E,_]=b,v=Tn(y,T),R=kt(v),I=T>24900,U=_??(I&&M>9.2&&E<4.4&&R()<.55?4:M>11&&R()<.1?3:M>8&&R()<.21?2:M<5.2?1:0),N=U1[U],B=U===4?hi(M*.218,2.5,4.6):U===3?E*.69:U===2?E*.94:E*1.14,G=U===4?M*1.13:M*1.05;wa.position.set(y*.001-16.16,e(y,T),T*.001-16.16),wa.scale.set(.001*B,.001*G,.001*B*(.86+R()*.31)),wa.rotation.set(0,R()*It,0),wa.updateMatrix();let j=(.82+.36*R())*hi(.63+P*.0045,.91,1.2);sd.setHex(N[v%N.length]).multiplyScalar(j);let z=s(y,T)*(U===5?1.85:M<5?1.32:1),se=z<(t?27:40)?0:z<(t?84:122)?1:z<(t?240:325)?2:3,ne=U+"/"+se+"/"+(se<3&&U!==3?v%3:0);return{matrix:wa.matrix.clone(),color:sd.clone(),key:ne}}function d(b,{objects:y,casters:T}){let[M,P,E]=b.split("/").map(Number),_=y.length+T.length,v=c.get(b);if(!v){let U=1147+E*1103+371*M;v={geo:M!==3&&M!==4&&P<3?L1(M,P,E,U):M===4?lh(P,U):M===3?P1(P,U):D1(M,U)},c.set(b,v)}if(!v.mesh||v.capacity<_){v.mesh&&(i.remove(v.mesh),v.mesh.dispose());let U=Math.max(16,2**Math.ceil(Math.log2(_))),N=v.mesh=new Zn(v.geo,a,U);N.frustumCulled=!1,N.receiveShadow=P<3,N.onBeforeShadow=()=>{N.count=N.userData.casters},N.onAfterShadow=()=>{N.count=N.userData.total},N.instanceMatrix.setUsage(Nl),v.capacity=U,i.add(N)}let R=v.mesh,I=0;for(let U of T)R.setMatrixAt(I,U.matrix),R.setColorAt(I,U.color),I++;R.userData.casters=I,R.castShadow=P<3&&I>0;for(let U of y)R.setMatrixAt(I,U.matrix),R.setColorAt(I,U.color),I++;R.userData.total=I,R.visible=!0,R.count=_,R.instanceMatrix.needsUpdate=!0,R.instanceColor.needsUpdate=!0}let m=new Z,g=new Z,x=new Et,p=new Qi,S=new yi;return(b,y)=>{let T=(b.x+16.16)*1e3,M=(b.z+16.16)*1e3;if(r.getWorldDirection(g),Math.hypot(l-T,h-M)<18&&Math.abs(y-f)<.035&&m.dot(g)>.997)return!1;m.copy(g),p.setFromProjectionMatrix(x.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),l=T,h=M,f=y;for(let{mesh:_}of c.values())_.visible=!1;if(y>3.3)return!1;let P=new Map,E=Math.min(1800,(t?1020:1270)+y*360);for(let _ of o.values())if(!(Math.hypot(_.x-T,_.z-M)>E+110))for(let v of _.trees){let R=Math.hypot(v[0]-T,v[1]-M);if(R>E)continue;let I=v.instance||(v.instance=u(v));if(R>285&&(S.center.setFromMatrixPosition(I.matrix),S.radius=.049+R*104e-6,!p.intersectsSphere(S)))continue;let U=I.key;P.has(U)||P.set(U,{objects:[],casters:[]}),P.get(U)[R<285?"casters":"objects"].push(I)}for(let[_,v]of P)d(_,v);return!0}}(async()=>{let i=A=>document.getElementById(A),t="#3385ff",n=(A,O,X)=>Math.max(O,Math.min(A,X)),s=(A,O,X)=>A+(O-A)*X,r=Math.PI,a={restore:"M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",plane:"M2 11L22 2l-8 20-3-8zM11 14L22 2",list:"M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",target:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",edit:"M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4",north:"M12 2L4 21l8-5 8 5zM12 2v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",reset:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5",prev:"M5 5v14M19 5L8 12l11 7z",next:"M19 5v14M5 5l11 7-11 7z",play:"M6 3l15 9-15 9z",pause:"M6 4h4v16H6zM14 4h4v16h-4z",close:"M5 5l14 14M19 5L5 19"},o=A=>`<svg viewBox="0 0 24 24" fill="${["play","pause"].includes(A)?"currentColor":"none"}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${a[A]}"/></svg>`;document.querySelectorAll("[data-i]").forEach(A=>A.insertAdjacentHTML("afterbegin",o(A.dataset.i)));let c=A=>{let O=i(A),X=JSON.parse(O.textContent);return O.remove(),X},l=Promise.all([Ma("grading"),Ma("surface"),Ma("studio"),Ma("sites")]),h=fetch("course-districts.json").then(A=>A.json()),{tiles:f,route:u}=await fetch("highlands.json").then(A=>A.json()),d=wf(f),m=`Community Data License Agreement - Permissive - Version 2.0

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
`,[[g,x],p,S=[],b={}]=await h,[y,T,M,P]=await l;Hf(P),y.levels=T.streets,Lf(M);let E=(()=>{let A=new Set(y.trees.remove),O=[],{adjust:X,orchard:K,mapped:oe}=y.trees;x.forEach((be,Oe)=>{if(A.has(Oe))return;let Le=X[Oe];Le?O.push([be[0],be[1],Le[0],be[3],Le[1],Le[2]]):O.push(be)});for(let be=0;be<K.length;be+=3){let Oe=K[be+2]*.1;O.push([K[be]*.1,K[be+1]*.1,Oe,89,Oe*.595,5])}return O.concat(oe)})(),_=[1.018,1.012,1.008,1.006,1.006,1.008,1.01,1.014,.986,.982,.98,.978,.98,.982,.985,.988,.992,1.002,1.004,1.006,1.006,1.006,1.006,1.004,1.002,.998,.995],v=1e4;try{v=+localStorage.venturaGoal||v}catch{}let R=+new URLSearchParams(location.search).get("goal");if(R>=3600&&R<=35999){v=Math.round(R);try{localStorage.venturaGoal=v,history.replaceState(null,"",location.pathname+location.hash)}catch{}}let I=0,U=!1,N="overview",B=[0,26.21875],G=-1,j=!0,z=[0,8,17,22,26.21875],se=["Ojai loop","Valley descent","River trail","Into Ventura"],ne=A=>String(A).padStart(2,"0"),fe=(A,O=!1)=>(A=Math.round(A),(O||A>=3600?Math.floor(A/3600)+":"+ne(Math.floor(A/60)%60):Math.floor(A/60))+":"+ne(A%60)),ze=_.reduce((A,O,X)=>A+O*Math.min(1,26.21875-X),0),Ke=A=>v*_[Math.min(26,A)]/ze,Xe=A=>_.reduce((O,X,K)=>O+Ke(K)*n(A-K,0,1),0),tt=Z,q=A=>new tt((A[1]-4)*4.04,A[4]*.001,(A[2]-4)*4.04),ee=u.map(q),me=ee.map(()=>new tt);function we(A){let O=0,X=u.length-1;for(;X>O+1;){let K=O+X>>1;u[K][0]<=A?O=K:X=K}return O}function ye(A,O){A=n(A,0,26.21875);let X=we(A),K=(A-u[X][0])/(u[X+1][0]-u[X][0]);return O?s(u[X][O],u[X+1][O],K):ee[X].clone().lerp(ee[X+1],K)}let ke=A=>ye(A,3)*3.28084,Re=(A,O)=>(ke(O)-ke(A))/((O-A)*52.8),Te=A=>(A>.049?"+":"")+(Math.abs(A)<.05?0:A).toFixed(1)+"%",Ge=A=>A===26.21875?"26.2":String(A),L=[0];for(let A=1;A<u.length;A++)L.push(L[A-1]+Math.max(0,u[A-1][3]-u[A][3])*3.28084);function Ae(A){let O=we(A);return L[O]+Math.max(0,u[O][3]*3.28084-ke(A))}let Pe=A=>Math.round(A).toLocaleString("en-US"),ce=(A,O,X="")=>`<div><small>${A}</small><b>${O} <em>${X}</em></b></div>`,te=A=>A===10500?"At BQ":fe(Math.abs(10500-A))+(A<10500?" under BQ":" over BQ");function Fe(){return N==="fly"&&!U&&I>0&&Math.abs(Math.round(I)-I)<1e-5?Math.ceil(I)-1:Math.floor(I)}function he(){let A=N==="overview",O=N==="fly",X=Fe(),[K,oe]=O?[X,Math.min(X+1,26.21875)]:B,be=Ae(oe)-Ae(K),Oe=Xe(oe)-Xe(K);i("time").textContent=fe(v),i("bq").textContent=te(v),i("overview").innerHTML=o("map")+(A?"Sections":"Overview"),i("title").textContent=A?"Full course":O||G<0?I>=26.21875?"Finish":X===26?"Final 0.22 mi":"Mile "+(X+1):se[G],i("sub").textContent=A?"Ojai to Ventura":O?"":G>=0?"Mi "+K+"–"+Ge(oe)+" · "+fe(Oe):"At "+fe(Xe(oe),!0),i("metrics").innerHTML=ce(O?"Pace":"Avg pace",fe(Oe/(oe-K)),"/mi")+ce(O?"Mi grade":"Avg grade",Te(Re(K,oe)))+ce(O?"Mi loss":"Descent",Pe(be),"ft")+ce(O?"Loss so far":"Climb",Pe(O?Ae(I):be+ke(oe)-ke(K)),"ft"),i("play").innerHTML=o(U?"pause":"play"),i("play").title=U?"Pause":"Play flyover",i("play").setAttribute("aria-label",i("play").title)}let We=-1,D="",w=!0,k="";function J(){let A=[N,G,v,U,Fe(),I===26.21875].join();k!==A&&(he(),k=A),N==="fly"&&(i("sub").textContent=fe(Xe(I),!0)+" elapsed",i("metrics").lastChild.lastChild.firstChild.nodeValue=Pe(Ae(I))+" "),i("distance").textContent=I.toFixed(2)+" / 26.22 mi",i("read").textContent=zf(Xe(I))+"  ·  "+Pe(ke(I))+" ft  ·  "+Te(Re(Math.max(0,I-.04),Math.min(26.21875,I+.04)))+" grade",re()}let Q,W,de,ae,Ue=0,De=0,ie=i("profile"),le=ie.getContext("2d"),qe=i("overlay"),ve=qe.getContext("2d"),Ee=document.createElement("canvas"),nt=[0,5,10,15,20,26.21875],F,xe,pe=A=>6+A/26.21875*(F-12),_e=A=>xe-21-A/1080*(xe-30);function ue(){F=ie.clientWidth,xe=ie.clientHeight,Ee.width=ie.width,Ee.height=ie.height;let A=Ee.getContext("2d");A.scale(ae,ae),A.font="11px -apple-system, Arial";for(let K of nt)A.textAlign=K===0?"left":K===26.21875?"right":"center",A.fillStyle="#e5edf9",A.fillText(Ge(K)+(K===26.21875?" mi":""),pe(K),xe-3),A.fillStyle="#ffffff24",A.fillRect(pe(K),8,1,xe-27);let O=new Path2D;for(let K of u)O.lineTo(pe(K[0]),_e(K[3]*3.28084));A.lineWidth=2,A.strokeStyle="#82bdff",A.stroke(O),O.lineTo(pe(26.21875),xe-19),O.lineTo(6,xe-19),O.closePath();let X=A.createLinearGradient(0,0,0,xe-14);X.addColorStop(0,"#4f9cffad"),X.addColorStop(1,"#408aff10"),A.fillStyle=X,A.fill(O)}function re(){le.clearRect(0,0,F,xe),le.drawImage(Ee,0,0,F,xe),le.fillStyle="#579bff32",le.fillRect(pe(B[0]),4,pe(N==="section"?B[1]:I)-pe(B[0]),xe-22),le.fillStyle="#fff",le.fillRect(pe(I)-.75,4,1.5,xe-22),le.beginPath(),le.arc(pe(I),_e(ke(I)),4,0,7),le.fill(),ie.setAttribute("aria-valuenow",I.toFixed(4))}let Me=i("modal");function it(A){Hi(),Me.innerHTML='<button class=close title="Close">'+o("close")+"</button>"+A,Me.querySelector("button").onclick=()=>Me.close(),Me.showModal(),Me.scrollTop=0}i("goal").onclick=()=>{let A=v;it("<h2>Goal time</h2><div id=steps>"+["Hours","Minutes","Seconds"].map((K,oe)=>`<div><button aria-label="Increase ${K}" data-step="${[3600,60,1][oe]}">${o("plus")}</button><output></output><small>${K}</small><button aria-label="Decrease ${K}" data-step="-${[3600,60,1][oe]}">${o("minus")}</button></div>`).join("")+'</div><input aria-label="Target finish time" id=slider type=range step=5><p id=preview></p><button class=primary id=apply>Apply goal</button>');let O=i("slider");function X(K,oe=!0){A=n(K,3600,35999),oe&&(O.min=Math.max(3600,Math.floor(A/300)*300-900),O.max=Math.min(35999,+O.min+2100)),O.value=A,O.setAttribute("aria-valuetext",fe(A));let be=fe(A,!0).split(":");Me.querySelectorAll("output").forEach((Oe,Le)=>Oe.textContent=be[Le]),i("preview").innerHTML=fe(A/26.21875)+" /mi · "+te(A)+"<br><small>Dashboard BQ target · 2:55:00</small>"}Me.querySelectorAll("[data-step]").forEach(K=>K.onclick=()=>X(A+Number(K.dataset.step))),O.oninput=()=>X(+O.value,!1),X(A),i("apply").onclick=()=>{v=A;try{localStorage.venturaGoal=v}catch{}Me.close(),j=!0}};let vt=!1;function bt(A){vt=A,document.body.classList.toggle("cinema",A),A?i("restore").focus({preventScroll:!0}):i("cinema").focus({preventScroll:!0}),hs()}i("cinema").onclick=()=>bt(!0),i("restore").onclick=()=>bt(!1),i("layers").onclick=()=>{let A=[["startView","Ojai orchards",0,1,-.18,0],["arcadeView","Ojai arcade",5.55,.92,-.184,-.022],["valleyView","Valley descent",13.2,1.04,-.105,0],["riverView","Ventura River Trail",21.59,.97,-.043,-.009],["palmView","Palm promenade",25.995,.67,-.17,-.02],["finishView","Ventura approach",26.013,1,0,0],["avenueView","Downtown Ventura",26.105,.69,.08,-.035]];it(`<h2>Scenic views</h2>${A.map(([O,X,K])=>`<button class=choice id="${O}">${X}<span>${K===0?"Start":"Mi "+K.toFixed(2)}</span></button>`).join("")}
 <button class=primary id=wholeRun>${o("play")} Fly full course</button>
 <p>Drag to orbit and tilt. Pinch or scroll to zoom. Use the frame button to hide the route and controls, then tap the scene to play or pause.</p>
 <details><summary>Map data and credits</summary>
 <p>The streets follow <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> via Geofabrik, under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL</a>. Racecast provides the GPS route. The course uses USGS 3DEP elevations with physical vertical scale, road cuts and a graded river profile. Distant terrain uses Mapzen / AWS Terrain Tiles.</p>
 <p>Microsoft Global ML Building Footprints, USGS coastal LiDAR and land cover estimated from USDA NAIP inform the model. Architecture, vegetation and street details are reconstructed for visualization. Positions, dimensions and finishes are approximate.</p><details><summary>Microsoft data license</summary><pre>${m}</pre></details></details>`);for(let[O,,X,K,oe,be]of A)i(O).onclick=()=>{Me.close(),Bs(X),Zt=K,jn=oe,Mt=be,hs()};i("wholeRun").onclick=()=>{Me.close(),Bc(),_h()}};function Nn(A=[0,1,2,3]){it("<h2>Course sections</h2>"+A.map(O=>`<button class=choice data-part="${O}">${se[O]} <span>Mi ${z[O]}–${Ge(z[O+1])} · ${fe(Xe(z[O+1])-Xe(z[O]))}</span></button>`).join("")),Me.querySelectorAll("[data-part]").forEach(O=>O.onclick=()=>{Me.close(),zc(+O.dataset.part)})}i("splits").onclick=()=>{it("<h2>Mile splits</h2><p>"+fe(v)+" goal · Choose a row to view that mile.</p><table><thead><tr><th>Mile</th><th>Pace</th><th>Elapsed</th><th>Grade</th><th>Loss ft</th><th>Σ loss ft</th></tr></thead><tbody>"+_.map((A,O)=>{let X=Math.min(O+1,26.21875);return`<tr class="${O===Fe()?"current":""}"><td><button>${O===26?"0.22":O+1}</button></td><td>${fe(Ke(O))}</td><td>${fe(Xe(X),!0)}</td><td>${Te(Re(O,X))}</td><td>${Pe(Ae(X)-Ae(O))}</td><td>${Pe(Ae(X))}</td></tr>`}).join("")+'</tbody></table><p>Σ loss is cumulative descent. Grades use net change. GPS estimates via <a href="https://racecast.io/race/ventura-marathon" target="_blank">Racecast</a> · USDA NAIP / USGS · USGS 3DEP and Mapzen terrain.</p>'),Me.querySelectorAll("tbody tr").forEach((A,O)=>A.onclick=()=>{Me.close(),kc(O)})};let Pn=new Map;function Ta(A,O){let X=Math.floor(A*2),K=Math.floor(O*2),oe=Pn.get(X+"-"+K);if(!oe)return null;let be=(A*2-X)*192,Oe=(O*2-K)*192,Le=Math.floor(Oe)*193+Math.floor(be),Ie=be%1,He=Oe%1;return(Ie+He<1?oe[Le]*(1-Ie-He)+oe[Le+1]*Ie+oe[Le+193]*He:oe[Le+194]*(Ie+He-1)+oe[Le+1]*(1-He)+oe[Le+193]*(1-Ie))/32e3}function Aa(){u.forEach((A,O)=>ee[O].y=Ta(A[1],A[2])),hs()}let os=new Map;for(let A=1;A<ee.length;A++){let O=ee[A-1],X=ee[A],K=(O.x+16.16)*1e3,oe=(O.z+16.16)*1e3,be=(X.x-O.x)*1e3,Oe=(X.z-O.z)*1e3,Le={x:K,z:oe,u:be,v:Oe,s:1/Math.max(.01,be*be+Oe*Oe)};for(let Ie=Math.floor((K-465)/215);Ie<=Math.floor((K+465)/215);Ie++)for(let He=Math.floor((oe-465)/215);He<=Math.floor((oe+465)/215);He++){let Ye=Ie*2048+He;os.has(Ye)||os.set(Ye,[]),os.get(Ye).push(Le)}}function pi(A,O){let X=os.get(Math.floor(A/215)*2048+Math.floor(O/215));if(!X)return 500;let K=25e4;for(let oe of X){let be=A-oe.x,Oe=O-oe.z,Le=n((be*oe.u+Oe*oe.v)*oe.s,0,1);be-=Le*oe.u,Oe-=Le*oe.v,K=Math.min(K,be*be+Oe*Oe)}return Math.sqrt(K)}let Yt=new Zr,dn=new vn(43,1,.003,115);Yt.background=new Je(11650251),Yt.fog=new Yr(11650251,19,52);let Wn;try{Wn=new yc({canvas:i("terrain"),antialias:!1,alpha:!1})}catch(A){throw i("loading").textContent="3D terrain needs WebGL 2. Try a browser with hardware acceleration.",A}i("terrain").addEventListener("webglcontextlost",A=>{A.preventDefault(),Hi(),$t=!1,i("loading").hidden=!1,i("loading").textContent="Restoring terrain…"}),i("terrain").addEventListener("webglcontextrestored",()=>{$t=!0,j=!0,i("loading").hidden=!0});let Ns=bf(Yt,Wn,()=>j=!0),Fs=new na(13230591,9994605,1.375);Yt.add(Fs);let Os=new Je(16751442),Ea=new Je(16770753),Ca=new Je(13028344),Nc=new Je(12638719);function Fc(){let A=Bf(ye(I,1),ye(I,2),Xe(I),wn),O=ci.smoothstep(A,-3,14),X=ci.smoothstep(A,-.7,6);ln.color.copy(Os).lerp(Ea,ci.smoothstep(A,.5,32)),ln.intensity=X*(4.72+1.03*(1-O)),Fs.intensity=1.23+.055*O,Fs.color.copy(Ca).lerp(Nc,O),Yt.environmentIntensity=.15+.13*O}let ln=new sa(16768950,4.93);ln.position.set(-4,4,2),Yt.add(ln);let Ra=$f(Wn,Yt,dn,ln),cs=[],ls=new Map,C=160;function V(A,O){let X=Math.floor(A/C)+":"+Math.floor(O/C);return ls.has(X)||ls.set(X,{x:(Math.floor(A/C)+.5)*C*.001-16.16,z:(Math.floor(O/C)+.5)*C*.001-16.16,b:[],roads:[]}),ls.get(X)}function $(A,O){return cs.find(X=>A>=X.x&&O>=X.z&&A<X.x+X.n&&O<X.z+X.n)}function Y(A,O){let X=Ta(A/4040,O/4040);if(X!==null)return X;let K=$(A,O);if(!K)return 0;let oe=(A-K.x)/K.n*K.r,be=(O-K.z)/K.n*K.r,Oe=Math.floor(oe),Le=Math.floor(be),Ie=Oe+Le*(K.r+1),He=K.heights;return s(s(He[Ie],He[Ie+1],oe-Oe),s(He[Ie+K.r+1],He[Ie+K.r+2],oe-Oe),be-Le)/32e3}let H,ge,Ce,Be,Ne,Qe;function st(A,O){let X=new _n;A.b.length&&Be(X,A.b,O),Yt.add(X),A.group=X,A.near=O}function $e(){cs.sort((O,X)=>O.n-X.n),g.forEach((O,X)=>{O.data=p[X],O.ridge=T.roof[X],O.mat=S[X],O.hips=b[X],O.id=X,V(O[1],O[2]).b.push(O)}),Uf(Yt,Y),Be=id(Y),Qe=nd(y,Y,Yt,Kf(Y));let A=[];H=Of(Yt,cs,Y,de,A),Ne=jf(E.concat(A),g),Ce=ad(Yt,Y,de,E,pi,dn),ge=Yf(P,Yt,Y,de),ln.castShadow=!0,ln.shadow.mapSize.set(2048,2048),Object.assign(ln.shadow.camera,{left:-.216,right:.216,top:.216,bottom:-.216,near:6.26,far:7.74}),ln.shadow.camera.updateProjectionMatrix(),ln.shadow.bias=-67e-6,ln.shadow.normalBias=155e-6,ln.shadow.radius=1.32,Yt.add(ln.target),Wn.shadowMap.type=ra,Wn.shadowMap.autoUpdate=!1,Wn.shadowMap.enabled=!0}let ft=new tt(100,100,100),mt=[],Ut=new tt;function Gt(A,O){let X=[];H(A,O),Ne(A,O);let K=Ce(A,O),oe=ge(A,O);K=oe||K;let be=Qe(A,O);K=K||be;for(let Ie of ls.values()){let He=Math.hypot(Ie.x-A.x,Ie.z-A.z),Ye=O<3.6&&He<Math.min(1.6,1.045+O*.37),lt=Ye&&(Ie.near??pi((Ie.x+16.16)*1e3,(Ie.z+16.16)*1e3)<260);Ie.group&&(Ie.group.visible=Ye,Ye&&(Ie.last=performance.now())),Ye&&!Ie.group&&X.push([He,Ie,lt])}X.sort((Ie,He)=>Ie[0]-He[0]);let Oe=performance.now(),Le=0;for(let[,Ie,He]of X)if(mt.push(Ie),st(Ie,He),Ie.last=performance.now(),K=!0,Le++,Le>=6&&performance.now()-Oe>7||Le>=19)break;if(mt.length>192){mt.sort((He,Ye)=>Ye.last-He.last);let Ie=mt.filter((He,Ye)=>Ye<163||He.group.visible);for(let He of mt)Ie.includes(He)||(yr(He.group),He.group=null);mt=Ie}if(ft.distanceTo(A)>.016||Ut.distanceTo(wn)>.0016||K&&!U){ft.copy(A),Ut.copy(wn);let Ie=.432/ln.shadow.mapSize.x,He=new tt(wn.z,0,-wn.x).normalize(),Ye=new tt().crossVectors(wn,He),lt=ln.target.position.copy(A);for(let Nt of[He,Ye]){let Ct=A.dot(Nt);lt.addScaledVector(Nt,Math.round(Ct/Ie)*Ie-Ct)}ln.position.copy(lt).addScaledVector(wn,7),Wn.shadowMap.needsUpdate=!0}return Le<X.length||be||oe}let St=new Set(f.filter(A=>A[2]===.5).map(A=>A[0]+","+A[1])),je=Ef(y.axes,matchMedia("(pointer:coarse)").matches),wt=new Map;for(let A of E){let O=Math.floor(A[0]/2020),X=Math.floor(A[1]/2020);for(let K=O-1;K<=O+1;K++)for(let oe=X-1;oe<=X+1;oe++){if(Math.abs(A[0]-K*2020-1010)>1044||Math.abs(A[1]-oe*2020-1010)>1044)continue;let be=K*32+oe;wt.has(be)||wt.set(be,[]),wt.get(be).push(A)}}function xt(A,O,X){let K=wt.get(2*O*32+2*X);if(!K)return A;let oe=document.createElement("canvas"),be=A.width,Oe=be/2020;oe.width=oe.height=be;let Le=oe.getContext("2d");Le.drawImage(A,0,0),Le.globalCompositeOperation="destination-out";let Ie=document.createElement("canvas");Ie.width=Ie.height=48;let He=Ie.getContext("2d"),Ye=He.createRadialGradient(24,24,0,24,24,24);Ye.addColorStop(0,"#000000ac"),Ye.addColorStop(.49,"#00000075"),Ye.addColorStop(1,"#00000000"),He.fillStyle=Ye,He.fillRect(0,0,48,48);for(let[lt,Nt,Ct,Fn,Ze,et]of K){let Ve=(et===4?.78:Ze>2.5?1.425:1.65)*Ze*Oe;Le.drawImage(Ie,(lt-O*4040)*Oe-Ve,(Nt-X*4040)*Oe-Ve,Ve*2,Ve*2)}return oe}async function An([A,O,X,K,oe,be]){let Oe=new Image;Oe.src="data:image/webp;base64,"+be,await Oe.decode();let Le=X===.5?xt(Oe,A,O):Oe;if(matchMedia("(pointer:coarse)").matches&&Oe.width>768){let et=Le;Le=document.createElement("canvas"),Le.width=Le.height=X===.5?704:640,Le.getContext("2d").drawImage(et,0,0,Le.width,Le.height)}let Ie=new sn(Le);Ie.colorSpace=Hn,Ie.anisotropy=4,Ie.needsUpdate=!0;let He=atob(oe),Ye=new Uint8Array(He.length);for(let et=0;et<He.length;et++)Ye[et]=He.charCodeAt(et);let lt=new Uint16Array(Ye.buffer);X===.5&&Pn.set(A*2+"-"+O*2,lt);let Nt=new Bi(X*4.04,X*4.04,K,K);Nt.rotateX(-r/2);let Ct=Nt.attributes.position;for(let et=0;et<Ct.count;et++)Ct.setY(et,lt[et]/(X>2?4e3:32e3));Nt.computeVertexNormals();let Fn=new Float32Array(Ct.count);for(let et=0;et<=K;et++)for(let Ve=0;Ve<=K;Ve++){let rt=et*(K+1)+Ve,ct=Ct.getY(rt),Ft=0;for(let _t of[1,4,12]){let Rt=Math.min(_t,Ve,K-Ve),gt=Math.min(_t,et,K-et)*(K+1),qt=(4*ct-Ct.getY(rt-Rt)-Ct.getY(rt+Rt)-Ct.getY(rt-gt)-Ct.getY(rt+gt))*K/(_t*X*4.04);Ft+=n(qt,-.66,.44)*.34}Fn[rt]=Ft*n(Math.min(Ve,et,K-Ve,K-et)/5,0,1)}if(Nt.setAttribute("exposure",new yn(Fn,1)),X===2){let et=Nt.index.array,Ve=[];for(let rt=0;rt<K;rt++)for(let ct=0;ct<K;ct++){if(St.has(A+Math.floor(ct/(K/4))/2+","+(O+Math.floor(rt/(K/4))/2)))continue;let Ft=6*(ct+rt*K);for(let _t=0;_t<6;_t++)Ve.push(et[Ft+_t])}Nt.setIndex(Ve)}let Ze=new rn(Nt,Qf(Ie,!1,{polygonOffset:!0,polygonOffsetFactor:.01,polygonOffsetUnits:6},je(A,O,X)));Ze.position.set((A+X/2-4)*4.04,0,(O+X/2-4)*4.04),Yt.add(Ze),Ze.receiveShadow=X===.5,X<=2&&cs.push({x:A*4040,z:O*4040,n:X*4040,r:K,heights:lt})}let Tt,Pt,jn=0,Mt=0,Zt=1,Kt=26.21875,$t=!1,hn=A=>Math.atan2(Math.sin(A),Math.cos(A));function Ar(){let[A,O]=B,X=ye(A),K=ye(O),oe=K.clone().sub(X),be=de?Math.atan2(oe.x,oe.z):Math.atan2(oe.z,-oe.x);N==="overview"&&(be=de?-.28:1.03);let Oe=de?1.15:.84,Le=Math.sin(be),Ie=Math.cos(be),He=1/0,Ye=-1/0,lt=1/0,Nt=-1/0;for(let ct=we(A);ct<=Math.min(ee.length-1,we(O)+1);ct++){let{x:Ft,z:_t}=ee[ct],Rt=Ft*Ie-_t*Le,gt=Ft*Le+_t*Ie;He=Math.min(He,Rt),Ye=Math.max(Ye,Rt),lt=Math.min(lt,gt),Nt=Math.max(Nt,gt)}let Ct=(He+Ye)/2,Fn=(lt+Nt)/2,Ze=new tt(Ct*Ie+Fn*Le,(X.y+K.y)/2,Fn*Ie-Ct*Le),et=de?Q-60:Q-200,Ve=De,rt=.72;for(let ct=we(A);ct<=Math.min(ee.length-1,we(O)+1);ct++){let{x:Ft,y:_t,z:Rt}=ee[ct].clone().sub(Ze),gt=Ft*Le+Rt*Ie,qt=gt*Math.cos(Oe)+_t*Math.sin(Oe);rt=Math.max(rt,qt+Math.max(Math.abs(Ft*Ie-Rt*Le)/Math.max(et,160),Math.abs(gt*Math.sin(Oe)-_t*Math.cos(Oe))/Math.max(Ve,140))*W/Math.tan(43*r/360))}Pt={center:Ze,yaw:be,pitch:Oe,dist:rt*1.04}}let Qn;function Oc(){Qn&&(Pt=Qn(I,de))}function xh(){w=!0,Q=innerWidth,W=innerHeight,de=Q<=790&&W>550,ae=Math.min(devicePixelRatio,2),Wn.setPixelRatio(Math.min(ae,1.65,Math.sqrt((de?89e4:2e6)/(Q*W)))),Wn.setSize(Q,W,!1);for(let A of[qe,ie])A.width=A.clientWidth*ae,A.height=A.clientHeight*ae,A.getContext("2d").setTransform(ae,0,0,ae,0,0);ue(),dn.aspect=Q/W,dn.updateProjectionMatrix(),hs()}function od(){let A=document.querySelector("footer").getBoundingClientRect();if(document.body.style.setProperty("--cardTop",W-A.top+"px"),vt){Ue=0,De=W*.85;return}let O=i("goal").getBoundingClientRect().bottom+(de?47:34),X=A.top-24;Ue=(O+X)/W-1,De=X-O}function hs(){od(),N==="fly"?Oc():Ar(),j=!0}function Ia(){jn=Mt=0,Zt=1,hs()}function Hi(){U=!1,j=!0}function Bc(){Hi(),I=0,N="overview",G=-1,B=[0,26.21875],Kt=26.21875,Ia()}function gh(A,O,X){Hi(),N="section",B=[A,O],G=X,I=A,Kt=O,Ia()}let vh=A=>A<8?0:A<17?1:A<22?2:3,zc=A=>gh(z[A],z[A+1],A),kc=A=>gh(A,Math.min(A+1,26.21875),-1);function _h(A=!1){!A&&N!=="fly"&&(B=[0,26.21875],Kt=26.21875),I>=Kt-1e-4&&(I=B[0]);let O=N!=="fly";N="fly",U=!0,zs=O?1.25:0,O?Ia():hs()}function Bs(A){ds=0;let O=N!=="fly";Hi(),I=n(A,0,26.21875),Kt=26.21875,B=[0,26.21875],N="fly",G=-1,O?Ia():Oc(),Tt=null,zs=0,J(),j=!0}i("exit").onclick=A=>{A.preventDefault(),location.replace(i("exit").href)},i("overview").onclick=()=>N==="overview"?Nn():Bc(),i("play").onclick=()=>U?Hi():_h(N==="section");function yh(A){if(N==="section")return G>=0?zc((G+A+4)%4):kc((B[0]+A+27)%27);Bs(A<0?Math.ceil(I-1e-5)-1:Math.floor(I+1e-5)+1)}i("prev").onclick=()=>yh(-1),i("next").onclick=()=>yh(1),i("north").onclick=()=>{jn=-Pt.yaw,j=!0};function Pa(A){Zt=n(Zt*A,N==="fly"?.32:.22,Math.max(1,Math.min(4,34/Pt.dist))),j=!0}i("plus").onclick=()=>Pa(.72),i("minus").onclick=()=>Pa(1.39),qe.onwheel=A=>{A.preventDefault(),Pa(Math.exp(n(A.deltaY*.002,-.3,.3)))};let cd=0,Vc=0;function Gc(A){cd=A.pointerId,Vc=performance.now();let O=ie.getBoundingClientRect(),X=(A.clientX-O.left)*F/O.width,K=(A.clientY-O.top)*xe/O.height,oe=nt.find(be=>Math.abs(pe(be)-X)<(K>xe-18?16:0));Bs(oe??(X-6)/(F-12)*26.21875)}ie.onpointerdown=A=>{ie.setPointerCapture(A.pointerId),Gc(A)},ie.onpointermove=A=>{ie.hasPointerCapture(A.pointerId)&&Gc(A)},ie.onpointercancel=()=>{Vc=0,j=!0},ie.onpointerup=A=>{ie.hasPointerCapture(A.pointerId)&&Gc(A),Vc=0,j=!0},window.onkeydown=A=>{if(!(Me.open||A.target.tagName==="SELECT")){if(A.target===ie){let O={Home:0,End:26.21875,ArrowRight:I+.1,ArrowUp:I+.1,ArrowLeft:I-.1,ArrowDown:I-.1,PageUp:I+1,PageDown:I-1};if(A.key in O){A.preventDefault(),Bs(O[A.key]);return}}if(A.key==="Escape"&&vt){bt(!1);return}A.code==="Space"&&(vt||A.target.tagName!=="BUTTON")&&(A.preventDefault(),i("play").click()),A.key==="ArrowLeft"&&i("prev").click(),A.key==="ArrowRight"&&i("next").click(),A.key==="Escape"&&Bc()}};let mi=new Map,Da=0,bh=()=>{let[A,O]=mi.values();return Math.hypot(A.clientX-O.clientX,A.clientY-O.clientY)};qe.onpointerdown=A=>{qe.setPointerCapture(A.pointerId),mi.set(A.pointerId,A),Da=mi.size>1?100:0},qe.onpointermove=A=>{if(!mi.has(A.pointerId))return;let O=mi.get(A.pointerId),X=A.clientX-O.clientX,K=A.clientY-O.clientY;if(Da+=Math.abs(X)+Math.abs(K),mi.size===2){let oe=bh();mi.set(A.pointerId,A),Pa(oe/Math.max(1,bh()))}else Da>4&&(jn-=X*.006,Mt=n(Mt+K*.005,-.49,.82),j=!0);mi.set(A.pointerId,A)},qe.onpointercancel=A=>mi.delete(A.pointerId),qe.onpointerup=A=>{if(mi.delete(A.pointerId),Da>6)return;if(vt){i("play").click();return}let O=30,X=-1;if(me.forEach(({x:oe,y:be,z:Oe},Le)=>{let Ie=Math.hypot(oe-A.clientX,be-A.clientY);Oe<1&&Oe>-1&&Ie<O&&(O=Ie,X=Le)}),X<0)return;let K=u[X][0];if(N==="overview"){let oe=new Set;me.forEach((be,Oe)=>{Math.hypot(be.x-A.clientX,be.y-A.clientY)<O+4&&oe.add(vh(u[Oe][0]))}),oe.size>1?Nn([...oe]):zc(vh(K))}else N==="section"?kc(Math.floor(K)):Bs(K)};function us(A){return A.project(dn),A.x=(A.x+1)*Q/2,A.y=(1-A.y)*W/2,A}let Wi;function Mh(){let A=[{mi:0,world:ee[0]}];for(let O=1;O<ee.length-1;O++){let X=u[O-1][0],K=u[O][0],oe=u[O+1][0],be=Math.min(.0042,(K-X)*.49,(oe-K)*.49);if(be<=0)continue;let Oe=ye(K-be),Le=ee[O],Ie=ye(K+be);if(Oe.clone().add(Ie).addScaledVector(Le,-2).length()<15e-5){A.push({mi:K,world:Le});continue}for(let Ye=0;Ye<=8;Ye++){let lt=Ye/8;A.push({mi:K+be*(2*lt-1),world:Oe.clone().multiplyScalar((1-lt)**2).addScaledVector(Le,2*lt*(1-lt)).addScaledVector(Ie,lt*lt)})}}return A.push({mi:26.21875,world:ee[ee.length-1]}),A}function Hc(A){let O=0,X=Wi.length-1;for(;X>O+1;){let K=O+X>>1;Wi[K].mi>A?X=K:O=K}return O}function fs(A){A=n(A,0,26.21875);let O=Hc(A),X=Wi[O],K=Wi[O+1];return X.world.clone().lerp(K.world,(A-X.mi)/Math.max(1e-8,K.mi-X.mi))}function ld(){if(ve.clearRect(0,0,Q,W),vt)return;let A=N==="fly",O=n(Tt.dist*1.85,.15,.81),X=new Path2D,K=new Path2D,oe=!1;for(let Ze=0;Ze<ee.length;Ze++){let et=u[Ze][0];if(A&&Math.abs(et-I)>O){me[Ze].z=2;continue}let{x:Ve,y:rt,z:ct}=us(me[Ze].copy(ee[Ze]));if(!A){if(ct>=1||ct<=-1||Ve<-1800||Ve>Q+1800||rt<-1800||rt>W+1800){oe=!1;continue}oe?X.lineTo(Ve,rt):X.moveTo(Ve,rt),oe=!0}}ve.save(),ve.lineJoin=ve.lineCap="round";function be(Ze,et,Ve){ve.lineWidth=Ve,ve.strokeStyle=et,ve.stroke(Ze)}function Oe(Ze,et){ve.fillStyle=et,ve.fill(Ze)}function Le(Ze,et,Ve,rt){let ct=new Path2D;return ct.arc(Ze,et,Ve,0,2*r),Oe(ct,rt),ct}function Ie(Ze,et,...Ve){let rt=ve.createLinearGradient(0,Ze,0,et);return Ve.forEach((ct,Ft)=>rt.addColorStop(Ft/(Ve.length-1),ct)),rt}function He(Ze=0,et=0){ve.shadowColor="#04152973",ve.shadowBlur=Ze*ae,ve.shadowOffsetY=et*ae}let Ye=[],lt;if(A){let et=function(Ve,rt,ct){let Ft=(de?3.15:3.9)*(ct?1:.69),_t=Hc(Ve)+1,Rt=Hc(rt),gt=[];function qt(){if(gt.length<2){gt.length=0;return}for(let Jt=0;Jt<gt.length;Jt++){let Dt=gt[Jt],mn=gt[Jt-1]||Dt,nn=gt[Jt+1]||Dt,ti=Math.atan2(nn.y-mn.y,nn.x-mn.x);Dt.nx=-Math.sin(ti),Dt.ny=Math.cos(ti)}let Qt=(Jt,Dt)=>{let mn=new Path2D;for(let nn of gt)mn.lineTo(nn.x+nn.nx*nn.k*Jt,nn.y+nn.ny*nn.k*Jt);for(let nn=gt.length-1;nn>=0;nn--){let ti=gt[nn];mn.lineTo(ti.x-ti.nx*ti.k*Jt,ti.y-ti.ny*ti.k*Jt)}mn.closePath(),Oe(mn,Dt)};Qt(Ft+2.25,"#05183b96"),Qt(Ft+1.32,ct?"#f2fbff":"#e5f2ffcd"),Qt(Ft,ct?Ie(lt.y-W*.28,lt.y+W*.26,"#51cbff","#1774ff","#1553e8"):"#6387a9"),gt.length=0}let La=(Qt,Jt)=>{let Dt=Ze(Qt),mn=n((O-Math.abs(Jt-I))/(O*.42),0,1);Dt.k*=mn*mn*(3-2*mn);let nn=gt[gt.length-1];(!nn||Math.hypot(Dt.x-nn.x,Dt.y-nn.y)>.15)&&gt.push(Dt)},xi,jt,Xn=-dn.near,ei=(Qt,Jt)=>{let Dt=Qt.clone().applyMatrix4(dn.matrixWorldInverse);if(xi&&Dt.z<Xn!=xi.z<Xn){let mn=(Xn-xi.z)/(Dt.z-xi.z);La(xi.lerp(Dt,mn),s(jt,Jt,mn)),Dt.z>=Xn&&qt()}xi=Dt,jt=Jt,Dt.z<Xn&&La(Dt.clone(),Jt)};ei(fs(Ve),Ve);for(let Qt=_t;Qt<=Rt;Qt++)ei(Wi[Qt].world,Wi[Qt].mi);ei(fs(rt),rt),qt()};Wi??=Mh(),lt=us(fs(I));let Ze=Ve=>{let rt=-Ve.z;Ve.applyMatrix4(dn.projectionMatrix),Ve.x=(Ve.x+1)*Q/2,Ve.y=(1-Ve.y)*W/2;let ct=n(Tt.dist/rt,.038,2.7);return{x:Ve.x,y:Ve.y,k:Math.pow(ct,.78)}};I>0&&et(Math.max(0,I-O),I,!1),I<26.21875&&et(I,Math.min(26.21875,I+O),!0),ve.globalCompositeOperation="destination-in",ve.fillStyle=Ie(lt.y-W*.37,lt.y-W*.015,"#0000","#0007","#000f","#000f"),ve.fillRect(0,0,Q,W),ve.globalCompositeOperation="source-over",Ye.push([lt.x,lt.y,25,25])}else{let Ze=de?3.6:4.35;if(N==="section"){let[Ve,rt]=B,ct=us(ye(Ve)),Ft=us(ye(rt));oe=!1;let _t=({x:Rt,y:gt,z:qt})=>{if(qt<=-1||qt>=1){oe=!1;return}oe?K.lineTo(Rt,gt):K.moveTo(Rt,gt),oe=!0};_t(ct);for(let Rt=we(Ve)+1;Rt<=we(rt);Rt++)_t(me[Rt]);_t(Ft),be(X,"#132d47a0",Ze+1.4),be(X,"#e2eeffc9",Ze-.8)}let et=N==="section"?K:X;He(4,1.5),be(et,"#082863c0",Ze+3.8),He(),be(et,"#f7fcff",Ze+2.5),be(et,"#176df6",Ze)}let Nt=document.querySelector("footer").getBoundingClientRect().top,Ct=i("tools").getBoundingClientRect();function Fn(Ze,et,Ve=!1){if(A&&Math.abs(Ze-I)>O*.85)return;let{x:rt,y:ct,z:Ft}=us(A?fs(Ze):ye(Ze));if(Ft>=1||Ft<=-1||ct>Nt+10)return;let _t=Ve?Ze===0?32:36:12;if(rt<0||rt>Q||ct<0)return;let Rt,gt,qt=1/0,La=Ve?A?[[0,-48]]:[[0,-30],[0,30],[44,-23],[-44,-23],[44,23],[-44,23]]:[[0,0]];for(let[jt,Xn]of La){let ei=rt+jt,Qt=ct+Xn;if(ei<_t+3||ei>Q-_t-3||Qt<75||Qt>Nt-15||Qt<Ct.bottom+16&&Qt>Ct.top-16&&ei>=Ct.left-_t-4&&ei<=Ct.right+_t+4||Ye.some(([Dt,mn,nn,ti])=>Math.abs(Dt-ei)<nn+_t+6&&Math.abs(mn-Qt)<ti+17))continue;let Jt=0;if(Ve&&!A)for(let Dt of me)Dt.z<1&&Dt.z>-1&&Math.abs(Dt.x-ei)<_t+6&&Math.abs(Dt.y-Qt)<19&&Jt++;if(Jt<qt&&(qt=Jt,Rt=ei,gt=Qt),Jt===0)break}if(!isFinite(qt))return;if(Ye.push([Rt,gt,_t,12]),ve.save(),ve.translate(Rt,gt),Ve){let jt=new Path2D;jt.moveTo(0,0),jt.lineTo(rt-Rt,ct-gt),be(jt,"#14213ace",3.8),be(jt,"#fff",2),(!A||Math.hypot(lt.x-rt,lt.y-ct)>20)&&Le(rt-Rt,ct-gt,4,"white")}let xi=new Path2D;if(xi.roundRect(-_t,-12,2*_t,24,Ve?8:12),He(5,2),Oe(xi,Ie(-12,12,"#28333e","#111922")),He(),be(xi,"#ffffffdf",1.35),Ve)if(Ze===0){let jt=new Path2D;jt.moveTo(-22,-5),jt.lineTo(-14,0),jt.lineTo(-22,5),jt.closePath(),Oe(jt,"#73c4ff")}else{ve.fillStyle="#fff";for(let jt=0;jt<4;jt++)for(let Xn=0;Xn<3;Xn++)(jt+Xn)%2===0&&ve.fillRect(-26+jt*3,-4.5+Xn*3,3,3)}ve.fillStyle="white",ve.textAlign="center",ve.textBaseline="middle",ve.font=Ve?"650 12px system-ui, sans-serif":"650 11px system-ui, sans-serif",ve.fillText(et,Ve?8:0,.35),ve.restore()}if(Fn(0,"Start",!0),Fn(26.21875,"Finish",!0),N==="overview")for(let Ze of[5,15,20,10,25])Fn(Ze,Ze);else for(let Ze=1;Ze<=26;Ze++)(A||Ze>=B[0]&&Ze<=B[1])&&Fn(Ze,Ze);if(A&&lt.z<1&&lt.z>-1){let Ze=us(fs(I-.0018)),et=us(fs(I+.0035));ve.save(),ve.translate(lt.x,lt.y);let Ve=de?.93:1;ve.scale(Ve,Ve),Le(0,0,24,"#126fff35"),He(6,2.5),Le(0,0,16.1,Ie(-16,16,"#ffffff","#ebf4ff")),He();let rt=ve.createRadialGradient(-4,-11,1,0,2,16);rt.addColorStop(0,"#55b6ff"),rt.addColorStop(.65,"#1780ff"),rt.addColorStop(1,"#0754e0"),Le(0,0,13.35,rt),ve.rotate(Math.atan2(et.y-Ze.y,et.x-Ze.x)+r/2);let ct=new Path2D("M -.9 -8.1 Q 0 -9.9 .9 -8.1 L 7.25 5.7 Q 7.85 7.2 6.3 6.65 L .75 4.05 Q 0 3.75 -.75 4.05 L -6.3 6.65 Q -7.85 7.2 -7.25 5.7 Z");Oe(ct,"#fff"),ve.restore()}ve.restore(),i("north").firstChild.style.transform="rotate("+-Tt.yaw+"rad)"}let Sh=0,zs=0,wh=0,ds=0;function hd(A,O,X,K){let oe=0,be=(A.x+16.16)*1e3,Oe=(A.z+16.16)*1e3;for(let Le of[0,.17,.33,.5,.71]){let Ie=s(be,(O.x+16.16)*1e3,Le),He=s(Oe,(O.z+16.16)*1e3,Le),Ye=Y(Ie,He)+.0055*(1-Le);oe=Math.max(oe,(Ye-s(A.y,O.y,Le))/(1-Le))}for(let Le of[-1,0,1])for(let Ie of[-1,0,1]){let He=ls.get(Math.floor(be/C)+Le+":"+(Math.floor(Oe/C)+Ie));if(He)for(let Ye of He.b){if(!Ye.extent){let ct=1/0,Ft=-1/0,_t=1/0,Rt=-1/0,gt=0;for(let qt=1;qt<Ye.length;qt+=2)ct=Math.min(ct,Ye[qt]),Ft=Math.max(Ft,Ye[qt]),_t=Math.min(_t,Ye[qt+1]),Rt=Math.max(Rt,Ye[qt+1]),gt+=Y(Ye[qt],Ye[qt+1]);Ye.extent=[ct,Ft,_t,Rt,gt*2/(Ye.length-1)+Ye[0]*.001075+.004]}let[lt,Nt,Ct,Fn,Ze]=Ye.extent;if(Ze<A.y)continue;let et=Math.max(0,lt-be,be-Nt),Ve=Math.max(0,Ct-Oe,Oe-Fn),rt=1-ci.smoothstep(Math.sqrt(et*et+Ve*Ve),1,24);oe=Math.max(oe,(Ze-A.y)*rt)}}return ds=K?oe:s(ds,oe,1-Math.exp(-X*(oe>ds?15:5))),A.y+=ds,Math.abs(ds-oe)}function Th(A){requestAnimationFrame(Th);let O=Math.min(.05,(A-Sh)/1e3);if(Sh=A,U&&rd(O),!$t||!U&&!j)return;let X=Pt;U&&zs>0?zs-=O:U&&i("loading").hidden&&(I=Math.min(Kt,I+O*26.21875/600*Number(i("speed").value)),I>=Kt&&Hi(),Oc());let K=N==="fly",oe={...Pt,yaw:Pt.yaw+jn,pitch:n(Pt.pitch+Mt,.185,1.55),dist:Pt.dist*Zt,ox:0,oy:Ue+(K?vt?.108:.16:0)},be=!Tt;Tt||(Tt={...oe,center:oe.center.clone()});let Oe=1-Math.exp(-O*7);K&&zs<=0?Tt.center.copy(oe.center):Tt.center.lerp(oe.center,Oe),!be&&K&&zs<=0&&X!==Pt&&(Tt.yaw+=hn(Pt.yaw-X.yaw),Tt.pitch+=oe.pitch-n(X.pitch+Mt,.185,1.55),Tt.dist+=(Pt.dist-X.dist)*Zt),Tt.yaw+=hn(oe.yaw-Tt.yaw)*Oe;let Le=Tt.center.distanceTo(oe.center)+Math.abs(hn(oe.yaw-Tt.yaw));for(let Ct of["pitch","dist","ox","oy"])Tt[Ct]=s(Tt[Ct],oe[Ct],Oe),Le+=Math.abs(oe[Ct]-Tt[Ct]);let{yaw:Ie,pitch:He,dist:Ye,center:lt}=Tt;dn.position.setFromSphericalCoords(Ye,r/2-He,Ie).add(lt),K&&Ye<.45?Le+=hd(dn.position,lt,O,be):ds=0,dn.lookAt(lt),dn.updateMatrixWorld(),dn.projectionMatrix.elements[8]=-Tt.ox,dn.projectionMatrix.elements[9]=Tt.oy,Yt.fog.near=Ye*.66,Yt.fog.far=Ye*2.7+1.71,Fc();let Nt=Gt(lt,Ye);if(Nt&&!i("loading").hidden){j=!0;return}Ra(Ye),ld(),(We!==I&&(!U||A-wh>45)||D!==N+U+v+G||w)&&(wh=A,J(),We=I,D=N+U+v+G,w=!1),j=Nt||Le>25e-6,!Nt&&!i("loading").hidden&&(i("loading").hidden=!0)}document.addEventListener("visibilitychange",()=>{document.hidden&&Hi()}),window.onresize=xh,he(),xh(),new ResizeObserver(()=>{$t&&hs()}).observe(document.querySelector("footer")),Promise.all([...f.map(An),Ns,d]).then(()=>{f=null,wt.clear(),Aa(),$e(),Ra.relief(cs),$t=!0,Wi=Mh(),Qn=Cf(26.21875,fs,E,g,Y);let A=Number(new URLSearchParams(location.hash.slice(1)).get("mi")??0);Bs(isFinite(A)?A:26.013),requestAnimationFrame(Th)}).catch(()=>{i("loading").textContent="Terrain could not load. Reload to retry."})})().catch(i=>{let e=document.getElementById("loading");e&&(e.hidden=!1,e.textContent="Map unavailable. Reload to retry."),console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
