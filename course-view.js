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
(()=>{var Xh=0,yl=1,qh=2;var sa=1,Yh=2,bi=3,Di=0,Tn=1,Ft=2,Mi=0,ys=1,bl=2,Ml=3,Sl=4,Zh=5,ji=100,$h=101,Jh=102,Kh=103,jh=104,Qh=200,eu=201,tu=202,nu=203,to=204,no=205,iu=206,su=207,ru=208,au=209,ou=210,cu=211,lu=212,hu=213,uu=214,wo=0,To=1,Ao=2,bs=3,Eo=4,Co=5,Ro=6,Io=7,Po=0,fu=1,du=2,zi=0,pu=1,mu=2,xu=3,gu=4,vu=5,_u=6,yu=7;var wl=300,As=301,Es=302,hr=303,Do=304,ra=306,er=1e3,vi=1001,io=1002,Rn=1003,bu=1004;var aa=1005;var Ht=1006,Lo=1007;var Zn=1008;var Gn=1009,Tl=1010,Al=1011,ur=1012,Uo=1013,Si=1014,ai=1015,$n=1016,No=1017,Fo=1018,fr=1020,El=35902,Cl=35899,Rl=1021,Il=1022,Pn=1023,tr=1026,dr=1027,ns=1028,Oo=1029,Bo=1030,zo=1031;var ko=1033,oa=33776,ca=33777,la=33778,ha=33779,Vo=35840,Go=35841,Ho=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37808,$o=37809,Jo=37810,Ko=37811,jo=37812,Qo=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,cc=36492,lc=36494,hc=36495,uc=36283,fc=36284,dc=36285,pc=36286;var Nr=2300,so=2301,eo=2302,ll=2400,hl=2401,ul=2402;var Mu=3200,Su=3201;var mc=0,wu=1,oi="",dn="srgb",Li="srgb-linear",Fr="linear",Tt="srgb";var _s=7680;var fl=519,Tu=512,Au=513,Eu=514,Pl=515,Cu=516,Ru=517,Iu=518,Pu=519,dl=35044,Dl=35048;var Ll="300 es",ii=2e3,Or=2001;function Ul(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Du(){let i=Br("canvas");return i.style.display="block",i}var yh={},nr=null;function Nl(...i){let e="THREE."+i.shift();nr?nr("log",e,...i):console.log(e,...i)}function at(...i){let e="THREE."+i.shift();nr?nr("warn",e,...i):console.warn(e,...i)}function dt(...i){let e="THREE."+i.shift();nr?nr("error",e,...i):console.error(e,...i)}function ir(...i){let e=i.join(" ");e in yh||(yh[e]=!0,at(...i))}function Lu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=1234567,Lr=Math.PI/180,sr=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Fl(i,e){return(i%e+e)%e}function Qf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ed(i,e,t){return i!==e?(t-i)/(e-i):0}function Ur(i,e,t){return(1-t)*i+t*e}function td(i,e,t,n){return Ur(i,e,1-Math.exp(-t*n))}function nd(i,e=1){return e-Math.abs(Fl(i,e*2)-e)}function id(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ad(i,e){return i+Math.random()*(e-i)}function od(i){return i*(.5-Math.random())}function cd(i){i!==void 0&&(bh=i);let e=bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ld(i){return i*Lr}function hd(i){return i*sr}function ud(i){return(i&i-1)===0&&i!==0}function fd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*h,o*l);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function js(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ci={DEG2RAD:Lr,RAD2DEG:sr,generateUUID:pr,clamp:pt,euclideanModulo:Fl,mapLinear:Qf,inverseLerp:ed,lerp:Ur,damp:td,pingpong:nd,smoothstep:id,smootherstep:sd,randInt:rd,randFloat:ad,randFloatSpread:od,seededRandom:cd,degToRad:ld,radToDeg:hd,isPowerOfTwo:ud,ceilPowerOfTwo:fd,floorPowerOfTwo:dd,setQuaternionFromProperEuler:pd,normalize:Sn,denormalize:js},ut=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ni=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o>=1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(f!==g||c!==u||l!==d||h!==m){let x=c*u+l*d+h*m+f*g;x<0&&(u=-u,d=-d,m=-m,g=-g,x=-x);let p=1-o;if(x<.9995){let S=Math.acos(x),v=Math.sin(S);p=Math.sin(p*S)/v,o=Math.sin(o*S)/v,c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+g*o}else{c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+g*o;let S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+c*d-l*u,e[t+1]=c*m+h*u+l*f-o*d,e[t+2]=l*m+h*d+o*u-c*f,e[t+3]=h*m-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new $,Mh=new Ni,ft=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],S=s[1],v=s[4],b=s[7],A=s[2],M=s[5],I=s[8];return r[0]=a*g+o*S+c*A,r[3]=a*x+o*v+c*M,r[6]=a*p+o*b+c*I,r[1]=l*g+h*S+f*A,r[4]=l*x+h*v+f*M,r[7]=l*p+h*b+f*I,r[2]=u*g+d*S+m*A,r[5]=u*x+d*v+m*M,r[8]=u*p+d*b+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=f*g,e[1]=(s*l-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=u*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new ft,Sh=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function md(){let i={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Li]:{primaries:e,whitePoint:n,transfer:Fr,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var _t=md();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=Br("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xd=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var gd=0,Wc=new $,pn=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,s=vi,r=Ht,a=Zn,o=Pn,c=Gn,l=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=pr(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=wl;pn.DEFAULT_ANISOTROPY=1;var Wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(d+1)/2,A=(p+1)/2,M=(h+u)/4,I=(f+g)/4,E=(m+x)/4;return v>b&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=I/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=I/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-m)*(x-m)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(f-g)/S,this.z=(u-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new pn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Ua.subVectors(this.max,Ar),ks.subVectors(e.a,Ar),Vs.subVectors(e.b,Ar),Gs.subVectors(e.c,Ar),Xi.subVectors(Vs,ks),qi.subVectors(Gs,Vs),ms.subVectors(ks,Gs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ms.z,ms.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];return!Xc(t,ks,Vs,Gs,Ua)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,ks,Vs,Gs,Ua))?!1:(Na.crossVectors(Xi,qi),t=[Na.x,Na.y,Na.z],Xc(t,ks,Vs,Gs,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new $,new $,new $,new $,new $,new $,new $,new $],ei=new $,La=new _i,ks=new $,Vs=new $,Gs=new $,Xi=new $,qi=new $,ms=new $,Ar=new $,Ua=new $,Na=new $,xs=new $;function Xc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xs.fromArray(i,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=e.dot(xs),l=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var vd=new _i,Er=new $,qc=new $,yi=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(qc)),this.expandByPoint(Er.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new $,Yc=new $,Fa=new $,Yi=new $,Zc=new $,Oa=new $,$c=new $,co=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yc.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Yc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fa),o=Yi.dot(this.direction),c=-Yi.dot(Fa),l=Yi.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yc).addScaledVector(Fa,u),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){Zc.subVectors(t,e),Oa.subVectors(n,e),$c.crossVectors(Zc,Oa);let a=this.direction.dot($c),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,e);let c=o*this.direction.dot(Oa.crossVectors(Yi,Oa));if(c<0)return null;let l=o*this.direction.dot(Zc.cross(Yi));if(l<0||c+l>a)return null;let h=-o*Yi.dot($c);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class i{constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,m,g,x)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,m,g,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,g=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,m=l*h,g=l*f;t[0]=u+g*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=g+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,m=l*h,g=l*f;t[0]=u-g*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,g=o*f;t[0]=c*h,t[4]=m*l-d,t[8]=u*l+g,t[1]=c*f,t[5]=g*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,m=o*c,g=o*l;t[0]=c*h,t[4]=g-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+m,t[10]=u-g*f}else if(e.order==="XZY"){let u=a*c,d=a*l,m=o*c,g=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+g,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_d,e,yd)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Zi.crossVectors(n,Fn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Zi.crossVectors(n,Fn)),Zi.normalize(),Ba.crossVectors(Fn,Zi),s[0]=Zi.x,s[4]=Ba.x,s[8]=Fn.x,s[1]=Zi.y,s[5]=Ba.y,s[9]=Fn.y,s[2]=Zi.z,s[6]=Ba.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],S=n[3],v=n[7],b=n[11],A=n[15],M=s[0],I=s[4],E=s[8],_=s[12],y=s[1],w=s[5],U=s[9],L=s[13],O=s[2],B=s[6],G=s[10],ee=s[14],z=s[3],se=s[7],Q=s[11],we=s[15];return r[0]=a*M+o*y+c*O+l*z,r[4]=a*I+o*w+c*B+l*se,r[8]=a*E+o*U+c*G+l*Q,r[12]=a*_+o*L+c*ee+l*we,r[1]=h*M+f*y+u*O+d*z,r[5]=h*I+f*w+u*B+d*se,r[9]=h*E+f*U+u*G+d*Q,r[13]=h*_+f*L+u*ee+d*we,r[2]=m*M+g*y+x*O+p*z,r[6]=m*I+g*w+x*B+p*se,r[10]=m*E+g*U+x*G+p*Q,r[14]=m*_+g*L+x*ee+p*we,r[3]=S*M+v*y+b*O+A*z,r[7]=S*I+v*w+b*B+A*se,r[11]=S*E+v*U+b*G+A*Q,r[15]=S*_+v*L+b*ee+A*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*d-n*c*d)+g*(+t*c*d-t*l*u+r*a*u-s*a*d+s*l*h-r*c*h)+x*(+t*l*f-t*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*f+t*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],S=f*x*l-g*u*l+g*c*d-o*x*d-f*c*p+o*u*p,v=m*u*l-h*x*l-m*c*d+a*x*d+h*c*p-a*u*p,b=h*g*l-m*f*l+m*o*d-a*g*d-h*o*p+a*f*p,A=m*f*c-h*g*c-m*o*u+a*g*u+h*o*x-a*f*x,M=t*S+n*v+s*b+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/M;return e[0]=S*I,e[1]=(g*u*r-f*x*r-g*s*d+n*x*d+f*s*p-n*u*p)*I,e[2]=(o*x*r-g*c*r+g*s*l-n*x*l-o*s*p+n*c*p)*I,e[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*d-n*c*d)*I,e[4]=v*I,e[5]=(h*x*r-m*u*r+m*s*d-t*x*d-h*s*p+t*u*p)*I,e[6]=(m*c*r-a*x*r-m*s*l+t*x*l+a*s*p-t*c*p)*I,e[7]=(a*u*r-h*c*r+h*s*l-t*u*l-a*s*d+t*c*d)*I,e[8]=b*I,e[9]=(m*f*r-h*g*r-m*n*d+t*g*d+h*n*p-t*f*p)*I,e[10]=(a*g*r-m*o*r+m*n*l-t*g*l-a*n*p+t*o*p)*I,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*d-t*o*d)*I,e[12]=A*I,e[13]=(h*g*s-m*f*s+m*n*u-t*g*u-h*n*x+t*f*x)*I,e[14]=(m*o*s-a*g*s-m*n*c+t*g*c+a*n*x-t*o*x)*I,e[15]=(a*f*s-h*o*s+h*n*c-t*f*c-a*n*u+t*o*u)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,g=a*h,x=a*f,p=o*f,S=c*l,v=c*h,b=c*f,A=n.x,M=n.y,I=n.z;return s[0]=(1-(g+p))*A,s[1]=(d+b)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(d-b)*M,s[5]=(1-(u+p))*M,s[6]=(x+S)*M,s[7]=0,s[8]=(m+v)*I,s[9]=(x-S)*I,s[10]=(1-(u+g))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),o=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let l=1/r,h=1/a,f=1/o;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,t.setFromRotationMatrix(ti),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ii,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(c)m=r/(a-r),g=a*r/(a-r);else if(o===ii)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Or)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ii,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,g;if(c)m=1/(a-r),g=a/(a-r);else if(o===ii)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Or)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new $,ti=new At,_d=new $(0,0,0),yd=new $(1,1,1),Zi=new $,Ba=new $,Fn=new $,Th=new At,Ah=new Ni,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Th,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bd=0,Eh=new $,Ws=new Ni,Ei=new At,za=new $,Cr=new $,Md=new $,Sd=new Ni,Ch=new $(1,0,0),Rh=new $(0,1,0),Ih=new $(0,0,1),Ph={type:"added"},wd={type:"removed"},Xs={type:"childadded",child:null},Jc={type:"childremoved",child:null},kt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Yn,n=new Ni,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new ft}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Rh,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Rh,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Cr,za,this.up):Ei.lookAt(za,Cr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ph),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ph),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};kt.DEFAULT_UP=new $(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new $,Ci=new $,Kc=new $,Ri=new $,qs=new $,Ys=new $,Dh=new $,jc=new $,Qc=new $,el=new $,tl=new Wt,nl=new Wt,il=new Wt,Ki=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Ci.subVectors(n,t),Kc.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Ci),c=ni.dot(Kc),l=Ci.dot(Ci),h=Ci.dot(Kc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,n),il.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tl,r.x),a.addScaledVector(nl,r.y),a.addScaledVector(il,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Ci.subVectors(e,t),ni.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ni.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qs.subVectors(s,n),Ys.subVectors(r,n),jc.subVectors(e,n);let c=qs.dot(jc),l=Ys.dot(jc);if(c<=0&&l<=0)return t.copy(n);Qc.subVectors(e,s);let h=qs.dot(Qc),f=Ys.dot(Qc);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(qs,a);el.subVectors(e,r);let d=qs.dot(el),m=Ys.dot(el);if(m>=0&&d<=m)return t.copy(r);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Ys,o);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return Dh.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Dh,o);let p=1/(x+g+u);return a=g*p,o=u*p,t.copy(n).addScaledVector(qs,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ka={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Fl(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=sl(a,r,e+1/3),this.g=sl(a,r,e),this.b=sl(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=Uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return _t.workingToColorSpace(vn.copy(this),e),Math.round(pt(vn.r*255,0,255))*65536+Math.round(pt(vn.g*255,0,255))*256+Math.round(pt(vn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=dn){_t.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(ka);let n=Ur($i.h,ka.h,t),s=Ur($i.s,ka.s,t),r=Ur($i.l,ka.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Je;Je.NAMES=Uu;var Td=0,Fi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=ys,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=no,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vr=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ii=Ad();function Ad(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ed(i){Math.abs(i)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),Ii.floatView[0]=i;let e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function Cd(i){let e=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(i&1023)]+Ii.exponentTable[e],Ii.floatView[0]}var Ms=class{static toHalfFloat(e){return Ed(e)}static fromHalfFloat(e){return Cd(e)}},Kt=new $,Va=new ut,Rd=0,bn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=js(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}};var Gr=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hr=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var jt=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Id=0,qn=new At,rl=new kt,Zs=new $,On=new _i,Rr=new _i,un=new $,zn=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ul(e)?Hr:Gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return rl.lookAt(e),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(On.min,Rr.min),On.expandByPoint(un),un.addVectors(On.max,Rr.max),On.expandByPoint(un)):(On.expandByPoint(Rr.min),On.expandByPoint(Rr.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)un.fromBufferAttribute(o,l),c&&(Zs.fromBufferAttribute(e,l),un.add(Zs)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new $,c[E]=new $;let l=new $,h=new $,f=new $,u=new ut,d=new ut,m=new ut,g=new $,x=new $;function p(E,_,y){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,_),m.fromBufferAttribute(r,y),h.sub(l),f.sub(l),d.sub(u),m.sub(u);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(w),x.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(w),o[E].add(g),o[_].add(g),o[y].add(g),c[E].add(x),c[_].add(x),c[y].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,_=S.length;E<_;++E){let y=S[E],w=y.start,U=y.count;for(let L=w,O=w+U;L<O;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new $,b=new $,A=new $,M=new $;function I(E){A.fromBufferAttribute(s,E),M.copy(A);let _=o[E];v.copy(_),v.sub(A.multiplyScalar(A.dot(_))).normalize(),b.crossVectors(M,_);let w=b.dot(c[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,w)}for(let E=0,_=S.length;E<_;++E){let y=S[E],w=y.start,U=y.count;for(let L=w,O=w+U;L<O;L+=3)I(e.getX(L+0)),I(e.getX(L+1)),I(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,l=new $,h=new $,f=new $;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),g=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let g=0,x=c.length;g<x;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*h;for(let p=0;p<h;p++)u[m++]=l[d++]}return new bn(u,h,f)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lh=new At,gs=new co,Ga=new yi,Uh=new $,Ha=new $,Wa=new $,Xa=new $,al=new $,qa=new $,Nh=new $,Ya=new $,sn=class extends kt{constructor(e=new zn,t=new Vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(al.fromBufferAttribute(f,e),a?qa.addScaledVector(al,h):qa.addScaledVector(al.sub(t),h))}t.add(qa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Ga.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Ga,Uh)===null||gs.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Lh.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),v=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let b=S,A=v;b<A;b+=3){let M=o.getX(b),I=o.getX(b+1),E=o.getX(b+2);s=Za(this,p,e,n,l,h,f,M,I,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let S=o.getX(x),v=o.getX(x+1),b=o.getX(x+2);s=Za(this,a,e,n,l,h,f,S,v,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],S=Math.max(x.start,d.start),v=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let b=S,A=v;b<A;b+=3){let M=b,I=b+1,E=b+2;s=Za(this,p,e,n,l,h,f,M,I,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let S=x,v=x+1,b=x+2;s=Za(this,a,e,n,l,h,f,S,v,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Pd(i,e,t,n,s,r,a,o){let c;if(e.side===Tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Di,o),c===null)return null;Ya.copy(o),Ya.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ya);return l<t.near||l>t.far?null:{distance:l,point:Ya.clone(),object:i}}function Za(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ha),i.getVertexPosition(c,Wa),i.getVertexPosition(l,Xa);let h=Pd(i,e,t,n,Ha,Wa,Xa,Nh);if(h){let f=new $;Ki.getBarycoord(Nh,Ha,Wa,Xa,f),s&&(h.uv=Ki.getInterpolatedAttribute(s,o,c,l,f,new ut)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,o,c,l,f,new ut)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,c,l,f,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new $,materialIndex:0};Ki.getNormal(Ha,Wa,Xa,u.normal),h.face=u,h.barycoord=f}return h}var ar=class i extends zn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function m(g,x,p,S,v,b,A,M,I,E,_){let y=b/I,w=A/E,U=b/2,L=A/2,O=M/2,B=I+1,G=E+1,ee=0,z=0,se=new $;for(let Q=0;Q<G;Q++){let we=Q*w-L;for(let ke=0;ke<B;ke++){let ze=ke*y-U;se[g]=ze*S,se[x]=we*v,se[p]=O,l.push(se.x,se.y,se.z),se[g]=0,se[x]=0,se[p]=M>0?1:-1,h.push(se.x,se.y,se.z),f.push(ke/I),f.push(1-Q/E),ee+=1}}for(let Q=0;Q<E;Q++)for(let we=0;we<I;we++){let ke=u+we+B*Q,ze=u+we+B*(Q+1),Ke=u+(we+1)+B*(Q+1),lt=u+(we+1)+B*Q;c.push(ke,ze,lt),c.push(ze,Ke,lt),z+=6}o.addGroup(d,z,_),d+=z,u+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Dd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ol(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Nu={clone:Cs,merge:Mn},Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wr=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new $,Fh=new ut,Oh=new ut,_n=class extends Wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Fh,Oh),t.subVectors(Oh,Fh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Js=1,lo=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n($s,Js,e,t);s.layers=this.layers,this.add(s);let r=new _n($s,Js,e,t);r.layers=this.layers,this.add(r);let a=new _n($s,Js,e,t);a.layers=this.layers,this.add(a);let o=new _n($s,Js,e,t);o.layers=this.layers,this.add(o);let c=new _n($s,Js,e,t);c.layers=this.layers,this.add(c);let l=new _n($s,Js,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xr=class extends pn{constructor(e=[],t=As,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ho=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Mi});r.uniforms.tEquirect.value=t;let a=new sn(s,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Ht),new lo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},yn=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var qr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var kn=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Rn,h=Rn,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zr=class extends bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new At,Bh=new At,$a=[],zh=new _i,Fd=new At,Ir=new sn,Pr=new yi,si=class extends sn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),zh.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(zh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Pr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Bh.multiplyMatrices(n,Ks),Ir.matrixWorld=Bh,Ir.raycast(e,$a);for(let a=0,o=$a.length;a<o;a++){let c=$a[a];c.instanceId=r,c.object=this,t.push(c)}$a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(s*this.count),s,this.count,ns,ai));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ol=new $,Od=new $,Bd=new ft,gi=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ol.subVectors(n,t).cross(Od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bd.getNormalMatrix(e),s=this.coplanarPoint(ol).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new yi,zd=new ut(.5,.5),Ja=new $,Qi=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],v=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,p-m,A-S).normalize(),s[1].setComponents(l+a,d+h,p+m,A+S).normalize(),s[2].setComponents(l+o,d+f,p+g,A+v).normalize(),s[3].setComponents(l-o,d-f,p-g,A-v).normalize(),n)s[4].setComponents(c,u,x,b).normalize(),s[5].setComponents(l-c,d-u,p-x,A-b).normalize();else if(s[4].setComponents(l-c,d-u,p-x,A-b).normalize(),t===ii)s[5].setComponents(l+c,d+u,p+x,A+b).normalize();else if(t===Or)s[5].setComponents(c,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=zd.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ri=class extends pn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends pn{constructor(e,t,n=Si,s,r,a,o=Rn,c=Rn,l,h=tr,f=1){if(h!==tr&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$r=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};function kd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Xd(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,f=c;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>f&&(f=m)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Jr(r,a,t,o,c,l,0),a}function Fu(i,e,t,n,s){let r;if(s===np(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=kh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=kh(a/n|0,i[a],i[a+1],r);return r&&cr(r,r.next)&&(jr(r),r=r.next),r}function ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(cr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Jd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Gd(i,n,s,r):Vd(i)){e.push(c.i,i.i,l.i),jr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Hd(ws(i),e),Jr(i,e,t,n,s,r,2)):a===2&&Wd(i,e,t,n,s,r):Jr(ws(i),e,t,n,s,r,1);break}}}function Vd(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Dr(s,o,r,c,a,l,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Gd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),m=Math.min(h,f,u),g=Math.max(o,c,l),x=Math.max(h,f,u),p=pl(d,m,e,t,n),S=pl(g,x,e,t,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=p&&b&&b.z<=S;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=x&&v!==s&&v!==a&&Dr(o,h,c,f,l,u,v.x,v.y)&&Gt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&Dr(o,h,c,f,l,u,b.x,b.y)&&Gt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=x&&v!==s&&v!==a&&Dr(o,h,c,f,l,u,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=S;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&Dr(o,h,c,f,l,u,b.x,b.y)&&Gt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Hd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!cr(n,s)&&Bu(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),jr(t),jr(t.next),t=i=s),t=t.next}while(t!==i);return ws(t)}function Wd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qd(a,o)){let c=zu(a,o);a=ws(a,a.next),c=ws(c,c.next),Jr(a,e,t,n,s,r,0),Jr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Fu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(jd(l))}s.sort(qd);for(let r=0;r<s.length;r++)t=Yd(s[r],t);return t}function qd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yd(i,e){let t=Zd(i,e);if(!t)return e;let n=zu(t,i);return ws(n,n.next),ws(t,t.next)}function Zd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(cr(i,t))return t;do{if(cr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ou(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&$d(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function $d(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function Jd(i,e,t,n){let s=i;do s.z===0&&(s.z=pl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kd(s)}function Kd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function pl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ou(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Dr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ou(i,e,t,n,s,r,a,o)}function Qd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ep(i,e)&&(Kr(i,e)&&Kr(e,i)&&tp(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||cr(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function cr(i,e){return i.x===e.x&&i.y===e.y}function Bu(i,e,t,n){let s=ja(Gt(i,e,t)),r=ja(Gt(i,e,n)),a=ja(Gt(t,n,i)),o=ja(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ka(i,t,e)||r===0&&Ka(i,n,e)||a===0&&Ka(t,i,n)||o===0&&Ka(t,e,n))}function Ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ja(i){return i>0?1:i<0?-1:0}function ep(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function tp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zu(i,e){let t=ml(i.i,i.x,i.y),n=ml(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kh(i,e,t,n){let s=ml(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ml(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function np(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xl=class{static triangulate(e,t,n=2){return kd(e,t,n)}},lr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Vh(e),Gh(n,e);let a=e.length;t.forEach(Vh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Gh(n,t[c]);let o=xl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Vh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oi=class i extends zn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let S=p*u-a;for(let v=0;v<l;v++){let b=v*f-r;m.push(b,-S,0),g.push(0,0,1),x.push(v/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let v=S+l*p,b=S+l*(p+1),A=S+1+l*(p+1),M=S+1+l*p;d.push(v,b,M),d.push(b,A,M)}this.setIndex(d),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bi=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wn=class extends Fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uo=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fo=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},po=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ll,endingEnd:ll}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hl:r=e,o=2*t-n;break;case ul:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hl:a=e,c=2*n-t;break;case ul:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),g=m*m,x=g*m,p=-u*x+2*u*g-u*m,S=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*m+1,v=(-1-d)*x+(1.5+d)*g+.5*m,b=d*x-d*g;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+S*a[l+A]+v*a[c+A]+b*a[f+A];return r}},mo=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},xo=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){dt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ip(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let g=t[f+m];if(g!==t[u+m]||g!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=so;var es=class extends Vn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Nr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="color";var vo=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="number";var _o=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ni.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Vn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Nr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="vector";var bo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new bo,Mo=class{constructor(e){this.manager=e!==void 0?e:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ta=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cl=new At,Hh=new $,Wh=new $,gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var na=class extends Wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vl=class extends gl{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var So=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Bl="\\[\\]\\.:\\/",sp=new RegExp("["+Bl+"]","g"),zl="[^"+Bl+"]",rp="[^"+Bl.replace("\\.","")+"]",ap=/((?:WC+[\/:])*)/.source.replace("WC",zl),op=/(WCOD+)?/.source.replace("WCOD",rp),cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),hp=new RegExp("^"+ap+op+cp+lp+"$"),up=["material","materials","bones","map"],_l=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sp,"")}static parseTrackName(e){let t=hp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=_l;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S1=new Float32Array(1);function kl(i,e,t,n){let s=fp(n);switch(t){case Rl:return i*e;case ns:return i*e/s.components*s.byteLength;case Oo:return i*e/s.components*s.byteLength;case Bo:return i*e*2/s.components*s.byteLength;case zo:return i*e*2/s.components*s.byteLength;case Il:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case ko:return i*e*4/s.components*s.byteLength;case oa:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case la:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case Wo:return Math.max(i,16)*Math.max(e,8)/4;case Vo:case Ho:return Math.max(i,8)*Math.max(e,8)/2;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cc:case lc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fp(i){switch(i){case Gn:case Tl:return{byteLength:1,components:1};case ur:case Al:case $n:return{byteLength:2,components:1};case No:case Fo:return{byteLength:2,components:4};case Si:case Uo:case ai:return{byteLength:4,components:1};case El:case Cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function hf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pp(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],g=f[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let g=f[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,d0=`uniform sampler2D dfgLUT;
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Pm=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Bm=`#define STANDARD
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
}`,zm=`#define STANDARD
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
}`,km=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 color;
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
}`,qm=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:mp,alphahash_pars_fragment:xp,alphamap_fragment:gp,alphamap_pars_fragment:vp,alphatest_fragment:_p,alphatest_pars_fragment:yp,aomap_fragment:bp,aomap_pars_fragment:Mp,batching_pars_vertex:Sp,batching_vertex:wp,begin_vertex:Tp,beginnormal_vertex:Ap,bsdfs:Ep,iridescence_fragment:Cp,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Lp,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:Bp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:$p,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:o0,envmap_vertex:Kp,fog_vertex:jp,fog_pars_vertex:Qp,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:c0,lights_toon_pars_fragment:l0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:f0,lights_physical_pars_fragment:d0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:x0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:y0,map_fragment:b0,map_pars_fragment:M0,map_particle_fragment:S0,map_particle_pars_fragment:w0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphinstance_vertex:E0,morphcolor_vertex:C0,morphnormal_vertex:R0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:D0,normal_fragment_maps:L0,normal_pars_fragment:U0,normal_pars_vertex:N0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:V0,opaque_fragment:G0,packing:H0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:K0,shadowmap_vertex:j0,shadowmask_pars_fragment:Q0,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:am,tonemapping_pars_fragment:om,transmission_fragment:cm,transmission_pars_fragment:lm,uv_pars_fragment:hm,uv_pars_vertex:um,uv_vertex:fm,worldpos_vertex:dm,background_vert:pm,background_frag:mm,backgroundCube_vert:xm,backgroundCube_frag:gm,cube_vert:vm,cube_frag:_m,depth_vert:ym,depth_frag:bm,distanceRGBA_vert:Mm,distanceRGBA_frag:Sm,equirect_vert:wm,equirect_frag:Tm,linedashed_vert:Am,linedashed_frag:Em,meshbasic_vert:Cm,meshbasic_frag:Rm,meshlambert_vert:Im,meshlambert_frag:Pm,meshmatcap_vert:Dm,meshmatcap_frag:Lm,meshnormal_vert:Um,meshnormal_frag:Nm,meshphong_vert:Fm,meshphong_frag:Om,meshphysical_vert:Bm,meshphysical_frag:zm,meshtoon_vert:km,meshtoon_frag:Vm,points_vert:Gm,points_frag:Hm,shadow_vert:Wm,shadow_frag:Xm,sprite_vert:qm,sprite_frag:Ym},be={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},wi={basic:{uniforms:Mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Mn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Mn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Mn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Mn([be.points,be.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Mn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Mn([be.common,be.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Mn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Mn([be.sprite,be.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Mn([be.common,be.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Mn([be.lights,be.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};wi.physical={uniforms:Mn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var xc={r:0,b:0,g:0},Rs=new Yn,Zm=new At;function $m(i,e,t,n,s,r,a){let o=new Je(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function m(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function g(v){let b=!1,A=m(v);A===null?p(o,c):A&&A.isColor&&(p(A,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,b){let A=m(b);A&&(A.isCubeTexture||A.mapping===ra)?(h===void 0&&(h=new sn(new ar(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Cs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(b.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(Rs)),h.material.toneMapped=_t.getTransfer(A.colorSpace)!==Tt,(f!==A||u!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,u=A.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new sn(new Oi(2,2),new In({name:"BackgroundMaterial",uniforms:Cs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_t.getTransfer(A.colorSpace)!==Tt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||u!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,u=A.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(xc,Ol(i)),n.buffers.color.setClear(xc.r,xc.g,xc.b,b,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:g,addToRenderList:x,dispose:S}}function Jm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(y,w,U,L,O){let B=!1,G=f(L,U,w);r!==G&&(r=G,l(r.object)),B=d(y,L,U,O),B&&m(y,L,U,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(y,w,U,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,w,U){let L=U.wireframe===!0,O=n[y.id];O===void 0&&(O={},n[y.id]=O);let B=O[w.id];B===void 0&&(B={},O[w.id]=B);let G=B[L];return G===void 0&&(G=u(c()),B[L]=G),G}function u(y){let w=[],U=[],L=[];for(let O=0;O<t;O++)w[O]=0,U[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:U,attributeDivisors:L,object:y,attributes:{},index:null}}function d(y,w,U,L){let O=r.attributes,B=w.attributes,G=0,ee=U.getAttributes();for(let z in ee)if(ee[z].location>=0){let Q=O[z],we=B[z];if(we===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(we=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(we=y.instanceColor)),Q===void 0||Q.attribute!==we||we&&Q.data!==we.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function m(y,w,U,L){let O={},B=w.attributes,G=0,ee=U.getAttributes();for(let z in ee)if(ee[z].location>=0){let Q=B[z];Q===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));let we={};we.attribute=Q,Q&&Q.data&&(we.data=Q.data),O[z]=we,G++}r.attributes=O,r.attributesNum=G,r.index=L}function g(){let y=r.newAttributes;for(let w=0,U=y.length;w<U;w++)y[w]=0}function x(y){p(y,0)}function p(y,w){let U=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;U[y]=1,L[y]===0&&(i.enableVertexAttribArray(y),L[y]=1),O[y]!==w&&(i.vertexAttribDivisor(y,w),O[y]=w)}function S(){let y=r.newAttributes,w=r.enabledAttributes;for(let U=0,L=w.length;U<L;U++)w[U]!==y[U]&&(i.disableVertexAttribArray(U),w[U]=0)}function v(y,w,U,L,O,B,G){G===!0?i.vertexAttribIPointer(y,w,U,O,B):i.vertexAttribPointer(y,w,U,L,O,B)}function b(y,w,U,L){g();let O=L.attributes,B=U.getAttributes(),G=w.defaultAttributeValues;for(let ee in B){let z=B[ee];if(z.location>=0){let se=O[ee];if(se===void 0&&(ee==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),ee==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),se!==void 0){let Q=se.normalized,we=se.itemSize,ke=e.get(se);if(ke===void 0)continue;let ze=ke.buffer,Ke=ke.type,lt=ke.bytesPerElement,W=Ke===i.INT||Ke===i.UNSIGNED_INT||se.gpuType===Uo;if(se.isInterleavedBufferAttribute){let te=se.data,fe=te.stride,Ae=se.offset;if(te.isInstancedInterleavedBuffer){for(let Ie=0;Ie<z.locationSize;Ie++)p(z.location+Ie,te.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ie=0;Ie<z.locationSize;Ie++)x(z.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let Ie=0;Ie<z.locationSize;Ie++)v(z.location+Ie,we/z.locationSize,Ke,Q,fe*lt,(Ae+we/z.locationSize*Ie)*lt,W)}else{if(se.isInstancedBufferAttribute){for(let te=0;te<z.locationSize;te++)p(z.location+te,se.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let te=0;te<z.locationSize;te++)x(z.location+te);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let te=0;te<z.locationSize;te++)v(z.location+te,we/z.locationSize,Ke,Q,we*lt,we/z.locationSize*te*lt,W)}}else if(G!==void 0){let Q=G[ee];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}S()}function A(){E();for(let y in n){let w=n[y];for(let U in w){let L=w[U];for(let O in L)h(L[O].object),delete L[O];delete w[U]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let w=n[y.id];for(let U in w){let L=w[U];for(let O in L)h(L[O].object),delete L[O];delete w[U]}delete n[y.id]}function I(y){for(let w in n){let U=n[w];if(U[y.id]===void 0)continue;let L=U[y.id];for(let O in L)h(L[O].object),delete L[O];delete U[y.id]}}function E(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function Km(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g]*u[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Pn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let E=I===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Gn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ai&&!E)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(at("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:A,maxSamples:M}}function Qm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gi,o=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let S=r?0:n,v=S*4,b=p.clippingState||null;c.value=b,b=h(m,u,v,d);for(let A=0;A!==v;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=d+g*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,b=d;v!==g;++v,b+=4)a.copy(f[v]).applyMatrix4(S,o),a.normal.toArray(x,b),x[b+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function ex(i){let e=new WeakMap;function t(a,o){return o===hr?a.mapping=As:o===Do&&(a.mapping=Es),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===hr||o===Do)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ho(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var is=4,Vu=[.125,.215,.35,.446,.526,.582],Ps=20,tx=256,ua=new na,Gu=new Je,Vl=null,Gl=0,Hl=0,Wl=!1,nx=new $,vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=nx}=r;Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Gl,Hl),this._renderer.xr.enabled=Wl,e.scissorTest=!1,mr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:$n,format:Pn,colorSpace:Li,depthBuffer:!1},s=Hu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ix(r)),this._blurMaterial=rx(r,e,t),this._ggxMaterial=sx(r,e,t)}return s}_compileMaterial(e){let t=new sn(new zn,e);this._renderer.compile(t,ua)}_sceneToCubeUV(e,t,n,s,r){let c=new _n(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Gu),f.toneMapping=zi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new sn(new ar,new Vr({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,x=g.material,p=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,p=!0):(x.color.copy(Gu),p=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):b===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let A=this._cubeSize;mr(s,b*A,v>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(g,c),f.render(e,c)}f.toneMapping=d,f.autoClear=u,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===As||e.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;mr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ua)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=.05+l*.95,d=f*u,{_lodMax:m}=this,g=this._sizeLods[n],x=3*g*(n>m-is?n-m+is:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,mr(r,x,p,3*g,2*g),s.setRenderTarget(r),s.render(o,ua),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,mr(e,x,p,3*g,2*g),s.setRenderTarget(e),s.render(o,ua)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&dt("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=l;let u=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ps-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):Ps;x>Ps&&at(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ps}`);let p=[],S=0;for(let I=0;I<Ps;++I){let E=I/g,_=Math.exp(-E*E/2);p.push(_),I===0?S+=_:I<x&&(S+=2*_)}for(let I=0;I<p.length;I++)p[I]=p[I]/S;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let b=this._sizeLods[s],A=3*b*(s>v-is?s-v+is:0),M=4*(this._cubeSize-b);mr(t,A,M,3*b,2*b),c.setRenderTarget(t),c.render(f,ua)}};function ix(i){let e=[],t=[],n=[],s=i,r=i-is+1+Vu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-is?c=Vu[a-i+is-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),v=new Float32Array(x*m*d),b=new Float32Array(p*m*d);for(let M=0;M<d;M++){let I=M%3*2/3-1,E=M>2?0:-1,_=[I,E,0,I+2/3,E,0,I+2/3,E+1,0,I,E,0,I+2/3,E+1,0,I,E+1,0];S.set(_,g*m*M),v.set(u,x*m*M);let y=[M,M,M,M,M,M];b.set(y,p*m*M)}let A=new zn;A.setAttribute("position",new bn(S,g)),A.setAttribute("uv",new bn(v,x)),A.setAttribute("faceIndex",new bn(b,p)),n.push(new sn(A,null)),s>is&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Hu(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function sx(i,e,t){return new In({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:tx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:yc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function rx(i,e,t){let n=new Float32Array(Ps),s=new $(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Wu(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Xu(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function yc(){return`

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
	`}function ax(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===hr||c===Do,h=c===As||c===Es;if(l||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new vc(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new vc(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ox(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function cx(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,m=f.attributes.position,g=0;if(d!==null){let S=d.array;g=d.version;for(let v=0,b=S.length;v<b;v+=3){let A=S[v+0],M=S[v+1],I=S[v+2];u.push(A,M,M,I,I,A)}}else if(m!==void 0){let S=m.array;g=m.version;for(let v=0,b=S.length/3-1;v<b;v+=3){let A=v+0,M=v+1,I=v+2;u.push(A,M,M,I,I,A)}}else return;let x=new(Ul(u)?Hr:Gr)(u,1);x.version=g;let p=r.get(f);p&&e.remove(p),r.set(f,x)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function lx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),t.update(d,n,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function f(u,d,m,g){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<u.length;p++)l(u[p]/a,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function hx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,e,t){let n=new WeakMap,s=new Wt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let _=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let b=o.attributes.position.count*v,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*A*4*f),I=new zr(M,b,A,f);I.type=ai,I.needsUpdate=!0;let E=v*4;for(let y=0;y<f;y++){let w=x[y],U=p[y],L=S[y],O=b*A*4*y;for(let B=0;B<w.count;B++){let G=B*E;d===!0&&(s.fromBufferAttribute(w,B),M[O+G+0]=s.x,M[O+G+1]=s.y,M[O+G+2]=s.z,M[O+G+3]=0),m===!0&&(s.fromBufferAttribute(U,B),M[O+G+4]=s.x,M[O+G+5]=s.y,M[O+G+6]=s.z,M[O+G+7]=0),g===!0&&(s.fromBufferAttribute(L,B),M[O+G+8]=s.x,M[O+G+9]=s.y,M[O+G+10]=s.z,M[O+G+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:I,size:new ut(b,A)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var uf=new pn,qu=new Ss(1,1),ff=new zr,df=new oo,pf=new Xr,Yu=[],Zu=[],$u=new Float32Array(16),Ju=new Float32Array(9),Ku=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bc(i,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),an(t,n)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Ju.set(n),i.uniformMatrix3fv(this.addr,!1,Ju),an(t,n)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;$u.set(n),i.uniformMatrix4fv(this.addr,!1,$u),an(t,n)}}function yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qu.compareFunction=Pl,r=qu):r=uf,t.setTexture2D(e||r,s)}function Rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||df,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pf,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ff,s)}function Dx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return xx;case 35674:return gx;case 35675:return vx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return bx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Tx;case 36295:return Ax;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}function Lx(i,e){i.uniform1fv(this.addr,e)}function Ux(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function Nx(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function Fx(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ox(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bx(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zx(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kx(i,e){i.uniform1iv(this.addr,e)}function Vx(i,e){i.uniform2iv(this.addr,e)}function Gx(i,e){i.uniform3iv(this.addr,e)}function Hx(i,e){i.uniform4iv(this.addr,e)}function Wx(i,e){i.uniform1uiv(this.addr,e)}function Xx(i,e){i.uniform2uiv(this.addr,e)}function qx(i,e){i.uniform3uiv(this.addr,e)}function Yx(i,e){i.uniform4uiv(this.addr,e)}function Zx(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||uf,r[a])}function $x(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||df,r[a])}function Jx(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||pf,r[a])}function Kx(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ff,r[a])}function jx(i){switch(i){case 5126:return Lx;case 35664:return Ux;case 35665:return Nx;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Vx;case 35668:case 35672:return Gx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Kx}}var ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dx(t.type)}},Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function ju(i,e){i.seq.push(e),i.map[e.id]=e}function Qx(i,e,t){let n=i.name,s=n.length;for(Xl.lastIndex=0;;){let r=Xl.exec(n),a=Xl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ju(t,l===void 0?new ql(o,i,e):new Yl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Zl(o),ju(t,f)),t=f}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Qx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var eg=37297,tg=0;function ng(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ef=new ft;function ig(i){_t._getMatrix(ef,_t.workingColorSpace,i);let e=`mat3( ${ef.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Fr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ng(i.getShaderSource(e),o)}else return r}function sg(i,e){let t=ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rg(i,e){let t;switch(e){case pu:t="Linear";break;case mu:t="Reinhard";break;case xu:t="Cineon";break;case gu:t="ACESFilmic";break;case _u:t="AgX";break;case yu:t="Neutral";break;case vu:t="Custom";break;default:at("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new $;function ag(){_t.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function cg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fa(i){return i!==""}function nf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(hg,fg)}var ug=new Map;function fg(i,e){let t=rt[e];if(t===void 0){let n=ug.get(e);if(n!==void 0)t=rt[n],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $l(t)}var dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(i){return i.replace(dg,pg)}function pg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function mg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function xg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Es:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Es&&(e="ENVMAP_MODE_REFRACTION"),e}function vg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Po:e="ENVMAP_BLENDING_MULTIPLY";break;case fu:e="ENVMAP_BLENDING_MIX";break;case du:e="ENVMAP_BLENDING_ADD";break}return e}function _g(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=mg(t),l=xg(t),h=gg(t),f=vg(t),u=_g(t),d=og(t),m=cg(r),g=s.createProgram(),x,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(x=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?rt.tonemapping_pars_fragment:"",t.toneMapping!==zi?rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,sg("linearToOutputTexel",t.outputColorSpace),ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=$l(a),a=nf(a,t),a=sf(a,t),o=$l(o),o=nf(o,t),o=sf(o,t),a=rf(a),o=rf(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+x+a,b=S+p+o,A=Qu(s,s.VERTEX_SHADER,v),M=Qu(s,s.FRAGMENT_SHADER,b);s.attachShader(g,A),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(w){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(M)||"",B=U.trim(),G=L.trim(),ee=O.trim(),z=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,M);else{let Q=tf(s,A,"vertex"),we=tf(s,M,"fragment");dt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+Q+`
`+we)}else B!==""?at("WebGLProgram: Program Info Log:",B):(G===""||ee==="")&&(se=!1);se&&(w.diagnostics={runnable:z,programLog:B,vertexShader:{log:G,prefix:x},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(A),s.deleteShader(M),E=new xr(s,g),_=lg(s,g)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let _;this.getAttributes=function(){return _===void 0&&I(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,eg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=M,this}var bg=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kl(e),t.set(e,n)),n}},Kl=class{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}};function Mg(i,e,t,n,s,r,a){let o=new kr,c=new Jl,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,y,w,U,L){let O=U.fog,B=L.geometry,G=_.isMeshStandardMaterial?U.environment:null,ee=(_.isMeshStandardMaterial?t:e).get(_.envMap||G),z=ee&&ee.mapping===ra?ee.image.height:null,se=m[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&at("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,we=Q!==void 0?Q.length:0,ke=0;B.morphAttributes.position!==void 0&&(ke=1),B.morphAttributes.normal!==void 0&&(ke=2),B.morphAttributes.color!==void 0&&(ke=3);let ze,Ke,lt,W;if(se){let yt=wi[se];ze=yt.vertexShader,Ke=yt.fragmentShader}else ze=_.vertexShader,Ke=_.fragmentShader,c.update(_),lt=c.getVertexShaderID(_),W=c.getFragmentShaderID(_);let te=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ae=L.isInstancedMesh===!0,Ie=L.isBatchedMesh===!0,je=!!_.map,Ee=!!_.matcap,Me=!!ee,Ge=!!_.aoMap,D=!!_.lightMap,Te=!!_.bumpMap,De=!!_.normalMap,ce=!!_.displacementMap,ie=!!_.emissiveMap,Fe=!!_.metalnessMap,le=!!_.roughnessMap,We=_.anisotropy>0,P=_.clearcoat>0,T=_.dispersion>0,k=_.iridescence>0,q=_.sheen>0,J=_.transmission>0,X=We&&!!_.anisotropyMap,de=P&&!!_.clearcoatMap,ae=P&&!!_.clearcoatNormalMap,Le=P&&!!_.clearcoatRoughnessMap,ge=k&&!!_.iridescenceMap,re=k&&!!_.iridescenceThicknessMap,he=q&&!!_.sheenColorMap,xe=q&&!!_.sheenRoughnessMap,$e=!!_.specularMap,Ce=!!_.specularColorMap,Qe=!!_.specularIntensityMap,N=J&&!!_.transmissionMap,me=J&&!!_.thicknessMap,ve=!!_.gradientMap,_e=!!_.alphaMap,ue=_.alphaTest>0,ne=!!_.alphaHash,Oe=!!_.extensions,et=zi;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(et=i.toneMapping);let St={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:Ke,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&L._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&L.instanceColor!==null,instancingMorph:Ae&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Li,alphaToCoverage:!!_.alphaToCoverage,map:je,matcap:Ee,envMap:Me,envMapMode:Me&&ee.mapping,envMapCubeUVHeight:z,aoMap:Ge,lightMap:D,bumpMap:Te,normalMap:De,displacementMap:u&&ce,emissiveMap:ie,normalMapObjectSpace:De&&_.normalMapType===wu,normalMapTangentSpace:De&&_.normalMapType===mc,metalnessMap:Fe,roughnessMap:le,anisotropy:We,anisotropyMap:X,clearcoat:P,clearcoatMap:de,clearcoatNormalMap:ae,clearcoatRoughnessMap:Le,dispersion:T,iridescence:k,iridescenceMap:ge,iridescenceThicknessMap:re,sheen:q,sheenColorMap:he,sheenRoughnessMap:xe,specularMap:$e,specularColorMap:Ce,specularIntensityMap:Qe,transmission:J,transmissionMap:N,thicknessMap:me,gradientMap:ve,opaque:_.transparent===!1&&_.blending===ys&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:ue,alphaHash:ne,combine:_.combine,mapUv:je&&g(_.map.channel),aoMapUv:Ge&&g(_.aoMap.channel),lightMapUv:D&&g(_.lightMap.channel),bumpMapUv:Te&&g(_.bumpMap.channel),normalMapUv:De&&g(_.normalMap.channel),displacementMapUv:ce&&g(_.displacementMap.channel),emissiveMapUv:ie&&g(_.emissiveMap.channel),metalnessMapUv:Fe&&g(_.metalnessMap.channel),roughnessMapUv:le&&g(_.roughnessMap.channel),anisotropyMapUv:X&&g(_.anisotropyMap.channel),clearcoatMapUv:de&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:xe&&g(_.sheenRoughnessMap.channel),specularMapUv:$e&&g(_.specularMap.channel),specularColorMapUv:Ce&&g(_.specularColorMap.channel),specularIntensityMapUv:Qe&&g(_.specularIntensityMap.channel),transmissionMapUv:N&&g(_.transmissionMap.channel),thicknessMapUv:me&&g(_.thicknessMap.channel),alphaMapUv:_e&&g(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(De||We),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(je||_e),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:ke,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:je&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:ie&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ft,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Oe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&_.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)y.push(w),y.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(S(y,_),v(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function S(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function v(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function b(_){let y=m[_.type],w;if(y){let U=wi[y];w=Nu.clone(U.uniforms)}else w=_.uniforms;return w}function A(_,y){let w;for(let U=0,L=h.length;U<L;U++){let O=h[U];if(O.cacheKey===y){w=O,++w.usedTimes;break}}return w===void 0&&(w=new yg(i,y,_,r),h.push(w)),w}function M(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function I(_){c.remove(_)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:M,releaseShaderCache:I,programs:h,dispose:E}}function Sg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function of(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,d,m,g,x){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:g,group:x},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=g,p.group=x),e++,p}function o(f,u,d,m,g,x){let p=a(f,u,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,u,d,m,g,x){let p=a(f,u,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||wg),n.length>1&&n.sort(u||of),s.length>1&&s.sort(u||of)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Tg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new cf,i.set(n,[a])):s>=r.length?(a=new cf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Je};break;case"SpotLight":t={position:new $,direction:new $,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function Eg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cg=0;function Rg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ig(i){let e=new Ag,t=Eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new $);let s=new $,r=new At,a=new At;function o(l){let h=0,f=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,v=0,b=0,A=0,M=0,I=0;l.sort(Rg);for(let _=0,y=l.length;_<y;_++){let w=l[_],U=w.color,L=w.intensity,O=w.distance,B=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=U.r*L,f+=U.g*L,u+=U.b*L;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],L);I++}else if(w.isDirectionalLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let ee=w.shadow,z=t.get(w);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=w.shadow.matrix,S++}n.directional[d]=G,d++}else if(w.isSpotLight){let G=e.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(U).multiplyScalar(L),G.distance=O,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[g]=G;let ee=w.shadow;if(w.map&&(n.spotLightMap[A]=w.map,A++,ee.updateMatrices(w),w.castShadow&&M++),n.spotLightMatrix[g]=ee.matrix,w.castShadow){let z=t.get(w);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=B,b++}g++}else if(w.isRectAreaLight){let G=e.get(w);G.color.copy(U).multiplyScalar(L),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[x]=G,x++}else if(w.isPointLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let ee=w.shadow,z=t.get(w);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,z.shadowCameraNear=ee.camera.near,z.shadowCameraFar=ee.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=w.shadow.matrix,v++}n.point[m]=G,m++}else if(w.isHemisphereLight){let G=e.get(w);G.skyColor.copy(w.color).multiplyScalar(L),G.groundColor.copy(w.groundColor).multiplyScalar(L),n.hemi[p]=G,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==x||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==v||E.numSpotShadows!==b||E.numSpotMaps!==A||E.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=I,E.directionalLength=d,E.pointLength=m,E.spotLength=g,E.rectAreaLength=x,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=v,E.numSpotShadows=b,E.numSpotMaps=A,E.numLightProbes=I,n.version=Cg++)}function c(l,h){let f=0,u=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let v=l[p];if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),f++}else if(v.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),d++}else if(v.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),u++}else if(v.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:n}}function lf(i){let e=new Ig(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Pg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lf(i),e.set(s,[o])):r>=a.length?(o=new lf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lg=`uniform sampler2D shadow_pass;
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
}`;function Ug(i,e,t){let n=new Qi,s=new ut,r=new ut,a=new Wt,o=new uo({depthPacking:Su}),c=new fo,l={},h=t.maxTextureSize,f={[Di]:Tn,[Tn]:Di,[Ft]:Ft},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Dg,fragmentShader:Lg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new zn;m.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new sn(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let p=this.type;this.render=function(M,I,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=p!==bi&&this.type===bi,O=p===bi&&this.type!==bi;for(let B=0,G=M.length;B<G;B++){let ee=M[B],z=ee.shadow;if(z===void 0){at("WebGLShadowMap:",ee,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let se=z.getFrameExtents();if(s.multiply(se),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,z.mapSize.y=r.y)),z.map===null||L===!0||O===!0){let we=this.type!==bi?{minFilter:Rn,magFilter:Rn}:{};z.map!==null&&z.map.dispose(),z.map=new Bn(s.x,s.y,we),z.map.texture.name=ee.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let Q=z.getViewportCount();for(let we=0;we<Q;we++){let ke=z.getViewport(we);a.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),U.viewport(a),z.updateMatrices(ee,we),n=z.getFrustum(),b(I,E,z.camera,ee,this.type)}z.isPointLightShadow!==!0&&this.type===bi&&S(z,E),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(_,y,w)};function S(M,I){let E=e.update(g);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Bn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(I,null,E,u,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(I,null,E,d,g,null)}function v(M,I,E,_){let y=null,w=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(w!==void 0)y=w;else if(y=E.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let U=y.uuid,L=I.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let B=O[L];B===void 0&&(B=y.clone(),O[L]=B,I.addEventListener("dispose",A)),y=B}if(y.visible=I.visible,y.wireframe=I.wireframe,_===bi?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:f[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=i.properties.get(y);U.light=E}return y}function b(M,I,E,_,y){if(M.visible===!1)return;if(M.layers.test(I.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===bi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let L=e.update(M),O=M.material;if(Array.isArray(O)){let B=L.groups;for(let G=0,ee=B.length;G<ee;G++){let z=B[G],se=O[z.materialIndex];if(se&&se.visible){let Q=v(M,se,_,y);M.onBeforeShadow(i,M,I,E,L,Q,z),i.renderBufferDirect(E,null,L,Q,M,z),M.onAfterShadow(i,M,I,E,L,Q,z)}}}else if(O.visible){let B=v(M,O,_,y);M.onBeforeShadow(i,M,I,E,L,B,null),i.renderBufferDirect(E,null,L,B,M,null),M.onAfterShadow(i,M,I,E,L,B,null)}}let U=M.children;for(let L=0,O=U.length;L<O;L++)b(U[L],I,E,_,y)}function A(M){M.target.removeEventListener("dispose",A);for(let E in l){let _=l[E],y=M.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var Ng={[wo]:To,[Ao]:Ro,[Eo]:Io,[bs]:Co,[To]:wo,[Ro]:Ao,[Io]:Eo,[Co]:bs};function Fg(i,e){function t(){let N=!1,me=new Wt,ve=null,_e=new Wt(0,0,0,0);return{setMask:function(ue){ve!==ue&&!N&&(i.colorMask(ue,ue,ue,ue),ve=ue)},setLocked:function(ue){N=ue},setClear:function(ue,ne,Oe,et,St){St===!0&&(ue*=et,ne*=et,Oe*=et),me.set(ue,ne,Oe,et),_e.equals(me)===!1&&(i.clearColor(ue,ne,Oe,et),_e.copy(me))},reset:function(){N=!1,ve=null,_e.set(-1,0,0,0)}}}function n(){let N=!1,me=!1,ve=null,_e=null,ue=null;return{setReversed:function(ne){if(me!==ne){let Oe=e.get("EXT_clip_control");ne?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),me=ne;let et=ue;ue=null,this.setClear(et)}},getReversed:function(){return me},setTest:function(ne){ne?te(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(ne){ve!==ne&&!N&&(i.depthMask(ne),ve=ne)},setFunc:function(ne){if(me&&(ne=Ng[ne]),_e!==ne){switch(ne){case wo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=ne}},setLocked:function(ne){N=ne},setClear:function(ne){ue!==ne&&(me&&(ne=1-ne),i.clearDepth(ne),ue=ne)},reset:function(){N=!1,ve=null,_e=null,ue=null,me=!1}}}function s(){let N=!1,me=null,ve=null,_e=null,ue=null,ne=null,Oe=null,et=null,St=null;return{setTest:function(yt){N||(yt?te(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(yt){me!==yt&&!N&&(i.stencilMask(yt),me=yt)},setFunc:function(yt,Un,Cn){(ve!==yt||_e!==Un||ue!==Cn)&&(i.stencilFunc(yt,Un,Cn),ve=yt,_e=Un,ue=Cn)},setOp:function(yt,Un,Cn){(ne!==yt||Oe!==Un||et!==Cn)&&(i.stencilOp(yt,Un,Cn),ne=yt,Oe=Un,et=Cn)},setLocked:function(yt){N=yt},setClear:function(yt){St!==yt&&(i.clearStencil(yt),St=yt)},reset:function(){N=!1,me=null,ve=null,_e=null,ue=null,ne=null,Oe=null,et=null,St=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,v=null,b=null,A=null,M=null,I=new Je(0,0,0),E=0,_=!1,y=null,w=null,U=null,L=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=ee>=1):z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=ee>=2);let se=null,Q={},we=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),ze=new Wt().fromArray(we),Ke=new Wt().fromArray(ke);function lt(N,me,ve,_e){let ue=new Uint8Array(4),ne=i.createTexture();i.bindTexture(N,ne),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ve;Oe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(me+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return ne}let W={};W[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(bs),Te(!1),De(yl),te(i.CULL_FACE),Ge(Mi);function te(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function fe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ae(N,me){return f[N]!==me?(i.bindFramebuffer(N,me),f[N]=me,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=me),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Ie(N,me){let ve=d,_e=!1;if(N){ve=u.get(me),ve===void 0&&(ve=[],u.set(me,ve));let ue=N.textures;if(ve.length!==ue.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Oe=ue.length;ne<Oe;ne++)ve[ne]=i.COLOR_ATTACHMENT0+ne;ve.length=ue.length,_e=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ve)}function je(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let Ee={[ji]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};Ee[Kh]=i.MIN,Ee[jh]=i.MAX;let Me={[Qh]:i.ZERO,[eu]:i.ONE,[tu]:i.SRC_COLOR,[to]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[iu]:i.DST_ALPHA,[nu]:i.ONE_MINUS_SRC_COLOR,[no]:i.ONE_MINUS_SRC_ALPHA,[au]:i.ONE_MINUS_DST_COLOR,[su]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[lu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,me,ve,_e,ue,ne,Oe,et,St,yt){if(N===Mi){g===!0&&(fe(i.BLEND),g=!1);return}if(g===!1&&(te(i.BLEND),g=!0),N!==Zh){if(N!==x||yt!==_){if((p!==ji||b!==ji)&&(i.blendEquation(i.FUNC_ADD),p=ji,b=ji),yt)switch(N){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",N);break}else switch(N){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ml:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",N);break}S=null,v=null,A=null,M=null,I.set(0,0,0),E=0,x=N,_=yt}return}ue=ue||me,ne=ne||ve,Oe=Oe||_e,(me!==p||ue!==b)&&(i.blendEquationSeparate(Ee[me],Ee[ue]),p=me,b=ue),(ve!==S||_e!==v||ne!==A||Oe!==M)&&(i.blendFuncSeparate(Me[ve],Me[_e],Me[ne],Me[Oe]),S=ve,v=_e,A=ne,M=Oe),(et.equals(I)===!1||St!==E)&&(i.blendColor(et.r,et.g,et.b,St),I.copy(et),E=St),x=N,_=!1}function D(N,me){N.side===Ft?fe(i.CULL_FACE):te(i.CULL_FACE);let ve=N.side===Tn;me&&(ve=!ve),Te(ve),N.blending===ys&&N.transparent===!1?Ge(Mi):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let _e=N.stencilWrite;o.setTest(_e),_e&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function De(N){N!==Xh?(te(i.CULL_FACE),N!==w&&(N===yl?i.cullFace(i.BACK):N===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),w=N}function ce(N){N!==U&&(G&&i.lineWidth(N),U=N)}function ie(N,me,ve){N?(te(i.POLYGON_OFFSET_FILL),(L!==me||O!==ve)&&(i.polygonOffset(me,ve),L=me,O=ve)):fe(i.POLYGON_OFFSET_FILL)}function Fe(N){N?te(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function le(N){N===void 0&&(N=i.TEXTURE0+B-1),se!==N&&(i.activeTexture(N),se=N)}function We(N,me,ve){ve===void 0&&(se===null?ve=i.TEXTURE0+B-1:ve=se);let _e=Q[ve];_e===void 0&&(_e={type:void 0,texture:void 0},Q[ve]=_e),(_e.type!==N||_e.texture!==me)&&(se!==ve&&(i.activeTexture(ve),se=ve),i.bindTexture(N,me||W[N]),_e.type=N,_e.texture=me)}function P(){let N=Q[se];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function q(){try{i.texSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function J(){try{i.texSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ae(){try{i.texStorage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Le(){try{i.texStorage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ge(){try{i.texImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function re(){try{i.texImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function he(N){ze.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ze.copy(N))}function xe(N){Ke.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ke.copy(N))}function $e(N,me){let ve=l.get(me);ve===void 0&&(ve=new WeakMap,l.set(me,ve));let _e=ve.get(N);_e===void 0&&(_e=i.getUniformBlockIndex(me,N.name),ve.set(N,_e))}function Ce(N,me){let _e=l.get(me).get(N);c.get(me)!==_e&&(i.uniformBlockBinding(me,_e,N.__bindingPointIndex),c.set(me,_e))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,Q={},f={},u=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,v=null,b=null,A=null,M=null,I=new Je(0,0,0),E=0,_=!1,y=null,w=null,U=null,L=null,O=null,ze.set(0,0,i.canvas.width,i.canvas.height),Ke.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:fe,bindFramebuffer:Ae,drawBuffers:Ie,useProgram:je,setBlending:Ge,setMaterial:D,setFlipSided:Te,setCullFace:De,setLineWidth:ce,setPolygonOffset:ie,setScissorTest:Fe,activeTexture:le,bindTexture:We,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:k,texImage2D:ge,texImage3D:re,updateUBOMapping:$e,uniformBlockBinding:Ce,texStorage2D:ae,texStorage3D:Le,texSubImage2D:q,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:de,scissor:he,viewport:xe,reset:Qe}}function Og(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):Br("canvas")}function g(P,T,k){let q=1,J=We(P);if((J.width>k||J.height>k)&&(q=k/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let X=Math.floor(q*J.width),de=Math.floor(q*J.height);f===void 0&&(f=m(X,de));let ae=T?m(X,de):f;return ae.width=X,ae.height=de,ae.getContext("2d").drawImage(P,0,0,X,de),at("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+de+")."),ae}else return"data"in P&&at("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,T,k,q,J=!1){if(P!==null){if(i[P]!==void 0)return i[P];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let X=T;if(T===i.RED&&(k===i.FLOAT&&(X=i.R32F),k===i.HALF_FLOAT&&(X=i.R16F),k===i.UNSIGNED_BYTE&&(X=i.R8)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.R8UI),k===i.UNSIGNED_SHORT&&(X=i.R16UI),k===i.UNSIGNED_INT&&(X=i.R32UI),k===i.BYTE&&(X=i.R8I),k===i.SHORT&&(X=i.R16I),k===i.INT&&(X=i.R32I)),T===i.RG&&(k===i.FLOAT&&(X=i.RG32F),k===i.HALF_FLOAT&&(X=i.RG16F),k===i.UNSIGNED_BYTE&&(X=i.RG8)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RG8UI),k===i.UNSIGNED_SHORT&&(X=i.RG16UI),k===i.UNSIGNED_INT&&(X=i.RG32UI),k===i.BYTE&&(X=i.RG8I),k===i.SHORT&&(X=i.RG16I),k===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGB8UI),k===i.UNSIGNED_SHORT&&(X=i.RGB16UI),k===i.UNSIGNED_INT&&(X=i.RGB32UI),k===i.BYTE&&(X=i.RGB8I),k===i.SHORT&&(X=i.RGB16I),k===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),k===i.UNSIGNED_INT&&(X=i.RGBA32UI),k===i.BYTE&&(X=i.RGBA8I),k===i.SHORT&&(X=i.RGBA16I),k===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let de=J?Fr:_t.getTransfer(q);k===i.FLOAT&&(X=i.RGBA32F),k===i.HALF_FLOAT&&(X=i.RGBA16F),k===i.UNSIGNED_BYTE&&(X=de===Tt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function b(P,T){let k;return P?T===null||T===Si||T===fr?k=i.DEPTH24_STENCIL8:T===ai?k=i.DEPTH32F_STENCIL8:T===ur&&(k=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===fr?k=i.DEPTH_COMPONENT24:T===ai?k=i.DEPTH_COMPONENT32F:T===ur&&(k=i.DEPTH_COMPONENT16),k}function A(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rn&&P.minFilter!==Ht?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function M(P){let T=P.target;T.removeEventListener("dispose",M),E(T),T.isVideoTexture&&h.delete(T)}function I(P){let T=P.target;T.removeEventListener("dispose",I),y(T)}function E(P){let T=n.get(P);if(T.__webglInit===void 0)return;let k=P.source,q=u.get(k);if(q){let J=q[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&_(P),Object.keys(q).length===0&&u.delete(k)}n.remove(P)}function _(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let k=P.source,q=u.get(k);delete q[T.__cacheKey],a.memory.textures--}function y(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let J=0;J<T.__webglFramebuffer[q].length;J++)i.deleteFramebuffer(T.__webglFramebuffer[q][J]);else i.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)i.deleteFramebuffer(T.__webglFramebuffer[q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let k=P.textures;for(let q=0,J=k.length;q<J;q++){let X=n.get(k[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(k[q])}n.remove(P)}let w=0;function U(){w=0}function L(){let P=w;return P>=s.maxTextures&&at("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),w+=1,P}function O(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){let k=n.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let q=P.image;if(q===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{W(k,P,T);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function G(P,T){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){W(k,P,T);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function ee(P,T){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){W(k,P,T);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function z(P,T){let k=n.get(P);if(P.version>0&&k.__version!==P.version){te(k,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}let se={[er]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},Q={[Rn]:i.NEAREST,[bu]:i.NEAREST_MIPMAP_NEAREST,[aa]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},we={[Tu]:i.NEVER,[Pu]:i.ALWAYS,[Au]:i.LESS,[Pl]:i.LEQUAL,[Eu]:i.EQUAL,[Iu]:i.GEQUAL,[Cu]:i.GREATER,[Ru]:i.NOTEQUAL};function ke(P,T){if(T.type===ai&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ht||T.magFilter===Lo||T.magFilter===aa||T.magFilter===Zn||T.minFilter===Ht||T.minFilter===Lo||T.minFilter===aa||T.minFilter===Zn)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,se[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,se[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,se[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Q[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Q[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,we[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rn||T.minFilter!==aa&&T.minFilter!==Zn||T.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ze(P,T){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",M));let q=T.source,J=u.get(q);J===void 0&&(J={},u.set(q,J));let X=O(T);if(X!==P.__cacheKey){J[X]===void 0&&(J[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[X].usedTimes++;let de=J[P.__cacheKey];de!==void 0&&(J[P.__cacheKey].usedTimes--,de.usedTimes===0&&_(T)),P.__cacheKey=X,P.__webglTexture=J[X].texture}return k}function Ke(P,T,k){return Math.floor(Math.floor(P/k)/T)}function lt(P,T,k,q){let X=P.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,q,T.data);else{X.sort((re,he)=>re.start-he.start);let de=0;for(let re=1;re<X.length;re++){let he=X[de],xe=X[re],$e=he.start+he.count,Ce=Ke(xe.start,T.width,4),Qe=Ke(he.start,T.width,4);xe.start<=$e+1&&Ce===Qe&&Ke(xe.start+xe.count-1,T.width,4)===Ce?he.count=Math.max(he.count,xe.start+xe.count-he.start):(++de,X[de]=xe)}X.length=de+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let re=0,he=X.length;re<he;re++){let xe=X[re],$e=Math.floor(xe.start/4),Ce=Math.ceil(xe.count/4),Qe=$e%T.width,N=Math.floor($e/T.width),me=Ce,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Qe,N,me,ve,k,q,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function W(P,T,k){let q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=i.TEXTURE_3D);let J=ze(P,T),X=T.source;t.bindTexture(q,P.__webglTexture,i.TEXTURE0+k);let de=n.get(X);if(X.version!==de.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let ae=_t.getPrimaries(_t.workingColorSpace),Le=T.colorSpace===oi?null:_t.getPrimaries(T.colorSpace),ge=T.colorSpace===oi||ae===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let re=g(T.image,!1,s.maxTextureSize);re=le(T,re);let he=r.convert(T.format,T.colorSpace),xe=r.convert(T.type),$e=v(T.internalFormat,he,xe,T.colorSpace,T.isVideoTexture);ke(q,T);let Ce,Qe=T.mipmaps,N=T.isVideoTexture!==!0,me=de.__version===void 0||J===!0,ve=X.dataReady,_e=A(T,re);if(T.isDepthTexture)$e=b(T.format===dr,T.type),me&&(N?t.texStorage2D(i.TEXTURE_2D,1,$e,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,$e,re.width,re.height,0,he,xe,null));else if(T.isDataTexture)if(Qe.length>0){N&&me&&t.texStorage2D(i.TEXTURE_2D,_e,$e,Qe[0].width,Qe[0].height);for(let ue=0,ne=Qe.length;ue<ne;ue++)Ce=Qe[ue],N?ve&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,he,xe,Ce.data):t.texImage2D(i.TEXTURE_2D,ue,$e,Ce.width,Ce.height,0,he,xe,Ce.data);T.generateMipmaps=!1}else N?(me&&t.texStorage2D(i.TEXTURE_2D,_e,$e,re.width,re.height),ve&&lt(T,re,he,xe)):t.texImage2D(i.TEXTURE_2D,0,$e,re.width,re.height,0,he,xe,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,$e,Qe[0].width,Qe[0].height,re.depth);for(let ue=0,ne=Qe.length;ue<ne;ue++)if(Ce=Qe[ue],T.format!==Pn)if(he!==null)if(N){if(ve)if(T.layerUpdates.size>0){let Oe=kl(Ce.width,Ce.height,T.format,T.type);for(let et of T.layerUpdates){let St=Ce.data.subarray(et*Oe/Ce.data.BYTES_PER_ELEMENT,(et+1)*Oe/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,et,Ce.width,Ce.height,1,he,St)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ce.width,Ce.height,re.depth,he,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,$e,Ce.width,Ce.height,re.depth,0,Ce.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ce.width,Ce.height,re.depth,he,xe,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,$e,Ce.width,Ce.height,re.depth,0,he,xe,Ce.data)}else{N&&me&&t.texStorage2D(i.TEXTURE_2D,_e,$e,Qe[0].width,Qe[0].height);for(let ue=0,ne=Qe.length;ue<ne;ue++)Ce=Qe[ue],T.format!==Pn?he!==null?N?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,he,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,$e,Ce.width,Ce.height,0,Ce.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ve&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,he,xe,Ce.data):t.texImage2D(i.TEXTURE_2D,ue,$e,Ce.width,Ce.height,0,he,xe,Ce.data)}else if(T.isDataArrayTexture)if(N){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,$e,re.width,re.height,re.depth),ve)if(T.layerUpdates.size>0){let ue=kl(re.width,re.height,T.format,T.type);for(let ne of T.layerUpdates){let Oe=re.data.subarray(ne*ue/re.data.BYTES_PER_ELEMENT,(ne+1)*ue/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,re.width,re.height,1,he,xe,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,he,xe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,re.width,re.height,re.depth,0,he,xe,re.data);else if(T.isData3DTexture)N?(me&&t.texStorage3D(i.TEXTURE_3D,_e,$e,re.width,re.height,re.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,he,xe,re.data)):t.texImage3D(i.TEXTURE_3D,0,$e,re.width,re.height,re.depth,0,he,xe,re.data);else if(T.isFramebufferTexture){if(me)if(N)t.texStorage2D(i.TEXTURE_2D,_e,$e,re.width,re.height);else{let ue=re.width,ne=re.height;for(let Oe=0;Oe<_e;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,$e,ue,ne,0,he,xe,null),ue>>=1,ne>>=1}}else if(Qe.length>0){if(N&&me){let ue=We(Qe[0]);t.texStorage2D(i.TEXTURE_2D,_e,$e,ue.width,ue.height)}for(let ue=0,ne=Qe.length;ue<ne;ue++)Ce=Qe[ue],N?ve&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,he,xe,Ce):t.texImage2D(i.TEXTURE_2D,ue,$e,he,xe,Ce);T.generateMipmaps=!1}else if(N){if(me){let ue=We(re);t.texStorage2D(i.TEXTURE_2D,_e,$e,ue.width,ue.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,xe,re)}else t.texImage2D(i.TEXTURE_2D,0,$e,he,xe,re);x(T)&&p(q),de.__version=X.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function te(P,T,k){if(T.image.length!==6)return;let q=ze(P,T),J=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);let X=n.get(J);if(J.version!==X.__version||q===!0){t.activeTexture(i.TEXTURE0+k);let de=_t.getPrimaries(_t.workingColorSpace),ae=T.colorSpace===oi?null:_t.getPrimaries(T.colorSpace),Le=T.colorSpace===oi||de===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,re=T.image[0]&&T.image[0].isDataTexture,he=[];for(let ne=0;ne<6;ne++)!ge&&!re?he[ne]=g(T.image[ne],!0,s.maxCubemapSize):he[ne]=re?T.image[ne].image:T.image[ne],he[ne]=le(T,he[ne]);let xe=he[0],$e=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),Qe=v(T.internalFormat,$e,Ce,T.colorSpace),N=T.isVideoTexture!==!0,me=X.__version===void 0||q===!0,ve=J.dataReady,_e=A(T,xe);ke(i.TEXTURE_CUBE_MAP,T);let ue;if(ge){N&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Qe,xe.width,xe.height);for(let ne=0;ne<6;ne++){ue=he[ne].mipmaps;for(let Oe=0;Oe<ue.length;Oe++){let et=ue[Oe];T.format!==Pn?$e!==null?N?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe,0,0,et.width,et.height,$e,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe,Qe,et.width,et.height,0,et.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe,0,0,et.width,et.height,$e,Ce,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe,Qe,et.width,et.height,0,$e,Ce,et.data)}}}else{if(ue=T.mipmaps,N&&me){ue.length>0&&_e++;let ne=We(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Qe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(re){N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,he[ne].width,he[ne].height,$e,Ce,he[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,he[ne].width,he[ne].height,0,$e,Ce,he[ne].data);for(let Oe=0;Oe<ue.length;Oe++){let St=ue[Oe].image[ne].image;N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe+1,0,0,St.width,St.height,$e,Ce,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe+1,Qe,St.width,St.height,0,$e,Ce,St.data)}}else{N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,$e,Ce,he[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,$e,Ce,he[ne]);for(let Oe=0;Oe<ue.length;Oe++){let et=ue[Oe];N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe+1,0,0,$e,Ce,et.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe+1,Qe,$e,Ce,et.image[ne])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),X.__version=J.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function fe(P,T,k,q,J,X){let de=r.convert(k.format,k.colorSpace),ae=r.convert(k.type),Le=v(k.internalFormat,de,ae,k.colorSpace),ge=n.get(T),re=n.get(k);if(re.__renderTarget=T,!ge.__hasExternalTextures){let he=Math.max(1,T.width>>X),xe=Math.max(1,T.height>>X);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,X,Le,he,xe,T.depth,0,de,ae,null):t.texImage2D(J,X,Le,he,xe,0,de,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ie(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,J,re.__webglTexture,0,ce(T)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,J,re.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(P,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let q=T.depthTexture,J=q&&q.isDepthTexture?q.type:null,X=b(T.stencilBuffer,J),de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=ce(T);ie(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,X,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,P)}else{let q=T.textures;for(let J=0;J<q.length;J++){let X=q[J],de=r.convert(X.format,X.colorSpace),ae=r.convert(X.type),Le=v(X.internalFormat,de,ae,X.colorSpace),ge=ce(T);k&&ie(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Le,T.width,T.height):ie(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Le,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let J=q.__webglTexture,X=ce(T);if(T.depthTexture.format===tr)ie(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(T.depthTexture.format===dr)ie(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function je(P){let T=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let q=P.texture.mipmaps;q&&q.length>0?Ie(T.__webglFramebuffer[0],P):Ie(T.__webglFramebuffer,P)}else if(k){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=i.createRenderbuffer(),Ae(T.__webglDepthbuffer[q],P,!1);else{let J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,X)}}else{let q=P.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ae(T.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(P,T,k){let q=n.get(P);T!==void 0&&fe(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&je(P)}function Me(P){let T=P.texture,k=n.get(P),q=n.get(T);P.addEventListener("dispose",I);let J=P.textures,X=P.isWebGLCubeRenderTarget===!0,de=J.length>1;if(de||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=T.version,a.memory.textures++),X){k.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[ae]=[];for(let Le=0;Le<T.mipmaps.length;Le++)k.__webglFramebuffer[ae][Le]=i.createFramebuffer()}else k.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)k.__webglFramebuffer[ae]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(de)for(let ae=0,Le=J.length;ae<Le;ae++){let ge=n.get(J[ae]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ie(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ae=0;ae<J.length;ae++){let Le=J[ae];k.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ae]);let ge=r.convert(Le.format,Le.colorSpace),re=r.convert(Le.type),he=v(Le.internalFormat,ge,re,Le.colorSpace,P.isXRRenderTarget===!0),xe=ce(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,he,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,k.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ke(i.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)fe(k.__webglFramebuffer[ae][Le],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le);else fe(k.__webglFramebuffer[ae],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);x(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let ae=0,Le=J.length;ae<Le;ae++){let ge=J[ae],re=n.get(ge),he=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,re.__webglTexture),ke(he,ge),fe(k.__webglFramebuffer,P,ge,i.COLOR_ATTACHMENT0+ae,he,0),x(ge)&&p(he)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,q.__webglTexture),ke(ae,T),T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)fe(k.__webglFramebuffer[Le],P,T,i.COLOR_ATTACHMENT0,ae,Le);else fe(k.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ae,0);x(T)&&p(ae),t.unbindTexture()}P.depthBuffer&&je(P)}function Ge(P){let T=P.textures;for(let k=0,q=T.length;k<q;k++){let J=T[k];if(x(J)){let X=S(P),de=n.get(J).__webglTexture;t.bindTexture(X,de),p(X),t.unbindTexture()}}}let D=[],Te=[];function De(P){if(P.samples>0){if(ie(P)===!1){let T=P.textures,k=P.width,q=P.height,J=i.COLOR_BUFFER_BIT,X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(P),ae=T.length>1;if(ae)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let Le=P.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ge]);let re=n.get(T[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,k,q,0,0,k,q,J,i.NEAREST),c===!0&&(D.length=0,Te.length=0,D.push(i.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.resolveDepthBuffer===!1&&(D.push(X),Te.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,D))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,de.__webglColorRenderbuffer[ge]);let re=n.get(T[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ce(P){return Math.min(s.maxSamples,P.samples)}function ie(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Fe(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function le(P,T){let k=P.colorSpace,q=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Li&&k!==oi&&(_t.getTransfer(k)===Tt?(q!==Pn||J!==Gn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",k)),T}function We(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=U,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=z,this.rebindTextures=Ee,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ie}function Bg(i,e){function t(n,s=oi){let r,a=_t.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===El)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===Al)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Uo)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Rl)return i.ALPHA;if(n===Il)return i.RGB;if(n===Pn)return i.RGBA;if(n===tr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===ns)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Bo)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===oa||n===ca||n===la||n===ha)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Go||n===Ho||n===Wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===$o||n===Jo||n===Ko||n===jo||n===Qo||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cc||n===lc||n===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cc)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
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

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:zg,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends Ui{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",x=new jl,p={},S=t.getContextAttributes(),v=null,b=null,A=[],M=[],I=new ut,E=null,_=new _n;_.viewport=new Wt;let y=new _n;y.viewport=new Wt;let w=[_,y],U=new So,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=A[W];return te===void 0&&(te=new or,A[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=A[W];return te===void 0&&(te=new or,A[W]=te),te.getGripSpace()},this.getHand=function(W){let te=A[W];return te===void 0&&(te=new or,A[W]=te),te.getHandSpace()};function B(W){let te=M.indexOf(W.inputSource);if(te===-1)return;let fe=A[te];fe!==void 0&&(fe.update(W.inputSource,W.frame,l||a),fe.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let W=0;W<A.length;W++){let te=M[W];te!==null&&(M[W]=null,A[W].disconnect(te))}L=null,O=null,x.reset();for(let W in p)delete p[W];e.setRenderTarget(v),d=null,u=null,f=null,s=null,b=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ae=null,Ie=null;S.depth&&(Ie=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?dr:tr,Ae=S.stencil?fr:Si);let je={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(je),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Bn(u.textureWidth,u.textureHeight,{format:Pn,type:Gn,depthTexture:new Ss(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Bn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ee(W){for(let te=0;te<W.removed.length;te++){let fe=W.removed[te],Ae=M.indexOf(fe);Ae>=0&&(M[Ae]=null,A[Ae].disconnect(fe))}for(let te=0;te<W.added.length;te++){let fe=W.added[te],Ae=M.indexOf(fe);if(Ae===-1){for(let je=0;je<A.length;je++)if(je>=M.length){M.push(fe),Ae=je;break}else if(M[je]===null){M[je]=fe,Ae=je;break}if(Ae===-1)break}let Ie=A[Ae];Ie&&Ie.connect(fe)}}let z=new $,se=new $;function Q(W,te,fe){z.setFromMatrixPosition(te.matrixWorld),se.setFromMatrixPosition(fe.matrixWorld);let Ae=z.distanceTo(se),Ie=te.projectionMatrix.elements,je=fe.projectionMatrix.elements,Ee=Ie[14]/(Ie[10]-1),Me=Ie[14]/(Ie[10]+1),Ge=(Ie[9]+1)/Ie[5],D=(Ie[9]-1)/Ie[5],Te=(Ie[8]-1)/Ie[0],De=(je[8]+1)/je[0],ce=Ee*Te,ie=Ee*De,Fe=Ae/(-Te+De),le=Fe*-Te;if(te.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(le),W.translateZ(Fe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ie[10]===-1)W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let We=Ee+Fe,P=Me+Fe,T=ce-le,k=ie+(Ae-le),q=Ge*Me/P*We,J=D*Me/P*We;W.projectionMatrix.makePerspective(T,k,q,J,We,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function we(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let te=W.near,fe=W.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(fe=x.depthFar)),U.near=y.near=_.near=te,U.far=y.far=_.far=fe,(L!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,O=U.far),U.layers.mask=W.layers.mask|6,_.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;let Ae=W.parent,Ie=U.cameras;we(U,Ae);for(let je=0;je<Ie.length;je++)we(Ie[je],Ae);Ie.length===2?Q(U,_,y):U.projectionMatrix.copy(_.projectionMatrix),ke(W,U,Ae)};function ke(W,te,fe){fe===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(fe.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=sr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)},this.getCameraTexture=function(W){return p[W]};let ze=null;function Ke(W,te){if(h=te.getViewerPose(l||a),m=te,h!==null){let fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ae=!1;fe.length!==U.cameras.length&&(U.cameras.length=0,Ae=!0);for(let Me=0;Me<fe.length;Me++){let Ge=fe[Me],D=null;if(d!==null)D=d.getViewport(Ge);else{let De=f.getViewSubImage(u,Ge);D=De.viewport,Me===0&&(e.setRenderTargetTextures(b,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(b))}let Te=w[Me];Te===void 0&&(Te=new _n,Te.layers.enable(Me),Te.viewport=new Wt,w[Me]=Te),Te.matrix.fromArray(Ge.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Ge.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(D.x,D.y,D.width,D.height),Me===0&&(U.matrix.copy(Te.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ae===!0&&U.cameras.push(Te)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Me=f.getDepthInformation(fe[0]);Me&&Me.isValid&&Me.texture&&x.init(Me,s.renderState)}if(Ie&&Ie.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let Me=0;Me<fe.length;Me++){let Ge=fe[Me].camera;if(Ge){let D=p[Ge];D||(D=new $r,p[Ge]=D);let Te=f.getCameraImage(Ge);D.sourceTexture=Te}}}}for(let fe=0;fe<A.length;fe++){let Ae=M[fe],Ie=A[fe];Ae!==null&&Ie!==void 0&&Ie.update(Ae,te,l||a)}ze&&ze(W,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let lt=new hf;lt.setAnimationLoop(Ke),this.setAnimationLoop=function(W){ze=W},this.dispose=function(){}}},Is=new Yn,Vg=new At;function Gg(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Ol(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&d(x,p,b)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,S,v):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Tn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Tn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let S=e.get(p),v=S.envMap,b=S.envMapRotation;v&&(x.envMap.value=v,Is.copy(b),Is.x*=-1,Is.y*=-1,Is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),x.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(Is)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=v*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,v){let b=v.program;n.uniformBlockBinding(S,b)}function l(S,v){let b=s[S.id];b===void 0&&(m(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",x));let A=v.program;n.updateUBOMapping(S,A);let M=e.render.frame;r[S.id]!==M&&(u(S),r[S.id]=M)}function h(S){let v=f();S.__bindingPointIndex=v;let b=i.createBuffer(),A=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let v=s[S.id],b=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,I=b.length;M<I;M++){let E=Array.isArray(b[M])?b[M]:[b[M]];for(let _=0,y=E.length;_<y;_++){let w=E[_];if(d(w,M,_,A)===!0){let U=w.__offset,L=Array.isArray(w.value)?w.value:[w.value],O=0;for(let B=0;B<L.length;B++){let G=L[B],ee=g(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+O,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,O),O+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,v,b,A){let M=S.value,I=v+"_"+b;if(A[I]===void 0)return typeof M=="number"||typeof M=="boolean"?A[I]=M:A[I]=M.clone(),!0;{let E=A[I];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[I]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function m(S){let v=S.uniforms,b=0,A=16;for(let I=0,E=v.length;I<E;I++){let _=Array.isArray(v[I])?v[I]:[v[I]];for(let y=0,w=_.length;y<w;y++){let U=_[y],L=Array.isArray(U.value)?U.value:[U.value];for(let O=0,B=L.length;O<B;O++){let G=L[O],ee=g(G),z=b%A,se=z%ee.boundary,Q=z+se;b+=se,Q!==0&&A-Q<ee.storage&&(b+=A-Q),U.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=ee.storage}}}let M=b%A;return M>0&&(b+=A-M),S.__size=b,S.__cache={},this}function g(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):at("WebGLRenderer: Unsupported uniform value type.",S),v}function x(S){let v=S.target;v.removeEventListener("dispose",x);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Wg=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),ki=null;function Xg(){return ki===null&&(ki=new kn(Wg,32,32,Bo,$n),ki.minFilter=Ht,ki.magFilter=Ht,ki.wrapS=vi,ki.wrapT=vi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var _c=class{constructor(e={}){let{canvas:t=Du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Set([ko,zo,Oo]),g=new Set([Gn,Si,ur,fr,No,Fo]),x=new Uint32Array(4),p=new Int32Array(4),S=null,v=null,b=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1;this._outputColorSpace=dn;let E=0,_=0,y=null,w=-1,U=null,L=new Wt,O=new Wt,B=null,G=new Je(0),ee=0,z=t.width,se=t.height,Q=1,we=null,ke=null,ze=new Wt(0,0,z,se),Ke=new Wt(0,0,z,se),lt=!1,W=new Qi,te=!1,fe=!1,Ae=new At,Ie=new $,je=new Wt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ge(){return y===null?Q:1}let D=n;function Te(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ne,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),D===null){let V="webgl2";if(D=Te(V,R),D===null)throw Te(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw R("WebGLRenderer: "+R.message),R}let De,ce,ie,Fe,le,We,P,T,k,q,J,X,de,ae,Le,ge,re,he,xe,$e,Ce,Qe,N,me;function ve(){De=new ox(D),De.init(),Qe=new Bg(D,De),ce=new jm(D,De,e,Qe),ie=new Fg(D,De),ce.reversedDepthBuffer&&u&&ie.buffers.depth.setReversed(!0),Fe=new hx(D),le=new Sg,We=new Og(D,De,ie,le,ce,Qe,Fe),P=new ex(M),T=new ax(M),k=new pp(D),N=new Jm(D,k),q=new cx(D,k,Fe,N),J=new fx(D,q,k,Fe),xe=new ux(D,ce,We),ge=new Qm(le),X=new Mg(M,P,T,De,ce,N,ge),de=new Gg(M,le),ae=new Tg,Le=new Pg(De),he=new $m(M,P,T,ie,J,d,c),re=new Ug(M,J,ce),me=new Hg(D,Fe,ce,ie),$e=new Km(D,De,Fe),Ce=new lx(D,De,Fe),Fe.programs=X.programs,M.capabilities=ce,M.extensions=De,M.properties=le,M.renderLists=ae,M.shadowMap=re,M.state=ie,M.info=Fe}ve();let _e=new Ql(M,D);this.xr=_e,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=De.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=De.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(z,se,!1))},this.getSize=function(R){return R.set(z,se)},this.setSize=function(R,V,Y=!0){if(_e.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,se=V,t.width=Math.floor(R*Q),t.height=Math.floor(V*Q),Y===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(z*Q,se*Q).floor()},this.setDrawingBufferSize=function(R,V,Y){z=R,se=V,Q=Y,t.width=Math.floor(R*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(ze)},this.setViewport=function(R,V,Y,K){R.isVector4?ze.set(R.x,R.y,R.z,R.w):ze.set(R,V,Y,K),ie.viewport(L.copy(ze).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(Ke)},this.setScissor=function(R,V,Y,K){R.isVector4?Ke.set(R.x,R.y,R.z,R.w):Ke.set(R,V,Y,K),ie.scissor(O.copy(Ke).multiplyScalar(Q).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(R){ie.setScissorTest(lt=R)},this.setOpaqueSort=function(R){we=R},this.setTransparentSort=function(R){ke=R},this.getClearColor=function(R){return R.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,Y=!0){let K=0;if(R){let H=!1;if(y!==null){let pe=y.texture.format;H=m.has(pe)}if(H){let pe=y.texture.type,Se=g.has(pe),Be=he.getClearColor(),Ue=he.getClearAlpha(),nt=Be.r,it=Be.g,qe=Be.b;Se?(x[0]=nt,x[1]=it,x[2]=qe,x[3]=Ue,D.clearBufferuiv(D.COLOR,0,x)):(p[0]=nt,p[1]=it,p[2]=qe,p[3]=Ue,D.clearBufferiv(D.COLOR,0,p))}else K|=D.COLOR_BUFFER_BIT}V&&(K|=D.DEPTH_BUFFER_BIT),Y&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),he.dispose(),ae.dispose(),Le.dispose(),le.dispose(),P.dispose(),T.dispose(),J.dispose(),N.dispose(),me.dispose(),X.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",os),_e.removeEventListener("sessionend",Tr),Pt.stop()};function ue(R){R.preventDefault(),Nl("WebGLRenderer: Context Lost."),I=!0}function ne(){Nl("WebGLRenderer: Context Restored."),I=!1;let R=Fe.autoReset,V=re.enabled,Y=re.autoUpdate,K=re.needsUpdate,H=re.type;ve(),Fe.autoReset=R,re.enabled=V,re.autoUpdate=Y,re.needsUpdate=K,re.type=H}function Oe(R){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){let V=R.target;V.removeEventListener("dispose",et),St(V)}function St(R){yt(R),le.remove(R)}function yt(R){let V=le.get(R).programs;V!==void 0&&(V.forEach(function(Y){X.releaseProgram(Y)}),R.isShaderMaterial&&X.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Y,K,H,pe){V===null&&(V=Ee);let Se=H.isMesh&&H.matrixWorld.determinant()<0,Be=Uc(R,V,Y,K,H);ie.setMaterial(K,Se);let Ue=Y.index,nt=1;if(K.wireframe===!0){if(Ue=q.getWireframeAttribute(Y),Ue===void 0)return;nt=2}let it=Y.drawRange,qe=Y.attributes.position,ct=it.start*nt,bt=(it.start+it.count)*nt;pe!==null&&(ct=Math.max(ct,pe.start*nt),bt=Math.min(bt,(pe.start+pe.count)*nt)),Ue!==null?(ct=Math.max(ct,0),bt=Math.min(bt,Ue.count)):qe!=null&&(ct=Math.max(ct,0),bt=Math.min(bt,qe.count));let Bt=bt-ct;if(Bt<0||Bt===1/0)return;N.setup(H,K,Be,Y,Ue);let zt,wt=$e;if(Ue!==null&&(zt=k.get(Ue),wt=Ce,wt.setIndex(zt)),H.isMesh)K.wireframe===!0?(ie.setLineWidth(K.wireframeLinewidth*Ge()),wt.setMode(D.LINES)):wt.setMode(D.TRIANGLES);else if(H.isLine){let Xe=K.linewidth;Xe===void 0&&(Xe=1),ie.setLineWidth(Xe*Ge()),H.isLineSegments?wt.setMode(D.LINES):H.isLineLoop?wt.setMode(D.LINE_LOOP):wt.setMode(D.LINE_STRIP)}else H.isPoints?wt.setMode(D.POINTS):H.isSprite&&wt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ir("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))wt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Xe=H._multiDrawStarts,Dt=H._multiDrawCounts,xt=H._multiDrawCount,mt=Ue?k.get(Ue).bytesPerElement:1,Qt=le.get(K).currentProgram.getUniforms();for(let en=0;en<xt;en++)Qt.setValue(D,"_gl_DrawID",en),wt.render(Xe[en]/mt,Dt[en])}else if(H.isInstancedMesh)wt.renderInstances(ct,Bt,H.count);else if(Y.isInstancedBufferGeometry){let Xe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,Xe);wt.renderInstances(ct,Bt,Dt)}else wt.render(ct,Bt)};function Un(R,V,Y){R.transparent===!0&&R.side===Ft&&R.forceSinglePass===!1?(R.side=Tn,R.needsUpdate=!0,Fs(R,V,Y),R.side=Di,R.needsUpdate=!0,Fs(R,V,Y),R.side=Ft):Fs(R,V,Y)}this.compile=function(R,V,Y=null){Y===null&&(Y=R),v=Le.get(Y),v.init(V),A.push(v),Y.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),R!==Y&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights();let K=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let Be=pe[Se];Un(Be,Y,H),K.add(Be)}else Un(pe,Y,H),K.add(pe)}),v=A.pop(),K},this.compileAsync=function(R,V,Y=null){let K=this.compile(R,V,Y);return new Promise(H=>{function pe(){if(K.forEach(function(Se){le.get(Se).currentProgram.isReady()&&K.delete(Se)}),K.size===0){H(R);return}setTimeout(pe,10)}De.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Cn=null;function Lc(R){Cn&&Cn(R)}function os(){Pt.stop()}function Tr(){Pt.start()}let Pt=new hf;Pt.setAnimationLoop(Lc),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(R){Cn=R,_e.setAnimationLoop(R),R===null?Pt.stop():Pt.start()},_e.addEventListener("sessionstart",os),_e.addEventListener("sessionend",Tr),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,V,y),v=Le.get(R,A.length),v.init(V),A.push(v),Ae.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W.setFromProjectionMatrix(Ae,ii,V.reversedDepth),fe=this.localClippingEnabled,te=ge.init(this.clippingPlanes,fe),S=ae.get(R,b.length),S.init(),b.push(S),_e.enabled===!0&&_e.isPresenting===!0){let pe=M.xr.getDepthSensingMesh();pe!==null&&cn(pe,V,-1/0,M.sortObjects)}cn(R,V,0,M.sortObjects),S.finish(),M.sortObjects===!0&&S.sort(we,ke),Me=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Me&&he.addToRenderList(S,R),this.info.render.frame++,te===!0&&ge.beginShadows();let Y=v.state.shadowsArray;re.render(Y,R,V),te===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=S.opaque,H=S.transmissive;if(v.setupLights(),V.isArrayCamera){let pe=V.cameras;if(H.length>0)for(let Se=0,Be=pe.length;Se<Be;Se++){let Ue=pe[Se];wa(K,H,R,Ue)}Me&&he.render(R);for(let Se=0,Be=pe.length;Se<Be;Se++){let Ue=pe[Se];Hn(S,R,Ue,Ue.viewport)}}else H.length>0&&wa(K,H,R,V),Me&&he.render(R),Hn(S,R,V);y!==null&&_===0&&(We.updateMultisampleRenderTarget(y),We.updateRenderTargetMipmap(y)),R.isScene===!0&&R.onAfterRender(M,R,V),N.resetDefaultState(),w=-1,U=null,A.pop(),A.length>0?(v=A[A.length-1],te===!0&&ge.setGlobalState(M.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?S=b[b.length-1]:S=null};function cn(R,V,Y,K){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){K&&je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ae);let Se=J.update(R),Be=R.material;Be.visible&&S.push(R,Se,Be,Y,je.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){let Se=J.update(R),Be=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),je.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),je.copy(Se.boundingSphere.center)),je.applyMatrix4(R.matrixWorld).applyMatrix4(Ae)),Array.isArray(Be)){let Ue=Se.groups;for(let nt=0,it=Ue.length;nt<it;nt++){let qe=Ue[nt],ct=Be[qe.materialIndex];ct&&ct.visible&&S.push(R,Se,ct,Y,je.z,qe)}}else Be.visible&&S.push(R,Se,Be,Y,je.z,null)}}let pe=R.children;for(let Se=0,Be=pe.length;Se<Be;Se++)cn(pe[Se],V,Y,K)}function Hn(R,V,Y,K){let{opaque:H,transmissive:pe,transparent:Se}=R;v.setupLightsView(Y),te===!0&&ge.setGlobalState(M.clippingPlanes,Y),K&&ie.viewport(L.copy(K)),H.length>0&&Gi(H,V,Y),pe.length>0&&Gi(pe,V,Y),Se.length>0&&Gi(Se,V,Y),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function wa(R,V,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[K.id]===void 0&&(v.state.transmissionRenderTarget[K.id]=new Bn(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?$n:Gn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let pe=v.state.transmissionRenderTarget[K.id],Se=K.viewport||L;pe.setSize(Se.z*M.transmissionResolutionScale,Se.w*M.transmissionResolutionScale);let Be=M.getRenderTarget(),Ue=M.getActiveCubeFace(),nt=M.getActiveMipmapLevel();M.setRenderTarget(pe),M.getClearColor(G),ee=M.getClearAlpha(),ee<1&&M.setClearColor(16777215,.5),M.clear(),Me&&he.render(Y);let it=M.toneMapping;M.toneMapping=zi;let qe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),v.setupLightsView(K),te===!0&&ge.setGlobalState(M.clippingPlanes,K),Gi(R,Y,K),We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe),De.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let bt=0,Bt=V.length;bt<Bt;bt++){let zt=V[bt],{object:wt,geometry:Xe,material:Dt,group:xt}=zt;if(Dt.side===Ft&&wt.layers.test(K.layers)){let mt=Dt.side;Dt.side=Tn,Dt.needsUpdate=!0,Ta(wt,Y,K,Xe,Dt,xt),Dt.side=mt,Dt.needsUpdate=!0,ct=!0}}ct===!0&&(We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe))}M.setRenderTarget(Be,Ue,nt),M.setClearColor(G,ee),qe!==void 0&&(K.viewport=qe),M.toneMapping=it}function Gi(R,V,Y){let K=V.isScene===!0?V.overrideMaterial:null;for(let H=0,pe=R.length;H<pe;H++){let Se=R[H],{object:Be,geometry:Ue,group:nt}=Se,it=Se.material;it.allowOverride===!0&&K!==null&&(it=K),Be.layers.test(Y.layers)&&Ta(Be,V,Y,Ue,it,nt)}}function Ta(R,V,Y,K,H,pe){R.onBeforeRender(M,V,Y,K,H,pe),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(M,V,Y,K,R,pe),H.transparent===!0&&H.side===Ft&&H.forceSinglePass===!1?(H.side=Tn,H.needsUpdate=!0,M.renderBufferDirect(Y,V,K,H,R,pe),H.side=Di,H.needsUpdate=!0,M.renderBufferDirect(Y,V,K,H,R,pe),H.side=Ft):M.renderBufferDirect(Y,V,K,H,R,pe),R.onAfterRender(M,V,Y,K,H,pe)}function Fs(R,V,Y){V.isScene!==!0&&(V=Ee);let K=le.get(R),H=v.state.lights,pe=v.state.shadowsArray,Se=H.state.version,Be=X.getParameters(R,H.state,pe,V,Y),Ue=X.getProgramCacheKey(Be),nt=K.programs;K.environment=R.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(R.isMeshStandardMaterial?T:P).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",et),nt=new Map,K.programs=nt);let it=nt.get(Ue);if(it!==void 0){if(K.currentProgram===it&&K.lightsStateVersion===Se)return Ea(R,Be),it}else Be.uniforms=X.getUniforms(R),R.onBeforeCompile(Be,M),it=X.acquireProgram(Be,Ue),nt.set(Ue,it),K.uniforms=Be.uniforms;let qe=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=ge.uniform),Ea(R,Be),K.needsLights=Ca(R),K.lightsStateVersion=Se,K.needsLights&&(qe.ambientLightColor.value=H.state.ambient,qe.lightProbe.value=H.state.probe,qe.directionalLights.value=H.state.directional,qe.directionalLightShadows.value=H.state.directionalShadow,qe.spotLights.value=H.state.spot,qe.spotLightShadows.value=H.state.spotShadow,qe.rectAreaLights.value=H.state.rectArea,qe.ltc_1.value=H.state.rectAreaLTC1,qe.ltc_2.value=H.state.rectAreaLTC2,qe.pointLights.value=H.state.point,qe.pointLightShadows.value=H.state.pointShadow,qe.hemisphereLights.value=H.state.hemi,qe.directionalShadowMap.value=H.state.directionalShadowMap,qe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,qe.spotShadowMap.value=H.state.spotShadowMap,qe.spotLightMatrix.value=H.state.spotLightMatrix,qe.spotLightMap.value=H.state.spotLightMap,qe.pointShadowMap.value=H.state.pointShadowMap,qe.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=it,K.uniformsList=null,it}function Aa(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=xr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Ea(R,V){let Y=le.get(R);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function Uc(R,V,Y,K,H){V.isScene!==!0&&(V=Ee),We.resetTextureUnits();let pe=V.fog,Se=K.isMeshStandardMaterial?V.environment:null,Be=y===null?M.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Li,Ue=(K.isMeshStandardMaterial?T:P).get(K.envMap||Se),nt=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qe=!!Y.morphAttributes.position,ct=!!Y.morphAttributes.normal,bt=!!Y.morphAttributes.color,Bt=zi;K.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Bt=M.toneMapping);let zt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=zt!==void 0?zt.length:0,Xe=le.get(K),Dt=v.state.lights;if(te===!0&&(fe===!0||R!==U)){let tn=R===U&&K.id===w;ge.setState(K,R,tn)}let xt=!1;K.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Dt.state.version||Xe.outputColorSpace!==Be||H.isBatchedMesh&&Xe.batching===!1||!H.isBatchedMesh&&Xe.batching===!0||H.isBatchedMesh&&Xe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Xe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Xe.instancing===!1||!H.isInstancedMesh&&Xe.instancing===!0||H.isSkinnedMesh&&Xe.skinning===!1||!H.isSkinnedMesh&&Xe.skinning===!0||H.isInstancedMesh&&Xe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Xe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Xe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Xe.instancingMorph===!1&&H.morphTexture!==null||Xe.envMap!==Ue||K.fog===!0&&Xe.fog!==pe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ge.numPlanes||Xe.numIntersection!==ge.numIntersection)||Xe.vertexAlphas!==nt||Xe.vertexTangents!==it||Xe.morphTargets!==qe||Xe.morphNormals!==ct||Xe.morphColors!==bt||Xe.toneMapping!==Bt||Xe.morphTargetsCount!==wt)&&(xt=!0):(xt=!0,Xe.__version=K.version);let mt=Xe.currentProgram;xt===!0&&(mt=Fs(K,V,H));let Qt=!1,en=!1,Wn=!1,Mt=mt.getUniforms(),qt=Xe.uniforms;if(ie.useProgram(mt.program)&&(Qt=!0,en=!0,Wn=!0),K.id!==w&&(w=K.id,en=!0),Qt||U!==R){ie.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(D,"projectionMatrix",R.projectionMatrix),Mt.setValue(D,"viewMatrix",R.matrixWorldInverse);let mn=Mt.map.cameraPosition;mn!==void 0&&mn.setValue(D,Ie.setFromMatrixPosition(R.matrixWorld)),ce.logarithmicDepthBuffer&&Mt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Mt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),U!==R&&(U=R,en=!0,Wn=!0)}if(H.isSkinnedMesh){Mt.setOptional(D,H,"bindMatrix"),Mt.setOptional(D,H,"bindMatrixInverse");let tn=H.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Mt.setValue(D,"boneTexture",tn.boneTexture,We))}H.isBatchedMesh&&(Mt.setOptional(D,H,"batchingTexture"),Mt.setValue(D,"batchingTexture",H._matricesTexture,We),Mt.setOptional(D,H,"batchingIdTexture"),Mt.setValue(D,"batchingIdTexture",H._indirectTexture,We),Mt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Mt.setValue(D,"batchingColorTexture",H._colorsTexture,We));let hn=Y.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&xe.update(H,Y,mt),(en||Xe.receiveShadow!==H.receiveShadow)&&(Xe.receiveShadow=H.receiveShadow,Mt.setValue(D,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(qt.envMap.value=Ue,qt.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(qt.envMapIntensity.value=V.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=Xg()),en&&(Mt.setValue(D,"toneMappingExposure",M.toneMappingExposure),Xe.needsLights&&ln(qt,Wn),pe&&K.fog===!0&&de.refreshFogUniforms(qt,pe),de.refreshMaterialUniforms(qt,K,Q,se,v.state.transmissionRenderTarget[R.id]),xr.upload(D,Aa(Xe),qt,We)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(xr.upload(D,Aa(Xe),qt,We),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Mt.setValue(D,"center",H.center),Mt.setValue(D,"modelViewMatrix",H.modelViewMatrix),Mt.setValue(D,"normalMatrix",H.normalMatrix),Mt.setValue(D,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let tn=K.uniformsGroups;for(let mn=0,hs=tn.length;mn<hs;mn++){let Kn=tn[mn];me.update(Kn,mt),me.bind(Kn,mt)}}return mt}function ln(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Ca(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(R,V,Y){let K=le.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),le.get(R.texture).__webglTexture=V,le.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Y,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let Y=le.get(R);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0};let cs=D.createFramebuffer();this.setRenderTarget=function(R,V=0,Y=0){y=R,E=V,_=Y;let K=!0,H=null,pe=!1,Se=!1;if(R){let Ue=le.get(R);if(Ue.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Ue.__webglFramebuffer===void 0)We.setupRenderTarget(R);else if(Ue.__hasExternalTextures)We.rebindTextures(R,le.get(R.texture).__webglTexture,le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qe=R.depthTexture;if(Ue.__boundDepthTexture!==qe){if(qe!==null&&le.has(qe)&&(R.width!==qe.image.width||R.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(R)}}let nt=R.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Se=!0);let it=le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[V])?H=it[V][Y]:H=it[V],pe=!0):R.samples>0&&We.useMultisampledRTT(R)===!1?H=le.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?H=it[Y]:H=it,L.copy(R.viewport),O.copy(R.scissor),B=R.scissorTest}else L.copy(ze).multiplyScalar(Q).floor(),O.copy(Ke).multiplyScalar(Q).floor(),B=lt;if(Y!==0&&(H=cs),ie.bindFramebuffer(D.FRAMEBUFFER,H)&&K&&ie.drawBuffers(R,H),ie.viewport(L),ie.scissor(O),ie.setScissorTest(B),pe){let Ue=le.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ue.__webglTexture,Y)}else if(Se){let Ue=V;for(let nt=0;nt<R.textures.length;nt++){let it=le.get(R.textures[nt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+nt,it.__webglTexture,Y,Ue)}}else if(R!==null&&Y!==0){let Ue=le.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ue.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(R,V,Y,K,H,pe,Se,Be=0){if(!(R&&R.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue){ie.bindFramebuffer(D.FRAMEBUFFER,Ue);try{let nt=R.textures[Be],it=nt.format,qe=nt.type;if(!ce.textureFormatReadable(it)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(qe)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-K&&Y>=0&&Y<=R.height-H&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Be),D.readPixels(V,Y,K,H,Qe.convert(it),Qe.convert(qe),pe))}finally{let nt=y!==null?le.get(y).__webglFramebuffer:null;ie.bindFramebuffer(D.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(R,V,Y,K,H,pe,Se,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue)if(V>=0&&V<=R.width-K&&Y>=0&&Y<=R.height-H){ie.bindFramebuffer(D.FRAMEBUFFER,Ue);let nt=R.textures[Be],it=nt.format,qe=nt.type;if(!ce.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Be),D.readPixels(V,Y,K,H,Qe.convert(it),Qe.convert(qe),0);let bt=y!==null?le.get(y).__webglFramebuffer:null;ie.bindFramebuffer(D.FRAMEBUFFER,bt);let Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lu(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.deleteBuffer(ct),D.deleteSync(Bt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,Y=0){let K=Math.pow(2,-Y),H=Math.floor(R.image.width*K),pe=Math.floor(R.image.height*K),Se=V!==null?V.x:0,Be=V!==null?V.y:0;We.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Se,Be,H,pe),ie.unbindTexture()};let ls=D.createFramebuffer(),pi=D.createFramebuffer();this.copyTextureToTexture=function(R,V,Y=null,K=null,H=0,pe=null){pe===null&&(H!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=H,H=0):pe=0);let Se,Be,Ue,nt,it,qe,ct,bt,Bt,zt=R.isCompressedTexture?R.mipmaps[pe]:R.image;if(Y!==null)Se=Y.max.x-Y.min.x,Be=Y.max.y-Y.min.y,Ue=Y.isBox3?Y.max.z-Y.min.z:1,nt=Y.min.x,it=Y.min.y,qe=Y.isBox3?Y.min.z:0;else{let hn=Math.pow(2,-H);Se=Math.floor(zt.width*hn),Be=Math.floor(zt.height*hn),R.isDataArrayTexture?Ue=zt.depth:R.isData3DTexture?Ue=Math.floor(zt.depth*hn):Ue=1,nt=0,it=0,qe=0}K!==null?(ct=K.x,bt=K.y,Bt=K.z):(ct=0,bt=0,Bt=0);let wt=Qe.convert(V.format),Xe=Qe.convert(V.type),Dt;V.isData3DTexture?(We.setTexture3D(V,0),Dt=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(We.setTexture2DArray(V,0),Dt=D.TEXTURE_2D_ARRAY):(We.setTexture2D(V,0),Dt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let xt=D.getParameter(D.UNPACK_ROW_LENGTH),mt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Qt=D.getParameter(D.UNPACK_SKIP_PIXELS),en=D.getParameter(D.UNPACK_SKIP_ROWS),Wn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,zt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,zt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,nt),D.pixelStorei(D.UNPACK_SKIP_ROWS,it),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qe);let Mt=R.isDataArrayTexture||R.isData3DTexture,qt=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let hn=le.get(R),tn=le.get(V),mn=le.get(hn.__renderTarget),hs=le.get(tn.__renderTarget);ie.bindFramebuffer(D.READ_FRAMEBUFFER,mn.__webglFramebuffer),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,hs.__webglFramebuffer);for(let Kn=0;Kn<Ue;Kn++)Mt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(R).__webglTexture,H,qe+Kn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(V).__webglTexture,pe,Bt+Kn)),D.blitFramebuffer(nt,it,Se,Be,ct,bt,Se,Be,D.DEPTH_BUFFER_BIT,D.NEAREST);ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||le.has(R)){let hn=le.get(R),tn=le.get(V);ie.bindFramebuffer(D.READ_FRAMEBUFFER,ls),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,pi);for(let mn=0;mn<Ue;mn++)Mt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,H,qe+mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,H),qt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,pe,Bt+mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,pe),H!==0?D.blitFramebuffer(nt,it,Se,Be,ct,bt,Se,Be,D.COLOR_BUFFER_BIT,D.NEAREST):qt?D.copyTexSubImage3D(Dt,pe,ct,bt,Bt+mn,nt,it,Se,Be):D.copyTexSubImage2D(Dt,pe,ct,bt,nt,it,Se,Be);ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qt?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Dt,pe,ct,bt,Bt,Se,Be,Ue,wt,Xe,zt.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Dt,pe,ct,bt,Bt,Se,Be,Ue,wt,zt.data):D.texSubImage3D(Dt,pe,ct,bt,Bt,Se,Be,Ue,wt,Xe,zt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,ct,bt,Se,Be,wt,Xe,zt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,ct,bt,zt.width,zt.height,wt,zt.data):D.texSubImage2D(D.TEXTURE_2D,pe,ct,bt,Se,Be,wt,Xe,zt);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,en),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wn),pe===0&&V.generateMipmaps&&D.generateMipmap(Dt),ie.unbindTexture()},this.initRenderTarget=function(R){le.get(R).__webglFramebuffer===void 0&&We.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?We.setTextureCube(R,0):R.isData3DTexture?We.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?We.setTexture2DArray(R,0):We.setTexture2D(R,0),ie.unbindTexture()},this.resetState=function(){E=0,_=0,y=null,ie.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};function mf(i,e){let t=new kn(i,e,e,ns);return t.magFilter=Ht,t.minFilter=Zn,t.generateMipmaps=!0,t.needsUpdate=!0,t}var qg=mf(new Uint8Array(1),1);function xf(i,e){let t=new Map,n=e?512:896;for(let[,s,,r]of i)for(let a=2;a<r.length;a+=2){let o=r[a-2]*.01,c=r[a-1]*.01,l=r[a]*.01-o,h=r[a+1]*.01-c,f=Math.ceil(Math.hypot(l,h)/38),u=s*.5;for(let d=0;d<f;d++){let m=o+l*d/f,g=c+h*d/f,x=l/f,p=h/f,S=Math.min(m,m+x)-u-12,v=Math.max(m,m+x)+u+12,b=Math.min(g,g+p)-u-12,A=Math.max(g,g+p)+u+12;for(let M=Math.floor(S/2020);M<=Math.floor(v/2020);M++)for(let I=Math.floor(b/2020);I<=Math.floor(A/2020);I++){let E=M*32+I;t.has(E)||t.set(E,[]),t.get(E).push([m-M*2020,g-I*2020,x,p,u])}}}return(s,r,a)=>{let o=t.get(64*s+2*r);if(a!==.5||!o)return qg;let c=new Uint8Array(n*n),l=2020/n;for(let[h,f,u,d,m]of o){let g=m+11,x=1/Math.max(1e-4,u*u+d*d),p=Math.max(0,Math.floor((Math.min(h,h+u)-g)/l)),S=Math.min(n,(Math.max(h,h+u)+g)/l),v=Math.max(0,Math.floor((Math.min(f,f+d)-g)/l)),b=Math.min(n,(Math.max(f,f+d)+g)/l);for(let A=v;A<b;A++)for(let M=p;M<S;M++){let I=(M+.5)*l-h,E=(A+.5)*l-f,_=Math.min(1,Math.max(0,(u*I+d*E)*x)),y=I-u*_,w=E-d*_,U=Math.sqrt(y*y+w*w)-m,L=M+A*n;c[L]=Math.max(c[L],Math.min(255,Math.round((10-U)*18.2)))}}return mf(c,n)}}var eh=ci.clamp,Ds=ci.smoothstep;function vr(i,e,t=0){let n=i.length,s=Math.ceil(e*3),r=[],a=new Float64Array(n),o=0;for(let c=-s;c<=s;c++){let l=Math.exp(-.5*(c/e)**2);r.push(l),o+=l}for(let c=0;c<n;c++){let l=0;for(let h=-s;h<=s;h++)l+=r[h+s]*i[eh(c+h+t,0,n-1)];a[c]=l/o}return a}function gf(i,e,t,n,s){let r=Math.ceil(i*256),a=r+1,o=()=>new Float64Array(a),c=Array.from({length:a},(E,_)=>e(_/r*i)),l=vr(c.map(E=>E.x),2.7),h=vr(c.map(E=>E.z),2.7),f=vr(c.map(E=>E.y),5),u=o();for(let E=0;E<a;E++){let _=Math.max(0,E-4),y=Math.min(a-1,E+4),w=Math.atan2(l[_]-l[y],h[_]-h[y]),U=E?u[E-1]:w;u[E]=U+Math.atan2(Math.sin(w-U),Math.cos(w-U))}let d=vr(u,14,4),m=o(),g=o(),x=o(),p=new Map,S=(E,_)=>Math.floor(E/40)*2048+Math.floor(_/40);function v(E,_,y,w){let U=S(E,_);p.has(U)||p.set(U,[]),p.get(U).push(E,_,y,w)}for(let[E,_,y,,w]of t)y>=9&&v(E,_,w+2,s(E,_)*1e3+y*1.07);for(let E of n){let _=1/0,y=-1/0,w=1/0,U=-1/0;for(let B=1;B<E.length;B+=2)_=Math.min(_,E[B]),y=Math.max(y,E[B]),w=Math.min(w,E[B+1]),U=Math.max(U,E[B+1]);let L=(_+y)*.5,O=(w+U)*.5;v(L,O,Math.min(34,Math.hypot(_-y,U-w)*.5),s(L,O)*1e3+E[0]*1.08+3.6)}let b=o();for(let E=0;E<a;E++)b[E]=Ds(Math.abs(d[Math.min(a-1,E+16)]-d[Math.max(0,E-16)]),.14,1.46);let A=vr(b,15,5);for(let E=0;E<a;E++){let _=E/r*i,y=(Q,we,ke)=>Ds(_,Q-ke,Q)*(1-Ds(_,we,we+ke)),w=y(12.94,13.45,.56),U=y(18.38,18.74,.49),L=y(21.39,21.83,.45),O=y(5.41,5.68,.27),B=Ds(_,25.91,26.15),G=w+U+L;d[E]+=.034*Math.sin(_*2.72)-.21*w+.32*U-.284*L-.119*O-.047*B;let ee=1-Ds(_,.03,.52);m[E]=.235-.054*ee+.113*A[E]+.013*Math.cos(_*3.8)+.053*G-.018*O-.021*B,g[E]=.094+.022*ee+.033*A[E]+.006*Math.cos(_*2.3)+.036*G-.013*O-.021*B;let z=Math.sin(d[E])*g[E]*1e3*Math.cos(m[E]),se=Math.cos(d[E])*g[E]*1e3*Math.cos(m[E]);for(let Q of[1,.79,.59]){let we=(l[E]+16.16)*1e3+z*Q,ke=(h[E]+16.16)*1e3+se*Q,ze=s(we,ke)*1e3+5,Ke=S(we,ke);for(let lt=-1;lt<=1;lt++)for(let W=-1;W<=1;W++){let te=p.get(Ke+2048*lt+W);if(te)for(let fe=0;fe<te.length;fe+=4){if(te[fe+3]<ze)continue;let Ae=te[fe]-we,Ie=te[fe+1]-ke,je=te[fe+2],Ee=1-Ds(Ae*Ae+Ie*Ie,je*je,(je+9)**2);ze=Math.max(ze,f[E]*1e3+(te[fe+3]+2-f[E]*1e3)*Ee)}}x[E]=Math.max(x[E],(ze*.001-f[E])/Q-Math.sin(m[E])*g[E])}}let M=o();for(let E=0;E<a;E++)for(let _=-24;_<=24;_++){let y=x[eh(E+_,0,a-1)]*(1-Ds(Math.abs(_),4,24));M[E]=Math.max(M[E],y)}let I=vr(M,6,2);return(E,_)=>{let y=eh(E/i*r,0,r),w=Math.min(r-1,Math.floor(y)),U=y-w,L=Q=>Q[w]+U*(Q[w+1]-Q[w]),O=L(m),B=L(g),G=B*Math.cos(O),ee=B*Math.sin(O)+Math.min(.026,L(I)),z=e(E),se=_?.48:.78;return z.x+=(L(l)-z.x)*se,z.z+=(L(h)-z.z)*se,z.y=L(f),{center:z,yaw:L(d),pitch:Math.atan2(ee,G)+(_?.023:0),dist:Math.hypot(G,ee)*(_?1.09:1)}}}var hi=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),li=(i,e,t)=>i+(e-i)*t,It=Math.PI*2,da=$,Xt=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296);function En(i,e){let t=Math.imul(i*97|0,1597334677)^Math.imul(e*89|0,3812015801);return t=Math.imul(t^t>>>16,569420461),(t^t>>>15)>>>0}var th=new Map;function Mc(i){if(typeof i!="number")return i;if(!th.has(i)){let e=new Je(i);th.set(i,[e.r,e.g,e.b])}return th.get(i)}var Vt=(i,e)=>Mc(i).map(t=>t*e),Sc=(i,e,t)=>{let n=Mc(e);return Mc(i).map((s,r)=>li(s,n[r],t))};var Ls=[0,1,0],on=(i,e,t=1)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],pa=(i,e,t)=>[li(i[0],e[0],t),li(i[1],e[1],t),li(i[2],e[2],t)];function ss(i,e,t){let n=e[0]-i[0],s=e[1]-i[1],r=e[2]-i[2],a=t[0]-i[0],o=t[1]-i[1],c=t[2]-i[2],l=s*c-r*o,h=r*a-n*c,f=n*o-s*a,u=Math.hypot(l,h,f)||1;return[l/u,h/u,f/u]}var Ot=class{constructor(){this.pos=[],this.uv=[],this.no=[],this.rgb=[],this.index=[]}vert(e,t,n,s){let r=this.pos.length/3;return this.pos.push(...e),this.uv.push(...t),this.no.push(...s),this.rgb.push(...Mc(n)),r}face(e,t,n,s,r,a=[0,0,1,1],o=null,c=null){let l=o||ss(e,t,n),[h,f,u,d]=a,m=this.vert(e,[h,f],c?c[0]:r,l);this.vert(t,[u,f],c?c[1]:r,l),this.vert(n,[u,d],c?c[2]:r,l),this.index.push(m,m+1,m+2),s&&(this.vert(s,[h,d],c?c[3]:r,l),this.index.push(m,m+2,m+3))}box(e,t,n,s,r,a,o,c=1,l=0,h=!1,f=[0,0,1,1],u=null){let d=c*s*.5,m=l*s*.5,g=-l*a*.5,x=c*a*.5,p=[e-d-g,t,n-m-x],S=[e+d-g,t,n+m-x],v=[e+d+g,t,n+m+x],b=[e-d+g,t,n-m+x],A=[p[0],t+r,p[2]],M=[S[0],t+r,S[2]],I=[v[0],t+r,v[2]],E=[b[0],t+r,b[2]];this.face(S,p,A,M,o,f,[l,0,-c]),this.face(v,S,M,I,o,f,[c,0,l]),this.face(b,v,I,E,o,f,[-l,0,c]),this.face(p,b,E,A,o,f,[-c,0,-l]),this.face(A,E,I,M,u||o,f,Ls),h&&this.face(p,S,v,b,Vt(o,.6),f,[0,-1,0])}beam(e,t,n,s,r,a=5,o=[0,0,1,1]){let c=new da(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),l=new da().crossVectors(c,Math.abs(c.z)<.93?new da(0,0,1):new da(1,0,0)).normalize(),h=new da().crossVectors(c,l),f=(m,g,x)=>[g[0]+x*(l.x*Math.cos(m)+h.x*Math.sin(m)),g[1]+x*(l.y*Math.cos(m)+h.y*Math.sin(m)),g[2]+x*(l.z*Math.cos(m)+h.z*Math.sin(m))],u=f(0,e,n),d=f(0,t,s);for(let m=1;m<=a;m++){let g=It*m/a,x=f(g,e,n),p=f(g,t,s);this.face(u,x,p,d,r,o),u=x,d=p}}geometry(e=!0){let t=new zn;if(e)for(let n=0;n<this.pos.length;n+=3)this.pos[n]=this.pos[n]*.001-16.16,this.pos[n+1]*=.001,this.pos[n+2]=this.pos[n+2]*.001-16.16;return t.setAttribute("position",new jt(this.pos,3)),t.setAttribute("normal",new jt(this.no,3)),t.setAttribute("uv",new jt(this.uv,2)),t.setAttribute("color",new jt(this.rgb,3)),t.setIndex(this.index),t}finish(e,t,n=!0,s=!0){if(!this.index.length)return;let r=new sn(this.geometry(),t);return r.castShadow=n,r.receiveShadow=s,e.add(r),r}};function _r(i){i.removeFromParent(),i.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry&&!e.userData.shared&&e.geometry.dispose()})}var Jn=320,yr,Dn=(i,e=.018,t=.018,n=.982,s=.982)=>[(i%4+e)*.25,(3-(i>>2)+t)*.25,(i%4+n)*.25,(3-(i>>2)+s)*.25];function Yg(){if(yr)return yr;let i=document.createElement("canvas");i.width=i.height=4*Jn;let e=i.getContext("2d"),t=Xt(411),n=Array.from({length:256},(c,l)=>"rgb("+l+","+l+","+l+")"),s=c=>n[hi(c,0,255)|0],r=(c,l,h,f,u,d)=>{e.lineWidth=u,e.strokeStyle=s(d),e.beginPath(),e.moveTo(c,l),e.lineTo(h,f),e.stroke()},a=(c,l,h,f,u,d)=>{e.fillStyle=s(d),e.beginPath(),e.ellipse(c,l,h,f,u,0,It),e.fill()};function o(c,l){e.save(),e.translate(c%4*Jn,(c>>2)*Jn),e.beginPath(),e.rect(3,3,Jn-6,Jn-6),e.clip(),l(),e.restore()}for(let c of[0,1,2,3,4,8,9,10,12,15])o(c,()=>{let l=c===4,h=c===8,f=c===9,u=c>=10,d=l?70:u?47:h?30:35;e.translate(160,160);let m=[];for(let g=0;g<d;g++){let x=g*2.39996+t()*.8,p=Math.sqrt((g+t())/d),S=Math.cos(x)*p*(l?126:114),v=Math.sin(x)*p*119,b=.63*Math.sqrt(1-p*p)+.37*t(),A=(u?23:26)*(t()*.69+.68);m.push([S,v,A,b]);let M=S*.51+t()*30-15,I=(v+99)*.44;r(0,94,M,I,t()*2.6+1.17,95),r(M,I,S,v,1.6,134)}m.sort((g,x)=>g[3]-x[3]);for(let[g,x,p,S]of m){let v=141+67*S;h||a(g,x,p*.48,p*.41,0,v*.69);let b=l?50:u?32:h?41:65;for(let A=0;A<b;A++){let M=t()*It,I=Math.sqrt(t()),E=Math.cos(M)*I,_=Math.sin(M)*I,y=v+t()*110-26*I-42*_-18*E-28,w=(l?4.65:h?10:f?8.6:6.12)*(.52+t()*.95),U=w*(h?.219:f?.41:.26+t()*.34),L=h?1.29-E*.89+t()*.64:M+t()-.5,O=g+E*p,B=x+_*p;a(O,B,w,U,L,y),A%4===0&&a(O,B,w*.88,U*.29,L,y*1.28),c===12&&A%7===0&&S>.38&&(e.fillStyle=t()<.65?"#ff947b":"#ffcd6a",e.beginPath(),e.arc(O+2,B-3,4.6+t()*3.3,0,It),e.fill())}}});o(5,()=>{e.translate(160,0),r(0,320,0,7,8,171);for(let c=0;c<59;c++){let l=(c+t()*.47)/59;for(let h of[-1,1]){if(t()<.054)continue;let f=312-l*297+t()*2.45,u=h*(33+110*Math.pow(Math.sin(Math.PI*l),.62))*(.76+t()*.28),d=Math.min(f-7,21+39*l+t()*23),m=(t()-.6)*23,g=145+t()*111,x=u*(.84+t()*.15);e.beginPath(),e.moveTo(0,f+3.1),e.quadraticCurveTo(u*.66,f-d*.45+m,x,f-d),e.quadraticCurveTo(u*.56,f-d*.46+m-5.5,0,f-2.7),e.fillStyle=s(g),e.fill(),e.beginPath(),e.moveTo(0,f),e.quadraticCurveTo(u*.61,f-d*.46+m-3,x,f-d),e.strokeStyle=s(g*.63),e.lineWidth=1.3,e.stroke()}}r(0,320,0,16,3,238)}),o(6,()=>{e.translate(160,0),r(0,Jn,0,4,8,110);for(let c=0;c<49;c++)for(let l of[-1,1]){let h=Jn-22-c*5.8,f=l*(125-c*1.9)*(.72+t()*.38);r(0,h,f,h-23,4,130);for(let u=0;u<50;u++){let d=t();r(f*d,h-d*23,f*d+l*(3+t()*15),h-d*23-t()*17,2+t()*4,133+t()*118)}}}),o(13,()=>{r(160,319,160,168,10,184);for(let c=0;c<43;c++){let l=-1.62+c*.077,h=128+t()*20-13*Math.abs(l),f=(d,m)=>[160+Math.sin(d)*m,164-Math.cos(d)*m],u=f(l,h);e.fillStyle=s(134+t()*103),e.beginPath(),e.moveTo(160,178);for(let d of[f(l-.053,h*.74),u,f(l+.05,h*.64)])e.lineTo(...d);e.fill(),r(160,175,...u,1.73,241),t()<.38&&r(...u,u[0]+Math.sin(l)*6,u[1]+17+t()*21,1.8,158)}});for(let c of[7,14])o(c,()=>{e.fillStyle=s(212),e.fillRect(0,0,Jn,Jn);for(let l=0;l<2700;l++){let h=t()*Jn,f=t()*Jn;r(h,f,h+t()*9-4,f+4+t()*24,1+t()*5,161+t()*91)}if(c===14)for(let l=0;l<18;l++){let h=Jn*l/18;for(let f=0;f<13;f++){let u=f*25,d=4*Math.sin(f*.41+l);r(u,h+d,u+26,h+d+2,4,111+t()*42),r(u,h+d+3,u+24,h+d+5,2,240)}}});return o(11,()=>{for(let c=0;c<157;c++){let l=(t()-.5)*2,h=160+l*(52+t()*92),f=19+l*l*144+t()*113,u=160+l*62,d=269-t()*104;if(e.beginPath(),e.moveTo(u,319),e.quadraticCurveTo(u,d,h,f),e.quadraticCurveTo(u+6+t()*4,d,u+4,319),e.fillStyle=s(117+t()*127),e.fill(),c%4===0)for(let m=0;m<8;m++)a(h-l*m*2.4,f+3*m,6,1.85,-1.57+l*.7+(m%2-.5)*.81,200+t()*54)}}),yr=new ri(i),yr.colorSpace=dn,yr.anisotropy=4,yr}function ma(i,e=!1,t=!1){let n=new wn({map:Yg(),side:Ft,alphaTest:.32,alphaToCoverage:!0,vertexColors:!0});return n.shadowSide=Ft,n.customProgramCacheKey=()=>e?"understory":t?"hillside":"canopy",n.onBeforeCompile=s=>{s.uniforms.gust=i,s.vertexShader=`uniform vec2 gust;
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
        `).replace("#include <normal_fragment_begin>",rt.normal_fragment_begin.replace("normal *= faceDirection;","")).replace("#include <lights_lambert_pars_fragment>",rt.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
                float trans=pow(max(0.,dot(-directLight.direction,geometryViewDir)),4.);
                float rim=max(0.,dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
                vec3 scattering=vec3(1.13,1.,.56)*(.091+.29*trans)*(1.-dotNL*.75);
                vec3 irradiance = directLight.color*(dotNL+blade*scattering);
                reflectedLight.directSpecular+=directLight.color*(.009*blade*pow(rim,21.)*dotNL);
            `)).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*blade*${e?".274":".087"};
            #include <opaque_fragment>`)},n}var ui={value:new ut},Zg,$g;function nh(){return $g??=ma(ui)}function vf(i){return Zg??=[ih(0,517,i),nh()]}function ih(i,e,t){let n=new Ot,s=Xt(e),r=!t&&e%3===0,a=t?1.237:.854,o=t?.07:s()*.39+.095,c=m=>[o*m*(.23+.77*m),a*m,-.1*Math.sin(m*3.1)],l=[.39,.31,.238],h=Dn(14,.056,.06,.944,.94);if(t){let m=t.attributes.position;for(let g=0;g<504;g+=3){let x=[],p=[];for(let b=g;b<g+3;b++){let A=m.getY(b)/a,M=c(A),I=1.31+.62*(1-A)**6+.84*A**8;x.push([M[0]+m.getX(b)*I,M[1],M[2]+m.getZ(b)*I]);let E=Math.floor(g/84),_=Math.atan2(m.getZ(b),m.getX(b));p.push([.625+Math.sin(_*2+.4)*.105,.024+.201*hi(A*6-E)])}let S=ss(...x),v=n.pos.length/3;x.forEach((b,A)=>n.vert(b,p[A],l,S)),n.index.push(v,v+1,v+2)}}else{let m=[7,4,2,1][i],g=x=>(r?.045:.065)+.064*(1-x)**7+.019*x**6;for(let x=0;x<m;x++){let p=x/m,S=(x+1)/m;n.beam(c(x?p:-.03),c(S),g(p),g(S),l,i===0?8:5,h)}}let f=c(1);i<2&&(n.beam(c(.914),c(.967),.075,.123,[.184,.112,.053],8,h),n.beam(c(.967),f,.13,.084,[.224,.137,.076],8,h));let u=(r?[37,24,16,10]:[43,28,18,10])[i],d=[7,4,3,2][i];for(let m=0;m<u;m++){let g=(m+s()*.65)/u,x=m*2.39996+s()*.35,p=g>.808,S=(r?.76:1)*(.83+.33*s())*(p?.68:1),v=S*(t?.279:.215),b=(r?.264:.157)*(.78+.49*s())*(i>1?1.34:1),A=[-Math.sin(x),0,Math.cos(x)],M=1.35-g*2.07+.315*s(),I=(r?.69:1.38)*(.76+s()*.49+.23*g),E=s()-.5,_=p?[1.13,.618,.467]:g>.706?[.99,.945,.78]:[.83+s()*.28,1,.82+s()*.55],y=(1.13-.46*g)*(.68+.59*s());for(let w=0;w<=d;w++){let U=w/d,L=M-I*U,O=(Math.sin(M)-Math.sin(L))*S/I,B=(Math.cos(L)-Math.cos(M))*v/I,G=on([f[0]+Math.cos(x)*O,f[1]+B-g*.025,f[2]+Math.sin(x)*O],A,E*U*U*.28),ee=Vt(_,y*(.42+U*.86+.29*Math.sin(U*3)));for(let z of[-1,0,1]){let se=on(G,A,b*z);se[1]-=Math.abs(z)*(.022+.012*U+z*.048*E*U);let Q=on([-Math.sin(L)*Math.cos(x),Math.cos(L)*1.88+.27,-Math.sin(L)*Math.sin(x)],A,.4*z+E*U),we=Dn(r?13:5),ke=li(we[0],we[2],.5+.5*z),ze=n.vert(se,[ke,li(we[1],we[3],U)],z?Vt(ee,.82):ee,Q);w&&z!==-1&&n.index.push(ze-4,ze-3,ze,ze-4,ze,ze-1)}}}return n.geometry(!1)}var ga=new Map,_f,wc=i=>[ga.get(i),_f[i]],Jg=new Bi({vertexColors:!0,roughness:.62,metalness:.075,side:Ft,envMapIntensity:.31}),Kg=new wn({vertexColors:!0,side:Ft}),xa=new kt;function jg(){let i=new Ot;i.box(0,.037,0,1.53,.185,1.53,4338987);for(let e of[-1,1])i.box(0,.179,e*.764,1.61,.066,.078,6709850),i.box(e*.764,.179,0,.078,.066,1.45,6709850);for(let e=0;e<32;e++){let t=e*It/32,n=(e+1)*It/32,s=(a,o,c)=>[Math.cos(a)*o,c,Math.sin(a)*o],r=.728/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));for(let a of[.468,.664])i.face(s(t,a+.032,.24),s(t,a-.032,.24),s(n,a-.032,.24),s(n,a+.032,.24),5459527,void 0,[0,1,0]);i.face(s(t-.042,.48,.233),s(t+.042,.48,.233),s(t+.042,r,.233),s(t-.042,r,.233),7169111,void 0,[0,1,0])}return i.geometry(!1)}function yf(i){ga.set("Street grate",jg()),_f=i.growth,delete i.growth;let e=new Je;for(let[t,[n,s]]of Object.entries(i)){let r=new zn,a=[],o=[];for(let c=0;c<s.length;c+=4){e.setHex(s[c+3]);for(let l=0;l<3;l++){let h=s[c+l]*3,f=n[h+2]*.001;t==="Date crown"&&(c>=672?f=1.237+(f-1.237)*.285:f*=1.237/1.256),a.push(n[h]*.001,f,-n[h+1]*.001),t==="Date crown"&&c>=672?o.push(e.r*.63,e.g*.66,e.b*.86):o.push(e.r,e.g,e.b)}}r.setAttribute("position",new jt(a,3)),r.setAttribute("color",new jt(o,3)),r.computeVertexNormals(),ga.set(t,r)}}function fn(i,e,t,n,s,r=0,a=1,o=a,c=a){let l=i.userData.placements??=new Map;l.has(e)||l.set(e,[]),l.get(e).push([t,n,s,r,a,o,c])}function br(i){if(i.userData.placements){for(let[e,t]of i.userData.placements){let n=["Date crown","Wild oat","Agave"].includes(e),[s,r]=e==="Date crown"?vf(ga.get(e)):[ga.get(e),n?Kg:Jg],a=new si(s,r,t.length);a.name=e;let o=0;for(let[c,l,h,f,u,d,m]of t)xa.position.set(c*.001-16.16,l*.001,h*.001-16.16),xa.rotation.set(0,f,0),xa.scale.set(u*.001,d*.001,m*.001),xa.updateMatrix(),e==="Date crown"&&a.setColorAt(o,new Je([8886114,8228196,7637588,8755049][En(c,h)%4])),a.setMatrixAt(o++,xa.matrix);a.castShadow=e!=="Wild oat",a.receiveShadow=!0,i.add(a)}delete i.userData.placements}}function bf(i,e){let t=new yn,n=(s,r,a,o=0,c=1,l=c,h=c,f=0)=>fn(t,s,r,e(r,a)*1e3+f,a,o,c,l,h);n("Campanile",22197.7,8594.6,.074),n("PostHall",22207,8599,Math.PI+.074),n("Nave",17423.1,27133.5,.044,1,1,1,1.35),n("Basilica",17433.4,27151.1,.044);for(let s=0;s<34;s++)n("Arcade",22223+s*3.91,8564-s*.39,.099);for(let s=0;s<10;s++){let r=27182+s*9;for(let a of[-1,1])n("Date crown",17340+a*15,r,s,3.35,10+Math.sin(s*5+a)*1.8,3.35)}return br(t),i.add(t),t}function Mf(i,e,t){let n=(s,r,a,o,c,l=c,h=c,f=0)=>fn(e,s,r,t(r,a)*1e3+f,a,o,c,l,h);for(let[s,r,a,o]of i.props)s===4&&n("Lantern",r,a,o,1,1,1,.14),s===5&&n("Slat bench",r,a,o,1,1,1,.12);for(let[s,r,a,o,c,l,h,f,u,d]of i.stripes){let m=Xt(En(s,r)),g=(p,S,v,b,A,M=A,I=A,E=0)=>n(p,s+S*a-v*o,r+S*o+v*a,b,A,M,I,E),x=-Math.atan2(o,a);if(h===1&&c>14)for(let p of[-1,1])g("Inlet",c*.61,p*(f*.5-.34),x+Math.PI/2,1,1,1,.074);if(h===3&&l===0&&c>5&&g("Trail board",4,f*.5+1.16,x+Math.PI/2,1),h===1&&c>13&&d&2){let p=r>26500,S=p||s>21200&&s<23200&&r<9100,v=m()>.5?1:-1;if(m()>.4&&g("Hydrant",c*.48,v*(f/2+.44),x,.9,1,.9,.15),S&&c>21)for(let b of[-1,1])for(let A=7;A<c-5;A+=13.9){if(m()<.21)continue;let M=b*(f/2+1.18);if(p&&d&32&&m()>.14){let I=3.17+m()*1.08;g("Date crown",A,M,m()*6.28,I,7.5+m()*5.5,I),g("Street grate",A,M,x,1)}else g("Planter",A,M,x,1.48,1.02,1.39,.21),g("Agave",A,M,m()*6.28,.67,.71,.71,.63)}}if(h===3||h===2)for(let p of[-1,1]){let S=f*.5+(h===3?1.1:.5);for(let v=m()*2;v<c;v+=.75+m()*2.55){let b=p*(S+m()**2*2.9),A=.28+m()*.54;g("Wild oat",v,b,m()*6.28,A,A*.9,A),m()<.091&&g("Agave",v,b+p*.85,m()*6.28,A*1.07)}}}br(e)}function Qg(){let i=new Ot;for(let e=0;e<3;e++){let t=2.39996*e,n=Math.cos(t),s=Math.sin(t),r=(c,l)=>[c*n+.34*l*s,l-.22,-c*s+.34*l*n],a=i.pos.length/3,o=Dn(e===1?4:1+e);for(let[c,l]of[[-1,0],[1,0],[1,1],[-1,1]]){let h=r(c,l*1.2);i.vert(h,[o[c+1],o[2*l+1]],Vt(16777215,l?1.15:.22),[h[0]*.8,.15+l,h[2]*.8])}i.index.push(a,a+1,a+2,a,a+2,a+3)}return i.geometry(!1)}var Sf=[7435849,7501900,8620124,5860419,5857602,8288851,6057288];function wf(i,e,t,n){let s=Qg(),r=ma(ui,!1,!0),a=wc("Shale")[0],o=new Bi({vertexColors:!0,roughness:.91,side:Ft}),c=new kt,l=new Je,h=new Map,f=(x,p,S,v,b,A)=>{let M=Math.floor(x/505)*512+Math.floor(p/505);h.has(M)||h.set(M,[[],[]]),h.get(M)[+A].push(x*.001-16.16,t(x,p),p*.001-16.16,S*.001,v*.001,S*.001*(.52+.51*b()),b()*It,A?15722460:Sf[Math.floor(b()*Sf.length)],.72+b()*.66)};for(let x of e){if(x.n!==2020)continue;let p=x.r,S=p+1,v=x.n/p,b=x.heights,A=Xt(En(x.x,x.z));for(let M=1;M<p;M++)for(let I=1;I<p;I++){let E=I+M*S,_=(b[E+1]-b[E-1])/(64*v),y=(b[E+S]-b[E-S])/(64*v),w=_*_+y*y;if(w<.039||b[E]<710)continue;let U=x.x+v*(I+A()-.5),L=x.z+v*(M+A()-.5),O=Math.sin(.023*U-.011*L+Math.sin(.044*L))*.19+Math.sin(.061*L+.027*U)*.13+y*.4;if(A()>(Math.min(.84,w*3)+O)*(n?.63:.84))continue;let B=w>.5&&A()<.24,G=B?1:2+Math.floor(A()*4);for(let ee=0;ee<G;ee++){let z=A()*It,se=ee?1+A()*4:0,Q=B?.81+A()*1.56:.84+A()**1.5*2.12;f(U+Math.cos(z)*se,L+Math.sin(z)*se,Q,Q*(B?.55+A()*.38:.52+A()*.56),A,B)}}}let u=[];for(let[x,p]of h)for(let S=0;S<2;S++){let v=p[S];if(!v.length)continue;let b=new si(S?a:s,S?o:r,v.length/9);for(let A=0;A<v.length;A+=9)c.position.fromArray(v,A),c.scale.fromArray(v,A+3),c.rotation.y=v[A+6],c.updateMatrix(),b.setMatrixAt(A/9,c.matrix),b.setColorAt(A/9,l.setHex(v[A+7]).multiplyScalar(v[A+8]));b.computeBoundingSphere(),b.receiveShadow=!0,b.matrixAutoUpdate=!1,i.add(b),u.push(b)}let d=-100,m=0,g=0;return(x,p)=>{if(!(Math.abs(d-x.x)+Math.abs(m-x.z)<.08&&Math.abs(g-p)<.1)){d=x.x,m=x.z,g=p;for(let S of u){let v=S.boundingSphere;S.visible=p<1.45&&v.center.distanceToSquared(x)<(v.radius+2.35)**2}}}}var Mr=Math.PI/180,e1=Date.UTC(2027,1,21,14,30);function Tf(i,e,t,n){let s=((1377+i)*360/8192-180)*Mr,r=Math.atan(Math.sinh(Math.PI*(1-(3258+e)/4096))),a=(e1+t*1e3)/864e5-10957.5,o=(357.529+.98560028*a)*Mr,c=(280.459+.98564736*a+1.915*Math.sin(o)+.02*Math.sin(2*o))*Mr,l=(23.439-36e-8*a)*Mr,h=Math.atan2(Math.cos(l)*Math.sin(c),Math.cos(c)),f=Math.asin(Math.sin(l)*Math.sin(c)),u=(280.46061837+360.98564736629*a)*Mr+s-h,d=Math.cos(f)*Math.cos(u),m=Math.sin(f);return n.set(-Math.cos(f)*Math.sin(u),d*Math.cos(r)+m*Math.sin(r),d*Math.sin(r)-m*Math.cos(r)).normalize(),Math.asin(n.y)/Mr}function Af(i){let e=Math.floor(i/60)+390;return(Math.floor(e/60)%12||12)+":"+String(e%60).padStart(2,"0")+(e>=720?" PM":" AM")}var Cf,Rf;function Ef(i,e,t,n,s,r,a,o){let c=document.createElement("canvas");c.width=e,c.height=t;let l=c.getContext("2d",{alpha:!1});l.scale(e/r,t/a),l.translate(-n,-s),l.lineCap=l.lineJoin="round";let h=new Path2D;for(let u of i){h.moveTo(...u[0]);for(let d of u)h.lineTo(...d);o&&(h.lineTo(u[u.length-1][0],s+a+1e4),h.lineTo(u[0][0],s+a+1e4),h.closePath(),l.fillStyle="white",l.fill(h))}if(o){l.clip(h);for(let u=18;u>0;u--)l.lineWidth=u*u*2.46,l.strokeStyle="rgb("+[128+Math.floor(127*u/18),0,0].join(",")+")",l.stroke(h)}else for(let u=27;u>=1;u--)l.lineWidth=u*2.5,l.strokeStyle="rgb("+[255-8*(u-1),0,0].join(",")+")",l.stroke(h);let f=new ri(c);return f.flipY=!1,f}function If({coast:i,river:e}){Cf=Ef([i],2048,1024,-1e4,11e3,48e3,24e3,!0),Rf=Ef(e,1024,4096,15400,9e3,3100,19300,!1)}function Tc(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.channelMap={value:e?Cf:Rf},s.uniforms.breeze=ui,s.fragmentShader=`uniform sampler2D channelMap; uniform vec2 breeze;
`+s.fragmentShader,e||(s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
if(k==11.&&side>.014)gl_FragColor.a=.075+.22*(1.-side/.044);`))},i.customProgramCacheKey=()=>n+"wet"+e,i}var fi;function va(){if(fi)return fi;let i=Xt(5248),e=512,t=new Uint8Array(e*e*4),n=new Float32Array(e*e);for(let s=0;s<4;s++){n.fill(0);let r=0;for(let a=[3,5,7,9][s];a<=9;a++){let o=1<<a,c=o/e,l=2**(-.52*a);r+=l;let h=new Float32Array(o*o);for(let f=0;f<h.length;f++)h[f]=i();for(let f=0;f<e;f++)for(let u=0;u<e;u++){let d=u*c|0,m=f*c|0,g=(d+1)%o,x=u*c-d,p=f*c-m,S=m*o,v=(m+1)%o*o;n[f*e+u]+=l*li(li(h[S+d],h[S+g],x),li(h[v+d],h[v+g],x),p)}}for(let a=0;a<n.length;a++)t[a*4+s]=Math.round(n[a]/r*255)}return fi=new kn(t,e,e),fi.wrapS=fi.wrapT=er,fi.generateMipmaps=!0,fi.minFilter=Zn,fi.magFilter=Ht,fi.needsUpdate=!0,fi.anisotropy=4,fi}var t1=`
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
`;function Sr(i,e,t,n="",s=!1){return i.customProgramCacheKey=()=>t+n+e,i.onBeforeCompile=r=>{r.uniforms.grain={value:va()};let a="varying vec2 local; varying vec3 globalPos; "+(s?"varying vec4 data;":"")+`
`;r.vertexShader=(s?`attribute vec4 details;
`:"")+a+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=uv; globalPos=position; `+(s?"data=details;":"")+`
`),r.fragmentShader=t1+(s?`varying vec4 data;
`:"")+e+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t+`
`).replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)},i}var sh=()=>new wn({vertexColors:!0,side:Ft});function Pf(){return Sr(sh(),"",`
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
    `,"outgoingLight+=glow*pane;",!0)}function Df(){return Sr(sh(),"",`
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
    `,!0)}var rs=()=>Sr(sh(),"",`
    vec4 noise=texture2D(grain,globalPos.xz*100.+vec2(globalPos.y*27.,-globalPos.y*70.));
    diffuseColor.rgb*=.91+.12*noise.g+.06*noise.a;
`);function n1(i){let e=new Ot,t=Xt(20314+701*i),n=i===1,s=i===3,r=n?8:s?12:10;for(let a=0;a<r;a++){let o=a*2.39996+t()*.41,c=Math.sin(o),l=Math.cos(o),h=a/r,f=c*h*(n?.56:.66),u=l*h*(n?.56:.66),d=n?.47+.24*t():.54+.23*t(),m=(s?1.18:.97)+t()*(s?.09:.42)-h*(s?.12:.41),g=n?.37:.26,x=Dn(n?11:s&&a%4===1?12:i===2?10:t()*4|0),p=1.16+.54*t(),S=e.pos.length/3;for(let[v,b]of[[-1,0],[1,0],[1,1],[-1,1]]){let A=d*v*(b?.87:1),M=[f+l*A+c*g*b,b?m:-.18,u-c*A+l*g*b];e.vert(M,[v<0?x[0]:x[2],b?x[3]:x[1]],Vt(16777215,b?p:.27),[M[0],b?1.59:.24,M[2]])}e.index.push(S,S+1,S+2,S,S+2,S+3)}for(let a=0;a<(n?6:4);a++){let o=a*2.4+t()*.73,c=Math.cos(o),l=Math.sin(o),h=.71+t()*.44,f=.18+t()*.29,u=(d,m)=>[c*h+l*d,m,l*h-c*d];e.face(u(-.21,-.11),u(.21,-.11),u(.31,f),u(-.31,f),Vt(16777215,.93),Dn(11),[c,1.57,l])}return e.geometry(!1)}var Lf=[[7837508,7047752,9410891,7899471,6386754,9673056],[13941888,13545326,11377252,12034921,13806964,12560254],[9341014,6648149,8885864,7569475],[6781250,7438917,6191178,7440721,8683075,7831881]];function Uf({walls:i,beds:e},t,n,s){let r=new Map,a=new Set,o=[0,1,2,3].map(n1),c=rs(),l=ma(ui,!0),h=(S,v)=>{let b=Math.floor(S/95),A=Math.floor(v/95),M=b*4096+A;return r.has(M)||r.set(M,{x:b*95+47.5,z:A*95+47.5,w:[],b:[]}),r.get(M)};for(let S of i)h(S[0],S[1]).w.push(S);for(let S=0;S<e.length;S+=4)h(e[S]*.1,e[S+1]*.1).b.push(S);let f=new kt,u=new Je;function d(S){let v=S.group=new yn,b=[0,0,0,0],A=[0,0,0,0];for(let E of S.b)b[e[E+3]]+=e[E+3]===3?1:3;let M=o.map((E,_)=>b[_]?new si(E,l,b[_]):null);for(let E of S.b){let _=e[E]*.1,y=e[E+1]*.1,w=e[E+3],U=e[E+2]*.1,L=Xt(En(_,y)),O=M[w],B=w===3?1:L()<.68?3:1;for(let G=0;G<B;G++){let ee=G?U*(.43+L()*.47):U,z=_+(G?L()*2.5-1.25:0),se=y+(G?L()*2.5-1.25:0),Q=n(z,se),we=w===3?1.12:w===1?.81:w===0?.91:1.01;if(f.position.set(z*.001-16.16,Q,se*.001-16.16),f.scale.set(.001*ee*(w===3?1.21:1.04),.001*ee*we*(.71+L()*.49),.001*ee*.93),f.rotation.y=L()*It,f.updateMatrix(),O.setMatrixAt(A[w],f.matrix),O.setColorAt(A[w]++,u.setHex(Lf[w][Math.floor(L()*Lf[w].length)]).multiplyScalar(.87+.49*L())),G===0&&L()<.107){let ke=ee*.52;fn(v,w===1?"Shale":"Agave",z+.49,Q*1e3,se+.47,L()*It,ke,w===1?.33*ke:ke*.91,ke*.87)}}}M.forEach((E,_)=>{E&&(E.count=A[_],E.castShadow=!0,E.receiveShadow=!0,v.add(E))});let I=new Ot;for(let[E,_,y,w,U]of S.w){let L=Math.hypot(y-E,w-_),O=Math.ceil(L/2.31),B=(y-E)/L,G=(w-_)/L,ee=Xt(En(E,_)),z=U?.87:1.24,se=U?11969676:13351843;for(let Q=0;Q<O;Q++){let we=L*Q/O,ke=L*(Q+1)/O,ze=E+we*B,Ke=_+we*G,lt=n(ze,Ke)*1e3,W=E+ke*B,te=_+ke*G,fe=n(W,te)*1e3;if((Q===0||Q%3===0)&&I.box(ze,lt-.18,Ke,.312,z+.27,.312,se,B,G),U)for(let Ae of[.36,.72])I.beam([ze,lt+Ae,Ke],[W,fe+Ae,te],.069,.069,8481361,4);else I.face([ze,lt-.31,Ke],[W,fe-.31,te],[W,fe+z,te],[ze,lt+z,Ke],se),I.beam([ze,lt+z,Ke],[W,fe+z,te],.114,.114,12888974,4);Q===O-1&&I.box(W,fe-.18,te,.312,z+.26,.312,se,B,G)}}I.finish(v,c),br(v),t.add(v),a.add(S)}let m=0,g=0,x=0,p=!1;return(S,v)=>{let b=(S.x+16.16)*1e3,A=(S.z+16.16)*1e3;if(!p&&Math.hypot(b-m,A-g)<15&&Math.abs(x-v)<.06)return!1;m=b,g=A,x=v;let M=[];for(let I of r.values()){let E=Math.hypot(b-I.x,A-I.z),_=E<(s?365:420)&&v<.51;I.group?(I.group.visible=_,(E>532||v>1.45)&&a.size>65&&(_r(I.group),I.group=null,a.delete(I))):_&&M.push([E,I])}M.sort((I,E)=>I[0]-E[0]);for(let[,I]of M.slice(0,4))d(I);return p=M.length>4,M.length>0}}var Ln=new $(.893,.246,.374).normalize(),as=768,Us=384,i1=`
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
}`;async function s1(){if(!navigator.gpu)return null;let i=await navigator.gpu.requestAdapter({powerPreference:"low-power"});if(!i)return null;let e=await i.requestDevice();try{let t=as*Us*16,n=e.createShaderModule({code:i1}),s=await e.createComputePipelineAsync({layout:"auto",compute:{module:n,entryPoint:"main"}}),r=e.createBuffer({size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),a=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),o=e.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}}]}),c=e.createCommandEncoder(),l=c.beginComputePass();l.setPipeline(s),l.setBindGroup(0,o),l.dispatchWorkgroups(as/8,Us/8),l.end(),c.copyBufferToBuffer(r,0,a,0,t),e.queue.submit([c.finish()]),await a.mapAsync(GPUMapMode.READ);let h=a.getMappedRange().slice(0);return a.unmap(),new Float32Array(h)}finally{e.destroy()}}function r1(){let i=new Float32Array(as*Us*4);for(let e=0;e<Us;e++){let t=((e+.5)/Us-.5)*Math.PI,n=Math.sin(t),s=Math.cos(t),r=1-Math.exp(-Math.max(0,n)*15.4);for(let a=0;a<as;a++){let o=((a+.5)/as-.5)*2*Math.PI,c=s*Math.cos(o),l=s*Math.sin(o),f=.075*Math.max(c*Ln.x+n*Ln.y+l*Ln.z,0)**5,u=4*(a+as*e),d=Math.min(1,Math.max(0,-n*4));i[u]=(.657-.605*r+f)*(1-d)+.16*d,i[u+1]=(.692-.491*r+.67*f)*(1-d)+.166*d,i[u+2]=(.691-.221*r+.365*f)*(1-d)+.122*d,i[u+3]=1}}return i}function Nf(i,e,t){rt.shadowmap_pars_fragment=rt.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );",`float limit=max(abs(shadowCoord.x-.5),abs(shadowCoord.y-.5));
        return mix(1.,shadow,shadowIntensity*(1.-smoothstep(.378,.497,limit)));`),rt.fog_fragment=`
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
    #endif`,rt.tonemapping_fragment=`
      vec3 sceneEnergy=max(gl_FragColor.rgb,vec3(0.));
      float L=dot(sceneEnergy,vec3(.2126,.7152,.0722));
      sceneEnergy+=vec3(.002,.005,.009)*exp(-L*11.);
      vec3 over=max(vec3(0.),sceneEnergy-.59);
      gl_FragColor.rgb=min(sceneEnergy,vec3(.59))+over/(1.+over*2.35);
    `;let n,s=(r,a)=>{let o=new Uint16Array(as*Us*4);for(let l=0;l<o.length;l++)o[l]=Ms.toHalfFloat(r[l]);let c=new kn(o,as,Us,Pn,$n);c.minFilter=c.magFilter=Ht,c.mapping=hr,c.needsUpdate=!0,c.colorSpace=Li,i.background=i.environment=c,i.environmentIntensity=.27,i.userData.atmosphere=a?"WebGPU":"analytic",n?.dispose(),n=c,t()};return s(r1(),!1),Promise.race([s1(),new Promise(r=>setTimeout(()=>r(null),2800))]).then(r=>{r&&s(r,!0)}).catch(r=>{})}var a1=`varying vec2 screenUV;
void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}`,Ff=`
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
`,o1=Ff+`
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
 }`,c1=Ff+`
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
    vec3 shade=mix(vec3(.548,.637,.806),vec3(.428,.573,.769),morning);
    color*=light.x*mix(shade,vec3(1.),light.z);
    color+=vec3(.018,.009,.016)*(1.-morning)*exp(-z*2.44);
    color+=scatter*.015;
    vec3 sharp=(texture2D(sceneTex,uv+vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv-vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv+vec2(0.,pixel.y)).rgb+
       texture2D(sceneTex,uv-vec2(0.,pixel.y)).rgb)*.25;
    color+=clamp((texture2D(sceneTex,uv).rgb-sharp)*.21,vec3(-.012),vec3(.034));
    float path=min(.30,z)*detail;
    float heightAbove=clamp((cameraFrame[3].y-.012)*2.31,0.,1.);
    float shafts=mix(.31,1.,light.y*light.y);
    float haze=path*(.022+.365*pow(mu,5.)*beam*light.z*shafts)*(1.-.25*heightAbove);
    color*=1.-haze;
    color+=haze*mix(vec3(.159,.222,.327),vec3(1.,.69,.34),light.y);
    color+=vec3(1.,.628,.302)*(.033*pow(mu,7.)+.16*pow(mu,73.))*beam*light.z*shafts;
    // Analytic lens response avoids auto-exposure flicker on seeks.
    float directGlare=pow(max(0.,-sunlight.z),9.)*beam;
    float exposure=mix(1.145,.96,morning)*(1.-.132*directGlare);
    color*=exposure;
    float brightness=dot(color,vec3(.2126,.7152,.0722));
    color=mix(color,vec3(brightness),.22*smoothstep(.79,3.1,brightness));
    color*=mix(vec3(.963,.99,1.048),vec3(1.031,1.008,.975),smoothstep(.051,.47,brightness));
    vec2 q=uv-.5;
    color*=1.047-.55*dot(q,q);
    vec3 graded=aces(max(color,vec3(0.))*.934);
    float l=dot(graded,vec3(.2126,.7152,.0722));
    graded=mix(graded,vec3(l),.089+.033*amber);
    graded+=vec3(-.003,.004,.011)*(1.-smoothstep(.02,.61,l));
    graded*=mix(vec3(.981,1.0,1.019),vec3(1.016,1.007,.99),smoothstep(.12,.83,l));
    graded+=vec3(.002,.006,.012)*pow(1.-l,6.);
    gl_FragColor=vec4(graded,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(grain-.5)*.007;
 }`;function Of(i,e,t,n){let s=i.extensions.has("EXT_color_buffer_float"),r=matchMedia("(pointer:coarse)").matches,a=new Bn(1,1,{type:s&&!r?$n:Gn,depthTexture:new Ss(1,1,Si),samples:r?2:4}),o=new Bn(1,1,{depthBuffer:!1}),c=new ut,l=new At,h=new At,f=new $,u={projection:{value:t.projectionMatrix},reliefMap:{value:null},keyDirection:{value:Ln},cameraFrame:{value:t.matrixWorld},cloudNoise:{value:va()},sceneTex:{value:a.texture},depthBuffer:{value:a.depthTexture},shadowBuffer:{value:null},atmosphereBuffer:{value:o.texture},pixel:{value:new ut},toSun:{value:l},unproject:{value:h},sunlight:{value:f},nearPlane:{value:t.near},farPlane:{value:t.far},detail:{value:1}},d=new Oi(2,2),m=S=>{let v=new sn(d,new In({uniforms:u,vertexShader:a1,fragmentShader:S,depthTest:!1,depthWrite:!1}));return v.frustumCulled=!1,v},g=m(o1),x=m(c1),p=S=>{if(i.getDrawingBufferSize(c),a.setSize(c.x,c.y),o.setSize(Math.ceil(c.x/(r?3:2)),Math.ceil(c.y/(r?3:2))),u.pixel.value.set(1/c.x,1/c.y),u.detail.value=1-ci.smoothstep(S,.43,1.5),i.setRenderTarget(a),i.render(e,t),!n.shadow.map){i.setRenderTarget(null),i.render(e,t);return}h.copy(t.projectionMatrix).invert(),l.multiplyMatrices(n.shadow.matrix,t.matrixWorld),f.copy(Ln).transformDirection(t.matrixWorldInverse),u.shadowBuffer.value=n.shadow.map.texture,u.atmosphereBuffer.value=null,i.setRenderTarget(o),i.render(g,t),u.atmosphereBuffer.value=o.texture,i.setRenderTarget(null),i.render(x,t)};return p.relief=S=>{let b=new Uint16Array(2359296);for(let M of[...S].reverse()){let I=Math.round(M.x*1536/32320),E=Math.round(M.z*1536/32320),_=Math.round(M.n*1536/32320);for(let y=0;y<_;y++){let w=Math.round(y*M.r/_)*(M.r+1);for(let U=0;U<_;U++)b[(y+E)*1536+U+I]=Ms.toHalfFloat(M.heights[w+Math.round(U*M.r/_)]/32e3)}}let A=new kn(b,1536,1536,ns,$n);A.minFilter=A.magFilter=Ht,A.needsUpdate=!0,u.reliefMap.value=A},p}var Vi=3423036,Ac=5000001,rh=10067609;function l1(i,e,t){let[n,s,r,a]=e,o=Math.cos(a),c=Math.sin(a),l=(u,d,m=0)=>[s+o*u-c*m,t+d,r+c*u+o*m],h=(u,d,m,g,x,p,S)=>{let v=l(u,d,m);i.box(v[0],v[1],v[2],g,x,p,S,o,c,!0)},f=(u,d,m,g,x,p=6)=>i.beam(l(0,u),l(0,d),m,g,x,p);if(n===1||n===4){let u=n===1,d=u?7.58:4.18;f(-.14,.49,.245,.207,Vi),f(.48,d,.118,.064,Ac),f(d-.41,d-.19,.102,.102,Vi),u?(i.beam(l(0,d-.27),l(.88,d+.46),.071,.057,Ac,5),i.beam(l(.88,d+.46),l(2.07,d+.57),.057,.049,Ac,5),h(2.21,d+.421,0,.74,.15,.325,Vi),h(2.21,d+.38,0,.63,.05,.272,15260609)):(f(d-.17,d+.072,.11,.253,Ac),f(d+.071,d+.56,.233,.286,15985879),f(d+.56,d+.781,.344,.052,Vi))}else if(n===8){f(-.42,9.54,.164,.117,7954500),h(0,8.34,0,.127,.14,2.55,7954500);for(let d of[-1,1])h(0,8.46,d*1.07,.132,.173,.154,7173491)}else if(n===2){f(-.4,2.61,.053,.045,rh,4);let u=l(.069,2.48),d=(m,g)=>l(.07,2.48+Math.cos(m*It/8+.3927)*g,Math.sin(m*It/8+.3927)*g);for(let m=0;m<8;m++)i.face(d(m,.448),d(m+1,.448),d(m+1,.397),d(m,.397),15985888),i.face(d(m,.397),d(m+1,.397),u,null,11941415)}else if(n===3){f(-.21,.59,.241,.203,Vi),f(.48,6.65,.164,.089,Vi),i.beam(l(0,6.21),l(0,6.45,5.69),.098,.071,Vi),i.beam(l(0,5.25),l(0,6.29,1.8),.048,.048,Vi,4);for(let u of[0,4.94]){let d=u?5.08:3.24;h(0,d,u,.28,1.31,.435,2698281);for(let m=0;m<3;m++)h(.17,d+.18+.38*m,u,.124,.208,.208,[3560519,9004083,10368301][m])}h(0,5.78,2.73,.128,.46,1.72,1860177),h(.067,5.94,2.73,.01,.048,1.38,14670278)}else if(n===5){for(let u of[-.76,.76])h(u,0,.1,.098,.58,.073,Vi);for(let u=0;u<4;u++)h(0,.46,-.21+u*.146,1.94,.053,.132,9463371);h(0,.686,.236,1.94,.189,.061,10581588)}}function Bf(i,e,t){let[n,s,r,a,o,c,l]=e,h=(d,m,g=0)=>{let x=s+a*d-o*g,p=r+o*d+a*g;return[x,t(x,p)*1e3+m,p]},f=Math.max(1,Math.ceil(c/(n===4?3.8:n===1?3.3:3.17))),u=9138519;for(let d=0;d<f;d++){let m=d/f*c,g=(d+1)/f*c;if(n===4){for(let x of[-.73,.73])i.beam(h(m,.145,x),h(g,.145,x),.093,.093,6118487,4);for(let x=m;x<g;x+=.8)i.beam(h(x,.073,-1.25),h(x,.073,1.25),.139,.139,7627863,4)}else if(n===1)i.face(h(m,-.11),h(m,1.44),h(g,1.44),h(g,-.11),12169118),i.face(h(m,1.44,-.144),h(m,1.44,.144),h(g,1.44,.144),h(g,1.44,-.144),13617075);else{let x=n===7,p=x?1.17:n===2?.903:1.39,S=x?u:n===2?rh:8024934,v=x?.106:.057;i.beam(h(m,-.11),h(m,p),v,v,S,4),d===f-1&&i.beam(h(g,-.11),h(g,p),v,v,S,4);for(let b of x?[.45,1.03]:n===2?[.772]:[.33,.91,1.32])n===2&&i.face(h(m,b-.16),h(m,b+.11),h(g,b+.11),h(g,b-.16),rh),i.beam(h(m,b),h(g,b),x?.087:.037,x?.087:.037,S,4)}}}function zf(i){let e=rs();return(t,n)=>{let s=new Ot;for(let[r,a,o,c]of t.banks){let l=Xt(En(r,a)),h=Math.hypot(o,c);for(let f=l()*2;f<h;f+=1.05+l()*1.77){let u=r+o*f/h,d=a+c*f/h;for(let m=0;m<3;m++){let g=u+l()*7-3.5,x=d+l()*7-3.5,p=.28+l()**2*1.28,S=l()>.42;fn(n,S?"Wild oat":"Shale",g,i(g,x)*1e3+.077,x,l()*It,p*1.3,p*(S?1.1:.44),p)}}}for(let r of t.props){let[a,o,c]=r;a!==6&&a!==4&&a!==5&&l1(s,r,i(o,c)*1e3)}for(let r of t.fences)Bf(s,r,i);for(let[r,a,o,c,l,h,f,u,d,m]of t.stripes){let g=En(r,a),x=Xt(g),p=(S,v)=>[r+S*o-v*c,a+S*c+v*o];if(f===1&&m&2&&l>21&&(a>26350||a<8800&&r<23100)&&g%3){let S=(g%2?1:-1)*(u/2+.78),v=(b,A)=>{let[M,I]=p(l*A,S);fn(n,b,M,i(M,I)*1e3+.182,I,-Math.atan2(c,o))};if(g%4===1)for(let b=0;b<3;b++)v("Cycle hoop",.31+b*1.344/l);else v("Litter bin",.28)}if(f===12&&m&64)for(let S of[-1,1]){let[v,b]=p(0,S*(u/2+.3));Bf(s,[2,v,b,o,c,l,0],i)}}for(let[r,a,o,c]of t.slots){if(!c)continue;let l=Math.cos(o),h=Math.sin(o),f=r+l*2.26,u=a+h*2.26;s.box(f,i(f,u)*1e3+.065,u,.192,.102,1.5,12170146,l,h)}s.finish(n,e),Mf(t,n,i)}}var Ns=new ut(-200,-200),_a=document.createElement("canvas");_a.width=_a.height=1024;var Ec=new ri(_a);Ec.generateMipmaps=!1;Ec.minFilter=Ht;var h1=`
 uniform sampler2D contactMap;
 uniform vec2 contactCenter;
 float ambientContact(vec2 pos){
   vec2 q=(pos-contactCenter)*vec2(1.,-1.)/.632;
   return mix(1.,texture2D(contactMap,.5+q).r,1.-smoothstep(.386,.499,max(abs(q.x),abs(q.y))));
 }
`;function Cc(i,e="globalPos.xz"){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.contactMap={value:Ec},s.uniforms.contactCenter={value:Ns},s.fragmentShader=h1+s.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=ambientContact("+e+`);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>n+"contact"+e,i}function kf(i,e){let t=_a.getContext("2d",{alpha:!1}),n=new Map;function s(c,l){let h=Math.floor(c/160),f=Math.floor(l/160),u=h*1e3+f;return n.has(u)||n.set(u,{x:h*160+80,z:f*160+80,b:[],t:[]}),n.get(u)}for(let c of i)s(c[0],c[1]).t.push(c);for(let c of e)s(c[1],c[2]).b.push(c);let r=document.createElement("canvas");r.width=r.height=64;let a=r.getContext("2d"),o=a.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"#000000ad"),o.addColorStop(.33,"#0000006b"),o.addColorStop(.69,"#0000002a"),o.addColorStop(1,"#00000000"),a.fillStyle=o,a.fillRect(0,0,64,64),(c,l)=>{if(l>2.6){Ns.set(-200,-200);return}if(Math.abs(c.x-Ns.x)+Math.abs(c.z-Ns.y)<.086)return;Ns.set(Math.round(c.x*1024/.632)*.632/1024,Math.round(c.z*1024/.632)*.632/1024);let h=(Ns.x+16.16)*1e3,f=(Ns.y+16.16)*1e3,u=_a.width/632;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,1024,1024),t.setTransform(u,0,0,u,512-h*u,512-f*u);for(let d of n.values())if(!(Math.abs(d.x-h)>452||Math.abs(d.z-f)>452)){for(let[m,g,x,p,S,v]of d.t){let b=v===4?S*.57:S*1.37;t.drawImage(r,m-b,g-b,b*2,b*2)}t.beginPath();for(let m of d.b){t.moveTo(m[1],m[2]);for(let g=3;g<m.length;g+=2)t.lineTo(m[g],m[g+1]);t.closePath()}t.lineJoin="round",t.fillStyle="#3a3a3a",t.fill();for(let m=1;m<=5;m++)t.lineWidth=m*1.17,t.strokeStyle="rgba(0,0,0,"+(.232-m*.038)+")",t.stroke()}Ec.needsUpdate=!0}}function Vf(i,e=!1,t={},n){let s=new wn({map:i,...t});return s.onBeforeCompile=r=>{r.uniforms.grain={value:va()},r.uniforms.verge={value:n},r.vertexShader=`attribute float exposure; varying vec3 surfacePosition; varying vec3 terrainNormal; varying float ridge;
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
            cover=mix(cover,foothill,exposed*.87);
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
            normal=normalize(normal+mat3(viewMatrix)*rippleN*(1.-ocean));
        `)},s.customProgramCacheKey=()=>e?"closeLand":"regionLand",Tc(Cc(s,"surfacePosition.xz"),!0)}async function ba(i="grading"){let e;{let t=await fetch("course-"+i+".bin?v=morning2");if(!t.ok)throw new Error("Unable to load the street model");e=t.body}return await new Response(e.pipeThrough(new DecompressionStream("gzip"))).json()}var Gf=[0,6250851,7171177,5132368,12236458,11376502,7960951,11366486,3973030,11578526,8885843,3767681,6251109,11179374],u1=[0,.044,.044,.086,.186,.05,.05,.181,.162,.206,.035,.05,.059,.055],Hf=[0,0,0,0,9079682,0,0,9400669,13094601,10657684,0,0,0,0];function f1(){let i=Sr(new Bi({side:Ft,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-2,roughness:.87,envMapIntensity:.23}),"",`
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

            vec3 water=mix(vec3(.014,.033,.024),vec3(.029,.082,.077),center+scaleA.g-.56);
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
    `),e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`
            #include <roughnessmap_fragment>
            float bitumen=float(k<=3.||k==6.||k==12.);
            roughnessFactor=mix(roughnessFactor,.58+.30*scaleA.r,bitumen);
            if(k==11.)roughnessFactor=mix(.92,.23,side/.044);
        `).replace("#include <normal_fragment_maps>",`
            #include <normal_fragment_maps>
            vec2 nudge=(scaleB.rb-.5)*.114+(scaleA.gr-.5)*.066;
            normal=normalize(normal+mat3(viewMatrix)*vec3(nudge.x,0.,nudge.y)*near);
        `)},Tc(Cc(i),!1)}function d1(){return Cc(Sr(new wn({side:Ft,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-.18,polygonOffsetUnits:-4}),"",`
        vec2 st=globalPos.xz*1000.;
        vec4 patchTone=texture2D(grain,st*.13);
        diffuseColor.rgb*=.67+.24*patchTone.g+.26*patchTone.a;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.11,.11),.38*smoothstep(.5,.76,patchTone.b));
    `))}function oh(i,e,t,n){return Math.hypot(t-i,n-e)}function wr(i,e){return[i[e]*.01,i[e+1]*.01]}var ya=13420984,ah=13804110;function p1(i,e,t,n,s){function r(o,c,l,h,f,u,d,m,g,x,p=.091){let S=(M,I)=>{let E=o+l*M-h*I,_=c+h*M+l*I;return[E,s(E,_)*1e3+p,_]},v=m-g*.5,b=m+g*.5,A=Math.ceil((d-u)/2.05);for(let M=0;M<A;M++){let I=u+(d-u)*M/A,E=u+(d-u)*(M+1)/A;i.face(S(I,v),S(I,b),S(E,b),S(E,v),x,void 0,Ls)}}function a(o,c,l,h){let f=(d,m)=>{let g=o+l*d-h*m,x=c+h*d+l*m;return[g,s(g,x)*1e3+.11,x]},u=(d,m,g,x,p=.072)=>{let S=p*.5/Math.hypot(g-d,x-m),v=(x-m)*S,b=(d-g)*S;i.face(f(d+v,m+b),f(d-v,m-b),f(g-v,x-b),f(g+v,x+b),ya,void 0,Ls)};for(let d of[-.53,.53])for(let m=0;m<12;m++){let g=It*m/12,x=It*(m+1)/12;u(d+.32*Math.cos(g),.139+.242*Math.sin(g),d+.32*Math.cos(x),.139+.242*Math.sin(x))}u(-.53,.139,-.145,-.324),u(-.53,.139,-.042,.139),u(-.042,.139,-.17,-.335),u(-.17,-.272,.383,-.272),u(.383,-.272,-.042,.139),u(.53,.139,.31,-.41),u(-.279,-.343,-.056,-.343),u(.29,-.41,.549,-.41),u(1.25,0,2.66,0,.143);for(let d of[-1,1])u(2.69,0,2.03,d*.397,.146)}for(let[o,c,l,h,f,u,d,m,g,x]of e){let M=function(E,_,y,w=0,U=0){if(!w)r(o,c,l,h,f,0,f,E,_,y,A?.114:.097);else for(let L=-(u%U);L<f;L+=U){let O=Math.max(L,0),B=Math.min(L+w,f);B>O+.03&&r(o,c,l,h,f,O,B,E,_,y,A?.114:.097)}},p=m*.5,S=x&1,v=x&4,b=x&32,A=d===3;if(A){x&128&&M(0,.116,ah,1.14,4.21);continue}let I=g===3?1.54:0;if(!S&&x&8)for(let E of[-1,1])M(I+E*.143,.124,ah);if(d===1&&x&2)for(let E of[-1,1])M(E*(p-.196),.389,10197392),M(E*(p-.396),.066,4671561),M(E*(p-.045),.084,4604737);if(d===2||d===12||b||v){for(let E of[-1,1])if(M(E*(p-(v?1.92:b&&d!==2?1.11:d===12?1.19:.48)),d===12?.162:.127,d===12&&E<0?ah:ya),v&&b&&(M(E*(p-.525),.095,ya),M(E*(p-1.16),1.286,3765862,6.7,18.2),f>14&&m>7.9)){let _=E*(p-1.16),y=E>0?5:f-5;a(o+l*y-h*_,c+h*y+l*_,l*E,h*E)}}if(g>2||S&&g>1){let E=m-2*(v?1.92:d===12?1.19:1.01);for(let _=1;_<g;_++){let y=E*(_/g-.5);(S||Math.abs(y-I)>1.12)&&M(y,.15,ya,2.87,8.8)}}}for(let[o,c]of t){let[l,h]=wr(c,0),[f,u]=wr(c,c.length-2),d=oh(l,h,f,u);if(d<1.4||d>45)continue;let m=(f-l)/d,g=(u-h)/d;for(let x of[-1,1])r(l,h,m,g,d,.08,d-.08,x*1.576,.169,ya,.113);o&&r(l,h,m,g,d,.07,d-.08,0,2.79,9657673,.111);for(let x=.6;x<d-.29;x+=1.029)r(l,h,m,g,d,x,Math.min(d-.07,x+.488),0,2.7,o?11367265:14737103,.115);for(let x of[-1,1]){let p=x===1?d:0,S=(b,A,M)=>{let I=l+m*(p+x*b)-g*A,E=h+g*(p+x*b)+m*A;return[I,s(I,E)*1e3+M,E]},v=(b,A,M,I,E,_,y)=>i.face(S(b,-E,M),S(b,E,M),S(A,_,I),S(A,-_,I),y,void 0,Ls);v(-.11,.41,.101,.209,1.38,1.47,11511963),v(.41,1.89,.209,.204,1.47,1.61,12433063),v(.42,.96,.217,.214,1.03,1.03,13080387)}}for(let[o,c,l]of n){let h=Math.cos(l),f=Math.sin(l);for(let u of[-1,1])r(o,c,h,f,5,-2.64,2.48,1.405*u,.082,15131086,.078);r(o,c,h,f,5,2.39,2.49,0,2.83,14209990,.079)}}function m1(i){let e=new Map;for(let[t,n,s,r]of i)for(let a=2;a<r.length;a+=2){let[o,c]=wr(r,a-2),[l,h]=wr(r,a),f=Math.hypot(l-o,h-c),u=Math.atan2(h-c,l-o);for(let d=0;d<f+4;d+=4){let m=o+(l-o)*d/f,g=c+(h-c)*d/f,x=Math.floor(m/14),p=Math.floor(g/14),S=x*4096+p;e.has(S)||e.set(S,[]),e.get(S).push([m,g,u,Math.min(n*.5,5)])}}return(t,n)=>{let s=Math.floor(t/14),r=Math.floor(n/14),a=15,o=0;for(let c=s-1;c<=s+1;c++)for(let l=r-1;l<=r+1;l++){let h=e.get(c*4096+l);if(h)for(let f=0;f<h.length;f++){let u=h[f],d=Math.hypot(u[0]-t,u[1]-n)-u[3];d<a&&(a=d,o=u[2])}}return o}}function Wf(i,e,t,n){let s=new Map,r=236;function a(S,v){let b=Math.floor(S/r),A=Math.floor(v/r),M=b*1e3+A;return s.has(M)||s.set(M,{x:(b+.5)*r,z:(A+.5)*r,faces:[],sides:[],stripes:[],crossings:[],slots:[],fences:[],props:[],banks:[]}),s.get(M)}let o=m1(i.axes);for(let S of Object.keys(i.mesh)){let[v,b]=i.mesh[S],A=+S,M=i.levels[S];for(let E=0;E<b.length;E+=3){let _=b[E]*2,y=b[E+1]*2,w=b[E+2]*2;a((v[_]+v[y]+v[w])/300,(v[_+1]+v[y+1]+v[w+1])/300).faces.push(A,v[_],v[_+1],M[_/2],v[y],v[y+1],M[y/2],v[w],v[w+1],M[w/2])}let I=i.edges[S]||[];for(let E=0;E<I.length;E+=4){let _=I[E],y=I[E+1],w=I[E+2],U=I[E+3],L=a((_+w)/200,(y+U)/200);A===11?y<258e4&&L.banks.push([_*.01,y*.01,(w-_)*.01,(U-y)*.01]):Hf[A]&&L.sides.push(A,_,y,w,U)}delete i.mesh[S]}function c(S,v){let b=0;for(let A=2;A<S.length;A+=2){let[M,I]=wr(S,A-2),[E,_]=wr(S,A),y=oh(M,I,E,_);if(y<.025)continue;let w=(E-M)/y,U=(_-I)/y,L=Math.ceil(y/52);for(let O=0;O<L;O++){let B=y/L,G=M+w*B*O,ee=I+U*B*O;v(a(G+w*B*.5,ee+U*B*.5),G,ee,w,U,B,b),b+=B}}}for(let[S,v,b,A,M]of i.lines)c(M,(I,E,_,y,w,U,L)=>I.stripes.push([E,_,y,w,U,L,S,v,b,A]));for(let[S,v]of i.fences)c(v,(b,A,M,I,E,_,y)=>b.fences.push([S,A,M,I,E,_,y]));for(let S of i.crossings)a(S[1][0]/100,S[1][1]/100).crossings.push(S);for(let S of i.props)a(S[1],S[2]).props.push(S);for(let S of i.slots)a(S[0],S[1]).slots.push(S);let l=f1(),h=d1(),f=rs();function u(S,v){let b=new Ot,A=new Ot,M=(w,U,L)=>[w*.01,e(w*.01,U*.01)*1e3+u1[L],U*.01],I=w=>[E[w]*.01,E[w+2]*.001,E[w+1]*.01],E=S.faces;for(let w=0;w<E.length;w+=10){let U=E[w],L=I(w+1),O=I(w+4),B=I(w+7),G=U===4||U===9||U===7||U===1||U===2||U===3||U===12?o((L[0]+O[0]+B[0])/3,(L[2]+O[2]+B[2])/3):0,ee=ss(L,O,B);ee[1]<0?b.face(L,B,O,null,Gf[U],[U,G,U,G],ee.map(z=>-z)):b.face(L,O,B,null,Gf[U],[U,G,U,G],ee)}let _=S.sides;for(let w=0;w<_.length;w+=5){let U=_[w],L=M(_[w+1],_[w+2],U),O=M(_[w+3],_[w+4],U);A.face(L,O,[O[0],O[1]-.24,O[2]],[L[0],L[1]-.24,L[2]],Hf[U])}b.finish(v,l,!1),A.finish(v,f,!1);let y=new Ot;p1(y,S.stripes,S.crossings,S.slots,e),y.finish(v,h,!1)}for(let S of s.values())S.faces=Int32Array.from(S.faces);delete i.levels,delete i.edges;let d=new Set,m=1/0,g=0,x=0,p=!1;return(S,v)=>{let b=(S.x+16.16)*1e3,A=(S.z+16.16)*1e3;if(!p&&Math.abs(v-x)<.09&&Math.hypot(m-b,g-A)<20)return!1;m=b,g=A,x=v;let M=[];for(let _ of s.values()){let y=oh(b,A,_.x,_.z),w=v<3.6&&y<Math.min(1530,1160+v*190),U=v<.85&&y<915;_.group&&(_.group.visible=w,w&&(_.seen=performance.now()),_.art&&(_.art.visible=w&&y<915)),w&&(!_.group||U&&!_.art)&&M.push([y,_,U])}M.sort((_,y)=>_[0]-y[0]);let I=0,E=performance.now();for(let[,_,y]of M)if(_.group||(_.group=new yn,u(_,_.group),t.add(_.group),d.add(_)),y&&!_.art&&(_.art=new yn,n(_,_.art),_.group.add(_.art)),_.seen=performance.now(),I++,I>=4&&performance.now()-E>9||I>=12)break;if(d.size>111)for(let _ of[...d].sort((y,w)=>w.seen-y.seen).slice(83))_.group.visible||(_r(_.group),_.group=null,_.art=null,d.delete(_));return p=I<M.length,I>0}}var Ic=class extends Ot{constructor(){super(),this.parameters=[]}set(...e){this.current=e}vert(e,t,n,s){return this.parameters.push(...this.current),super.vert(e,t,n,s)}geometry(){let e=super.geometry();return e.setAttribute("details",new jt(this.parameters,4)),e}};function x1(i,e,t,n,s,r,a,o,c){let l=(d,m,g)=>[e+d*r-m*a,s+g,t+d*a+m*r],h=c()>.5?12170663:10790297;if(i.box(e,s-.21,t,n*1.05,.49,n*.78,5724501,r,a),i.box(e,s+.28,t,n,.62,n*.75,h,r,a),!o)return;i.box(e,s+.9,t,n+.072,.072,n*.75+.075,14407883,r,a);let f=n*.22,u=l(-n*.135,0,.98);for(let d=0;d<10;d++){let m=It*d/10,g=It*(d+1)/10;i.face(u,l(Math.cos(g)*f-n*.135,Math.sin(g)*f,.981),l(Math.cos(m)*f-n*.135,Math.sin(m)*f,.981),null,4803657)}i.box(u[0],.983+s,u[2],n*.07,.025,n*.07,10593440,r,a);for(let d of[-1,1]){let m=l(.15*n,d*n*.38,.38);i.box(m[0],m[1],m[2],n*.58,.41,.044,5724499,r,a);for(let g=0;g<3;g++)i.box(m[0],m[1]+g*.125,m[2],n*.59,.034,.063,9934987,r,a)}}var di={home:[15063235,13617336,15459024,14075045,13420466,15919315,12699841,11712170,13680045],shop:[14996405,15130055,15126965,14271913,13022885,12365729,13748142,15195339,14928045],brick:[11234643,10049598,11758411,10777434,9592395],mission:[15788252,15193265,15786441,15525851,14465428],tile:[11359552,12939599,12084803,11363398,12937543,12282184],asphalt:[6382178,7893868,6510931,9077628,8222316],tar:[12433579,10986135,13157559,9868947,14210763],metal:[11646902,10134951,12368814,8950419,12895936],canopy:[2640193,2448469,10240053,11827012,3421748,3560803,14867396]},ch=(i,e)=>i[e%i.length],Rc;function g1(){if(Rc)return Rc;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=["COFFEE","MARKET","BAKERY","STUDIO","KITCHEN","BOOKS","GALLERY","BICYCLES","BISTRO","C A F É","FLOWERS","SURF SHOP","HOTEL","DINING","PIZZERIA","RECORDS"];e.textAlign="center",e.textBaseline="middle",t.forEach((s,r)=>{let a=r%2*512,o=(r>>1)*128;e.fillStyle=["#243a36","#742f24","#393531","#eee0c4","#2b3d48"][r%5],e.fillRect(a,o,512,128),e.fillStyle=r%5===3?"#352b1e":"#fff0cb",e.font=r%3?"bold 56px Arial":"60px Georgia",e.fillText(s,a+256,o+64,440);for(let c of[15,110])e.fillRect(a+29,o+c,454,2)});let n=new ri(i);return n.colorSpace=dn,n.anisotropy=8,Rc=new wn({map:n,side:Ft}),Rc}function v1(i,e,t,n,s,r,a,o){let c=Math.abs(i[1]-22369.3)<.2&&Math.abs(i[2]-8549.9)<.2,l=[],h=0,f=0,u=0,d=0,m=0;for(let Ee=1;Ee<i.length;Ee+=2){let Me=i[Ee],Ge=i[Ee+1];c&&Ee<=9&&(Ge-=3.26),h+=Me,f+=Ge,u+=s(Me,Ge)*1e3,l.push(new ut(Me,Ge))}let g=l.length;h/=g,f/=g,u/=g;let x=Math.abs(lr.area(l));if(x<8)return;for(let Ee=0;Ee<g;Ee++){let Me=l[Ee].distanceTo(l[(Ee+1)%g]);Me>d&&(d=Me,m=Ee)}let p=l[m],S=l[(m+1)%g],v=(S.x-p.x)/d,b=(S.y-p.y)/d,A=En(h,f),M=Xt(A),I=M()*21.374,E=i.mat||0,_=x<378&&i[0]<7.1,y=x>320&&x<1970,w=f>25950||h<24400&&h>22300&&f<9e3,U=E===1||!i.mat&&M()<.19,L=i[0]<5.8?1:Math.max(2,Math.round(i[0]/3.35));x>1550&&i[0]<8.4&&(L=1);let O=x>1770&&L<3&&!w,B=c?3:U?4:O?5:_&&!w?1:L>=4?6:w||y?M()<.22?2:3:1,G=ch([[],di.home,di.brick,di.shop,di.mission,di.shop,di.home][B],A),ee=Vt(G,.88+M()*.17),z=Sc(ee,15657178,.48),se=U?8602931:6907743,Q=U?.43:_?.34:.18,we=Math.max(2.9,i[0])*1.075,ke=!!i.hips||g===4&&(U||_)&&(!i.data||U),ze=U&&ke?1:ke?E===5||E===3&&M()<.13?3:2:O||E===7&&M()<.22?3:4,Ke=ch([[],di.tile,di.asphalt,di.metal,di.tar][ze],A>>>7);!U&&E===2&&(Ke=9271920),!U&&E===6&&(Ke=5593169),E===5&&ze!==1&&(Ke=13684419),E===4&&ze===2&&(Ke=9996150),Ke=Vt(Ke,.85+M()*.27);let lt=ke?hi(.173*x/d,.68,2.91):0,W=u+we-lt*.39,te=i.front??m,fe=ch(di.canopy,A>>>4),Ae=(W-u)/L;for(let Ee=0;Ee<g;Ee++){let Me=l[Ee],Ge=l[(Ee+1)%g],D=Me.distanceTo(Ge);if(D<.08)continue;let Te=(Ge.x-Me.x)/D,De=(Ge.y-Me.y)/D,ce=(P,T,k)=>[Me.x+P*Te+T*De,k,Me.y+P*De-T*Te],ie=(P,T,k,q,J,X,de,ae=!1)=>{let Le=ce(P,T,k);n.box(Le[0],k,Le[2],q,J,X,de,Te,De,ae)},Fe=Math.max(1,Math.round(D/(B===5?6.7:B===1?3.52:B===6?2.85:4.15))),le=D/Fe,We=Ee===te||!_&&w&&D>d*.63;if(e.set(D<1.34?0:B,I,le,Ae),e.face(ce(D,0,u-5.25),ce(0,0,u-5.25),ce(0,0,W),ce(D,0,W),ee,[D,-5.25,0,W-u]),!(D<.44)){if(ke)ie(D*.5,Q*.45,W-.168,D+Q*1.55,.173,Q*1.26,se,r),r&&ie(D*.5,Q*.52,W-.012,D+Q*1.8,.059,Q*1.29,Ke);else{let P=.315+A%5*.044;ie(D*.5,-.115,W-.21,D+.12,P+.21,.27,ee),r&&(ie(D*.5,-.11,W+P,D+.24,.078,.46,z),ie(D*.5,.094,W-.29,D+.21,.165,.242,Sc(z,9798768,.39)))}if(r){if(D>3&&(ie(D*.5,.026,u-.25,D,.63,.099,Vt(ee,.6)),L>1&&B!==5&&ie(D*.5,.066,u+Ae-.092,D+.14,.21,.21,z)),B===1||B===5){if(We&&D>5&&B===1){let P=ce(1.1,.82,u);if(fn(a,"Cedar gate",P[0],P[1],P[2],Math.PI/2-Math.atan2(De,Te)),D>8&&A%3===1)for(let k of[1.9,3.3,4.7]){let q=ce(k,1.15,u);fn(a,"Planter",q[0],q[1],q[2],Math.atan2(-De,Te),1.35,1,1.12),fn(a,"Agave",q[0],q[1]+.48,q[2],k,.78,.77,.59)}let T=(Math.floor(Fe*.5)+.5)*le;ie(T,.62,u+Ae*.79,2.45,.122,1.29,se,!0);for(let k of[-1,1])ie(T+k*1.08,1.14,u-.34,.13,Ae*.79+.34,.135,z)}D>3.5&&ie(.18,.075,u-.36,.102,W-u+.36,.135,7960688)}else if(D>3.8&&We){let P=u+Math.min(3.35,Ae*.81),T=ce(D*.5,1.07,u);if(ie(D*.5,.624,u-.33,D*.966,.47,1.37,12298386),c&&D>100)continue;if(U&&D>7&&D<38&&Ae>=3.44&&A%2===0){let q=Math.max(2,Math.round(D/3.9));for(let J=0;J<q;J++){let X=ce((J+.5)*D/q,1.41,u+.106);fn(a,"Arcade",X[0],X[1],X[2],Math.PI-Math.atan2(De,Te),D/q/3.968,Math.min(.926,Ae/5.65),.68)}continue}if(B===3&&D>14&&D<30&&A%7===3)for(let q of[D*.25,D*.68]){let J=ce(q,2.49,u);fn(a,"Terrace",J[0],s(J[0],J[2])*1e3+.15,J[2],Math.atan2(-De,Te),.86)}let k=A%4!==0&&L<=3||U;for(let q=0;q<Fe;q++){let J=(q+.5)*le;if(ie(q*le,.096,u-.29,.31,P-u+.4,.252,z),k){let X=q*le+.148,de=X+le-.296;if(n.face(ce(de,.06,P+.15),ce(X,.06,P+.15),ce(X,1.19,P-.26),ce(de,1.19,P-.26),fe),ie(J,1.17,P-.47,le-.296,.213,.081,Vt(fe,.83)),A%4===2)for(let ae=0;ae<7;ae++){let Le=X+(de-X)*(ae+.27)/7,ge=Le+(de-X)*.054;n.face(ce(ge,.06,P+.158),ce(Le,.06,P+.158),ce(Le,1.2,P-.252),ce(ge,1.2,P-.252),14930869)}for(let ae of[X,de])n.face(ce(ae,0,P+.15),ce(ae,0,P-.26),ce(ae,1.16,P-.26),null,fe)}if(L>=2)for(let X=1;X<Math.min(4,L);X++){let de=u+X*Ae+Ae*.26;if(ie(J,.098,de,le*.61,.114,.28,z),(B===6||U)&&le>2&&A%3===0){if(X===1&&q%2){let ae=ce(J,.69,de-.114);fn(a,"Juliet",ae[0],ae[1],ae[2],Math.PI-Math.atan2(De,Te),le*.24,1,1);continue}ie(J,.496,de-.11,le*.78,.14,1.02,z,!0),ie(J,.953,de+.84,le*.776,.073,.061,3421235);for(let ae of[-.355,-.17,0,.17,.355])ie(J+ae*le,.953,de,.052,.84,.056,3750455)}}}if(D>6&&w&&B!==6&&Ae>2.98){let q=(Math.floor(Fe*.5)+.5)*le,J=(A>>>7)%16,X=ce(q,.122,u+.023);le>2.6&&fn(a,"Bronze entry",X[0],X[1],X[2],Math.atan2(-De,Te),.89,Math.min(1,(P-u-.32)/2.79),1);let de=D*.5,ae=P+.266,Le=Math.min(D*.34,1.78),ge=Math.min(.75,Ae-.09-(ae-u));if(ge>.295&&A%5!==1){ie(de,.182,ae,Le*2+.1,ge+.07,.296,3157289,!0);let re=J%2*.5,he=1-((J>>1)+1)/8;o.face(ce(de+Le,.335,ae+.035),ce(de-Le,.335,ae+.035),ce(de-Le,.335,ae+ge+.035),ce(de+Le,.335,ae+ge+.035),16777215,[re+.005,he+.003,re+.495,he+.122])}L===1&&D>9&&A%3!==1&&(ie(D*.5,.159,W-.483,D+.22,.199,.386,z,!0),ie(D*.5,.129,W-.61,D+.23,.062,.328,Sc(z,9857870,.35)))}}}}}function Ie(Ee,Me,Ge,D=!1){let Te=ss(Ee,Me,Ge);if(Te[1]<0){let le=Me;Me=Ge,Ge=le,Te=ss(Ee,Me,Ge)}let De=Math.hypot(Te[0],Te[2]),ce=v,ie=b;!D&&De>.12&&(ce=Te[2]/De,ie=-Te[0]/De),t.set(ze,I,0,0);let Fe=t.pos.length/3;for(let le of[Ee,Me,Ge]){let We=le[0]-h,P=le[2]-f;t.vert(le,[We*ce+P*ie,(-We*ie+P*ce)/Math.max(.73,Te[1])],Ke,Te)}t.index.push(Fe,Fe+1,Fe+2)}let je=l.map(Ee=>[Ee.x,W,Ee.y]);if(ke&&g===4){let Ee=l[0].distanceTo(l[1])<l[1].distanceTo(l[2])?0:1,Me=(Fe,le)=>pa(je[(Fe+Ee)%4],je[(le+Ee)%4],.5),Ge=Me(0,1),D=Me(2,3),Te=hi(.38*x/(d*d),.085,.416),De=pa(Ge,D,Te),ce=pa(D,Ge,Te);if(De[1]+=lt,ce[1]+=lt,i.ridge&&i.ridge[0]===Ee){let[,Fe,le,We,P,T]=i.ridge;De.splice(0,3,Fe,W+T,le),ce.splice(0,3,We,W+T,P)}let ie=[De,ce];for(let Fe=0;Fe<4;Fe++){let le=(Fe+Ee)%4,We=(le+1)%4,P=je[le],T=je[We],k=Fe>>1;Ie(T,P,ie[k]),Fe%2&&Ie(T,ie[k],ie[1-k]),r&&n.beam(P,ie[k],.093,.093,Vt(Ke,1.15),4)}if(r&&(n.beam(De,ce,.127,.127,Vt(Ke,1.15),5),A%3===1)){let Fe=pa(De,je[Ee],.48);n.box(Fe[0],Fe[1]-.87,Fe[2],.71,1.95,.95,9987401,v,b),n.box(Fe[0],Fe[1]+1.08,Fe[2],.83,.135,1.06,5590601,v,b)}}else if(i.hips||i.data&&r){let[Ee,Me]=i.hips||i.data,Ge=je.slice();for(let D=0;D<Ee.length;D+=3)Ge.push([Ee[D],W+Ee[D+2]*(i.hips?1:.36),Ee[D+1]]);for(let D=0;D<Me.length;D+=3)Ie(Ge[Me[D]],Ge[Me[D+1]],Ge[Me[D+2]],!i.hips)}else for(let[Ee,Me,Ge]of lr.triangulateShape(l,[]))Ie(je[Ee],je[Me],je[Ge],!0);if(r&&!ke&&x>85){let Ee=(D,Te)=>{let De=!1;for(let ce=0,ie=g-1;ce<g;ie=ce++){let Fe=l[ce],le=l[ie];Fe.y>Te!=le.y>Te&&D<Fe.x+(Te-Fe.y)*(le.x-Fe.x)/(le.y-Fe.y)&&(De=!De)}return De},Me=hi(Math.floor(x/237+M()),1,12),Ge=[];for(let D=0;D<Me*4&&Ge.length<Me;D++){let Te=(M()-.5)*.86*d,De=(M()-.5)*.81*x/d,ce=h+v*Te-b*De,ie=f+b*Te+v*De;if(!(!Ee(ce,ie)||!Ee(ce+1.6,ie+1.6)||!Ee(ce-1.6,ie-1.6)||!Ee(ce-1.6,ie+1.6)||!Ee(ce+1.6,ie-1.6)||Ge.some(Fe=>Math.hypot(ce-Fe[0],ie-Fe[1])<3.42))){if(Ge.push([ce,ie]),Ge.length===1&&x>401&&A%3===1&&Ee(ce-4.6,ie-4.6)&&Ee(ce+4.6,ie+4.6)&&Ee(ce+4.6,ie-4.6)&&Ee(ce-4.6,ie+4.6))fn(a,"Solar array",ce,W+.187,ie,-Math.atan2(b,v),1.11,1,1),Ge.push([ce+v*3,ie+b*3],[ce-v*3,ie-b*3],[ce+b*3,ie-v*3],[ce-b*3,ie+v*3]);else if(D===0&&x>391&&A%2)fn(a,"Roof plant",ce,W+.075,ie,-Math.atan2(b,v));else if(D<5){let Fe=["Twin condenser","Clerestory","Flue","Twin condenser","Clerestory"][(D+A)%5];if(fn(a,Fe,ce,W+.097,ie,-Math.atan2(b,v),.87+M()*.22),Fe==="Twin condenser")for(let le of[1.19,1.42]){let We=ce+b*le,P=ie-v*le;n.box(We,W+.08,P,2.75,.138,.107,6908770,v,b)}}else M()<.59?x1(n,ce,ie,1.56+M()*.98,W+.091,v,b,!0,M):(n.box(ce,W-.26,ie,1.72,.61,1.68,7698032,v,b),n.box(ce,W+.35,ie,1.63,.14,1.58,9545130,v,b),n.box(ce,W+.479,ie,.056,.04,1.64,13618368,v,b));if(D===0&&x>300){let Fe=ce+b*1.36,le=ie-v*1.36;n.box(Fe,W-.26,le,2.4,.58,.38,11843245,v,b)}}}}}function Xf(i){let e=Pf(),t=Df(),n=rs();return(s,r,a)=>{let o=new Ic,c=new Ic,l=new Ot,h=new Ot;for(let f of r)v1(f,o,c,l,i,a,s,h);h.index.length&&h.finish(s,g1(),!1),br(s),o.finish(s,e),c.finish(s,t),l.finish(s,n)}}var Pc=Dn(7,.06,.06,.94,.94),Dc=[.238,.177,.115];function _1(i,e){let t=new Ot,n=Xt(e);t.beam([0,-.04,0],[0,1,0],.079,.008,Dc,i<2?5:3,Pc);let s=[66,34,17,9][i];for(let r=0;r<s;r++){let a=r*2.399+n()*.23,o=r/s,c=.22+.78*o,l=(1-o*.86)*(.82+n()*.31),h=[0,c,0],f=[Math.cos(a)*l,c-.12*(1-o)+.052*n(),Math.sin(a)*l],u=[-Math.sin(a),0,Math.cos(a)],d=l*(i<2?.55:.91),m=[f[0],.8,f[2]],g=Vt([.82,.92,1.18],(.43+.89*o)*(.7+n()*.61));if(t.face(on(h,u,-d),on(h,u,d),on(f,u,d),on(f,u,-d),g,Dn(6),m),i<2){let x=[f[0],f[1]+.077,f[2]];t.face(on(f,u,-d),on(f,u,d),on(x,u,d*.79),on(x,u,-d*.79),g,Dn(6),m)}}return t.geometry(!1)}function y1(i,e){let t=new Ot,n=Xt(e),s=i===1||i===5,r=i===2,a=s?.5:r?.58:.594,o=s?.49:r?.426:.404,c=s?.21:.336,l=[0,c,0],h=s?.045:.047;t.beam([0,-.12,0],l,h*1.38,h,Vt(Dc,.77),4,Pc);let f=i===5?0:5,u=(i===5?.93:.84)*(s?1.08:1);for(let m=0;m<f;m++){let g=m*2.39996+e*.001+n()*.31,x=(m+.5)/f*1.8-.8,p=Math.sqrt(1-x*x),S=.71+.37*n()+.145*Math.sin(g*3.4),v=(1-u*.55)*S,b=Math.cos(g),A=Math.sin(g),M=[b*p*v,a+x*o*v,A*p*v],I=u*(.68+n()*.68),E=(.76+.44*n())*(.77+.48*x),y=Math.asin(x)*.93+(n()-.5)*.9,w=[-b*Math.sin(y),Math.cos(y)*o,-A*Math.sin(y)],U=[-A,0,b],L=Dn(4),O=[[-1,-1],[1,-1],[1,1],[-1,1]],B=[E*(.88+n()*.39),E,E*(.83+.3*n())],G=t.pos.length/3;for(let[ee,z]of O){let se=on(on(M,U,I*ee),w,I*z),Q=[se[0],.25+(se[1]-a)/o*1.45,se[2]];t.vert(se,[L[ee+1],L[z+2]],Vt(B,.76+z*.15),Q)}t.index.push(G,G+1,G+2,G,G+2,G+3)}let d=Vt([1,1,1],i===5?.87:.65);for(let m=0;m<3;m++){let g=m*Math.PI/3,x=i===5?.96:.71,p=x*Math.cos(g),S=x*Math.sin(g);t.face([-p,a-o*.81,-S],[p,a-o*.81,S],[p,a+o*.73,S],[-p,a+o*.73,-S],d,Dn(4),Ls)}return t.geometry(!1)}function b1(i,e,t,n){let s=new Ot,r=Xt(n),o=(i===5||i===1?"Citrus":i===2?"Eucalyptus":"Live oak")+" "+t,[c,l]=wc(o),h=c.attributes.position;if(e===0)for(let u=0;u<h.count;u+=3){let d=[];for(let m=u;m<u+3;m++)d.push([h.getX(m)*.179,h.getY(m)*.098,h.getZ(m)*.179]);s.face(d[0],d[1],d[2],null,Vt(Dc,.89),Pc)}else s.beam([0,-.079,0],[0,.51,0],.061,.018,Dc,4,Pc);let f=e===0?5:e===1?3:1;for(let u=0;u<l.length;u++){let[d,m,g]=l[u],x=[d*.176,g*.098,-m*.176],p=.53+.52*r()+.38*x[1],S=(i===2?.91:1)*(e===0?.31:e===1?.368:.476);for(let v=0;v<f;v++){let b=v*2.399+r()*1.8,A=r()*1.75-.87,M=S*(.81+r()*.49),I=[Math.cos(b),0,Math.sin(b)],E=[Math.sin(b)*A,Math.sqrt(1-A*A)*.56,-Math.cos(b)*A],_=on(on(x,I,(r()-.5)*.27),E,(r()-.5)*.242),y=i===2&&v%2===1,w=Dn(v===0||e>=2?4:y?8:i===5?9:i===1?15:Math.floor(r()*4)),U=r()*.46+.69,L=U*p,O=[L*(.84+r()*.32),L,L*(.87+.35*r())],B=s.pos.length/3;for(let[G,ee]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let z=on(on(_,I,M*G),E,ee*M);y&&(z[1]+=(ee-1)*.029);let se=hi(.41+z[1]*.94+.14*ee,.41,1.38),Q=[z[0]-x[0]*.59,(z[1]-.48)*1.41+.21*ee+.18,z[2]-x[2]*.59];s.vert(z,[w[G+1],w[ee+2]],Vt(O,se),Q)}if(e===0&&v%2===0){let G=[_[0]+E[0]*.079,_[1]+.048,_[2]+E[2]*.079],ee=s.vert(G,[(w[0]+w[2])*.5,(w[1]+w[3])*.5],Vt(O,.48+G[1]),[G[0]*.57,.32+(G[1]-.55),G[2]*.57]);for(let z=0;z<4;z++)s.index.push(B+z,ee,B+(z+1)%4)}else s.index.push(B,B+1,B+2,B,B+2,B+3)}}return s.geometry(!1)}var lh=0,Ma=0;function Yf(i){Ma+=i;let e=.55*Math.sin(Ma*1.3)+.37*Math.sin(Ma*3.41)+.24*Math.sin(Ma*5.79);lh+=(22*(e-ui.value.x)-5.1*lh)*i,ui.value.x+=lh*i,ui.value.y=Ma}var M1=[[7439702,7440723,6387278,8619346,6715214,6255949,7373896,9739877],[6850637,6521931,8031308,6719040],[8162420,7767393,6323558,7504743],[5206862,5797457,5863506,4876364],[9740394,8294486,7767897,8492399],[5533504,5666123,6388812,5335363,5794621]],Sa=new kt,qf=new Je;function Zf(i,e,t,n,s,r){let a=nh(),o=new Map,c=new Map,l=1e5,h=1e5,f=0;for(let v of n){let[b,A]=v,M=Math.floor(b/155),I=Math.floor(A/155),E=M*1e3+I;o.has(E)||o.set(E,{x:M*155+77.5,z:I*155+77.5,trees:[]}),o.get(E).trees.push(v)}function u(v){let[b,A,M,I,E,_]=v,y=En(b,A),w=Xt(y),U=A>24900,L=_??(U&&M>9.2&&E<4.4&&w()<.55?4:M>11&&w()<.1?3:M>8&&w()<.21?2:M<5.2?1:0),O=M1[L],B=L===4?hi(M*.218,2.5,4.6):L===3?E*.69:L===2?E*.94:E*1.14,G=L===4?M*1.13:M*1.05;Sa.position.set(b*.001-16.16,e(b,A),A*.001-16.16),Sa.scale.set(.001*B,.001*G,.001*B*(.86+w()*.31)),Sa.rotation.set(0,w()*It,0),Sa.updateMatrix();let ee=(.82+.36*w())*hi(.63+I*.0045,.91,1.2);qf.setHex(O[y%O.length]).multiplyScalar(ee);let z=s(b,A)*(L===5?1.85:M<5?1.32:1),se=z<(t?27:40)?0:z<(t?84:122)?1:z<(t?240:325)?2:3,Q=L+"/"+se+"/"+(se<3&&L!==3?y%3:0);return{matrix:Sa.matrix.clone(),color:qf.clone(),key:Q}}function d(v,{objects:b,casters:A}){let[M,I,E]=v.split("/").map(Number),_=b.length+A.length,y=c.get(v);if(!y){let L=1147+E*1103+371*M;y={geo:M!==3&&M!==4&&I<3?b1(M,I,E,L):M===4?ih(I,L):M===3?_1(I,L):y1(M,L)},c.set(v,y)}if(!y.mesh||y.capacity<_){y.mesh&&(i.remove(y.mesh),y.mesh.dispose());let L=Math.max(16,2**Math.ceil(Math.log2(_))),O=y.mesh=new si(y.geo,a,L);O.frustumCulled=!1,O.receiveShadow=I<3,O.onBeforeShadow=()=>{O.count=O.userData.casters},O.onAfterShadow=()=>{O.count=O.userData.total},O.instanceMatrix.setUsage(Dl),y.capacity=L,i.add(O)}let w=y.mesh,U=0;for(let L of A)w.setMatrixAt(U,L.matrix),w.setColorAt(U,L.color),U++;w.userData.casters=U,w.castShadow=I<3&&U>0;for(let L of b)w.setMatrixAt(U,L.matrix),w.setColorAt(U,L.color),U++;w.userData.total=U,w.visible=!0,w.count=_,w.instanceMatrix.needsUpdate=!0,w.instanceColor.needsUpdate=!0}let m=new $,g=new $,x=new At,p=new Qi,S=new yi;return(v,b)=>{let A=(v.x+16.16)*1e3,M=(v.z+16.16)*1e3;if(r.getWorldDirection(g),Math.hypot(l-A,h-M)<18&&Math.abs(b-f)<.035&&m.dot(g)>.997)return!1;m.copy(g),p.setFromProjectionMatrix(x.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),l=A,h=M,f=b;for(let{mesh:_}of c.values())_.visible=!1;if(b>3.3)return!1;let I=new Map,E=Math.min(1800,(t?1020:1270)+b*360);for(let _ of o.values())if(!(Math.hypot(_.x-A,_.z-M)>E+110))for(let y of _.trees){let w=Math.hypot(y[0]-A,y[1]-M);if(w>E)continue;let U=y.instance||(y.instance=u(y));if(w>285&&(S.center.setFromMatrixPosition(U.matrix),S.radius=.049+w*104e-6,!p.intersectsSphere(S)))continue;let L=U.key;I.has(L)||I.set(L,{objects:[],casters:[]}),I.get(L)[w<285?"casters":"objects"].push(U)}for(let[_,y]of I)d(_,y);return!0}}(async()=>{let i=C=>document.getElementById(C),t="#3385ff",n=(C,F,Z)=>Math.max(F,Math.min(C,Z)),s=(C,F,Z)=>C+(F-C)*Z,r=Math.PI,a={restore:"M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",plane:"M2 11L22 2l-8 20-3-8zM11 14L22 2",list:"M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",target:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",edit:"M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4",north:"M12 2L4 21l8-5 8 5zM12 2v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",reset:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5",prev:"M5 5v14M19 5L8 12l11 7z",next:"M19 5v14M5 5l11 7-11 7z",play:"M6 3l15 9-15 9z",pause:"M6 4h4v16H6zM14 4h4v16h-4z",close:"M5 5l14 14M19 5L5 19"},o=C=>`<svg viewBox="0 0 24 24" fill="${["play","pause"].includes(C)?"currentColor":"none"}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${a[C]}"/></svg>`;document.querySelectorAll("[data-i]").forEach(C=>C.insertAdjacentHTML("afterbegin",o(C.dataset.i)));let c=C=>{let F=i(C),Z=JSON.parse(F.textContent);return F.remove(),Z},l=Promise.all([ba("grading"),ba("surface"),ba("studio"),ba("sites")]),h=fetch("course-districts.json").then(C=>C.json()),{tiles:f,route:u}=await fetch("highlands.json").then(C=>C.json()),d=`Community Data License Agreement - Permissive - Version 2.0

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
`,[[m,g],x,p=[],S={}]=await h,[v,b,A,M]=await l;If(M),v.levels=b.streets,yf(A);let I=(()=>{let C=new Set(v.trees.remove),F=[],{adjust:Z,orchard:j,mapped:oe}=v.trees;g.forEach((ye,Ne)=>{if(C.has(Ne))return;let Pe=Z[Ne];Pe?F.push([ye[0],ye[1],Pe[0],ye[3],Pe[1],Pe[2]]):F.push(ye)});for(let ye=0;ye<j.length;ye+=3){let Ne=j[ye+2]*.1;F.push([j[ye]*.1,j[ye+1]*.1,Ne,89,Ne*.595,5])}return F.concat(oe)})(),E=[1.018,1.012,1.008,1.006,1.006,1.008,1.01,1.014,.986,.982,.98,.978,.98,.982,.985,.988,.992,1.002,1.004,1.006,1.006,1.006,1.006,1.004,1.002,.998,.995],_=1e4;try{_=+localStorage.venturaGoal||_}catch{}let y=+new URLSearchParams(location.search).get("goal");if(y>=3600&&y<=35999){_=Math.round(y);try{localStorage.venturaGoal=_,history.replaceState(null,"",location.pathname+location.hash)}catch{}}let w=0,U=!1,L="overview",O=[0,26.21875],B=-1,G=!0,ee=[0,8,17,22,26.21875],z=["Ojai loop","Valley descent","River trail","Into Ventura"],se=C=>String(C).padStart(2,"0"),Q=(C,F=!1)=>(C=Math.round(C),(F||C>=3600?Math.floor(C/3600)+":"+se(Math.floor(C/60)%60):Math.floor(C/60))+":"+se(C%60)),we=E.reduce((C,F,Z)=>C+F*Math.min(1,26.21875-Z),0),ke=C=>_*E[Math.min(26,C)]/we,ze=C=>E.reduce((F,Z,j)=>F+ke(j)*n(C-j,0,1),0),Ke=$,lt=C=>new Ke((C[1]-4)*4.04,C[4]*.001,(C[2]-4)*4.04),W=u.map(lt),te=W.map(()=>new Ke);function fe(C){let F=0,Z=u.length-1;for(;Z>F+1;){let j=F+Z>>1;u[j][0]<=C?F=j:Z=j}return F}function Ae(C,F){C=n(C,0,26.21875);let Z=fe(C),j=(C-u[Z][0])/(u[Z+1][0]-u[Z][0]);return F?s(u[Z][F],u[Z+1][F],j):W[Z].clone().lerp(W[Z+1],j)}let Ie=C=>Ae(C,3)*3.28084,je=(C,F)=>(Ie(F)-Ie(C))/((F-C)*52.8),Ee=C=>(C>.049?"+":"")+(Math.abs(C)<.05?0:C).toFixed(1)+"%",Me=C=>C===26.21875?"26.2":String(C),Ge=[0];for(let C=1;C<u.length;C++)Ge.push(Ge[C-1]+Math.max(0,u[C-1][3]-u[C][3])*3.28084);function D(C){let F=fe(C);return Ge[F]+Math.max(0,u[F][3]*3.28084-Ie(C))}let Te=C=>Math.round(C).toLocaleString("en-US"),De=(C,F,Z="")=>`<div><small>${C}</small><b>${F} <em>${Z}</em></b></div>`,ce=C=>C===10500?"At BQ":Q(Math.abs(10500-C))+(C<10500?" under BQ":" over BQ");function ie(){return L==="fly"&&!U&&w>0&&Math.abs(Math.round(w)-w)<1e-5?Math.ceil(w)-1:Math.floor(w)}function Fe(){let C=L==="overview",F=L==="fly",Z=ie(),[j,oe]=F?[Z,Math.min(Z+1,26.21875)]:O,ye=D(oe)-D(j),Ne=ze(oe)-ze(j);i("time").textContent=Q(_),i("bq").textContent=ce(_),i("overview").innerHTML=o("map")+(C?"Sections":"Overview"),i("title").textContent=C?"Full course":F||B<0?w>=26.21875?"Finish":Z===26?"Final 0.22 mi":"Mile "+(Z+1):z[B],i("sub").textContent=C?"Ojai to Ventura":F?"":B>=0?"Mi "+j+"–"+Me(oe)+" · "+Q(Ne):"At "+Q(ze(oe),!0),i("metrics").innerHTML=De(F?"Pace":"Avg pace",Q(Ne/(oe-j)),"/mi")+De(F?"Mi grade":"Avg grade",Ee(je(j,oe)))+De(F?"Mi loss":"Descent",Te(ye),"ft")+De(F?"Loss so far":"Climb",Te(F?D(w):ye+Ie(oe)-Ie(j)),"ft"),i("play").innerHTML=o(U?"pause":"play"),i("play").title=U?"Pause":"Play flyover",i("play").setAttribute("aria-label",i("play").title)}let le=-1,We="",P=!0,T="";function k(){let C=[L,B,_,U,ie(),w===26.21875].join();T!==C&&(Fe(),T=C),L==="fly"&&(i("sub").textContent=Q(ze(w),!0)+" elapsed",i("metrics").lastChild.lastChild.firstChild.nodeValue=Te(D(w))+" "),i("distance").textContent=w.toFixed(2)+" / 26.22 mi",i("read").textContent=Af(ze(w))+"  ·  "+Te(Ie(w))+" ft  ·  "+Ee(je(Math.max(0,w-.04),Math.min(26.21875,w+.04)))+" grade",ue()}let q,J,X,de,ae=0,Le=0,ge=i("profile"),re=ge.getContext("2d"),he=i("overlay"),xe=he.getContext("2d"),$e=document.createElement("canvas"),Ce=[0,5,10,15,20,26.21875],Qe,N,me=C=>6+C/26.21875*(Qe-12),ve=C=>N-21-C/1080*(N-30);function _e(){Qe=ge.clientWidth,N=ge.clientHeight,$e.width=ge.width,$e.height=ge.height;let C=$e.getContext("2d");C.scale(de,de),C.font="11px -apple-system, Arial";for(let j of Ce)C.textAlign=j===0?"left":j===26.21875?"right":"center",C.fillStyle="#e5edf9",C.fillText(Me(j)+(j===26.21875?" mi":""),me(j),N-3),C.fillStyle="#ffffff24",C.fillRect(me(j),8,1,N-27);let F=new Path2D;for(let j of u)F.lineTo(me(j[0]),ve(j[3]*3.28084));C.lineWidth=2,C.strokeStyle="#82bdff",C.stroke(F),F.lineTo(me(26.21875),N-19),F.lineTo(6,N-19),F.closePath();let Z=C.createLinearGradient(0,0,0,N-14);Z.addColorStop(0,"#4f9cffad"),Z.addColorStop(1,"#408aff10"),C.fillStyle=Z,C.fill(F)}function ue(){re.clearRect(0,0,Qe,N),re.drawImage($e,0,0,Qe,N),re.fillStyle="#579bff32",re.fillRect(me(O[0]),4,me(L==="section"?O[1]:w)-me(O[0]),N-22),re.fillStyle="#fff",re.fillRect(me(w)-.75,4,1.5,N-22),re.beginPath(),re.arc(me(w),ve(Ie(w)),4,0,7),re.fill(),ge.setAttribute("aria-valuenow",w.toFixed(4))}let ne=i("modal");function Oe(C){Hi(),ne.innerHTML='<button class=close title="Close">'+o("close")+"</button>"+C,ne.querySelector("button").onclick=()=>ne.close(),ne.showModal(),ne.scrollTop=0}i("goal").onclick=()=>{let C=_;Oe("<h2>Goal time</h2><div id=steps>"+["Hours","Minutes","Seconds"].map((j,oe)=>`<div><button aria-label="Increase ${j}" data-step="${[3600,60,1][oe]}">${o("plus")}</button><output></output><small>${j}</small><button aria-label="Decrease ${j}" data-step="-${[3600,60,1][oe]}">${o("minus")}</button></div>`).join("")+'</div><input aria-label="Target finish time" id=slider type=range step=5><p id=preview></p><button class=primary id=apply>Apply goal</button>');let F=i("slider");function Z(j,oe=!0){C=n(j,3600,35999),oe&&(F.min=Math.max(3600,Math.floor(C/300)*300-900),F.max=Math.min(35999,+F.min+2100)),F.value=C,F.setAttribute("aria-valuetext",Q(C));let ye=Q(C,!0).split(":");ne.querySelectorAll("output").forEach((Ne,Pe)=>Ne.textContent=ye[Pe]),i("preview").innerHTML=Q(C/26.21875)+" /mi · "+ce(C)+"<br><small>Dashboard BQ target · 2:55:00</small>"}ne.querySelectorAll("[data-step]").forEach(j=>j.onclick=()=>Z(C+Number(j.dataset.step))),F.oninput=()=>Z(+F.value,!1),Z(C),i("apply").onclick=()=>{_=C;try{localStorage.venturaGoal=_}catch{}ne.close(),G=!0}};let et=!1;function St(C){et=C,document.body.classList.toggle("cinema",C),C?i("restore").focus({preventScroll:!0}):i("cinema").focus({preventScroll:!0}),us()}i("cinema").onclick=()=>St(!0),i("restore").onclick=()=>St(!1),i("layers").onclick=()=>{let C=[["startView","Ojai orchards",0,1,-.18,0],["arcadeView","Ojai arcade",5.55,.92,-.184,-.022],["valleyView","Valley descent",13.2,1.04,-.105,0],["riverView","Ventura River Trail",21.59,.97,-.043,-.009],["palmView","Palm promenade",25.995,.67,-.17,-.02],["finishView","Ventura approach",26.013,1,0,0],["avenueView","Downtown Ventura",26.105,.69,.08,-.035]];Oe(`<h2>Scenic views</h2>${C.map(([F,Z,j])=>`<button class=choice id="${F}">${Z}<span>${j===0?"Start":"Mi "+j.toFixed(2)}</span></button>`).join("")}
 <button class=primary id=wholeRun>${o("play")} Fly full course</button>
 <p>Drag to orbit and tilt. Pinch or scroll to zoom. Use the frame button to hide the route and controls, then tap the scene to play or pause.</p>
 <details><summary>Map data and credits</summary>
 <p>The streets follow <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> via Geofabrik, under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL</a>. Racecast provides the GPS route. The course uses USGS 3DEP elevations with physical vertical scale, road cuts and a graded river profile. Distant terrain uses Mapzen / AWS Terrain Tiles.</p>
 <p>Microsoft Global ML Building Footprints, USGS coastal LiDAR and land cover estimated from USDA NAIP inform the model. Architecture, vegetation and street details are reconstructed for visualization. Positions, dimensions and finishes are approximate.</p><details><summary>Microsoft data license</summary><pre>${d}</pre></details></details>`);for(let[F,,Z,j,oe,ye]of C)i(F).onclick=()=>{ne.close(),Os(Z),Mt=j,en=oe,Wn=ye,us()};i("wholeRun").onclick=()=>{ne.close(),Nc(),dh()}};function yt(C=[0,1,2,3]){Oe("<h2>Course sections</h2>"+C.map(F=>`<button class=choice data-part="${F}">${z[F]} <span>Mi ${ee[F]}–${Me(ee[F+1])} · ${Q(ze(ee[F+1])-ze(ee[F]))}</span></button>`).join("")),ne.querySelectorAll("[data-part]").forEach(F=>F.onclick=()=>{ne.close(),Fc(+F.dataset.part)})}i("splits").onclick=()=>{Oe("<h2>Mile splits</h2><p>"+Q(_)+" goal · Choose a row to view that mile.</p><table><thead><tr><th>Mile</th><th>Pace</th><th>Elapsed</th><th>Grade</th><th>Loss ft</th><th>Σ loss ft</th></tr></thead><tbody>"+E.map((C,F)=>{let Z=Math.min(F+1,26.21875);return`<tr class="${F===ie()?"current":""}"><td><button>${F===26?"0.22":F+1}</button></td><td>${Q(ke(F))}</td><td>${Q(ze(Z),!0)}</td><td>${Ee(je(F,Z))}</td><td>${Te(D(Z)-D(F))}</td><td>${Te(D(Z))}</td></tr>`}).join("")+'</tbody></table><p>Σ loss is cumulative descent. Grades use net change. GPS estimates via <a href="https://racecast.io/race/ventura-marathon" target="_blank">Racecast</a> · USDA NAIP / USGS · USGS 3DEP and Mapzen terrain.</p>'),ne.querySelectorAll("tbody tr").forEach((C,F)=>C.onclick=()=>{ne.close(),Oc(F)})};let Un=new Map;function Cn(C,F){let Z=Math.floor(C*2),j=Math.floor(F*2),oe=Un.get(Z+"-"+j);if(!oe)return null;let ye=(C*2-Z)*192,Ne=(F*2-j)*192,Pe=Math.floor(Ne)*193+Math.floor(ye),Re=ye%1,He=Ne%1;return(Re+He<1?oe[Pe]*(1-Re-He)+oe[Pe+1]*Re+oe[Pe+193]*He:oe[Pe+194]*(Re+He-1)+oe[Pe+1]*(1-He)+oe[Pe+193]*(1-Re))/32e3}function Lc(){u.forEach((C,F)=>W[F].y=Cn(C[1],C[2])),us()}let os=new Map;for(let C=1;C<W.length;C++){let F=W[C-1],Z=W[C],j=(F.x+16.16)*1e3,oe=(F.z+16.16)*1e3,ye=(Z.x-F.x)*1e3,Ne=(Z.z-F.z)*1e3,Pe={x:j,z:oe,u:ye,v:Ne,s:1/Math.max(.01,ye*ye+Ne*Ne)};for(let Re=Math.floor((j-465)/215);Re<=Math.floor((j+465)/215);Re++)for(let He=Math.floor((oe-465)/215);He<=Math.floor((oe+465)/215);He++){let Ye=Re*2048+He;os.has(Ye)||os.set(Ye,[]),os.get(Ye).push(Pe)}}function Tr(C,F){let Z=os.get(Math.floor(C/215)*2048+Math.floor(F/215));if(!Z)return 500;let j=25e4;for(let oe of Z){let ye=C-oe.x,Ne=F-oe.z,Pe=n((ye*oe.u+Ne*oe.v)*oe.s,0,1);ye-=Pe*oe.u,Ne-=Pe*oe.v,j=Math.min(j,ye*ye+Ne*Ne)}return Math.sqrt(j)}let Pt=new Yr,cn=new _n(43,1,.003,115);Pt.background=new Je(11650251),Pt.fog=new qr(11650251,19,52);let Hn;try{Hn=new _c({canvas:i("terrain"),antialias:!1,alpha:!1})}catch(C){throw i("loading").textContent="3D terrain needs WebGL 2. Try a browser with hardware acceleration.",C}i("terrain").addEventListener("webglcontextlost",C=>{C.preventDefault(),Hi(),hn=!1,i("loading").hidden=!1,i("loading").textContent="Restoring terrain…"}),i("terrain").addEventListener("webglcontextrestored",()=>{hn=!0,G=!0,i("loading").hidden=!0});let wa=Nf(Pt,Hn,()=>G=!0),Gi=new ta(13230591,9994605,1.375);Pt.add(Gi);let Ta=new Je(16751442),Fs=new Je(16770753),Aa=new Je(13028344),Ea=new Je(12638719);function Uc(){let C=Tf(Ae(w,1),Ae(w,2),ze(w),Ln),F=ci.smoothstep(C,-3,14),Z=ci.smoothstep(C,-.7,6);ln.color.copy(Ta).lerp(Fs,ci.smoothstep(C,.5,32)),ln.intensity=Z*(4.72+1.03*(1-F)),Gi.intensity=1.23+.055*F,Gi.color.copy(Aa).lerp(Ea,F),Pt.environmentIntensity=.15+.13*F}let ln=new ia(16768950,4.93);ln.position.set(-4,4,2),Pt.add(ln);let Ca=Of(Hn,Pt,cn,ln),cs=[],ls=new Map,pi=160;function R(C,F){let Z=Math.floor(C/pi)+":"+Math.floor(F/pi);return ls.has(Z)||ls.set(Z,{x:(Math.floor(C/pi)+.5)*pi*.001-16.16,z:(Math.floor(F/pi)+.5)*pi*.001-16.16,b:[],roads:[]}),ls.get(Z)}function V(C,F){return cs.find(Z=>C>=Z.x&&F>=Z.z&&C<Z.x+Z.n&&F<Z.z+Z.n)}function Y(C,F){let Z=Cn(C/4040,F/4040);if(Z!==null)return Z;let j=V(C,F);if(!j)return 0;let oe=(C-j.x)/j.n*j.r,ye=(F-j.z)/j.n*j.r,Ne=Math.floor(oe),Pe=Math.floor(ye),Re=Ne+Pe*(j.r+1),He=j.heights;return s(s(He[Re],He[Re+1],oe-Ne),s(He[Re+j.r+1],He[Re+j.r+2],oe-Ne),ye-Pe)/32e3}let K,H,pe,Se,Be,Ue;function nt(C,F){let Z=new yn;C.b.length&&Se(Z,C.b,F),Pt.add(Z),C.group=Z,C.near=F}function it(){cs.sort((C,F)=>C.n-F.n),m.forEach((C,F)=>{C.data=x[F],C.ridge=b.roof[F],C.mat=p[F],C.hips=S[F],C.id=F,R(C[1],C[2]).b.push(C)}),bf(Pt,Y),Se=Xf(Y),Ue=Wf(v,Y,Pt,zf(Y)),Be=kf(I,m),K=wf(Pt,cs,Y,X),pe=Zf(Pt,Y,X,I,Tr,cn),H=Uf(M,Pt,Y,X),ln.castShadow=!0,ln.shadow.mapSize.set(2048,2048),Object.assign(ln.shadow.camera,{left:-.216,right:.216,top:.216,bottom:-.216,near:6.26,far:7.74}),ln.shadow.camera.updateProjectionMatrix(),ln.shadow.bias=-67e-6,ln.shadow.normalBias=155e-6,ln.shadow.radius=1.32,Pt.add(ln.target),Hn.shadowMap.type=sa,Hn.shadowMap.autoUpdate=!1,Hn.shadowMap.enabled=!0}let qe=new Ke(100,100,100),ct=[],bt=new Ke;function Bt(C,F){let Z=[];K(C,F),Be(C,F);let j=pe(C,F),oe=H(C,F);j=oe||j;let ye=Ue(C,F);j=j||ye;for(let Re of ls.values()){let He=Math.hypot(Re.x-C.x,Re.z-C.z),Ye=F<3.6&&He<Math.min(1.6,1.045+F*.37),ht=Ye&&(Re.near??Tr((Re.x+16.16)*1e3,(Re.z+16.16)*1e3)<260);Re.group&&(Re.group.visible=Ye,Ye&&(Re.last=performance.now())),Ye&&!Re.group&&Z.push([He,Re,ht])}Z.sort((Re,He)=>Re[0]-He[0]);let Ne=performance.now(),Pe=0;for(let[,Re,He]of Z)if(ct.push(Re),nt(Re,He),Re.last=performance.now(),j=!0,Pe++,Pe>=6&&performance.now()-Ne>7||Pe>=19)break;if(ct.length>192){ct.sort((He,Ye)=>Ye.last-He.last);let Re=ct.filter((He,Ye)=>Ye<163||He.group.visible);for(let He of ct)Re.includes(He)||(_r(He.group),He.group=null);ct=Re}if(qe.distanceTo(C)>.016||bt.distanceTo(Ln)>.0016||j&&!U){qe.copy(C),bt.copy(Ln);let Re=.432/ln.shadow.mapSize.x,He=new Ke(Ln.z,0,-Ln.x).normalize(),Ye=new Ke().crossVectors(Ln,He),ht=ln.target.position.copy(C);for(let Lt of[He,Ye]){let Et=C.dot(Lt);ht.addScaledVector(Lt,Math.round(Et/Re)*Re-Et)}ln.position.copy(ht).addScaledVector(Ln,7),Hn.shadowMap.needsUpdate=!0}return Pe<Z.length||ye||oe}let zt=new Set(f.filter(C=>C[2]===.5).map(C=>C[0]+","+C[1])),wt=xf(v.axes,matchMedia("(pointer:coarse)").matches),Xe=new Map;for(let C of I){let F=Math.floor(C[0]/2020),Z=Math.floor(C[1]/2020);for(let j=F-1;j<=F+1;j++)for(let oe=Z-1;oe<=Z+1;oe++){if(Math.abs(C[0]-j*2020-1010)>1044||Math.abs(C[1]-oe*2020-1010)>1044)continue;let ye=j*32+oe;Xe.has(ye)||Xe.set(ye,[]),Xe.get(ye).push(C)}}function Dt(C,F,Z){let j=Xe.get(2*F*32+2*Z);if(!j)return C;let oe=document.createElement("canvas"),ye=C.width,Ne=ye/2020;oe.width=oe.height=ye;let Pe=oe.getContext("2d");Pe.drawImage(C,0,0),Pe.globalCompositeOperation="destination-out";let Re=document.createElement("canvas");Re.width=Re.height=48;let He=Re.getContext("2d"),Ye=He.createRadialGradient(24,24,0,24,24,24);Ye.addColorStop(0,"#000000ac"),Ye.addColorStop(.49,"#00000075"),Ye.addColorStop(1,"#00000000"),He.fillStyle=Ye,He.fillRect(0,0,48,48);for(let[ht,Lt,Et,Nn,Ze,tt]of j){let Ve=(tt===4?.78:Ze>2.5?1.425:1.65)*Ze*Ne;Pe.drawImage(Re,(ht-F*4040)*Ne-Ve,(Lt-Z*4040)*Ne-Ve,Ve*2,Ve*2)}return oe}async function xt([C,F,Z,j,oe,ye]){let Ne=new Image;Ne.src="data:image/webp;base64,"+ye,await Ne.decode();let Pe=Z===.5?Dt(Ne,C,F):Ne;if(matchMedia("(pointer:coarse)").matches&&Ne.width>768){let tt=Pe;Pe=document.createElement("canvas"),Pe.width=Pe.height=Z===.5?704:640,Pe.getContext("2d").drawImage(tt,0,0,Pe.width,Pe.height)}let Re=new pn(Pe);Re.colorSpace=oi,Re.anisotropy=4,Re.needsUpdate=!0;let He=atob(oe),Ye=new Uint8Array(He.length);for(let tt=0;tt<He.length;tt++)Ye[tt]=He.charCodeAt(tt);let ht=new Uint16Array(Ye.buffer);Z===.5&&Un.set(C*2+"-"+F*2,ht);let Lt=new Oi(Z*4.04,Z*4.04,j,j);Lt.rotateX(-r/2);let Et=Lt.attributes.position;for(let tt=0;tt<Et.count;tt++)Et.setY(tt,ht[tt]/(Z>2?4e3:32e3));Lt.computeVertexNormals();let Nn=new Float32Array(Et.count);for(let tt=0;tt<=j;tt++)for(let Ve=0;Ve<=j;Ve++){let st=tt*(j+1)+Ve,ot=Et.getY(st),Ut=0;for(let vt of[1,4,12]){let Ct=Math.min(vt,Ve,j-Ve),gt=Math.min(vt,tt,j-tt)*(j+1),Yt=(4*ot-Et.getY(st-Ct)-Et.getY(st+Ct)-Et.getY(st-gt)-Et.getY(st+gt))*j/(vt*Z*4.04);Ut+=n(Yt,-.66,.44)*.34}Nn[st]=Ut*n(Math.min(Ve,tt,j-Ve,j-tt)/5,0,1)}if(Lt.setAttribute("exposure",new bn(Nn,1)),Z===2){let tt=Lt.index.array,Ve=[];for(let st=0;st<j;st++)for(let ot=0;ot<j;ot++){if(zt.has(C+Math.floor(ot/(j/4))/2+","+(F+Math.floor(st/(j/4))/2)))continue;let Ut=6*(ot+st*j);for(let vt=0;vt<6;vt++)Ve.push(tt[Ut+vt])}Lt.setIndex(Ve)}let Ze=new sn(Lt,Vf(Re,!1,{polygonOffset:!0,polygonOffsetFactor:.01,polygonOffsetUnits:6},wt(C,F,Z)));Ze.position.set((C+Z/2-4)*4.04,0,(F+Z/2-4)*4.04),Pt.add(Ze),Ze.receiveShadow=Z===.5,Z<=2&&cs.push({x:C*4040,z:F*4040,n:Z*4040,r:j,heights:ht})}let mt,Qt,en=0,Wn=0,Mt=1,qt=26.21875,hn=!1,tn=C=>Math.atan2(Math.sin(C),Math.cos(C));function mn(){let[C,F]=O,Z=Ae(C),j=Ae(F),oe=j.clone().sub(Z),ye=X?Math.atan2(oe.x,oe.z):Math.atan2(oe.z,-oe.x);L==="overview"&&(ye=X?-.28:1.03);let Ne=X?1.15:.84,Pe=Math.sin(ye),Re=Math.cos(ye),He=1/0,Ye=-1/0,ht=1/0,Lt=-1/0;for(let ot=fe(C);ot<=Math.min(W.length-1,fe(F)+1);ot++){let{x:Ut,z:vt}=W[ot],Ct=Ut*Re-vt*Pe,gt=Ut*Pe+vt*Re;He=Math.min(He,Ct),Ye=Math.max(Ye,Ct),ht=Math.min(ht,gt),Lt=Math.max(Lt,gt)}let Et=(He+Ye)/2,Nn=(ht+Lt)/2,Ze=new Ke(Et*Re+Nn*Pe,(Z.y+j.y)/2,Nn*Re-Et*Pe),tt=X?q-60:q-200,Ve=Le,st=.72;for(let ot=fe(C);ot<=Math.min(W.length-1,fe(F)+1);ot++){let{x:Ut,y:vt,z:Ct}=W[ot].clone().sub(Ze),gt=Ut*Pe+Ct*Re,Yt=gt*Math.cos(Ne)+vt*Math.sin(Ne);st=Math.max(st,Yt+Math.max(Math.abs(Ut*Re-Ct*Pe)/Math.max(tt,160),Math.abs(gt*Math.sin(Ne)-vt*Math.cos(Ne))/Math.max(Ve,140))*J/Math.tan(43*r/360))}Qt={center:Ze,yaw:ye,pitch:Ne,dist:st*1.04}}let hs;function Kn(){hs&&(Qt=hs(w,X))}function hh(){P=!0,q=innerWidth,J=innerHeight,X=q<=790&&J>550,de=Math.min(devicePixelRatio,2),Hn.setPixelRatio(Math.min(de,1.65,Math.sqrt((X?89e4:2e6)/(q*J)))),Hn.setSize(q,J,!1);for(let C of[he,ge])C.width=C.clientWidth*de,C.height=C.clientHeight*de,C.getContext("2d").setTransform(de,0,0,de,0,0);_e(),cn.aspect=q/J,cn.updateProjectionMatrix(),us()}function $f(){let C=document.querySelector("footer").getBoundingClientRect();if(document.body.style.setProperty("--cardTop",J-C.top+"px"),et){ae=0,Le=J*.85;return}let F=i("goal").getBoundingClientRect().bottom+(X?47:34),Z=C.top-24;ae=(F+Z)/J-1,Le=Z-F}function us(){$f(),L==="fly"?Kn():mn(),G=!0}function Ra(){en=Wn=0,Mt=1,us()}function Hi(){U=!1,G=!0}function Nc(){Hi(),w=0,L="overview",B=-1,O=[0,26.21875],qt=26.21875,Ra()}function uh(C,F,Z){Hi(),L="section",O=[C,F],B=Z,w=C,qt=F,Ra()}let fh=C=>C<8?0:C<17?1:C<22?2:3,Fc=C=>uh(ee[C],ee[C+1],C),Oc=C=>uh(C,Math.min(C+1,26.21875),-1);function dh(C=!1){!C&&L!=="fly"&&(O=[0,26.21875],qt=26.21875),w>=qt-1e-4&&(w=O[0]);let F=L!=="fly";L="fly",U=!0,Bs=F?1.25:0,F?Ra():us()}function Os(C){ps=0;let F=L!=="fly";Hi(),w=n(C,0,26.21875),qt=26.21875,O=[0,26.21875],L="fly",B=-1,F?Ra():Kn(),mt=null,Bs=0,k(),G=!0}i("exit").onclick=C=>{C.preventDefault(),location.replace(i("exit").href)},i("overview").onclick=()=>L==="overview"?yt():Nc(),i("play").onclick=()=>U?Hi():dh(L==="section");function ph(C){if(L==="section")return B>=0?Fc((B+C+4)%4):Oc((O[0]+C+27)%27);Os(C<0?Math.ceil(w-1e-5)-1:Math.floor(w+1e-5)+1)}i("prev").onclick=()=>ph(-1),i("next").onclick=()=>ph(1),i("north").onclick=()=>{en=-Qt.yaw,G=!0};function Ia(C){Mt=n(Mt*C,L==="fly"?.32:.22,Math.max(1,Math.min(4,34/Qt.dist))),G=!0}i("plus").onclick=()=>Ia(.72),i("minus").onclick=()=>Ia(1.39),he.onwheel=C=>{C.preventDefault(),Ia(Math.exp(n(C.deltaY*.002,-.3,.3)))};let Jf=0,Bc=0;function zc(C){Jf=C.pointerId,Bc=performance.now();let F=ge.getBoundingClientRect(),Z=(C.clientX-F.left)*Qe/F.width,j=(C.clientY-F.top)*N/F.height,oe=Ce.find(ye=>Math.abs(me(ye)-Z)<(j>N-18?16:0));Os(oe??(Z-6)/(Qe-12)*26.21875)}ge.onpointerdown=C=>{ge.setPointerCapture(C.pointerId),zc(C)},ge.onpointermove=C=>{ge.hasPointerCapture(C.pointerId)&&zc(C)},ge.onpointercancel=()=>{Bc=0,G=!0},ge.onpointerup=C=>{ge.hasPointerCapture(C.pointerId)&&zc(C),Bc=0,G=!0},window.onkeydown=C=>{if(!(ne.open||C.target.tagName==="SELECT")){if(C.target===ge){let F={Home:0,End:26.21875,ArrowRight:w+.1,ArrowUp:w+.1,ArrowLeft:w-.1,ArrowDown:w-.1,PageUp:w+1,PageDown:w-1};if(C.key in F){C.preventDefault(),Os(F[C.key]);return}}if(C.key==="Escape"&&et){St(!1);return}C.code==="Space"&&(et||C.target.tagName!=="BUTTON")&&(C.preventDefault(),i("play").click()),C.key==="ArrowLeft"&&i("prev").click(),C.key==="ArrowRight"&&i("next").click(),C.key==="Escape"&&Nc()}};let mi=new Map,Pa=0,mh=()=>{let[C,F]=mi.values();return Math.hypot(C.clientX-F.clientX,C.clientY-F.clientY)};he.onpointerdown=C=>{he.setPointerCapture(C.pointerId),mi.set(C.pointerId,C),Pa=mi.size>1?100:0},he.onpointermove=C=>{if(!mi.has(C.pointerId))return;let F=mi.get(C.pointerId),Z=C.clientX-F.clientX,j=C.clientY-F.clientY;if(Pa+=Math.abs(Z)+Math.abs(j),mi.size===2){let oe=mh();mi.set(C.pointerId,C),Ia(oe/Math.max(1,mh()))}else Pa>4&&(en-=Z*.006,Wn=n(Wn+j*.005,-.49,.82),G=!0);mi.set(C.pointerId,C)},he.onpointercancel=C=>mi.delete(C.pointerId),he.onpointerup=C=>{if(mi.delete(C.pointerId),Pa>6)return;if(et){i("play").click();return}let F=30,Z=-1;if(te.forEach(({x:oe,y:ye,z:Ne},Pe)=>{let Re=Math.hypot(oe-C.clientX,ye-C.clientY);Ne<1&&Ne>-1&&Re<F&&(F=Re,Z=Pe)}),Z<0)return;let j=u[Z][0];if(L==="overview"){let oe=new Set;te.forEach((ye,Ne)=>{Math.hypot(ye.x-C.clientX,ye.y-C.clientY)<F+4&&oe.add(fh(u[Ne][0]))}),oe.size>1?yt([...oe]):Fc(fh(j))}else L==="section"?Oc(Math.floor(j)):Os(j)};function fs(C){return C.project(cn),C.x=(C.x+1)*q/2,C.y=(1-C.y)*J/2,C}let Wi;function xh(){let C=[{mi:0,world:W[0]}];for(let F=1;F<W.length-1;F++){let Z=u[F-1][0],j=u[F][0],oe=u[F+1][0],ye=Math.min(.0042,(j-Z)*.49,(oe-j)*.49);if(ye<=0)continue;let Ne=Ae(j-ye),Pe=W[F],Re=Ae(j+ye);if(Ne.clone().add(Re).addScaledVector(Pe,-2).length()<15e-5){C.push({mi:j,world:Pe});continue}for(let Ye=0;Ye<=8;Ye++){let ht=Ye/8;C.push({mi:j+ye*(2*ht-1),world:Ne.clone().multiplyScalar((1-ht)**2).addScaledVector(Pe,2*ht*(1-ht)).addScaledVector(Re,ht*ht)})}}return C.push({mi:26.21875,world:W[W.length-1]}),C}function kc(C){let F=0,Z=Wi.length-1;for(;Z>F+1;){let j=F+Z>>1;Wi[j].mi>C?Z=j:F=j}return F}function ds(C){C=n(C,0,26.21875);let F=kc(C),Z=Wi[F],j=Wi[F+1];return Z.world.clone().lerp(j.world,(C-Z.mi)/Math.max(1e-8,j.mi-Z.mi))}function Kf(){if(xe.clearRect(0,0,q,J),et)return;let C=L==="fly",F=n(mt.dist*1.85,.15,.81),Z=new Path2D,j=new Path2D,oe=!1;for(let Ze=0;Ze<W.length;Ze++){let tt=u[Ze][0];if(C&&Math.abs(tt-w)>F){te[Ze].z=2;continue}let{x:Ve,y:st,z:ot}=fs(te[Ze].copy(W[Ze]));if(!C){if(ot>=1||ot<=-1||Ve<-1800||Ve>q+1800||st<-1800||st>J+1800){oe=!1;continue}oe?Z.lineTo(Ve,st):Z.moveTo(Ve,st),oe=!0}}xe.save(),xe.lineJoin=xe.lineCap="round";function ye(Ze,tt,Ve){xe.lineWidth=Ve,xe.strokeStyle=tt,xe.stroke(Ze)}function Ne(Ze,tt){xe.fillStyle=tt,xe.fill(Ze)}function Pe(Ze,tt,Ve,st){let ot=new Path2D;return ot.arc(Ze,tt,Ve,0,2*r),Ne(ot,st),ot}function Re(Ze,tt,...Ve){let st=xe.createLinearGradient(0,Ze,0,tt);return Ve.forEach((ot,Ut)=>st.addColorStop(Ut/(Ve.length-1),ot)),st}function He(Ze=0,tt=0){xe.shadowColor="#04152973",xe.shadowBlur=Ze*de,xe.shadowOffsetY=tt*de}let Ye=[],ht;if(C){let tt=function(Ve,st,ot){let Ut=(X?3.15:3.9)*(ot?1:.69),vt=kc(Ve)+1,Ct=kc(st),gt=[];function Yt(){if(gt.length<2){gt.length=0;return}for(let Zt=0;Zt<gt.length;Zt++){let Rt=gt[Zt],xn=gt[Zt-1]||Rt,nn=gt[Zt+1]||Rt,Qn=Math.atan2(nn.y-xn.y,nn.x-xn.x);Rt.nx=-Math.sin(Qn),Rt.ny=Math.cos(Qn)}let Jt=(Zt,Rt)=>{let xn=new Path2D;for(let nn of gt)xn.lineTo(nn.x+nn.nx*nn.k*Zt,nn.y+nn.ny*nn.k*Zt);for(let nn=gt.length-1;nn>=0;nn--){let Qn=gt[nn];xn.lineTo(Qn.x-Qn.nx*Qn.k*Zt,Qn.y-Qn.ny*Qn.k*Zt)}xn.closePath(),Ne(xn,Rt)};Jt(Ut+2.25,"#05183b96"),Jt(Ut+1.32,ot?"#f2fbff":"#e5f2ffcd"),Jt(Ut,ot?Re(ht.y-J*.28,ht.y+J*.26,"#51cbff","#1774ff","#1553e8"):"#6387a9"),gt.length=0}let Da=(Jt,Zt)=>{let Rt=Ze(Jt),xn=n((F-Math.abs(Zt-w))/(F*.42),0,1);Rt.k*=xn*xn*(3-2*xn);let nn=gt[gt.length-1];(!nn||Math.hypot(Rt.x-nn.x,Rt.y-nn.y)>.15)&&gt.push(Rt)},xi,$t,Xn=-cn.near,jn=(Jt,Zt)=>{let Rt=Jt.clone().applyMatrix4(cn.matrixWorldInverse);if(xi&&Rt.z<Xn!=xi.z<Xn){let xn=(Xn-xi.z)/(Rt.z-xi.z);Da(xi.lerp(Rt,xn),s($t,Zt,xn)),Rt.z>=Xn&&Yt()}xi=Rt,$t=Zt,Rt.z<Xn&&Da(Rt.clone(),Zt)};jn(ds(Ve),Ve);for(let Jt=vt;Jt<=Ct;Jt++)jn(Wi[Jt].world,Wi[Jt].mi);jn(ds(st),st),Yt()};Wi??=xh(),ht=fs(ds(w));let Ze=Ve=>{let st=-Ve.z;Ve.applyMatrix4(cn.projectionMatrix),Ve.x=(Ve.x+1)*q/2,Ve.y=(1-Ve.y)*J/2;let ot=n(mt.dist/st,.038,2.7);return{x:Ve.x,y:Ve.y,k:Math.pow(ot,.78)}};w>0&&tt(Math.max(0,w-F),w,!1),w<26.21875&&tt(w,Math.min(26.21875,w+F),!0),xe.globalCompositeOperation="destination-in",xe.fillStyle=Re(ht.y-J*.37,ht.y-J*.015,"#0000","#0007","#000f","#000f"),xe.fillRect(0,0,q,J),xe.globalCompositeOperation="source-over",Ye.push([ht.x,ht.y,25,25])}else{let Ze=X?3.6:4.35;if(L==="section"){let[Ve,st]=O,ot=fs(Ae(Ve)),Ut=fs(Ae(st));oe=!1;let vt=({x:Ct,y:gt,z:Yt})=>{if(Yt<=-1||Yt>=1){oe=!1;return}oe?j.lineTo(Ct,gt):j.moveTo(Ct,gt),oe=!0};vt(ot);for(let Ct=fe(Ve)+1;Ct<=fe(st);Ct++)vt(te[Ct]);vt(Ut),ye(Z,"#132d47a0",Ze+1.4),ye(Z,"#e2eeffc9",Ze-.8)}let tt=L==="section"?j:Z;He(4,1.5),ye(tt,"#082863c0",Ze+3.8),He(),ye(tt,"#f7fcff",Ze+2.5),ye(tt,"#176df6",Ze)}let Lt=document.querySelector("footer").getBoundingClientRect().top,Et=i("tools").getBoundingClientRect();function Nn(Ze,tt,Ve=!1){if(C&&Math.abs(Ze-w)>F*.85)return;let{x:st,y:ot,z:Ut}=fs(C?ds(Ze):Ae(Ze));if(Ut>=1||Ut<=-1||ot>Lt+10)return;let vt=Ve?Ze===0?32:36:12;if(st<0||st>q||ot<0)return;let Ct,gt,Yt=1/0,Da=Ve?C?[[0,-48]]:[[0,-30],[0,30],[44,-23],[-44,-23],[44,23],[-44,23]]:[[0,0]];for(let[$t,Xn]of Da){let jn=st+$t,Jt=ot+Xn;if(jn<vt+3||jn>q-vt-3||Jt<75||Jt>Lt-15||Jt<Et.bottom+16&&Jt>Et.top-16&&jn>=Et.left-vt-4&&jn<=Et.right+vt+4||Ye.some(([Rt,xn,nn,Qn])=>Math.abs(Rt-jn)<nn+vt+6&&Math.abs(xn-Jt)<Qn+17))continue;let Zt=0;if(Ve&&!C)for(let Rt of te)Rt.z<1&&Rt.z>-1&&Math.abs(Rt.x-jn)<vt+6&&Math.abs(Rt.y-Jt)<19&&Zt++;if(Zt<Yt&&(Yt=Zt,Ct=jn,gt=Jt),Zt===0)break}if(!isFinite(Yt))return;if(Ye.push([Ct,gt,vt,12]),xe.save(),xe.translate(Ct,gt),Ve){let $t=new Path2D;$t.moveTo(0,0),$t.lineTo(st-Ct,ot-gt),ye($t,"#14213ace",3.8),ye($t,"#fff",2),(!C||Math.hypot(ht.x-st,ht.y-ot)>20)&&Pe(st-Ct,ot-gt,4,"white")}let xi=new Path2D;if(xi.roundRect(-vt,-12,2*vt,24,Ve?8:12),He(5,2),Ne(xi,Re(-12,12,"#28333e","#111922")),He(),ye(xi,"#ffffffdf",1.35),Ve)if(Ze===0){let $t=new Path2D;$t.moveTo(-22,-5),$t.lineTo(-14,0),$t.lineTo(-22,5),$t.closePath(),Ne($t,"#73c4ff")}else{xe.fillStyle="#fff";for(let $t=0;$t<4;$t++)for(let Xn=0;Xn<3;Xn++)($t+Xn)%2===0&&xe.fillRect(-26+$t*3,-4.5+Xn*3,3,3)}xe.fillStyle="white",xe.textAlign="center",xe.textBaseline="middle",xe.font=Ve?"650 12px system-ui, sans-serif":"650 11px system-ui, sans-serif",xe.fillText(tt,Ve?8:0,.35),xe.restore()}if(Nn(0,"Start",!0),Nn(26.21875,"Finish",!0),L==="overview")for(let Ze of[5,15,20,10,25])Nn(Ze,Ze);else for(let Ze=1;Ze<=26;Ze++)(C||Ze>=O[0]&&Ze<=O[1])&&Nn(Ze,Ze);if(C&&ht.z<1&&ht.z>-1){let Ze=fs(ds(w-.0018)),tt=fs(ds(w+.0035));xe.save(),xe.translate(ht.x,ht.y);let Ve=X?.93:1;xe.scale(Ve,Ve),Pe(0,0,24,"#126fff35"),He(6,2.5),Pe(0,0,16.1,Re(-16,16,"#ffffff","#ebf4ff")),He();let st=xe.createRadialGradient(-4,-11,1,0,2,16);st.addColorStop(0,"#55b6ff"),st.addColorStop(.65,"#1780ff"),st.addColorStop(1,"#0754e0"),Pe(0,0,13.35,st),xe.rotate(Math.atan2(tt.y-Ze.y,tt.x-Ze.x)+r/2);let ot=new Path2D("M -.9 -8.1 Q 0 -9.9 .9 -8.1 L 7.25 5.7 Q 7.85 7.2 6.3 6.65 L .75 4.05 Q 0 3.75 -.75 4.05 L -6.3 6.65 Q -7.85 7.2 -7.25 5.7 Z");Ne(ot,"#fff"),xe.restore()}xe.restore(),i("north").firstChild.style.transform="rotate("+-mt.yaw+"rad)"}let gh=0,Bs=0,vh=0,ps=0;function jf(C,F,Z,j){let oe=0,ye=(C.x+16.16)*1e3,Ne=(C.z+16.16)*1e3;for(let Pe of[0,.17,.33,.5,.71]){let Re=s(ye,(F.x+16.16)*1e3,Pe),He=s(Ne,(F.z+16.16)*1e3,Pe),Ye=Y(Re,He)+.0055*(1-Pe);oe=Math.max(oe,(Ye-s(C.y,F.y,Pe))/(1-Pe))}for(let Pe of[-1,0,1])for(let Re of[-1,0,1]){let He=ls.get(Math.floor(ye/pi)+Pe+":"+(Math.floor(Ne/pi)+Re));if(He)for(let Ye of He.b){if(!Ye.extent){let ot=1/0,Ut=-1/0,vt=1/0,Ct=-1/0,gt=0;for(let Yt=1;Yt<Ye.length;Yt+=2)ot=Math.min(ot,Ye[Yt]),Ut=Math.max(Ut,Ye[Yt]),vt=Math.min(vt,Ye[Yt+1]),Ct=Math.max(Ct,Ye[Yt+1]),gt+=Y(Ye[Yt],Ye[Yt+1]);Ye.extent=[ot,Ut,vt,Ct,gt*2/(Ye.length-1)+Ye[0]*.001075+.004]}let[ht,Lt,Et,Nn,Ze]=Ye.extent;if(Ze<C.y)continue;let tt=Math.max(0,ht-ye,ye-Lt),Ve=Math.max(0,Et-Ne,Ne-Nn),st=1-ci.smoothstep(Math.sqrt(tt*tt+Ve*Ve),1,24);oe=Math.max(oe,(Ze-C.y)*st)}}return ps=j?oe:s(ps,oe,1-Math.exp(-Z*(oe>ps?15:5))),C.y+=ps,Math.abs(ps-oe)}function _h(C){requestAnimationFrame(_h);let F=Math.min(.05,(C-gh)/1e3);if(gh=C,U&&Yf(F),!hn||!U&&!G)return;let Z=Qt;U&&Bs>0?Bs-=F:U&&i("loading").hidden&&(w=Math.min(qt,w+F*26.21875/600*Number(i("speed").value)),w>=qt&&Hi(),Kn());let j=L==="fly",oe={...Qt,yaw:Qt.yaw+en,pitch:n(Qt.pitch+Wn,.185,1.55),dist:Qt.dist*Mt,ox:0,oy:ae+(j?et?.108:.16:0)},ye=!mt;mt||(mt={...oe,center:oe.center.clone()});let Ne=1-Math.exp(-F*7);j&&Bs<=0?mt.center.copy(oe.center):mt.center.lerp(oe.center,Ne),!ye&&j&&Bs<=0&&Z!==Qt&&(mt.yaw+=tn(Qt.yaw-Z.yaw),mt.pitch+=oe.pitch-n(Z.pitch+Wn,.185,1.55),mt.dist+=(Qt.dist-Z.dist)*Mt),mt.yaw+=tn(oe.yaw-mt.yaw)*Ne;let Pe=mt.center.distanceTo(oe.center)+Math.abs(tn(oe.yaw-mt.yaw));for(let Et of["pitch","dist","ox","oy"])mt[Et]=s(mt[Et],oe[Et],Ne),Pe+=Math.abs(oe[Et]-mt[Et]);let{yaw:Re,pitch:He,dist:Ye,center:ht}=mt;cn.position.setFromSphericalCoords(Ye,r/2-He,Re).add(ht),j&&Ye<.45?Pe+=jf(cn.position,ht,F,ye):ps=0,cn.lookAt(ht),cn.updateMatrixWorld(),cn.projectionMatrix.elements[8]=-mt.ox,cn.projectionMatrix.elements[9]=mt.oy,Pt.fog.near=Ye*.66,Pt.fog.far=Ye*2.7+1.71,Uc();let Lt=Bt(ht,Ye);if(Lt&&!i("loading").hidden){G=!0;return}Ca(Ye),Kf(),(le!==w&&(!U||C-vh>45)||We!==L+U+_+B||P)&&(vh=C,k(),le=w,We=L+U+_+B,P=!1),G=Lt||Pe>25e-6,!Lt&&!i("loading").hidden&&(i("loading").hidden=!0)}document.addEventListener("visibilitychange",()=>{document.hidden&&Hi()}),window.onresize=hh,Fe(),hh(),new ResizeObserver(()=>{hn&&us()}).observe(document.querySelector("footer")),Promise.all([...f.map(xt),wa]).then(()=>{f=null,Xe.clear(),Lc(),it(),Ca.relief(cs),hn=!0,Wi=xh(),hs=gf(26.21875,ds,I,m,Y);let C=Number(new URLSearchParams(location.hash.slice(1)).get("mi")??0);Os(isFinite(C)?C:26.013),requestAnimationFrame(_h)}).catch(()=>{i("loading").textContent="Terrain could not load. Reload to retry."})})().catch(i=>{let e=document.getElementById("loading");e&&(e.hidden=!1,e.textContent="Map unavailable. Reload to retry."),console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
